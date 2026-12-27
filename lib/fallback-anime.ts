import type { Anime, CatalogSortOption, JikanListResponse } from "@/types/anime";
import { GENRE_ID_TO_NAME } from "@/lib/constants";

function makeImages(url: string) {
    const img = {
        image_url: url,
        small_image_url: url,
        large_image_url: url,
    };
    return { jpg: img, webp: img };
}

export const FALLBACK_ANIME_LIST: Anime[] = [
    {
        mal_id: 52991,
        url: "https://myanimelist.net/anime/52991",
        title: "Sousou no Frieren",
        title_english: "Frieren: Beyond Journey's End",
        title_japanese: "葬送のフリーレン",
        images: makeImages("https://cdn.myanimelist.net/images/anime/1015/138006l.jpg"),
        banner_image: "https://cdn.myanimelist.net/images/anime/1015/138006l.jpg",
        trailer: {
            youtube_id: "Iwr1aLEDpe4",
            url: "https://www.youtube.com/watch?v=Iwr1aLEDpe4",
            embed_url: "https://www.youtube.com/embed/Iwr1aLEDpe4",
        },
        type: "TV",
        source: "Manga",
        episodes: 28,
        status: "Finished Airing",
        duration: "24 min per ep",
        rating: "PG-13",
        score: 9.3,
        scored_by: 620000,
        rank: 1,
        popularity: 1,
        synopsis:
            "Setelah perjalanan sepuluh tahun mengalahkan Raja Iblis bersama kelompok pahlawannya, penyihir elf Frieren memulai perjalanan baru untuk memahami arti kehidupan, waktu, dan hubungan antarmanusia.",
        season: "fall",
        year: 2023,
        genres: [
            { mal_id: 2, name: "Adventure" },
            { mal_id: 8, name: "Drama" },
            { mal_id: 10, name: "Fantasy" },
        ],
        studios: [{ mal_id: 11, name: "Madhouse" }],
    },
    {
        mal_id: 5114,
        url: "https://myanimelist.net/anime/5114",
        title: "Fullmetal Alchemist: Brotherhood",
        title_english: "Fullmetal Alchemist: Brotherhood",
        title_japanese: "鋼の錬金術師 FULLMETAL ALCHEMIST",
        images: makeImages("https://cdn.myanimelist.net/images/anime/1208/94745l.jpg"),
        banner_image: "https://cdn.myanimelist.net/images/anime/1208/94745l.jpg",
        trailer: {
            youtube_id: "--IcmZkvL0Q",
            url: "https://www.youtube.com/watch?v=--IcmZkvL0Q",
            embed_url: "https://www.youtube.com/embed/--IcmZkvL0Q",
        },
        type: "TV",
        source: "Manga",
        episodes: 64,
        status: "Finished Airing",
        duration: "24 min per ep",
        rating: "R - 17+",
        score: 9.1,
        scored_by: 2100000,
        rank: 2,
        popularity: 2,
        synopsis:
            "Dua bersaudara alkemis, Edward dan Alphonse Elric, mencari Batu Bertuah untuk mengembalikan tubuh mereka yang hilang akibat eksperimen alkimia terlarang.",
        season: "spring",
        year: 2009,
        genres: [
            { mal_id: 1, name: "Action" },
            { mal_id: 2, name: "Adventure" },
            { mal_id: 8, name: "Drama" },
            { mal_id: 10, name: "Fantasy" },
        ],
        studios: [{ mal_id: 4, name: "Bones" }],
    },
    {
        mal_id: 52299,
        url: "https://myanimelist.net/anime/52299",
        title: "Ore dake Level Up na Ken",
        title_english: "Solo Leveling",
        title_japanese: "俺だけレベルアップな件",
        images: makeImages("https://cdn.myanimelist.net/images/anime/1101/140560l.jpg"),
        banner_image: "https://cdn.myanimelist.net/images/anime/1101/140560l.jpg",
        trailer: {
            youtube_id: "I6JIwjWOhnQ",
            url: "https://www.youtube.com/watch?v=I6JIwjWOhnQ",
            embed_url: "https://www.youtube.com/embed/I6JIwjWOhnQ",
        },
        type: "TV",
        source: "Web manga",
        episodes: 12,
        status: "Currently Airing",
        duration: "24 min per ep",
        rating: "R - 17+",
        score: 8.27,
        scored_by: 540000,
        rank: 29,
        popularity: 3,
        synopsis:
            "Hunter terlemah di dunia, Sung Jinwoo, mendapatkan sistem misterius yang memungkinkannya naik level tanpa batas setelah selamat dari dungeon mematikan.",
        season: "winter",
        year: 2024,
        genres: [
            { mal_id: 1, name: "Action" },
            { mal_id: 2, name: "Adventure" },
            { mal_id: 10, name: "Fantasy" },
        ],
        studios: [{ mal_id: 56, name: "A-1 Pictures" }],
    },
    {
        mal_id: 9253,
        url: "https://myanimelist.net/anime/9253",
        title: "Steins;Gate",
        title_english: "Steins;Gate",
        title_japanese: "STEINS;GATE",
        images: makeImages("https://cdn.myanimelist.net/images/anime/1935/127974l.jpg"),
        banner_image: "https://cdn.myanimelist.net/images/anime/1935/127974l.jpg",
        trailer: {
            youtube_id: "27OZc-ku6is",
            url: "https://www.youtube.com/watch?v=27OZc-ku6is",
            embed_url: "https://www.youtube.com/embed/27OZc-ku6is",
        },
        type: "TV",
        source: "Visual novel",
        episodes: 24,
        status: "Finished Airing",
        duration: "24 min per ep",
        rating: "PG-13",
        score: 9.07,
        scored_by: 1450000,
        rank: 3,
        popularity: 4,
        synopsis:
            "Ilmuwan eksentrik Rintaro Okabe tanpa sengaja menemukan cara mengirim pesan ke masa lalu melalui microwave modifikasi, yang memicu konspirasi besar lintas garis waktu.",
        season: "spring",
        year: 2011,
        genres: [
            { mal_id: 8, name: "Drama" },
            { mal_id: 24, name: "Sci-Fi" },
            { mal_id: 41, name: "Thriller" },
        ],
        studios: [{ mal_id: 314, name: "White Fox" }],
    },
    {
        mal_id: 16498,
        url: "https://myanimelist.net/anime/16498",
        title: "Shingeki no Kyojin",
        title_english: "Attack on Titan",
        title_japanese: "進撃の巨人",
        images: makeImages("https://cdn.myanimelist.net/images/anime/10/47347l.jpg"),
        banner_image: "https://cdn.myanimelist.net/images/anime/10/47347l.jpg",
        trailer: {
            youtube_id: "LHtdKWJdif4",
            url: "https://www.youtube.com/watch?v=LHtdKWJdif4",
            embed_url: "https://www.youtube.com/embed/LHtdKWJdif4",
        },
        type: "TV",
        source: "Manga",
        episodes: 25,
        status: "Finished Airing",
        duration: "24 min per ep",
        rating: "R - 17+",
        score: 8.55,
        scored_by: 2800000,
        rank: 15,
        popularity: 5,
        synopsis:
            "Umat manusia bertahan hidup di balik tembok raksasa untuk melindungi diri dari serangan Titan pemakan manusia yang muncul kembali secara tiba-tiba.",
        season: "spring",
        year: 2013,
        genres: [
            { mal_id: 1, name: "Action" },
            { mal_id: 8, name: "Drama" },
            { mal_id: 41, name: "Thriller" },
        ],
        studios: [{ mal_id: 858, name: "Wit Studio" }],
    },
    {
        mal_id: 40748,
        url: "https://myanimelist.net/anime/40748",
        title: "Jujutsu Kaisen",
        title_english: "Jujutsu Kaisen",
        title_japanese: "呪術廻戦",
        images: makeImages("https://cdn.myanimelist.net/images/anime/1171/109222l.jpg"),
        banner_image: "https://cdn.myanimelist.net/images/anime/1171/109222l.jpg",
        trailer: {
            youtube_id: "4A_X-Dvl0ws",
            url: "https://www.youtube.com/watch?v=4A_X-Dvl0ws",
            embed_url: "https://www.youtube.com/embed/4A_X-Dvl0ws",
        },
        type: "TV",
        source: "Manga",
        episodes: 24,
        status: "Finished Airing",
        duration: "23 min per ep",
        rating: "R - 17+",
        score: 8.6,
        scored_by: 1700000,
        rank: 12,
        popularity: 6,
        synopsis:
            "Yuji Itadori menelan jari kutukan legendaris untuk menyelamatkan teman-temannya dan bergabung dengan sekolah penyihir Jujutsu demi melawan kutukan berbahaya.",
        season: "fall",
        year: 2020,
        genres: [
            { mal_id: 1, name: "Action" },
            { mal_id: 10, name: "Fantasy" },
            { mal_id: 37, name: "Supernatural" },
        ],
        studios: [{ mal_id: 569, name: "MAPPA" }],
    },
    {
        mal_id: 50265,
        url: "https://myanimelist.net/anime/50265",
        title: "Spy x Family",
        title_english: "SPY x FAMILY",
        title_japanese: "SPY×FAMILY",
        images: makeImages("https://cdn.myanimelist.net/images/anime/1441/122795l.jpg"),
        banner_image: "https://cdn.myanimelist.net/images/anime/1441/122795l.jpg",
        trailer: {
            youtube_id: "ofXigq9aIpo",
            url: "https://www.youtube.com/watch?v=ofXigq9aIpo",
            embed_url: "https://www.youtube.com/embed/ofXigq9aIpo",
        },
        type: "TV",
        source: "Manga",
        episodes: 12,
        status: "Finished Airing",
        duration: "24 min per ep",
        rating: "PG-13",
        score: 8.5,
        scored_by: 1050000,
        rank: 18,
        popularity: 7,
        synopsis:
            "Seorang mata-mata ulung harus membentuk keluarga palsu demi menjalankan misi rahasia, tanpa mengetahui bahwa istrinya adalah pembunuh bayaran dan anaknya seorang telepati.",
        season: "spring",
        year: 2022,
        genres: [
            { mal_id: 1, name: "Action" },
            { mal_id: 4, name: "Comedy" },
            { mal_id: 36, name: "Slice of Life" },
        ],
        studios: [{ mal_id: 858, name: "Wit Studio" }],
    },
    {
        mal_id: 32281,
        url: "https://myanimelist.net/anime/32281",
        title: "Kimi no Na wa.",
        title_english: "Your Name.",
        title_japanese: "君の名は。",
        images: makeImages("https://cdn.myanimelist.net/images/anime/5/87048l.jpg"),
        banner_image: "https://cdn.myanimelist.net/images/anime/5/87048l.jpg",
        trailer: {
            youtube_id: "xU47nhruN-Q",
            url: "https://www.youtube.com/watch?v=xU47nhruN-Q",
            embed_url: "https://www.youtube.com/embed/xU47nhruN-Q",
        },
        type: "Movie",
        source: "Original",
        episodes: 1,
        status: "Finished Airing",
        duration: "1 hr 46 min",
        rating: "PG-13",
        score: 8.83,
        scored_by: 1900000,
        rank: 8,
        popularity: 8,
        synopsis:
            "Dua remaja yang tidak saling mengenal tiba-tiba bertukar tubuh secara misterius dan berusaha bertemu melintasi ruang dan waktu.",
        season: "summer",
        year: 2016,
        genres: [
            { mal_id: 8, name: "Drama" },
            { mal_id: 22, name: "Romance" },
            { mal_id: 37, name: "Supernatural" },
        ],
        studios: [{ mal_id: 291, name: "CoMix Wave Films" }],
    },
    {
        mal_id: 38000,
        url: "https://myanimelist.net/anime/38000",
        title: "Kimetsu no Yaiba",
        title_english: "Demon Slayer: Kimetsu no Yaiba",
        title_japanese: "鬼滅の刃",
        images: makeImages("https://cdn.myanimelist.net/images/anime/1286/99889l.jpg"),
        banner_image: "https://cdn.myanimelist.net/images/anime/1286/99889l.jpg",
        trailer: {
            youtube_id: "VQGCKyvzIM4",
            url: "https://www.youtube.com/watch?v=VQGCKyvzIM4",
            embed_url: "https://www.youtube.com/embed/VQGCKyvzIM4",
        },
        type: "TV",
        source: "Manga",
        episodes: 26,
        status: "Finished Airing",
        duration: "23 min per ep",
        rating: "R - 17+",
        score: 8.44,
        scored_by: 2150000,
        rank: 20,
        popularity: 9,
        synopsis:
            "Setelah keluarganya diserang iblis, Tanjiro bergabung dengan Korps Pembasmi Iblis demi menemukan obat bagi adiknya Nezuko yang berubah menjadi iblis.",
        season: "spring",
        year: 2019,
        genres: [
            { mal_id: 1, name: "Action" },
            { mal_id: 10, name: "Fantasy" },
            { mal_id: 37, name: "Supernatural" },
        ],
        studios: [{ mal_id: 43, name: "ufotable" }],
    },
    {
        mal_id: 1535,
        url: "https://myanimelist.net/anime/1535",
        title: "Death Note",
        title_english: "Death Note",
        title_japanese: "デスノート",
        images: makeImages("https://cdn.myanimelist.net/images/anime/1079/138100l.jpg"),
        banner_image: "https://cdn.myanimelist.net/images/anime/1079/138100l.jpg",
        trailer: {
            youtube_id: "NlJZ-YgAt-c",
            url: "https://www.youtube.com/watch?v=NlJZ-YgAt-c",
            embed_url: "https://www.youtube.com/embed/NlJZ-YgAt-c",
        },
        type: "TV",
        source: "Manga",
        episodes: 37,
        status: "Finished Airing",
        duration: "23 min per ep",
        rating: "R - 17+",
        score: 8.62,
        scored_by: 2700000,
        rank: 10,
        popularity: 10,
        synopsis:
            "Seorang pelajar jenius menemukan buku catatan supranatural yang dapat merenggut nyawa siapa pun yang namanya tertulis di dalamnya.",
        season: "fall",
        year: 2006,
        genres: [
            { mal_id: 7, name: "Mystery" },
            { mal_id: 37, name: "Supernatural" },
            { mal_id: 41, name: "Thriller" },
        ],
        studios: [{ mal_id: 11, name: "Madhouse" }],
    },
    {
        mal_id: 47917,
        url: "https://myanimelist.net/anime/47917",
        title: "Bocchi the Rock!",
        title_english: "Bocchi the Rock!",
        title_japanese: "ぼっち・ざ・ろっく！",
        images: makeImages("https://cdn.myanimelist.net/images/anime/1448/127956l.jpg"),
        banner_image: "https://cdn.myanimelist.net/images/anime/1448/127956l.jpg",
        trailer: {
            youtube_id: "dlSbEP4V-gI",
            url: "https://www.youtube.com/watch?v=dlSbEP4V-gI",
            embed_url: "https://www.youtube.com/embed/dlSbEP4V-gI",
        },
        type: "TV",
        source: "4-koma manga",
        episodes: 12,
        status: "Finished Airing",
        duration: "23 min per ep",
        rating: "PG-13",
        score: 8.75,
        scored_by: 420000,
        rank: 9,
        popularity: 11,
        synopsis:
            "Hitori Gotoh, siswi SMA yang sangat pemalu namun mahir bermain gitar, bergabung dengan band rock kecil dan perlahan belajar menghadapi rasa cemasnya.",
        season: "fall",
        year: 2022,
        genres: [
            { mal_id: 4, name: "Comedy" },
            { mal_id: 36, name: "Slice of Life" },
        ],
        studios: [{ mal_id: 1835, name: "CloverWorks" }],
    },
    {
        mal_id: 21,
        url: "https://myanimelist.net/anime/21",
        title: "One Piece",
        title_english: "One Piece",
        title_japanese: "ONE PIECE",
        images: makeImages("https://cdn.myanimelist.net/images/anime/1244/138851l.jpg"),
        banner_image: "https://cdn.myanimelist.net/images/anime/1244/138851l.jpg",
        trailer: {
            youtube_id: "MCb13lbVGE0",
            url: "https://www.youtube.com/watch?v=MCb13lbVGE0",
            embed_url: "https://www.youtube.com/embed/MCb13lbVGE0",
        },
        type: "TV",
        source: "Manga",
        episodes: null,
        status: "Currently Airing",
        duration: "24 min",
        rating: "PG-13",
        score: 8.72,
        scored_by: 1380000,
        rank: 11,
        popularity: 12,
        synopsis:
            "Monkey D. Luffy bersama kru bajak laut Topi Jerami mengarungi Grand Line demi menemukan harta karun legendaris One Piece dan menjadi Raja Bajak Laut.",
        season: "fall",
        year: 1999,
        genres: [
            { mal_id: 1, name: "Action" },
            { mal_id: 2, name: "Adventure" },
            { mal_id: 10, name: "Fantasy" },
        ],
        studios: [{ mal_id: 18, name: "Toei Animation" }],
    },
];

