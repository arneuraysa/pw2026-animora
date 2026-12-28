import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type {
    AdminAnime,
    AdminAnimeInput,
    AdminDashboardStats,
    AdminGenreWithCount,
    AnimeSeason,
    AnimeStatus,
    AnimeType,
} from "@/types/admin";

export const ANIME_TYPES: AnimeType[] = ["TV", "Movie", "OVA", "ONA", "Special"];

export const ANIME_STATUSES: AnimeStatus[] = [
    "Currently Airing",
    "Finished Airing",
    "Not yet aired",
];

export const ANIME_SEASONS: AnimeSeason[] = [
    "winter",
    "spring",
    "summer",
    "fall",
];

export class StoreError extends Error {
    status: number;
    errors?: Record<string, string>;

    constructor(
        message: string,
        status: number,
        errors?: Record<string, string>
    ) {
        super(message);
        this.status = status;
        this.errors = errors;
    }
}

const animeInclude = {
    genres: {
        include: {
            genre: {
                select: {
                    id: true,
                    name: true,
                    slug: true,
                },
            },
        },
    },
} satisfies Prisma.AnimeInclude;

type PrismaAnimeWithGenres = Prisma.AnimeGetPayload<{
    include: typeof animeInclude;
}>;

function mapAnime(row: PrismaAnimeWithGenres): AdminAnime {
    return {
        id: row.id,
        malId: row.malId,
        title: row.title,
        titleEnglish: row.titleEnglish,
        synopsis: row.synopsis,
        type: (ANIME_TYPES.includes(row.type as AnimeType)
            ? row.type
            : "TV") as AnimeType,
        episodes: row.episodes,
        status: (ANIME_STATUSES.includes(row.status as AnimeStatus)
            ? row.status
            : "Finished Airing") as AnimeStatus,
        score: row.score,
        season: (ANIME_SEASONS.includes(row.season as AnimeSeason)
            ? row.season
            : null) as AnimeSeason | null,
        year: row.year,
        imageUrl: row.imageUrl,
        studio: row.studio,
        genres: row.genres.map((item) => item.genre),
        createdAt: row.createdAt.toISOString(),
        updatedAt: row.updatedAt.toISOString(),
    };
}

export function validateAnimePayload(
    raw: unknown,
    options: { partial?: boolean } = {}
): {
    valid: boolean;
    data?: Partial<AdminAnimeInput>;
    errors?: Record<string, string>;
} {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
        return {
            valid: false,
            errors: { body: "Payload harus berupa objek JSON yang valid." },
        };
    }

    const body = raw as Record<string, unknown>;
    const partial = options.partial ?? false;
    const errors: Record<string, string> = {};
    const data: Partial<AdminAnimeInput> = {};

    if (!partial || "title" in body) {
        if (typeof body.title !== "string" || body.title.trim().length < 2) {
            errors.title = "Judul anime wajib diisi (minimal 2 karakter).";
        } else {
            data.title = body.title.trim();
        }
    }

    if ("titleEnglish" in body) {
        if (body.titleEnglish === null || body.titleEnglish === "") {
            data.titleEnglish = null;
        } else if (typeof body.titleEnglish === "string") {
            data.titleEnglish = body.titleEnglish.trim();
        } else {
            errors.titleEnglish = "Judul bahasa Inggris harus berupa teks.";
        }
    }

    if (!partial || "synopsis" in body) {
        if (
            typeof body.synopsis !== "string" ||
            body.synopsis.trim().length < 10
        ) {
            errors.synopsis = "Sinopsis wajib diisi (minimal 10 karakter).";
        } else {
            data.synopsis = body.synopsis.trim();
        }
    }

    if (!partial || "type" in body) {
        if (
            typeof body.type !== "string" ||
            !ANIME_TYPES.includes(body.type as AnimeType)
        ) {
            errors.type = `Tipe harus salah satu dari: ${ANIME_TYPES.join(", ")}.`;
        } else {
            data.type = body.type as AnimeType;
        }
    }

    if (!partial || "status" in body) {
        if (
            typeof body.status !== "string" ||
            !ANIME_STATUSES.includes(body.status as AnimeStatus)
        ) {
            errors.status = `Status harus salah satu dari: ${ANIME_STATUSES.join(", ")}.`;
        } else {
            data.status = body.status as AnimeStatus;
        }
    }

    if ("episodes" in body) {
        if (body.episodes === null || body.episodes === "") {
            data.episodes = null;
        } else {
            const ep = Number(body.episodes);
            if (!Number.isInteger(ep) || ep < 1 || ep > 5000) {
                errors.episodes = "Jumlah episode harus bilangan bulat 1 - 5000.";
            } else {
                data.episodes = ep;
            }
        }
    }

    if ("score" in body) {
        if (body.score === null || body.score === "") {
            data.score = null;
        } else {
            const sc = Number(body.score);
            if (Number.isNaN(sc) || sc < 0 || sc > 10) {
                errors.score = "Skor harus bernilai antara 0 hingga 10.";
            } else {
                data.score = Math.round(sc * 100) / 100;
            }
        }
    }

    if ("season" in body) {
        if (body.season === null || body.season === "") {
            data.season = null;
        } else if (
            typeof body.season === "string" &&
            ANIME_SEASONS.includes(body.season as AnimeSeason)
        ) {
            data.season = body.season as AnimeSeason;
        } else {
            errors.season = `Musim harus salah satu dari: ${ANIME_SEASONS.join(", ")}.`;
        }
    }

    if ("year" in body) {
        if (body.year === null || body.year === "") {
            data.year = null;
        } else {
            const yr = Number(body.year);
            if (!Number.isInteger(yr) || yr < 1950 || yr > 2035) {
                errors.year = "Tahun rilis harus antara 1950 hingga 2035.";
            } else {
                data.year = yr;
            }
        }
    }

    if (!partial || "imageUrl" in body) {
        if (typeof body.imageUrl !== "string" || !body.imageUrl.trim()) {
            errors.imageUrl = "URL gambar poster wajib diisi.";
        } else {
            try {
                const parsed = new URL(body.imageUrl.trim());
                if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
                    errors.imageUrl = "URL gambar harus menggunakan http atau https.";
                } else {
                    data.imageUrl = body.imageUrl.trim();
                }
            } catch {
                errors.imageUrl = "Format URL gambar tidak valid.";
            }
        }
    }

    if ("studio" in body) {
        if (body.studio === null || body.studio === "") {
            data.studio = null;
        } else if (typeof body.studio === "string") {
            data.studio = body.studio.trim();
        } else {
            errors.studio = "Nama studio harus berupa teks.";
        }
    }

    if ("malId" in body) {
        if (body.malId === null || body.malId === "") {
            data.malId = null;
        } else {
            const mal = Number(body.malId);
            if (!Number.isInteger(mal) || mal < 1) {
                errors.malId = "MAL ID harus berupa bilangan bulat positif.";
            } else {
                data.malId = mal;
            }
        }
    }

    if (!partial || "genreIds" in body) {
        if (!Array.isArray(body.genreIds) || body.genreIds.length === 0) {
            errors.genreIds = "Pilih minimal 1 genre.";
        } else {
            const cleaned = Array.from(
                new Set(
                    body.genreIds
                        .map((id) => String(id).trim())
                        .filter((id) => id.length > 0)
                )
            );
            if (cleaned.length === 0) {
                errors.genreIds = "Pilih minimal 1 genre.";
            } else {
                data.genreIds = cleaned;
            }
        }
    }

    if (
        partial &&
        Object.keys(data).length === 0 &&
        Object.keys(errors).length === 0
    ) {
        errors.body = "Minimal satu field harus dikirim untuk diperbarui.";
    }

    if (Object.keys(errors).length > 0) {
        return { valid: false, errors };
    }

    return { valid: true, data };
}

