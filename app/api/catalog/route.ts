import { NextRequest, NextResponse } from "next/server";
import type { CatalogSortOption } from "@/types/anime";
import {
    fetchAnimeCatalog,
    fetchFeaturedAnime,
    fetchSeasonalAnime,
    fetchTrendingAnime,
} from "@/lib/jikan";

const VALID_SORTS = new Set<CatalogSortOption>([
    "popularity",
    "score",
    "trending",
    "year",
]);

export async function GET(request: NextRequest) {
    const { searchParams } = request.nextUrl;
    const section = searchParams.get("section");
    const limitParam = Number(searchParams.get("limit") ?? "20");
    const limit = Number.isFinite(limitParam)
        ? Math.min(50, Math.max(1, Math.trunc(limitParam)))
        : 20;

    if (section === "featured") {
        const result = await fetchFeaturedAnime(limit);
        return NextResponse.json(result, { status: 200 });
    }

    if (section === "trending") {
        const result = await fetchTrendingAnime(limit);
        return NextResponse.json(result, { status: 200 });
    }

    if (section === "seasonal") {
        const genre = searchParams.get("genre") ?? undefined;
        const result = await fetchSeasonalAnime(limit, genre);
        return NextResponse.json(result, { status: 200 });
    }

    const q = searchParams.get("q") ?? undefined;
    const genre = searchParams.get("genre") ?? undefined;
    const type = searchParams.get("type") ?? undefined;
    const status = searchParams.get("status") ?? undefined;
    const rawSort = (searchParams.get("sort") ?? "popularity") as CatalogSortOption;
    const sort: CatalogSortOption = VALID_SORTS.has(rawSort) ? rawSort : "popularity";
    const pageParam = Number(searchParams.get("page") ?? "1");
    const page = Number.isFinite(pageParam) ? Math.max(1, Math.trunc(pageParam)) : 1;

    const result = await fetchAnimeCatalog({
        q,
        genre,
        sort,
        type,
        status,
        page,
        limit,
    });

    return NextResponse.json(result, { status: 200 });
}
