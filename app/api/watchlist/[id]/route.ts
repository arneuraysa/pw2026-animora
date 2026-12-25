import { NextRequest, NextResponse } from "next/server";
import type { WatchStatus } from "@prisma/client";
import { getServerSession } from "@/lib/auth-guard";
import { prisma } from "@/lib/prisma";
import {
    getWatchlistItemById,
    isValidWatchStatus,
    mapWatchlistRecord,
} from "@/lib/watchlist";

type RouteContext = {
    params: Promise<{ id: string }>;
};

export async function GET(_request: NextRequest, context: RouteContext) {
    const session = await getServerSession();
    if (!session) {
        return NextResponse.json(
            { message: "Silakan login terlebih dahulu." },
            { status: 401 }
        );
    }

    const { id } = await context.params;

    const existing = await getWatchlistItemById(id);
    if (!existing) {
        return NextResponse.json(
            { message: `Item watchlist dengan ID "${id}" tidak ditemukan.` },
            { status: 404 }
        );
    }

    if (existing.userId !== session.id) {
        return NextResponse.json(
            {
                message:
                    "Akses ditolak. Kamu hanya dapat melihat watchlist milik sendiri.",
            },
            { status: 403 }
        );
    }

    const rating = await prisma.rating.findUnique({
        where: {
            userId_animeId: {
                userId: session.id,
                animeId: existing.animeId,
            },
        },
    });

    return NextResponse.json(
        {
            data: mapWatchlistRecord(
                existing,
                rating
                    ? {
                          id: rating.id,
                          userId: rating.userId,
                          animeId: rating.animeId,
                          score: rating.score,
                          review: rating.review,
                          createdAt: rating.createdAt.toISOString(),
                          updatedAt: rating.updatedAt.toISOString(),
                      }
                    : null
            ),
        },
        { status: 200 }
    );
}

export async function PATCH(request: NextRequest, context: RouteContext) {
    const session = await getServerSession();
    if (!session) {
        return NextResponse.json(
            { message: "Silakan login terlebih dahulu." },
            { status: 401 }
        );
    }

    const { id } = await context.params;
    const existing = await getWatchlistItemById(id);

    if (!existing) {
        return NextResponse.json(
            { message: `Item watchlist dengan ID "${id}" tidak ditemukan.` },
            { status: 404 }
        );
    }

    if (existing.userId !== session.id) {
        return NextResponse.json(
            {
                message:
                    "Akses ditolak. Kamu hanya dapat mengubah watchlist milik sendiri.",
            },
            { status: 403 }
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

    const hasStatus = body.status !== undefined;
    const hasProgress = body.progress !== undefined;

    if (!hasStatus && !hasProgress) {
        return NextResponse.json(
            { message: "Minimal status atau progress harus diisi." },
            { status: 400 }
        );
    }

    if (hasStatus && !isValidWatchStatus(body.status)) {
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

    if (
        hasProgress &&
        (typeof body.progress !== "number" ||
            !Number.isInteger(body.progress) ||
            body.progress < 0)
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

    const nextStatus = hasStatus
        ? (body.status as WatchStatus)
        : existing.status;

    let nextProgress = hasProgress
        ? (body.progress as number)
        : existing.progress;

    if (
        hasStatus &&
        !hasProgress &&
        nextStatus === "COMPLETED" &&
        existing.anime.episodes !== null
    ) {
        nextProgress = existing.anime.episodes;
    }

    if (
        existing.anime.episodes !== null &&
        nextProgress > existing.anime.episodes
    ) {
        return NextResponse.json(
            {
                message: `Progress tidak boleh melebihi total episode (${existing.anime.episodes}).`,
                errors: {
                    progress: `Maksimal ${existing.anime.episodes} episode.`,
                },
            },
            { status: 400 }
        );
    }

    const updated = await prisma.watchlist.update({
        where: { id },
        data: {
            status: nextStatus,
            progress: nextProgress,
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

    const rating = await prisma.rating.findUnique({
        where: {
            userId_animeId: {
                userId: session.id,
                animeId: existing.animeId,
            },
        },
    });

    return NextResponse.json(
        {
            message: "Watchlist berhasil diperbarui.",
            data: mapWatchlistRecord(
                updated,
                rating
                    ? {
                          id: rating.id,
                          userId: rating.userId,
                          animeId: rating.animeId,
                          score: rating.score,
                          review: rating.review,
                          createdAt: rating.createdAt.toISOString(),
                          updatedAt: rating.updatedAt.toISOString(),
                      }
                    : null
            ),
        },
        { status: 200 }
    );
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
    const session = await getServerSession();
    if (!session) {
        return NextResponse.json(
            { message: "Silakan login terlebih dahulu." },
            { status: 401 }
        );
    }

    const { id } = await context.params;
    const existing = await prisma.watchlist.findUnique({
        where: { id },
        include: {
            anime: {
                select: {
                    title: true,
                },
            },
        },
    });

    if (!existing) {
        return NextResponse.json(
            { message: `Item watchlist dengan ID "${id}" tidak ditemukan.` },
            { status: 404 }
        );
    }

    if (existing.userId !== session.id) {
        return NextResponse.json(
            {
                message:
                    "Akses ditolak. Hanya pemilik yang dapat menghapus anime dari watchlist.",
            },
            { status: 403 }
        );
    }

    await prisma.watchlist.delete({
        where: { id },
    });

    return NextResponse.json(
        {
            message: `"${existing.anime.title}" berhasil dihapus dari watchlist.`,
            data: { id: existing.id, animeId: existing.animeId },
        },
        { status: 200 }
    );
}

