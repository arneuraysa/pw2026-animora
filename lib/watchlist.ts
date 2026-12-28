import { Prisma, type WatchStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import {
    fetchAnimeCatalog,
    fetchAnimeDetailById,
} from "@/lib/jikan";
import type {
    AnimeRatingSummary,
    UserRatingItem,
    WatchlistAnimeInput,
    WatchlistItem,
    WatchlistStatus,
} from "@/types/watchlist";

export const WATCH_STATUS_VALUES: WatchlistStatus[] = [
    "PLAN_TO_WATCH",
    "WATCHING",
    "COMPLETED",
    "DROPPED",
];

export const WATCH_STATUS_LABELS: Record<WatchlistStatus, string> = {
    PLAN_TO_WATCH: "Plan to Watch",
    WATCHING: "Watching",
    COMPLETED: "Completed",
    DROPPED: "Dropped",
};

export class WatchlistError extends Error {
    status: number;
    errors?: Record<string, string>;

    constructor(
        message: string,
        status = 400,
        errors?: Record<string, string>
    ) {
        super(message);
        this.status = status;
        this.errors = errors;
    }
}

export function isValidWatchStatus(value: unknown): value is WatchlistStatus {
    return (
        typeof value === "string" &&
        WATCH_STATUS_VALUES.includes(value as WatchlistStatus)
    );
}

function toSlug(name: string): string {
    return name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function isUniqueConstraintError(error: unknown): boolean {
    return (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
    );
}

interface JikanAnimePayload {
    mal_id: number;
    title: string;
    title_english?: string | null;
    synopsis?: string | null;
    type?: string | null;
    episodes?: number | null;
    status?: string | null;
    score?: number | null;
    season?: string | null;
    year?: number | null;
    images?: {
        webp?: { large_image_url?: string; image_url?: string };
        jpg?: { large_image_url?: string; image_url?: string };
    };
    studios?: Array<{ name: string }>;
    genres?: Array<{ name: string }>;
}

async function fetchJikanAnimeMetadata(
    malId: number
): Promise<WatchlistAnimeInput> {
    const baseUrl = process.env.JIKAN_API_URL || "https://api.jikan.moe/v4";
    const res = await fetch(`${baseUrl}/anime/${malId}`, {
        cache: "no-store",
    });

    if (res.status === 404) {
        throw new WatchlistError(
            `Anime dengan malId ${malId} tidak ditemukan di Jikan API.`,
            404
        );
    }

    if (!res.ok) {
        throw new WatchlistError(
            "Gagal mengambil data anime dari Jikan API.",
            502
        );
    }

    const json = (await res.json()) as { data?: JikanAnimePayload };
    const data = json.data;

    if (!data) {
        throw new WatchlistError(
            `Anime dengan malId ${malId} tidak ditemukan.`,
            404
        );
    }

    const imageUrl =
        data.images?.webp?.large_image_url ||
        data.images?.jpg?.large_image_url ||
        data.images?.jpg?.image_url ||
        "https://placehold.co/400x600/1e293b/ffffff.png?text=Animora";

    return {
        malId: data.mal_id,
        title: data.title,
        titleEnglish: data.title_english ?? null,
        synopsis: data.synopsis?.trim() || "Sinopsis belum tersedia.",
        type: data.type || "TV",
        episodes: data.episodes ?? null,
        animeStatus: data.status || "Finished Airing",
        score: data.score ?? null,
        season: data.season ?? null,
        year: data.year ?? null,
        imageUrl,
        studio: data.studios?.[0]?.name ?? null,
        genres: (data.genres ?? []).map((g) => g.name).filter(Boolean),
    };
}

async function syncAnimeGenres(animeId: string, genreNames: string[]) {
    const cleanNames = Array.from(
        new Set(genreNames.map((g) => g.trim()).filter(Boolean))
    );

    for (const name of cleanNames) {
        const slug = toSlug(name);
        if (!slug) continue;

        let genre = await prisma.genre.findFirst({
            where: {
                OR: [{ slug }, { name }],
            },
        });

        if (!genre) {
            try {
                genre = await prisma.genre.create({
                    data: { name, slug },
                });
            } catch (error) {
                if (isUniqueConstraintError(error)) {
                    genre = await prisma.genre.findFirst({
                        where: { OR: [{ slug }, { name }] },
                    });
                } else {
                    throw error;
                }
            }
        }

        if (!genre) continue;

        await prisma.animeGenre.upsert({
            where: {
                animeId_genreId: {
                    animeId,
                    genreId: genre.id,
                },
            },
            update: {},
            create: {
                animeId,
                genreId: genre.id,
            },
        });
    }
}

export async function resolveOrCreateAnime(input: WatchlistAnimeInput) {
    if (input.animeId && input.animeId.trim()) {
        const existingById = await prisma.anime.findUnique({
            where: { id: input.animeId.trim() },
        });

        if (existingById) {
            return existingById;
        }

        if (!input.malId) {
            throw new WatchlistError(
                `Anime dengan ID "${input.animeId}" tidak ditemukan.`,
                404
            );
        }
    }

    const malId =
        typeof input.malId === "number" &&
        Number.isInteger(input.malId) &&
        input.malId > 0
            ? input.malId
            : null;

    if (!malId) {
        throw new WatchlistError(
            "Field animeId atau malId yang valid wajib diisi.",
            400,
            { animeId: "animeId atau malId wajib diisi." }
        );
    }

    const existingByMalId = await prisma.anime.findUnique({
        where: { malId },
    });

    if (existingByMalId) {
        const needsImage =
            !existingByMalId.imageUrl ||
            existingByMalId.imageUrl.includes("placehold.co");

        if (!needsImage) {
            return existingByMalId;
        }

        try {
            const metadata = await fetchJikanAnimeMetadata(malId);

            if (
                metadata.imageUrl &&
                !metadata.imageUrl.includes("placehold.co")
            ) {
                return await prisma.anime.update({
                    where: { id: existingByMalId.id },
                    data: {
                        imageUrl: metadata.imageUrl,
                    },
                });
            }
        } catch (error) {
            console.error(
                "Gagal memperbarui poster anime dari Jikan:",
                error
            );
        }

        return existingByMalId;
    }

    const metadata =
        input.title && input.title.trim() && input.imageUrl && input.imageUrl.trim()
            ? input
            : await fetchJikanAnimeMetadata(malId);

    const title = metadata.title?.trim();

    if (!title) {
        throw new WatchlistError("Judul anime tidak valid.", 400);
    }

    const existingByTitle = await prisma.anime.findUnique({
        where: { title },
    });

    if (existingByTitle) {
        if (existingByTitle.malId === null) {
            return prisma.anime.update({
                where: { id: existingByTitle.id },
                data: { malId },
            });
        }

        return existingByTitle;
    }

    try {
        const created = await prisma.anime.create({
            data: {
                malId,
                title,
                titleEnglish: metadata.titleEnglish ?? null,
                synopsis: metadata.synopsis?.trim() || "Sinopsis belum tersedia.",
                type: metadata.type?.trim() || "TV",
                episodes:
                    typeof metadata.episodes === "number" &&
                    Number.isInteger(metadata.episodes) &&
                    metadata.episodes >= 0
                        ? metadata.episodes
                        : null,
                status: metadata.animeStatus?.trim() || "Finished Airing",
                score:
                    typeof metadata.score === "number" &&
                    Number.isFinite(metadata.score)
                        ? metadata.score
                        : null,
                season: metadata.season ?? null,
                year:
                    typeof metadata.year === "number" &&
                    Number.isInteger(metadata.year)
                        ? metadata.year
                        : null,
                imageUrl:
                    metadata.imageUrl?.trim() ||
                    "https://placehold.co/400x600/1e293b/ffffff.png?text=Animora",
                studio: metadata.studio ?? null,
            },
        });

        if (metadata.genres && metadata.genres.length > 0) {
            await syncAnimeGenres(created.id, metadata.genres);
        }

        return created;
    } catch (error) {
        if (isUniqueConstraintError(error)) {
            const fallback = await prisma.anime.findFirst({
                where: {
                    OR: [{ malId }, { title }],
                },
            });

            if (fallback) return fallback;
        }

        throw error;
    }
}

const watchlistAnimeInclude = {
    anime: {
        include: {
            genres: {
                include: {
                    genre: true,
                },
            },
        },
    },
} as const;

type WatchlistRecord = Prisma.WatchlistGetPayload<{
    include: typeof watchlistAnimeInclude;
}>;

export function mapWatchlistRecord(
    record: WatchlistRecord,
    rating: UserRatingItem | null
): WatchlistItem {
    return {
        id: record.id,
        userId: record.userId,
        animeId: record.animeId,
        status: record.status as WatchlistStatus,
        progress: record.progress,
        createdAt: record.createdAt.toISOString(),
        updatedAt: record.updatedAt.toISOString(),
        anime: {
            id: record.anime.id,
            malId: record.anime.malId,
            title: record.anime.title,
            titleEnglish: record.anime.titleEnglish,
            synopsis: record.anime.synopsis,
            type: record.anime.type,
            episodes: record.anime.episodes,
            status: record.anime.status,
            score: record.anime.score,
            season: record.anime.season,
            year: record.anime.year,
            imageUrl: record.anime.imageUrl,
            studio: record.anime.studio,
            genres: record.anime.genres.map((item) => ({
                id: item.genre.id,
                name: item.genre.name,
                slug: item.genre.slug,
            })),
        },
        userRating: rating,
    };
}

// Membantu pencocokan judul anime.
function normalizeAnimeTitle(title: string): string {
    return title
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
}

// Mengambil poster dari sumber yang sama dengan katalog anime.
async function fetchWatchlistPoster(anime: {
    malId: number | null;
    title: string;
    titleEnglish: string | null;
}): Promise<string | null> {
    try {
        // Prioritaskan pencarian menggunakan MAL ID.
        if (anime.malId) {
            const detail = await fetchAnimeDetailById(anime.malId);

            const poster =
                detail?.data?.images?.webp?.large_image_url ||
                detail?.data?.images?.jpg?.large_image_url ||
                detail?.data?.images?.jpg?.image_url;

            if (poster) {
                return poster;
            }
        }

        // Jika MAL ID tidak tersedia, cari berdasarkan judul.
        const result = await fetchAnimeCatalog({
            q: anime.title,
            limit: 10,
        });

        const searchTitles = [
            anime.title,
            anime.titleEnglish,
        ].filter((title): title is string => Boolean(title));

        const matchedAnime = result.data.find((item) => {
            const resultTitles = [
                item.title,
                item.title_english,
            ].filter((title): title is string => Boolean(title));

            return resultTitles.some((resultTitle) =>
                searchTitles.some(
                    (searchTitle) =>
                        normalizeAnimeTitle(resultTitle) ===
                        normalizeAnimeTitle(searchTitle)
                )
            );
        });

        if (!matchedAnime) {
            return null;
        }

        return (
            matchedAnime.images?.webp?.large_image_url ||
            matchedAnime.images?.jpg?.large_image_url ||
            matchedAnime.images?.jpg?.image_url ||
            null
        );
    } catch (error) {
        console.error(
            `Gagal mengambil poster anime "${anime.title}":`,
            error
        );

        return null;
    }
}

export async function getUserWatchlist(
    userId: string,
    filters?: {
        status?: string;
        q?: string;
        animeId?: string;
        malId?: number;
    }
): Promise<WatchlistItem[]> {
    const where: Prisma.WatchlistWhereInput = { userId };

    if (
        filters?.status &&
        filters.status !== "all" &&
        isValidWatchStatus(filters.status)
    ) {
        where.status = filters.status as WatchStatus;
    }

    if (filters?.animeId) {
        where.animeId = filters.animeId;
    }

    if (filters?.malId) {
        where.anime = {
            malId: filters.malId,
        };
    }

    if (filters?.q && filters.q.trim()) {
        const keyword = filters.q.trim();

        where.anime = {
            ...(where.anime as Prisma.AnimeWhereInput | undefined),
            OR: [
                { title: { contains: keyword, mode: "insensitive" } },
                { titleEnglish: { contains: keyword, mode: "insensitive" } },
                { studio: { contains: keyword, mode: "insensitive" } },
            ],
        };
    }

    const records = await prisma.watchlist.findMany({
        where,
        include: watchlistAnimeInclude,
        orderBy: { updatedAt: "desc" },
    });

    if (records.length === 0) {
        return [];
    }

    // Perbaiki poster yang masih kosong atau menggunakan placeholder.
    const refreshedRecords: typeof records = [];

    for (const record of records) {
        const currentImage = record.anime.imageUrl;

        const needsImage =
            !currentImage ||
            !currentImage.trim() ||
            currentImage.includes("placehold.co");

        if (!needsImage) {
            refreshedRecords.push(record);
            continue;
        }

        const poster = await fetchWatchlistPoster({
            malId: record.anime.malId,
            title: record.anime.title,
            titleEnglish: record.anime.titleEnglish,
        });

        if (!poster) {
            refreshedRecords.push(record);
            continue;
        }

        const updatedAnime = await prisma.anime.update({
            where: {
                id: record.anime.id,
            },
            data: {
                imageUrl: poster,
            },
        });

        refreshedRecords.push({
            ...record,
            anime: {
                ...record.anime,
                imageUrl: updatedAnime.imageUrl,
            },
        });
    }

    const animeIds = refreshedRecords.map((item) => item.animeId);

    const ratings = await prisma.rating.findMany({
        where: {
            userId,
            animeId: { in: animeIds },
        },
    });

    const ratingMap = new Map<string, UserRatingItem>(
        ratings.map((r) => [
            r.animeId,
            {
                id: r.id,
                userId: r.userId,
                animeId: r.animeId,
                score: r.score,
                review: r.review,
                createdAt: r.createdAt.toISOString(),
                updatedAt: r.updatedAt.toISOString(),
            },
        ])
    );

    return refreshedRecords.map((record) =>
        mapWatchlistRecord(record, ratingMap.get(record.animeId) ?? null)
    );
}

export async function getWatchlistItemById(id: string) {
    return prisma.watchlist.findUnique({
        where: { id },
        include: watchlistAnimeInclude,
    });
}

export async function getAnimeRatingSummary(params: {
    animeId?: string;
    malId?: number;
    currentUserId?: string;
}): Promise<AnimeRatingSummary> {
    const anime = params.animeId
        ? await prisma.anime.findUnique({ where: { id: params.animeId } })
        : params.malId
          ? await prisma.anime.findUnique({ where: { malId: params.malId } })
          : null;

    if (!anime) {
        return {
            animeId: null,
            averageScore: null,
            totalRatings: 0,
            userRating: null,
            reviews: [],
        };
    }

    const ratings = await prisma.rating.findMany({
        where: { animeId: anime.id },
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                },
            },
        },
        orderBy: { updatedAt: "desc" },
    });

    const totalRatings = ratings.length;

    const averageScore =
        totalRatings > 0
            ? Number(
                  (
                      ratings.reduce((sum, item) => sum + item.score, 0) /
                      totalRatings
                  ).toFixed(2)
              )
            : null;

    const currentUserRecord = params.currentUserId
        ? ratings.find((item) => item.userId === params.currentUserId) ?? null
        : null;

    return {
        animeId: anime.id,
        averageScore,
        totalRatings,
        userRating: currentUserRecord
            ? {
                  id: currentUserRecord.id,
                  userId: currentUserRecord.userId,
                  animeId: currentUserRecord.animeId,
                  score: currentUserRecord.score,
                  review: currentUserRecord.review,
                  createdAt: currentUserRecord.createdAt.toISOString(),
                  updatedAt: currentUserRecord.updatedAt.toISOString(),
              }
            : null,
        reviews: ratings.map((item) => ({
            id: item.id,
            userId: item.userId,
            userName: item.user.name,
            score: item.score,
            review: item.review,
            updatedAt: item.updatedAt.toISOString(),
        })),
    };
}
