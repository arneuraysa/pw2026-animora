import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth-guard";
import { prisma } from "@/lib/prisma";
import {
    getAnimeRatingSummary,
    resolveOrCreateAnime,
    WatchlistError,
} from "@/lib/watchlist";
import type { WatchlistAnimeInput } from "@/types/watchlist";

export async function GET(request: NextRequest) {
    const session = await getServerSession();
    const { searchParams } = request.nextUrl;
    const animeId = searchParams.get("animeId") ?? undefined;
    const malIdParam = searchParams.get("malId");
    const malId = malIdParam ? Number(malIdParam) : undefined;

    if (malIdParam && (!Number.isInteger(malId) || (malId ?? 0) <= 0)) {
        return NextResponse.json(
            { message: "Parameter malId harus berupa bilangan bulat positif." },
            { status: 400 }
        );
    }

    if (animeId || malId) {
        const summary = await getAnimeRatingSummary({
            animeId,
            malId,
            currentUserId: session?.id,
        });
        return NextResponse.json({ data: summary }, { status: 200 });
    }

    if (!session) {
        return NextResponse.json(
            { message: "Silakan login terlebih dahulu." },
            { status: 401 }
        );
    }

    const ratings = await prisma.rating.findMany({
        where: { userId: session.id },
        include: {
            anime: {
                select: {
                    id: true,
                    malId: true,
                    title: true,
                    titleEnglish: true,
                    imageUrl: true,
                },
            },
        },
        orderBy: { updatedAt: "desc" },
    });

    return NextResponse.json(
        {
            data: ratings.map((item) => ({
                id: item.id,
                userId: item.userId,
                animeId: item.animeId,
                score: item.score,
                review: item.review,
                createdAt: item.createdAt.toISOString(),
                updatedAt: item.updatedAt.toISOString(),
                anime: item.anime,
            })),
        },
        { status: 200 }
    );
}

export async function POST(request: NextRequest) {
    const session = await getServerSession();
    if (!session) {
        return NextResponse.json(
            { message: "Silakan login terlebih dahulu." },
            { status: 401 }
        );
    }

    let body: Record<string, unknown>;
    try {
        const parsed: unknown = await request.json();
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
            return NextResponse.json(
                { message: "Body request harus berupa objek JSON." },
                { status: 400 }
            );
        }
        body = parsed as Record<string, unknown>;
    } catch {
        return NextResponse.json(
            { message: "Body request harus berupa JSON yang valid." },
            { status: 400 }
        );
    }

    const rawScore = body.score;
    if (
        typeof rawScore !== "number" ||
        !Number.isInteger(rawScore) ||
        rawScore < 1 ||
        rawScore > 10
    ) {
        return NextResponse.json(
            {
                message: "Rating harus berupa angka bulat antara 1 sampai 10.",
                errors: {
                    score: "Masukkan skor 1 hingga 10.",
                },
            },
            { status: 400 }
        );
    }

    let cleanReview: string | null = null;
    if (body.review !== undefined && body.review !== null) {
        if (typeof body.review !== "string") {
            return NextResponse.json(
                {
                    message: "Ulasan harus berupa teks.",
                    errors: { review: "Format ulasan tidak valid." },
                },
                { status: 400 }
            );
        }
        const trimmed = body.review.trim();
        if (trimmed.length > 1000) {
            return NextResponse.json(
                {
                    message: "Ulasan maksimal 1000 karakter.",
                    errors: { review: "Ulasan terlalu panjang." },
                },
                { status: 400 }
            );
        }
        cleanReview = trimmed.length > 0 ? trimmed : null;
    }

    const animeInput: WatchlistAnimeInput = {
        animeId:
            typeof body.animeId === "string" ? body.animeId : undefined,
        malId: typeof body.malId === "number" ? body.malId : undefined,
        title: typeof body.title === "string" ? body.title : undefined,
        titleEnglish:
            typeof body.titleEnglish === "string" ? body.titleEnglish : null,
        synopsis:
            typeof body.synopsis === "string" ? body.synopsis : undefined,
        type: typeof body.type === "string" ? body.type : undefined,
        episodes: typeof body.episodes === "number" ? body.episodes : null,
        animeStatus:
            typeof body.animeStatus === "string" ? body.animeStatus : undefined,
        score: typeof body.animeScore === "number" ? body.animeScore : null,
        season: typeof body.season === "string" ? body.season : null,
        year: typeof body.year === "number" ? body.year : null,
        imageUrl:
            typeof body.imageUrl === "string" ? body.imageUrl : undefined,
        studio: typeof body.studio === "string" ? body.studio : null,
        genres: Array.isArray(body.genres)
            ? body.genres.filter((g): g is string => typeof g === "string")
            : undefined,
    };

    try {
        const anime = await resolveOrCreateAnime(animeInput);

        const existing = await prisma.rating.findUnique({
            where: {
                userId_animeId: {
                    userId: session.id,
                    animeId: anime.id,
                },
            },
        });

        const saved = await prisma.rating.upsert({
            where: {
                userId_animeId: {
                    userId: session.id,
                    animeId: anime.id,
                },
            },
            update: {
                score: rawScore,
                review: cleanReview,
            },
            create: {
                userId: session.id,
                animeId: anime.id,
                score: rawScore,
                review: cleanReview,
            },
        });

        return NextResponse.json(
            {
                message: existing
                    ? "Rating berhasil diperbarui."
                    : "Rating berhasil disimpan.",
                data: {
                    id: saved.id,
                    userId: saved.userId,
                    animeId: saved.animeId,
                    score: saved.score,
                    review: saved.review,
                    createdAt: saved.createdAt.toISOString(),
                    updatedAt: saved.updatedAt.toISOString(),
                },
            },
            { status: existing ? 200 : 201 }
        );
    } catch (error) {
        if (error instanceof WatchlistError) {
            return NextResponse.json(
                { message: error.message, errors: error.errors },
                { status: error.status }
            );
        }
        return NextResponse.json(
            { message: "Terjadi kesalahan pada server." },
            { status: 500 }
        );
    }
}