export async function listAdminAnimes(
    params: {
        q?: string;
        genre?: string;
        status?: string;
        page?: number;
        limit?: number;
    } = {}
) {
    const q = params.q?.trim() ?? "";
    const genre = params.genre?.trim() ?? "";
    const status = params.status?.trim() ?? "";
    const page = Math.max(1, params.page ?? 1);
    const limit = Math.min(50, Math.max(1, params.limit ?? 20));

    const where: Prisma.AnimeWhereInput = {};

    if (q) {
        where.OR = [
            { title: { contains: q, mode: "insensitive" } },
            { titleEnglish: { contains: q, mode: "insensitive" } },
            { studio: { contains: q, mode: "insensitive" } },
        ];
    }

    if (genre && genre !== "all") {
        where.genres = {
            some: {
                OR: [{ genreId: genre }, { genre: { slug: genre } }],
            },
        };
    }

    if (status && status !== "all") {
        where.status = status;
    }

    const total = await prisma.anime.count({ where });
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, totalPages);

    const rows = await prisma.anime.findMany({
        where,
        include: animeInclude,
        orderBy: { updatedAt: "desc" },
        skip: (safePage - 1) * limit,
        take: limit,
    });

    return {
        data: rows.map(mapAnime),
        meta: {
            total,
            page: safePage,
            limit,
            totalPages,
        },
    };
}

export async function getAdminAnimeById(
    id: string
): Promise<AdminAnime | null> {
    const row = await prisma.anime.findUnique({
        where: { id },
        include: animeInclude,
    });
    return row ? mapAnime(row) : null;
}

async function resolveValidGenreIds(genreIds: string[]): Promise<string[]> {
    const genres = await prisma.genre.findMany({
        where: { id: { in: genreIds } },
        select: { id: true },
    });
    const validIds = genres.map((g) => g.id);
    if (validIds.length === 0) {
        throw new StoreError("Genre yang dipilih tidak ditemukan.", 400, {
            genreIds: "Genre yang dipilih tidak ditemukan.",
        });
    }
    return validIds;
}

