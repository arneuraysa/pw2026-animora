import { cache } from "react";
import type {
    Anime,
    CatalogDetailResponse,
    CatalogListResponse,
    CatalogSortOption,
    JikanGenre,
    JikanListResponse,
} from "@/types/anime";
import { GENRE_ID_TO_NAME, GENRE_NAME_TO_ID, POPULAR_GENRES } from "@/lib/constants";
import { getFallbackAnimeById, queryFallbackAnime } from "@/lib/fallback-anime";

const ANILIST_API_URL = "https://graphql.anilist.co";
const REQUEST_TIMEOUT_MS = 7000;

interface AniListMedia {
    id: number;
    idMal: number | null;
    siteUrl: string | null;
    title: {
        romaji: string | null;
        english: string | null;
        native: string | null;
    };
    coverImage: {
        extraLarge: string | null;
        large: string | null;
        medium: string | null;
    } | null;
    bannerImage: string | null;
    trailer: {
        id: string | null;
        site: string | null;
    } | null;
    format: string | null;
    source: string | null;
    episodes: number | null;
    status: string | null;
    duration: number | null;
    isAdult: boolean | null;
    averageScore: number | null;
    popularity: number | null;
    favourites: number | null;
    description: string | null;
    season: string | null;
    seasonYear: number | null;
    startDate: { year: number | null } | null;
    genres: string[];
    studios: {
        nodes: Array<{ id: number; name: string }>;
    } | null;
}

interface AniListPageInfo {
    total: number | null;
    perPage: number | null;
    currentPage: number | null;
    lastPage: number | null;
    hasNextPage: boolean | null;
}

interface AniListListPayload {
    data?: {
        Page?: {
            pageInfo: AniListPageInfo;
            media: AniListMedia[];
        };
    };
    errors?: Array<{ message: string }>;
}

interface AniListDetailPayload {
    data?: {
        Media?: AniListMedia | null;
    };
    errors?: Array<{ message: string }>;
}

const MEDIA_FIELDS = `
  id
  idMal
  siteUrl
  title {
    romaji
    english
    native
  }
  coverImage {
    extraLarge
    large
    medium
  }
  bannerImage
  trailer {
    id
    site
  }
  format
  source
  episodes
  status
  duration
  isAdult
  averageScore
  popularity
  favourites
  description(asHtml: false)
  season
  seasonYear
  startDate {
    year
  }
  genres
  studios(isMain: true) {
    nodes {
      id
      name
    }
  }
`;

function stripHtml(text: string | null): string | null {
    if (!text) return null;
    return text
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<\/?[^>]+(>|$)/g, "")
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/&#039;/g, "'")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
}

function mapFormat(format: string | null): string | null {
    if (!format) return null;
    const map: Record<string, string> = {
        TV: "TV",
        TV_SHORT: "TV",
        MOVIE: "Movie",
        OVA: "OVA",
        ONA: "ONA",
        SPECIAL: "Special",
        MUSIC: "Music",
    };
    return map[format] ?? format;
}

function mapTypeToAniListFormat(type?: string): string | undefined {
    if (!type || type === "all") return undefined;
    const map: Record<string, string> = {
        TV: "TV",
        Movie: "MOVIE",
        OVA: "OVA",
        ONA: "ONA",
        Special: "SPECIAL",
    };
    return map[type];
}

function mapStatus(status: string | null): string | null {
    if (!status) return null;
    const map: Record<string, string> = {
        RELEASING: "Currently Airing",
        FINISHED: "Finished Airing",
        NOT_YET_RELEASED: "Not yet aired",
        CANCELLED: "Cancelled",
        HIATUS: "Hiatus",
    };
    return map[status] ?? status;
}

function mapSort(sort?: CatalogSortOption, hasQuery?: boolean): string[] {
    if (hasQuery && (!sort || sort === "popularity")) {
        return ["SEARCH_MATCH", "POPULARITY_DESC"];
    }
    switch (sort) {
        case "score":
            return ["SCORE_DESC"];
        case "trending":
            return ["TRENDING_DESC", "POPULARITY_DESC"];
        case "year":
            return ["START_DATE_DESC", "POPULARITY_DESC"];
        case "popularity":
        default:
            return ["POPULARITY_DESC"];
    }
}

function resolveGenreName(genre?: string): string | undefined {
    if (!genre || genre === "all") return undefined;
    const trimmed = genre.trim();
    if (!trimmed) return undefined;
    return GENRE_ID_TO_NAME[trimmed] ?? trimmed;
}

