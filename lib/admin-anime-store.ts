import type {
    AdminAnime,
    AdminAnimeInput,
    AdminDashboardStats,
    AdminGenre,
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

const INITIAL_GENRES: AdminGenre[] = [
    { id: "1", name: "Action", slug: "action" },
    { id: "2", name: "Adventure", slug: "adventure" },
    { id: "4", name: "Comedy", slug: "comedy" },
    { id: "8", name: "Drama", slug: "drama" },
    { id: "10", name: "Fantasy", slug: "fantasy" },
    { id: "22", name: "Romance", slug: "romance" },
    { id: "24", name: "Sci-Fi", slug: "sci-fi" },
    { id: "36", name: "Slice of Life", slug: "slice-of-life" },
    { id: "37", name: "Supernatural", slug: "supernatural" },
    { id: "41", name: "Thriller", slug: "thriller" },
];

const genreMap = new Map(INITIAL_GENRES.map((g) => [g.id, g]));

function pickGenres(ids: string[]): AdminGenre[] {
    return ids
        .map((id) => genreMap.get(id))
        .filter((g): g is AdminGenre => Boolean(g));
}

const nowIso = () => new Date().toISOString();

const INITIAL_ANIMES: AdminAnime[] = [
    {
        id: "anime-1",
        malId: 52991,
        title: "Sousou no Frieren",
        titleEnglish: "Frieren: Beyond Journey's End",
        synopsis:
            "Setelah mengalahkan Raja Iblis bersama kelompok pahlawannya, penyihir elf Frieren memulai perjalanan baru untuk memahami arti kehidupan dan hubungan antarmanusia.",
        type: "TV",
        episodes: 28,
        status: "Finished Airing",
        score: 9.3,
        season: "fall",
        year: 2023,
        imageUrl: "https://cdn.myanimelist.net/images/anime/1015/138006l.jpg",
        studio: "Madhouse",
        genres: pickGenres(["2", "8", "10"]),
        createdAt: "2026-12-15T08:00:00.000Z",
        updatedAt: "2026-12-15T08:00:00.000Z",
    },
    {
        id: "anime-2",
        malId: 5114,
        title: "Fullmetal Alchemist: Brotherhood",
        titleEnglish: "Fullmetal Alchemist: Brotherhood",
        synopsis:
            "Dua bersaudara alkemis, Edward dan Alphonse Elric, mencari Batu Bertuah untuk mengembalikan tubuh mereka yang hilang akibat eksperimen alkimia terlarang.",
        type: "TV",
        episodes: 64,
        status: "Finished Airing",
        score: 9.1,
        season: "spring",
        year: 2009,
        imageUrl: "https://cdn.myanimelist.net/images/anime/1208/94745l.jpg",
        studio: "Bones",
        genres: pickGenres(["1", "2", "8", "10"]),
        createdAt: "2026-12-15T08:05:00.000Z",
        updatedAt: "2026-12-15T08:05:00.000Z",
    },
    {
        id: "anime-3",
        malId: 9253,
        title: "Steins;Gate",
        titleEnglish: "Steins;Gate",
        synopsis:
            "Ilmuwan eksentrik Rintaro Okabe tanpa sengaja menemukan cara mengirim pesan ke masa lalu melalui microwave modifikasi, yang memicu konspirasi besar.",
        type: "TV",
        episodes: 24,
        status: "Finished Airing",
        score: 9.07,
        season: "spring",
        year: 2011,
        imageUrl: "https://cdn.myanimelist.net/images/anime/1935/127974l.jpg",
        studio: "White Fox",
        genres: pickGenres(["8", "24", "41"]),
        createdAt: "2026-12-15T08:10:00.000Z",
        updatedAt: "2026-12-15T08:10:00.000Z",
    },
    {
        id: "anime-4",
        malId: 16498,
        title: "Shingeki no Kyojin",
        titleEnglish: "Attack on Titan",
        synopsis:
            "Umat manusia bertahan hidup di balik tembok raksasa untuk melindungi diri dari serangan Titan pemakan manusia.",
        type: "TV",
        episodes: 25,
        status: "Finished Airing",
        score: 8.55,
        season: "spring",
        year: 2013,
        imageUrl: "https://cdn.myanimelist.net/images/anime/10/47347l.jpg",
        studio: "Wit Studio",
        genres: pickGenres(["1", "8", "10", "41"]),
        createdAt: "2026-12-15T08:15:00.000Z",
        updatedAt: "2026-12-15T08:15:00.000Z",
    },
    {
        id: "anime-5",
        malId: 52299,
        title: "Ore dake Level Up na Ken",
        titleEnglish: "Solo Leveling",
        synopsis:
            "Hunter terlemah di dunia, Sung Jinwoo, mendapatkan sistem misterius yang memungkinkannya naik level tanpa batas setelah selamat dari dungeon mematikan.",
        type: "TV",
        episodes: 12,
        status: "Currently Airing",
        score: 8.27,
        season: "winter",
        year: 2024,
        imageUrl: "https://cdn.myanimelist.net/images/anime/1101/140560l.jpg",
        studio: "A-1 Pictures",
        genres: pickGenres(["1", "2", "10"]),
        createdAt: "2026-12-15T08:20:00.000Z",
        updatedAt: "2026-12-15T08:20:00.000Z",
    },
    {
        id: "anime-6",
        malId: 50265,
        title: "Spy x Family",
        titleEnglish: "SPY x FAMILY",
        synopsis:
            "Seorang mata-mata ulung harus membentuk keluarga palsu demi menjalankan misi rahasia, tanpa mengetahui bahwa istrinya adalah pembunuh bayaran dan anaknya seorang telepati.",
        type: "TV",
        episodes: 12,
        status: "Finished Airing",
        score: 8.5,
        season: "spring",
        year: 2022,
        imageUrl: "https://cdn.myanimelist.net/images/anime/1441/122795l.jpg",
        studio: "Wit Studio",
        genres: pickGenres(["1", "4", "36"]),
        createdAt: "2026-12-15T08:25:00.000Z",
        updatedAt: "2026-12-15T08:25:00.000Z",
    },
    {
        id: "anime-7",
        malId: 40748,
        title: "Jujutsu Kaisen",
        titleEnglish: "Jujutsu Kaisen",
        synopsis:
            "Yuji Itadori menelan jari kutukan legendaris untuk menyelamatkan teman-temannya dan bergabung dengan sekolah penyihir Jujutsu.",
        type: "TV",
        episodes: 24,
        status: "Finished Airing",
        score: 8.6,
        season: "fall",
        year: 2020,
        imageUrl: "https://cdn.myanimelist.net/images/anime/1171/109222l.jpg",
        studio: "MAPPA",
        genres: pickGenres(["1", "10", "37"]),
        createdAt: "2026-12-15T08:30:00.000Z",
        updatedAt: "2026-12-15T08:30:00.000Z",
    },
    {
        id: "anime-8",
        malId: 32281,
        title: "Kimi no Na wa.",
        titleEnglish: "Your Name.",
        synopsis:
            "Dua remaja yang tidak saling mengenal tiba-tiba bertukar tubuh secara misterius dan berusaha bertemu melintasi ruang dan waktu.",
        type: "Movie",
        episodes: 1,
        status: "Finished Airing",
        score: 8.83,
        season: "summer",
        year: 2016,
        imageUrl: "https://cdn.myanimelist.net/images/anime/5/87048l.jpg",
        studio: "CoMix Wave Films",
        genres: pickGenres(["8", "22", "37"]),
        createdAt: "2026-12-15T08:35:00.000Z",
        updatedAt: "2026-12-15T08:35:00.000Z",
    },
];

interface AdminStoreState {
    animes: AdminAnime[];
    genres: AdminGenre[];
    nextNumericId: number;
}

const globalForStore = globalThis as unknown as {
    __animoraAdminStore?: AdminStoreState;
};

function getStore(): AdminStoreState {
    if (!globalForStore.__animoraAdminStore) {
        globalForStore.__animoraAdminStore = {
            animes: INITIAL_ANIMES.map((a) => ({ ...a, genres: [...a.genres] })),
            genres: [...INITIAL_GENRES],
            nextNumericId: INITIAL_ANIMES.length + 1,
        };
    }
    return globalForStore.__animoraAdminStore;
}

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
        const store = getStore();
        const validGenreIds = new Set(store.genres.map((g) => g.id));
        if (!Array.isArray(body.genreIds) || body.genreIds.length === 0) {
            errors.genreIds = "Pilih minimal 1 genre.";
        } else {
            const cleaned = Array.from(
                new Set(
                    body.genreIds
                        .map((id) => String(id).trim())
                        .filter((id) => validGenreIds.has(id))
                )
            );
            if (cleaned.length === 0) {
                errors.genreIds = "Genre yang dipilih tidak ditemukan.";
            } else {
                data.genreIds = cleaned;
            }
        }
    }

    if (partial && Object.keys(data).length === 0 && Object.keys(errors).length === 0) {
        errors.body = "Minimal satu field harus dikirim untuk diperbarui.";
    }

    if (Object.keys(errors).length > 0) {
        return { valid: false, errors };
    }

    return { valid: true, data };
}