export async function createAdminAnime(
    input: AdminAnimeInput
): Promise<AdminAnime> {
    const duplicate = await prisma.anime.findFirst({
        where: {
            title: { equals: input.title.trim(), mode: "insensitive" },
        },
        select: { id: true },
    });
    if (duplicate) {
        throw new StoreError(
            `Anime dengan judul "${input.title}" sudah terdaftar.`,
            409,
            { title: "Judul anime sudah ada di database." }
        );
    }

    const validGenreIds = await resolveValidGenreIds(input.genreIds);

    const created = await prisma.anime.create({
        data: {
            malId: input.malId ?? null,
            title: input.title.trim(),
            titleEnglish: input.titleEnglish ?? null,
            synopsis: input.synopsis,
            type: input.type,
            episodes: input.episodes ?? null,
            status: input.status,
            score: input.score ?? null,
            season: input.season ?? null,
            year: input.year ?? null,
            imageUrl: input.imageUrl,
            studio: input.studio ?? null,
            genres: {
                create: validGenreIds.map((genreId) => ({ genreId })),
            },
        },
        include: animeInclude,
    });

    return mapAnime(created);
}

export async function updateAdminAnime(
    id: string,
    patch: Partial<AdminAnimeInput>
): Promise<AdminAnime> {
    const existing = await prisma.anime.findUnique({
        where: { id },
        select: { id: true },
    });
    if (!existing) {
        throw new StoreError(`Anime dengan ID "${id}" tidak ditemukan.`, 404);
    }

    if (patch.title) {
        const duplicate = await prisma.anime.findFirst({
            where: {
                id: { not: id },
                title: { equals: patch.title.trim(), mode: "insensitive" },
            },
            select: { id: true },
        });
        if (duplicate) {
            throw new StoreError(
                `Anime dengan judul "${patch.title}" sudah terdaftar.`,
                409,
                { title: "Judul anime sudah digunakan entri lain." }
            );
        }
    }

    const validGenreIds = patch.genreIds
        ? await resolveValidGenreIds(patch.genreIds)
        : undefined;

    const updated = await prisma.anime.update({
        where: { id },
        data: {
            ...(patch.title !== undefined ? { title: patch.title } : {}),
            ...("titleEnglish" in patch
                ? { titleEnglish: patch.titleEnglish ?? null }
                : {}),
            ...(patch.synopsis !== undefined
                ? { synopsis: patch.synopsis }
                : {}),
            ...(patch.type !== undefined ? { type: patch.type } : {}),
            ...("episodes" in patch
                ? { episodes: patch.episodes ?? null }
                : {}),
            ...(patch.status !== undefined ? { status: patch.status } : {}),
            ...("score" in patch ? { score: patch.score ?? null } : {}),
            ...("season" in patch ? { season: patch.season ?? null } : {}),
            ...("year" in patch ? { year: patch.year ?? null } : {}),
            ...(patch.imageUrl !== undefined
                ? { imageUrl: patch.imageUrl }
                : {}),
            ...("studio" in patch ? { studio: patch.studio ?? null } : {}),
            ...("malId" in patch ? { malId: patch.malId ?? null } : {}),
            ...(validGenreIds
                ? {
                      genres: {
                          deleteMany: {},
                          create: validGenreIds.map((genreId) => ({ genreId })),
                      },
                  }
                : {}),
        },
        include: animeInclude,
    });

    return mapAnime(updated);
}

export async function deleteAdminAnime(
    id: string
): Promise<{ id: string; title: string }> {
    const existing = await prisma.anime.findUnique({
        where: { id },
        select: { id: true, title: true },
    });
    if (!existing) {
        throw new StoreError(`Anime dengan ID "${id}" tidak ditemukan.`, 404);
    }

    await prisma.anime.delete({ where: { id } });
    return existing;
}

export async function listAdminGenres(): Promise<AdminGenreWithCount[]> {
    const genres = await prisma.genre.findMany({
        orderBy: { name: "asc" },
        include: {
            _count: {
                select: { animes: true },
            },
        },
    });

    return genres.map((genre) => ({
        id: genre.id,
        name: genre.name,
        slug: genre.slug,
        animeCount: genre._count.animes,
    }));
}

export async function getAdminDashboardStats(): Promise<AdminDashboardStats> {
    const [totalAnime, genres, airingCount, scoreAgg, recentRows] =
        await Promise.all([
            prisma.anime.count(),
            listAdminGenres(),
            prisma.anime.count({ where: { status: "Currently Airing" } }),
            prisma.anime.aggregate({
                _avg: { score: true },
                where: { score: { not: null } },
            }),
            prisma.anime.findMany({
                include: animeInclude,
                orderBy: { updatedAt: "desc" },
                take: 5,
            }),
        ]);

    const sortedGenres = [...genres].sort(
        (a, b) => b.animeCount - a.animeCount
    );

    const avg = scoreAgg._avg.score;
    const averageScore =
        typeof avg === "number" ? Math.round(avg * 100) / 100 : null;

    return {
        totalAnime,
        totalGenres: genres.length,
        airingCount,
        averageScore,
        genreDistribution: sortedGenres.map((g) => ({
            id: g.id,
            name: g.name,
            count: g.animeCount,
        })),
        recentAnimes: recentRows.map(mapAnime),
    };
}
