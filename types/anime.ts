export interface JikanImage {
    image_url: string;
    small_image_url: string;
    large_image_url: string;
}

export interface JikanGenre {
    mal_id: number;
    type?: string;
    name: string;
    url?: string;
}

export interface JikanStudio {
    mal_id: number;
    name: string;
}

export interface JikanTrailer {
    youtube_id: string | null;
    url: string | null;
    embed_url: string | null;
}

export interface Anime {
    mal_id: number;
    url: string;
    title: string;
    title_english: string | null;
    title_japanese: string | null;
    images: {
        jpg: JikanImage;
        webp: JikanImage;
    };
    trailer: JikanTrailer;
    type: string | null;
    source: string | null;
    episodes: number | null;
    status: string | null;
    duration: string | null;
    rating: string | null;
    score: number | null;
    scored_by: number | null;
    rank: number | null;
    popularity: number | null;
    synopsis: string | null;
    season: string | null;
    year: number | null;
    banner_image?: string | null;
    genres: JikanGenre[];
    studios: JikanStudio[];
}

export type CatalogSortOption = "popularity" | "score" | "trending" | "year";

export interface CatalogListResponse<T> extends JikanListResponse<T> {
    source?: "anilist" | "fallback";
    message?: string;
}

export interface CatalogDetailResponse<T> extends JikanDetailResponse<T> {
    source?: "anilist" | "fallback";
    message?: string;
}

export interface JikanPagination {
    last_visible_page: number;
    has_next_page: boolean;
    current_page: number;
    items: {
        count: number;
        total: number;
        per_page: number;
    };
}

export interface JikanListResponse<T> {
    data: T[];
    pagination?: JikanPagination;
}

export interface JikanDetailResponse<T> {
    data: T;
}