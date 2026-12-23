export type AnimeType = "TV" | "Movie" | "OVA" | "ONA" | "Special";

export type AnimeStatus =
    | "Currently Airing"
    | "Finished Airing"
    | "Not yet aired";

export type AnimeSeason = "winter" | "spring" | "summer" | "fall";

export interface AdminGenre {
    id: string;
    name: string;
    slug: string;
}

export interface AdminGenreWithCount extends AdminGenre {
    animeCount: number;
}

export interface AdminAnime {
    id: string;
    malId: number | null;
    title: string;
    titleEnglish: string | null;
    synopsis: string;
    type: AnimeType;
    episodes: number | null;
    status: AnimeStatus;
    score: number | null;
    season: AnimeSeason | null;
    year: number | null;
    imageUrl: string;
    studio: string | null;
    genres: AdminGenre[];
    createdAt: string;
    updatedAt: string;
}

export interface AdminAnimeInput {
    title: string;
    titleEnglish?: string | null;
    synopsis: string;
    type: AnimeType;
    episodes?: number | null;
    status: AnimeStatus;
    score?: number | null;
    season?: AnimeSeason | null;
    year?: number | null;
    imageUrl: string;
    studio?: string | null;
    genreIds: string[];
    malId?: number | null;
}

export interface AdminDashboardStats {
    totalAnime: number;
    totalGenres: number;
    airingCount: number;
    averageScore: number | null;
    genreDistribution: Array<{
        id: string;
        name: string;
        count: number;
    }>;
    recentAnimes: AdminAnime[];
}