export async function DELETE(request: NextRequest) {
    const session = await getServerSession();
    if (!session) {
        return NextResponse.json(
            { message: "Silakan login terlebih dahulu." },
            { status: 401 }
        );
    }

    const { searchParams } = request.nextUrl;
    const id = searchParams.get("id");
    const animeId = searchParams.get("animeId");
    const malIdParam = searchParams.get("malId");

    let targetRating = null;

    if (id) {
        targetRating = await prisma.rating.findUnique({ where: { id } });
    } else if (animeId) {
        targetRating = await prisma.rating.findUnique({
            where: {
                userId_animeId: {
                    userId: session.id,
                    animeId,
                },
            },
        });
    } else if (malIdParam) {
        const malId = Number(malIdParam);
        if (!Number.isInteger(malId) || malId <= 0) {
            return NextResponse.json(
                { message: "Parameter malId tidak valid." },
                { status: 400 }
            );
        }
        const anime = await prisma.anime.findUnique({ where: { malId } });
        if (anime) {
            targetRating = await prisma.rating.findUnique({
                where: {
                    userId_animeId: {
                        userId: session.id,
                        animeId: anime.id,
                    },
                },
            });
        }
    } else {
        return NextResponse.json(
            { message: "Parameter id, animeId, atau malId wajib diisi." },
            { status: 400 }
        );
    }

    if (!targetRating) {
        return NextResponse.json(
            { message: "Rating tidak ditemukan." },
            { status: 404 }
        );
    }

    if (targetRating.userId !== session.id) {
        return NextResponse.json(
            {
                message:
                    "Akses ditolak. Hanya pemilik yang dapat menghapus rating ini.",
            },
            { status: 403 }
        );
    }

    await prisma.rating.delete({ where: { id: targetRating.id } });

    return NextResponse.json(
        {
            message: "Rating berhasil dihapus.",
            data: { id: targetRating.id, animeId: targetRating.animeId },
        },
        { status: 200 }
    );
}

