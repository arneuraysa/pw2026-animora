import { NextRequest, NextResponse } from "next/server";
import type { WatchStatus } from "@prisma/client";
import { getServerSession } from "@/lib/auth-guard";
import { prisma } from "@/lib/prisma";
import {
    getUserWatchlist,
    isValidWatchStatus,
    mapWatchlistRecord,
    resolveOrCreateAnime,
    WatchlistError,
} from "@/lib/watchlist";
import type { WatchlistAnimeInput } from "@/types/watchlist";

export async function GET(request: NextRequest) {
    const session = await getServerSession();
    if (!session) {
        return NextResponse.json(
            { message: "Silakan login terlebih dahulu." },
            { status: 401 }
        );
    }

    const { searchParams } = request.nextUrl;
    const status = searchParams.get("status") ?? undefined;
    const q = searchParams.get("q") ?? undefined;
    const animeId = searchParams.get("animeId") ?? undefined;
    const malIdParam = searchParams.get("malId");
    const malId = malIdParam ? Number(malIdParam) : undefined;

    if (status && status !== "all" && !isValidWatchStatus(status)) {
        return NextResponse.json(
            { message: "Parameter status watchlist tidak valid." },
            { status: 400 }
        );
    }

    if (malIdParam && (!Number.isInteger(malId) || (malId ?? 0) <= 0)) {
        return NextResponse.json(
            { message: "Parameter malId harus berupa bilangan bulat positif." },
            { status: 400 }
        );
    }

    try {
        const items = await getUserWatchlist(session.id, {
            status,
            q,
            animeId,
            malId,
        });

        return NextResponse.json({ data: items }, { status: 200 });
    } catch {
        return NextResponse.json(
            { message: "Gagal mengambil data watchlist." },
            { status: 500 }
        );
    }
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

    const rawStatus = body.status ?? "PLAN_TO_WATCH";
    if (!isValidWatchStatus(rawStatus)) {
        return NextResponse.json(
            {
                message: "Status menonton tidak valid.",
                errors: {
                    status: "Gunakan PLAN_TO_WATCH, WATCHING, COMPLETED, atau DROPPED.",
                },
            },
            { status: 400 }
        );
    }

    const rawProgress = body.progress;
    if (
        rawProgress !== undefined &&
        (typeof rawProgress !== "number" ||
            !Number.isInteger(rawProgress) ||
            rawProgress < 0)
    ) {
        return NextResponse.json(
            {
                message: "Progress episode tidak valid.",
                errors: {
                    progress: "Progress harus berupa bilangan bulat >= 0.",
                },
            },
            { status: 400 }
        );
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
        score: typeof body.score === "number" ? body.score : null,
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

        if (
            typeof rawProgress === "number" &&
            anime.episodes !== null &&
            rawProgress > anime.episodes
        ) {
            return NextResponse.json(
                {
                    message: `Progress tidak boleh melebihi total episode (${anime.episodes}).`,
                    errors: {
                        progress: `Maksimal ${anime.episodes} episode.`,
                    },
                },
                { status: 400 }
            );
        }

        const existing = await prisma.watchlist.findUnique({
            where: {
                userId_animeId: {
                    userId: session.id,
                    animeId: anime.id,
                },
            },
            include: {
                anime: {
                    include: {
                        genres: {
                            include: {
                                genre: true,
                            },
                        },
                    },
                },
            },
        });

        if (existing) {
            return NextResponse.json(
                {
                    message: "Anime sudah ada di watchlist kamu.",
                    data: mapWatchlistRecord(existing, null),
                },
                { status: 409 }
            );
        }

        const initialProgress =
            typeof rawProgress === "number"
                ? rawProgress
                : rawStatus === "COMPLETED" && anime.episodes !== null
                  ? anime.episodes
                  : 0;

        const created = await prisma.watchlist.create({
            data: {
                userId: session.id,
                animeId: anime.id,
                status: rawStatus as WatchStatus,
                progress: initialProgress,
            },
            include: {
                anime: {
                    include: {
                        genres: {
                            include: {
                                genre: true,
                            },
                        },
                    },
                },
            },
        });

        const existingRating = await prisma.rating.findUnique({
            where: {
                userId_animeId: {
                    userId: session.id,
                    animeId: anime.id,
                },
            },
        });

        return NextResponse.json(
            {
                message: "Anime berhasil ditambahkan ke watchlist.",
                data: mapWatchlistRecord(
                    created,
                    existingRating
                        ? {
                              id: existingRating.id,
                              userId: existingRating.userId,
                              animeId: existingRating.animeId,
                              score: existingRating.score,
                              review: existingRating.review,
                              createdAt: existingRating.createdAt.toISOString(),
                              updatedAt: existingRating.updatedAt.toISOString(),
                          }
                        : null
                ),
            },
            { status: 201 }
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