export function listAdminAnimes(params: {
    q?: string;
    genre?: string;
    status?: string;
    page?: number;
    limit?: number;
} = {}) {
    const store = getStore();
    const q = params.q?.trim().toLowerCase() ?? "";
    const genre = params.genre?.trim() ?? "";
    const status = params.status?.trim() ?? "";
    const page = Math.max(1, params.page ?? 1);
    const limit = Math.min(50, Math.max(1, params.limit ?? 20));

    let filtered = [...store.animes].sort(
        (a, b) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );

    if (q) {
        filtered = filtered.filter(
            (item) =>
                item.title.toLowerCase().includes(q) ||
                (item.titleEnglish?.toLowerCase().includes(q) ?? false) ||
                (item.studio?.toLowerCase().includes(q) ?? false)
        );
    }

    if (genre && genre !== "all") {
        filtered = filtered.filter((item) =>
            item.genres.some((g) => g.id === genre || g.slug === genre)
        );
    }

    if (status && status !== "all") {
        filtered = filtered.filter((item) => item.status === status);
    }

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * limit;
    const data = filtered.slice(start, start + limit);

    return {
        data,
        meta: {
            total,
            page: safePage,
            limit,
            totalPages,
        },
    };
}

export function getAdminAnimeById(id: string): AdminAnime | null {
    const store = getStore();
    return store.animes.find((item) => item.id === id) ?? null;
}