function matchStatus(animeStatus: string | null, filterStatus?: string): boolean {
    if (!filterStatus || filterStatus === "all") return true;
    const normalized = (animeStatus ?? "").toLowerCase();
    if (filterStatus === "RELEASING") return normalized.includes("currently");
    if (filterStatus === "FINISHED") return normalized.includes("finished");
    if (filterStatus === "NOT_YET_RELEASED") return normalized.includes("not yet");
    return true;
}

export function queryFallbackAnime(params: {
    q?: string;
    genre?: string;
    sort?: CatalogSortOption;
    type?: string;
    status?: string;
    page?: number;
    limit?: number;
}): JikanListResponse<Anime> {
    const q = params.q?.trim().toLowerCase() ?? "";
    const genreParam = params.genre?.trim() ?? "all";
    const genreName =
        genreParam !== "all"
            ? (GENRE_ID_TO_NAME[genreParam] ?? genreParam).toLowerCase()
            : "";
    const typeFilter = params.type?.trim() ?? "all";
    const statusFilter = params.status?.trim() ?? "all";
    const page = Math.max(1, params.page ?? 1);
    const limit = Math.min(50, Math.max(1, params.limit ?? 20));

    let items = FALLBACK_ANIME_LIST.filter((anime) => {
        if (q) {
            const matchTitle =
                anime.title.toLowerCase().includes(q) ||
                (anime.title_english?.toLowerCase().includes(q) ?? false) ||
                (anime.title_japanese?.toLowerCase().includes(q) ?? false) ||
                anime.studios.some((s) => s.name.toLowerCase().includes(q));
            if (!matchTitle) return false;
        }

        if (genreName) {
            const hasGenre = anime.genres.some(
                (g) => g.name.toLowerCase() === genreName
            );
            if (!hasGenre) return false;
        }

        if (typeFilter && typeFilter !== "all") {
            if ((anime.type ?? "").toLowerCase() !== typeFilter.toLowerCase()) {
                return false;
            }
        }

        if (!matchStatus(anime.status, statusFilter)) {
            return false;
        }

        return true;
    });

    const sort = params.sort ?? "popularity";
    items = [...items].sort((a, b) => {
        if (sort === "score") return (b.score ?? 0) - (a.score ?? 0);
        if (sort === "year") return (b.year ?? 0) - (a.year ?? 0);
        if (sort === "trending") return (a.rank ?? 999) - (b.rank ?? 999);
        return (a.popularity ?? 999) - (b.popularity ?? 999);
    });

    const total = items.length;
    const lastPage = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, lastPage);
    const start = (safePage - 1) * limit;
    const data = items.slice(start, start + limit);

    return {
        data,
        pagination: {
            last_visible_page: lastPage,
            has_next_page: safePage < lastPage,
            current_page: safePage,
            items: {
                count: data.length,
                total,
                per_page: limit,
            },
        },
    };
}

export function getFallbackAnimeById(id: string | number): Anime | null {
    const numericId = Number(id);
    if (!Number.isFinite(numericId)) return null;
    return FALLBACK_ANIME_LIST.find((item) => item.mal_id === numericId) ?? null;
}
