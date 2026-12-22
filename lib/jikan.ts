import type {
    Anime,
    JikanDetailResponse,
    JikanGenre,
    JikanListResponse,
} from "@/Types/anime";

const BASE_URL = "https://api.jikan.moe/v4";

async function jikanFetch<T>(endpoint: string): Promise<T> {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
        next: { revalidate: 3600 },
    });

    if (!res.ok) {
        throw new Error(`Gagal mengambil data dari Jikan API (${res.status})`);
    }

    return res.json() as Promise<T>;
}

export async function getFeaturedAnime(limit = 3): Promise<Anime[]> {
    const json = await jikanFetch<JikanListResponse<Anime>>(
        `/top/anime?filter=airing&limit=${limit}`
    );
    return json.data;
}

export async function getTrendingAnime(limit = 5): Promise<Anime[]> {
    const json = await jikanFetch<JikanListResponse<Anime>>(
        `/top/anime?filter=bypopularity&limit=${limit}`
    );
    return json.data;
}

export async function getSeasonalAnime(limit = 10): Promise<Anime[]> {
    const json = await jikanFetch<JikanListResponse<Anime>>(
        `/seasons/now?limit=${limit}`
    );
    return json.data;
}

export async function getAnimeList(params: {
    q?: string;
    genre?: string;
    page?: number;
    limit?: number;
}): Promise<JikanListResponse<Anime>> {
    const search = new URLSearchParams();

    if (params.q) search.set("q", params.q);
    if (params.genre && params.genre !== "all") search.set("genres", params.genre);
    search.set("page", String(params.page ?? 1));
    search.set("limit", String(params.limit ?? 20));
    if (!params.q) {
        search.set("order_by", "popularity");
        search.set("sort", "asc");
    }

    return jikanFetch<JikanListResponse<Anime>>(`/anime?${search.toString()}`);
}

export async function getAnimeById(id: string | number): Promise<Anime | null> {
    const res = await fetch(`${BASE_URL}/anime/${id}/full`, {
        next: { revalidate: 3600 },
    });

    if (res.status === 404) return null;
    if (!res.ok) {
        throw new Error(`Gagal mengambil detail anime (${res.status})`);
    }

    const json = (await res.json()) as JikanDetailResponse<Anime>;
    return json.data;
}

export async function getGenres(): Promise<JikanGenre[]> {
    const json = await jikanFetch<JikanListResponse<JikanGenre>>("/genres/anime");
    return json.data;
}