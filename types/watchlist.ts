export type WatchlistStatus =
    | "PLAN_TO_WATCH"
    | "WATCHING"
    | "COMPLETED"
    | "DROPPED";

export interface WatchlistGenre {
    id: string;
    name: string;
    slug: string;
}

export interface WatchlistAnimeSummary {
    id: string;
    malId: number | null;
    title: string;
    titleEnglish: string | null;
    synopsis: string;
    type: string;
    episodes: number | null;
    status: string;
    score: number | null;
    season: string | null;
    year: number | null;
    imageUrl: string;
    studio: string | null;
    genres: WatchlistGenre[];
}

export interface UserRatingItem {
    id: string;
    userId: string;
    animeId: string;
    score: number;
    review: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface WatchlistItem {
    id: string;
    userId: string;
    animeId: string;
    status: WatchlistStatus;
    progress: number;
    createdAt: string;
    updatedAt: string;
    anime: WatchlistAnimeSummary;
    userRating: UserRatingItem | null;
}

export interface WatchlistAnimeInput {
    animeId?: string;
    malId?: number | null;
    title?: string;
    titleEnglish?: string | null;
    synopsis?: string;
    type?: string;
    episodes?: number | null;
    animeStatus?: string;
    score?: number | null;
    season?: string | null;
    year?: number | null;
    imageUrl?: string;
    studio?: string | null;
    genres?: string[];
}

export interface RatingReviewEntry {
    id: string;
    userId: string;
    userName: string;
    score: number;
    review: string | null;
    updatedAt: string;
}

export interface AnimeRatingSummary {
    animeId: string | null;
    averageScore: number | null;
    totalRatings: number;
    userRating: UserRatingItem | null;
    reviews: RatingReviewEntry[];
}