function mapGenreToObject(name: string, index: number): JikanGenre {
    const mappedId = GENRE_NAME_TO_ID[name.toLowerCase()];
    return {
        mal_id: mappedId ?? 100 + index,
        name,
    };
}

function mapAniListToAnime(media: AniListMedia): Anime {
    const large =
        media.coverImage?.extraLarge ||
        media.coverImage?.large ||
        media.coverImage?.medium ||
        "";
    const regular = media.coverImage?.large || large;
    const small = media.coverImage?.medium || regular;

    const malId = media.idMal ?? media.id;
    const trailerId =
        media.trailer?.site?.toLowerCase() === "youtube" ? media.trailer.id : null;

    return {
        mal_id: malId,
        url: media.idMal
            ? `https://myanimelist.net/anime/${media.idMal}`
            : (media.siteUrl ?? `https://anilist.co/anime/${media.id}`),
        title: media.title.romaji || media.title.english || "Tanpa Judul",
        title_english: media.title.english || media.title.romaji || null,
        title_japanese: media.title.native || null,
        images: {
            jpg: {
                image_url: regular,
                small_image_url: small,
                large_image_url: large,
            },
            webp: {
                image_url: regular,
                small_image_url: small,
                large_image_url: large,
            },
        },
        banner_image: media.bannerImage || large || null,
        trailer: {
            youtube_id: trailerId,
            url: trailerId ? `https://www.youtube.com/watch?v=${trailerId}` : null,
            embed_url: trailerId ? `https://www.youtube.com/embed/${trailerId}` : null,
        },
        type: mapFormat(media.format),
        source: media.source
            ? media.source.replace(/_/g, " ").toLowerCase().replace(/^\w/, (c) => c.toUpperCase())
            : null,
        episodes: media.episodes ?? null,
        status: mapStatus(media.status),
        duration: media.duration ? `${media.duration} min per ep` : null,
        rating: media.isAdult ? "R18+" : "PG-13",
        score: media.averageScore ? Number((media.averageScore / 10).toFixed(2)) : null,
        scored_by: media.popularity ?? media.favourites ?? null,
        rank: null,
        popularity: media.popularity ?? null,
        synopsis: stripHtml(media.description),
        season: media.season ? media.season.toLowerCase() : null,
        year: media.seasonYear ?? media.startDate?.year ?? null,
        genres: (media.genres ?? []).map(mapGenreToObject),
        studios: (media.studios?.nodes ?? []).map((studio) => ({
            mal_id: studio.id,
            name: studio.name,
        })),
    };
}

async function anilistRequest<T>(
    query: string,
    variables: Record<string, unknown>,
    revalidate = 600
): Promise<T> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
        const res = await fetch(ANILIST_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify({ query, variables }),
            signal: controller.signal,
            next: { revalidate },
        });

        if (!res.ok) {
            throw new Error(`AniList API merespons status ${res.status}`);
        }

        return (await res.json()) as T;
    } finally {
        clearTimeout(timeout);
    }
}

export interface AnimeCatalogParams {
    q?: string;
    genre?: string;
    sort?: CatalogSortOption;
    type?: string;
    status?: string;
    page?: number;
    limit?: number;
}

export async function fetchAnimeCatalog(
    params: AnimeCatalogParams = {}
): Promise<CatalogListResponse<Anime>> {
    const page = Math.max(1, params.page ?? 1);
    const limit = Math.min(50, Math.max(1, params.limit ?? 20));
    const search = params.q?.trim() || undefined;
    const genreName = resolveGenreName(params.genre);
    const format = mapTypeToAniListFormat(params.type);
    const status =
        params.status && params.status !== "all" ? params.status : undefined;
    const sort = mapSort(params.sort, Boolean(search));

    const query = `
      query (
        $page: Int
        $perPage: Int
        $search: String
        $genre: String
        $format: MediaFormat
        $status: MediaStatus
        $sort: [MediaSort]
      ) {
        Page(page: $page, perPage: $perPage) {
          pageInfo {
            total
            perPage
            currentPage
            lastPage
            hasNextPage
          }
          media(
            type: ANIME
            isAdult: false
            search: $search
            genre: $genre
            format: $format
            status: $status
            sort: $sort
          ) {
            ${MEDIA_FIELDS}
          }
        }
      }
    `;

    try {
        const payload = await anilistRequest<AniListListPayload>(
            query,
            {
                page,
                perPage: limit,
                search,
                genre: genreName,
                format,
                status,
                sort,
            },
            search ? 180 : 600
        );

        const pageData = payload.data?.Page;
        if (payload.errors?.length || !pageData) {
            throw new Error(payload.errors?.[0]?.message || "Respons AniList tidak valid");
        }

        const mapped = pageData.media.map(mapAniListToAnime);
        const info = pageData.pageInfo;

        return {
            data: mapped,
            pagination: {
                last_visible_page: Math.max(1, info.lastPage ?? 1),
                has_next_page: Boolean(info.hasNextPage),
                current_page: info.currentPage ?? page,
                items: {
                    count: mapped.length,
                    total: info.total ?? mapped.length,
                    per_page: info.perPage ?? limit,
                },
            },
            source: "anilist",
        };
    } catch {
        const fallback = queryFallbackAnime({
            q: params.q,
            genre: params.genre,
            sort: params.sort,
            type: params.type,
            status: params.status,
            page,
            limit,
        });
        return {
            ...fallback,
            source: "fallback",
            message:
                "Menampilkan katalog cadangan karena server API anime sedang tidak dapat dijangkau.",
        };
    }
}

