export interface GenreOption {
    id: string;
    label: string;
}

export const POPULAR_GENRES: GenreOption[] = [
    { id: "all", label: "All" },
    { id: "1", label: "Action" },
    { id: "2", label: "Adventure" },
    { id: "4", label: "Comedy" },
    { id: "8", label: "Drama" },
    { id: "10", label: "Fantasy" },
    { id: "7", label: "Mystery" },
    { id: "22", label: "Romance" },
    { id: "24", label: "Sci-Fi" },
    { id: "36", label: "Slice of Life" },
    { id: "37", label: "Supernatural" },
    { id: "41", label: "Thriller" },
];

export const GENRE_ID_TO_NAME: Record<string, string> = POPULAR_GENRES.reduce<
    Record<string, string>
>((acc, genre) => {
    if (genre.id !== "all") {
        acc[genre.id] = genre.label;
    }
    return acc;
}, {});

export const GENRE_NAME_TO_ID: Record<string, number> = POPULAR_GENRES.reduce<
    Record<string, number>
>((acc, genre) => {
    if (genre.id !== "all") {
        acc[genre.label.toLowerCase()] = Number(genre.id);
    }
    return acc;
}, {});

export const ANIME_SORT_OPTIONS = [
    { value: "popularity", label: "Terpopuler" },
    { value: "score", label: "Skor Tertinggi" },
    { value: "trending", label: "Sedang Trending" },
    { value: "year", label: "Terbaru" },
] as const;

export const ANIME_TYPE_OPTIONS = [
    { value: "all", label: "Semua Tipe" },
    { value: "TV", label: "TV" },
    { value: "Movie", label: "Movie" },
    { value: "OVA", label: "OVA" },
    { value: "ONA", label: "ONA" },
    { value: "Special", label: "Special" },
] as const;

export const ANIME_STATUS_OPTIONS = [
    { value: "all", label: "Semua Status" },
    { value: "RELEASING", label: "Sedang Tayang" },
    { value: "FINISHED", label: "Selesai" },
    { value: "NOT_YET_RELEASED", label: "Belum Tayang" },
] as const;