export function createAdminAnime(input: AdminAnimeInput): AdminAnime {
    const store = getStore();
    const duplicate = store.animes.find(
        (item) => item.title.toLowerCase() === input.title.trim().toLowerCase()
    );
    if (duplicate) {
        throw new StoreError(
            `Anime dengan judul "${input.title}" sudah terdaftar.`,
            409,
            { title: "Judul anime sudah ada di database." }
        );
    }

    const genres = store.genres.filter((g) => input.genreIds.includes(g.id));
    const timestamp = nowIso();
    const created: AdminAnime = {
        id: `anime-${store.nextNumericId++}`,
        malId: input.malId ?? null,
        title: input.title,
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
        genres,
        createdAt: timestamp,
        updatedAt: timestamp,
    };

    store.animes.unshift(created);
    return created;
}

export function updateAdminAnime(
    id: string,
    patch: Partial<AdminAnimeInput>
): AdminAnime {
    const store = getStore();
    const idx = store.animes.findIndex((item) => item.id === id);
    if (idx === -1) {
        throw new StoreError(`Anime dengan ID "${id}" tidak ditemukan.`, 404);
    }

    if (patch.title) {
        const duplicate = store.animes.find(
            (item) =>
                item.id !== id &&
                item.title.toLowerCase() === patch.title!.trim().toLowerCase()
        );
        if (duplicate) {
            throw new StoreError(
                `Anime dengan judul "${patch.title}" sudah terdaftar.`,
                409,
                { title: "Judul anime sudah digunakan entri lain." }
            );
        }
    }

    const current = store.animes[idx];
    const nextGenres = patch.genreIds
        ? store.genres.filter((g) => patch.genreIds!.includes(g.id))
        : current.genres;

    const updated: AdminAnime = {
        ...current,
        title: patch.title ?? current.title,
        titleEnglish:
            "titleEnglish" in patch
                ? (patch.titleEnglish ?? null)
                : current.titleEnglish,
        synopsis: patch.synopsis ?? current.synopsis,
        type: patch.type ?? current.type,
        episodes:
            "episodes" in patch ? (patch.episodes ?? null) : current.episodes,
        status: patch.status ?? current.status,
        score: "score" in patch ? (patch.score ?? null) : current.score,
        season: "season" in patch ? (patch.season ?? null) : current.season,
        year: "year" in patch ? (patch.year ?? null) : current.year,
        imageUrl: patch.imageUrl ?? current.imageUrl,
        studio: "studio" in patch ? (patch.studio ?? null) : current.studio,
        malId: "malId" in patch ? (patch.malId ?? null) : current.malId,
        genres: nextGenres,
        updatedAt: nowIso(),
    };

    store.animes[idx] = updated;
    return updated;
}

export function deleteAdminAnime(id: string): { id: string; title: string } {
    const store = getStore();
    const idx = store.animes.findIndex((item) => item.id === id);
    if (idx === -1) {
        throw new StoreError(`Anime dengan ID "${id}" tidak ditemukan.`, 404);
    }

    const [removed] = store.animes.splice(idx, 1);
    return { id: removed.id, title: removed.title };
}

export function listAdminGenres(): AdminGenreWithCount[] {
    const store = getStore();
    return store.genres.map((genre) => ({
        ...genre,
        animeCount: store.animes.filter((anime) =>
            anime.genres.some((g) => g.id === genre.id)
        ).length,
    }));
}

export function getAdminDashboardStats(): AdminDashboardStats {
    const store = getStore();
    const genresWithCount = listAdminGenres().sort(
        (a, b) => b.animeCount - a.animeCount
    );

    const scoredAnimes = store.animes.filter(
        (a): a is AdminAnime & { score: number } => typeof a.score === "number"
    );
    const averageScore =
        scoredAnimes.length > 0
            ? Math.round(
                  (scoredAnimes.reduce((acc, cur) => acc + cur.score, 0) /
                      scoredAnimes.length) *
                      100
              ) / 100
            : null;

    const airingCount = store.animes.filter(
        (a) => a.status === "Currently Airing"
    ).length;

    const recentAnimes = [...store.animes]
        .sort(
            (a, b) =>
                new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        )
        .slice(0, 5);

    return {
        totalAnime: store.animes.length,
        totalGenres: store.genres.length,
        airingCount,
        averageScore,
        genreDistribution: genresWithCount.map((g) => ({
            id: g.id,
            name: g.name,
            count: g.animeCount,
        })),
        recentAnimes,
    };
}
