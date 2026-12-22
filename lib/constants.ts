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
    { id: "22", label: "Romance" },
    { id: "36", label: "Slice of Life" },
    { id: "37", label: "Supernatural" },
    { id: "41", label: "Thriller" },
];