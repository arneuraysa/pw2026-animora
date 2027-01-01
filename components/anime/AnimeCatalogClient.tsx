"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import {
    ChevronLeft,
    ChevronRight,
    Compass,
    Info,
    RotateCcw,
    SlidersHorizontal,
} from "lucide-react";
import type {
    Anime,
    CatalogSortOption,
    JikanPagination,
} from "@/types/anime";
import {
    ANIME_SORT_OPTIONS,
    ANIME_STATUS_OPTIONS,
    ANIME_TYPE_OPTIONS,
    GENRE_ID_TO_NAME,
} from "@/lib/constants";
import SearchBar from "@/components/anime/SearchBar";
import GenreFilter from "@/components/anime/GenreFilter";
import AnimeGrid from "@/components/anime/AnimeGrid";

interface AnimeCatalogClientProps {
    animes: Anime[];
    pagination: JikanPagination | null;
    notice: string | null;
    query: string;
    genre: string;
    sort: CatalogSortOption;
    type: string;
    status: string;
    page: number;
}

export default function AnimeCatalogClient({
    animes,
    pagination,
    notice,
    query,
    genre,
    sort,
    type,
    status,
    page,
}: AnimeCatalogClientProps) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    function updateFilters(overrides: {
        q?: string;
        genre?: string;
        sort?: string;
        type?: string;
        status?: string;
        page?: number;
    }) {
        const nextQ = overrides.q !== undefined ? overrides.q : query;
        const nextGenre = overrides.genre !== undefined ? overrides.genre : genre;
        const nextSort = overrides.sort !== undefined ? overrides.sort : sort;
        const nextType = overrides.type !== undefined ? overrides.type : type;
        const nextStatus =
            overrides.status !== undefined ? overrides.status : status;
        const nextPage = overrides.page !== undefined ? overrides.page : 1;

        const params = new URLSearchParams();

        if (nextQ.trim()) params.set("q", nextQ.trim());
        if (nextGenre && nextGenre !== "all") params.set("genre", nextGenre);
        if (nextSort && nextSort !== "popularity") params.set("sort", nextSort);
        if (nextType && nextType !== "all") params.set("type", nextType);
        if (nextStatus && nextStatus !== "all") params.set("status", nextStatus);
        if (nextPage > 1) params.set("page", String(nextPage));

        const qs = params.toString();

        startTransition(() => {
            router.push(qs ? `/anime?${qs}` : "/anime");
        });
    }

    const hasActiveFilter =
        Boolean(query.trim()) ||
        genre !== "all" ||
        sort !== "popularity" ||
        type !== "all" ||
        status !== "all";

    const activeGenreLabel =
        genre !== "all" ? (GENRE_ID_TO_NAME[genre] ?? genre) : null;

    return (
        <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400">
                        <Compass className="h-5 w-5" />
                    </span>

                    <div>
                        <h1 className="text-2xl font-bold text-white sm:text-3xl">
                            {query
                                ? `Hasil Pencarian: "${query}"`
                                : activeGenreLabel
                                  ? `Anime Genre ${activeGenreLabel}`
                                  : "Daftar Anime"}
                        </h1>

                        <p className="text-sm text-slate-400">
                            Jelajahi katalog anime berdasarkan judul, genre, tipe, atau
                            status tayang.
                        </p>
                    </div>
                </div>

                {pagination && (
                    <span className="inline-flex w-fit items-center rounded-full border border-white/10 bg-[#0d1426] px-3.5 py-1.5 text-xs font-medium text-slate-300">
                        Menampilkan{" "}
                        <span className="mx-1 font-bold text-white">
                            {animes.length}
                        </span>
                        dari{" "}
                        <span className="mx-1 font-bold text-white">
                            {pagination.items.total.toLocaleString("id-ID")}
                        </span>{" "}
                        anime
                    </span>
                )}
            </div>

            {notice && (
                <div
                    role="status"
                    className="flex items-center gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200 sm:text-sm"
                >
                    <Info className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>{notice}</span>
                </div>
            )}

            <SearchBar initialQuery={query} />

            {/* Filter dan Urutkan */}
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0d1426] p-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    <SlidersHorizontal className="h-4 w-4 text-blue-400" />
                    Filter & Urutkan
                </div>

                <div className="flex w-full flex-nowrap items-center gap-1 sm:w-auto sm:flex-wrap sm:gap-2.5">
                    <select
                        aria-label="Urutkan anime"
                        value={sort}
                        disabled={isPending}
                        onChange={(e) => updateFilters({ sort: e.target.value })}
                        className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#080d1a] px-1.5 py-2 text-[10px] font-medium text-white outline-none focus:border-blue-500 disabled:opacity-60 sm:flex-none sm:px-3 sm:text-sm"
                    >
                        {ANIME_SORT_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>

                    <select
                        aria-label="Filter tipe anime"
                        value={type}
                        disabled={isPending}
                        onChange={(e) => updateFilters({ type: e.target.value })}
                        className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#080d1a] px-1.5 py-2 text-[10px] font-medium text-white outline-none focus:border-blue-500 disabled:opacity-60 sm:flex-none sm:px-3 sm:text-sm"
                    >
                        {ANIME_TYPE_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>

                    <select
                        aria-label="Filter status anime"
                        value={status}
                        disabled={isPending}
                        onChange={(e) => updateFilters({ status: e.target.value })}
                        className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#080d1a] px-1.5 py-2 text-[10px] font-medium text-white outline-none focus:border-blue-500 disabled:opacity-60 sm:flex-none sm:px-3 sm:text-sm"
                    >
                        {ANIME_STATUS_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>

                    {hasActiveFilter && (
                        <button
                            type="button"
                            disabled={isPending}
                            onClick={() => startTransition(() => router.push("/anime"))}
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2 py-2 text-[10px] font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white disabled:opacity-60 sm:px-3 sm:text-xs"
                        >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Reset
                        </button>
                    )}
                </div>
            </div>

            <GenreFilter
                activeGenre={genre}
                currentQuery={query}
                onSelectGenre={(genreId) => updateFilters({ genre: genreId })}
            />

            <div
                aria-busy={isPending}
                className={
                    isPending
                        ? "pointer-events-none opacity-60 transition-opacity"
                        : "transition-opacity"
                }
            >
                <AnimeGrid
                    animes={animes}
                    emptyMessage="Tidak ada anime yang cocok dengan pencarian atau filter ini."
                />
            </div>

            {/* Pagination */}
            {pagination && pagination.last_visible_page > 1 && (
                <div className="flex items-center justify-center gap-1.5 pt-4 sm:gap-3">
                    <button
                        type="button"
                        disabled={page <= 1 || isPending}
                        onClick={() => updateFilters({ page: page - 1 })}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-[#0d1426] px-1.5 py-2 text-[10px] font-medium text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 sm:gap-1 sm:px-4 sm:text-sm"
                    >
                        <ChevronLeft className="h-4 w-4" />
                        Sebelumnya
                    </button>

                    <span className="shrink-0 whitespace-nowrap text-[11px] text-slate-400 sm:text-sm">
                        Halaman{" "}
                        <span className="font-semibold text-white">{page}</span>{" "}
                        dari{" "}
                        <span className="font-semibold text-white">
                            {pagination.last_visible_page}
                        </span>
                    </span>

                    <button
                        type="button"
                        disabled={!pagination.has_next_page || isPending}
                        onClick={() => updateFilters({ page: page + 1 })}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-[#0d1426] px-1.5 py-2 text-[10px] font-medium text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 sm:px-4 sm:text-sm"
                    >
                        Berikutnya
                        <ChevronRight className="h-4 w-4" />
                    </button>
                </div>
            )}
        </div>
    );
}
