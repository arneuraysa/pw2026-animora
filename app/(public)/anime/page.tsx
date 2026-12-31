import type { Metadata } from "next";
import type { CatalogSortOption } from "@/types/anime";
import {
    ANIME_SORT_OPTIONS,
    ANIME_STATUS_OPTIONS,
    ANIME_TYPE_OPTIONS,
    GENRE_ID_TO_NAME,
} from "@/lib/constants";
import { fetchAnimeCatalog } from "@/lib/jikan";
import AnimeCatalogClient from "@/components/anime/AnimeCatalogClient";

const VALID_SORTS = new Set<string>(ANIME_SORT_OPTIONS.map((opt) => opt.value));
const VALID_TYPES = new Set<string>(ANIME_TYPE_OPTIONS.map((opt) => opt.value));
const VALID_STATUSES = new Set<string>(
    ANIME_STATUS_OPTIONS.map((opt) => opt.value)
);

type RawSearchParams = Promise<{
    q?: string | string[];
    genre?: string | string[];
    sort?: string | string[];
    type?: string | string[];
    status?: string | string[];
    page?: string | string[];
}>;

interface AnimeCatalogPageProps {
    searchParams: RawSearchParams;
}

function firstParam(value: string | string[] | undefined): string | undefined {
    return Array.isArray(value) ? value[0] : value;
}

function parseCatalogParams(raw: Awaited<RawSearchParams>) {
    const query = (firstParam(raw.q) ?? "").trim();
    const genre = (firstParam(raw.genre) ?? "all").trim() || "all";

    const rawSort = firstParam(raw.sort) ?? "popularity";
    const sort: CatalogSortOption = VALID_SORTS.has(rawSort)
        ? (rawSort as CatalogSortOption)
        : "popularity";

    const rawType = firstParam(raw.type) ?? "all";
    const type = VALID_TYPES.has(rawType) ? rawType : "all";

    const rawStatus = firstParam(raw.status) ?? "all";
    const status = VALID_STATUSES.has(rawStatus) ? rawStatus : "all";

    const pageParam = Number(firstParam(raw.page) ?? "1");
    const page = Number.isFinite(pageParam)
        ? Math.max(1, Math.trunc(pageParam))
        : 1;

    return { query, genre, sort, type, status, page };
}

export async function generateMetadata({
    searchParams,
}: AnimeCatalogPageProps): Promise<Metadata> {
    const { query, genre } = parseCatalogParams(await searchParams);
    const genreLabel = genre !== "all" ? (GENRE_ID_TO_NAME[genre] ?? genre) : null;

    const title = query
        ? `Pencarian: "${query}"`
        : genreLabel
          ? `Anime Genre ${genreLabel}`
          : "Katalog Anime";

    const description = query
        ? `Hasil pencarian katalog anime untuk kata kunci "${query}" di Animora.`
        : genreLabel
          ? `Jelajahi daftar anime genre ${genreLabel} terbaik dan terpopuler di Animora.`
          : "Jelajahi katalog anime lengkap berdasarkan judul, genre, tipe tayangan, dan status rilis di Animora.";

    const canonical =
        !query && genre !== "all"
            ? `/anime?genre=${encodeURIComponent(genre)}`
            : "/anime";

    const fullTitle = `${title} | Animora`;

    return {
        title,
        description,
        alternates: {
            canonical,
        },
        openGraph: {
            type: "website",
            locale: "id_ID",
            siteName: "Animora",
            url: canonical,
            title: fullTitle,
            description,
            images: [
                {
                    url: "/images/Logo_Animora.PNG",
                    alt: "Logo Animora",
                },
            ],
        },
        twitter: {
            card: "summary",
            title: fullTitle,
            description,
            images: ["/images/Logo_Animora.PNG"],
        },
    };
}

export default async function AnimeListPage({
    searchParams,
}: AnimeCatalogPageProps) {
    const { query, genre, sort, type, status, page } = parseCatalogParams(
        await searchParams
    );

    const result = await fetchAnimeCatalog({
        q: query || undefined,
        genre: genre !== "all" ? genre : undefined,
        sort,
        type: type !== "all" ? type : undefined,
        status: status !== "all" ? status : undefined,
        page,
        limit: 20,
    });

    return (
        <AnimeCatalogClient
            animes={result.data}
            pagination={result.pagination ?? null}
            notice={result.source === "fallback" ? (result.message ?? null) : null}
            query={query}
            genre={genre}
            sort={sort}
            type={type}
            status={status}
            page={page}
        />
    );
}