export async function fetchFeaturedAnime(
    limit = 3
): Promise<CatalogListResponse<Anime>> {
    return fetchAnimeCatalog({
        status: "RELEASING",
        sort: "trending",
        page: 1,
        limit,
    });
}

export async function fetchTrendingAnime(
    limit = 5
): Promise<CatalogListResponse<Anime>> {
    return fetchAnimeCatalog({
        sort: "trending",
        page: 1,
        limit,
    });
}

export async function fetchSeasonalAnime(
    limit = 5,
    genre?: string
): Promise<CatalogListResponse<Anime>> {
    return fetchAnimeCatalog({
        status: "RELEASING",
        sort: "popularity",
        genre,
        page: 1,
        limit,
    });
}

export const fetchAnimeDetailById = cache(async function fetchAnimeDetailById(
    id: string | number
): Promise<CatalogDetailResponse<Anime> | null> {
    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
        return null;
    }

    const byMalQuery = `
      query ($idMal: Int) {
        Media(idMal: $idMal, type: ANIME) {
          ${MEDIA_FIELDS}
        }
      }
    `;

    const byIdQuery = `
      query ($id: Int) {
        Media(id: $id, type: ANIME) {
          ${MEDIA_FIELDS}
        }
      }
    `;

    try {
        const malPayload = await anilistRequest<AniListDetailPayload>(
            byMalQuery,
            { idMal: numericId },
            600
        );
        if (malPayload.data?.Media) {
            return {
                data: mapAniListToAnime(malPayload.data.Media),
                source: "anilist",
            };
        }

        const idPayload = await anilistRequest<AniListDetailPayload>(
            byIdQuery,
            { id: numericId },
            600
        );
        if (idPayload.data?.Media) {
            return {
                data: mapAniListToAnime(idPayload.data.Media),
                source: "anilist",
            };
        }

        const fallback = getFallbackAnimeById(numericId);
        if (fallback) {
            return {
                data: fallback,
                source: "fallback",
                message: "Menampilkan detail dari katalog cadangan.",
            };
        }

        return null;
    } catch {
        const fallback = getFallbackAnimeById(numericId);
        if (fallback) {
            return {
                data: fallback,
                source: "fallback",
                message:
                    "Menampilkan detail dari katalog cadangan karena API anime sedang tidak dapat dijangkau.",
            };
        }
        throw new Error("Gagal mengambil detail anime dari server API.");
    }
});

export async function getFeaturedAnime(limit = 3): Promise<Anime[]> {
    const res = await fetchFeaturedAnime(limit);
    return res.data;
}

export async function getTrendingAnime(limit = 5): Promise<Anime[]> {
    const res = await fetchTrendingAnime(limit);
    return res.data;
}

export async function getSeasonalAnime(limit = 10): Promise<Anime[]> {
    const res = await fetchSeasonalAnime(limit);
    return res.data;
}

export async function getAnimeList(
    params: AnimeCatalogParams
): Promise<JikanListResponse<Anime>> {
    return fetchAnimeCatalog(params);
}

export async function getAnimeById(id: string | number): Promise<Anime | null> {
    const res = await fetchAnimeDetailById(id);
    return res ? res.data : null;
}

export async function getGenres(): Promise<JikanGenre[]> {
    return POPULAR_GENRES.filter((g) => g.id !== "all").map((g) => ({
        mal_id: Number(g.id),
        name: g.label,
    }));
}
