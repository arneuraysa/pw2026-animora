"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
    AlertCircle,
    ChevronLeft,
    ChevronRight,
    Compass,
    Info,
    RotateCcw,
    SlidersHorizontal,
} from "lucide-react";
import type {
    Anime,
    CatalogListResponse,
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

function AnimeCatalogContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const query = searchParams.get("q") ?? "";
    const genre = searchParams.get("genre") ?? "all";
    const sort = (searchParams.get("sort") ?? "popularity") as CatalogSortOption;
    const type = searchParams.get("type") ?? "all";
    const status = searchParams.get("status") ?? "all";
    const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);

    const [animes, setAnimes] = useState<Anime[]>([]);
    const [pagination, setPagination] = useState<JikanPagination | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [notice, setNotice] = useState<string | null>(null);
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        async function loadAnimeList() {
            setLoading(true);
            setError(null);
            setNotice(null);
            try {
                const params = new URLSearchParams();
                if (query.trim()) params.set("q", query.trim());
                if (genre && genre !== "all") params.set("genre", genre);
                if (sort && sort !== "popularity") params.set("sort", sort);
                if (type && type !== "all") params.set("type", type);
                if (status && status !== "all") params.set("status", status);
                params.set("page", String(page));
                params.set("limit", "20");

                const res = await fetch(`/api/catalog?${params.toString()}`, {
                    signal: controller.signal,
                });
                if (!res.ok) {
                    setAnimes([]);
                    setPagination(null);
                    setError(
                        "Gagal memuat daftar anime dari server. Silakan coba lagi."
                    );
                    return;
                }
                const json = (await res.json()) as CatalogListResponse<Anime>;
                setAnimes(json.data ?? []);
                setPagination(json.pagination ?? null);
                if (json.source === "fallback" && json.message) {
                    setNotice(json.message);
                }
            } catch (err) {
                if ((err as Error).name !== "AbortError") {
                    setAnimes([]);
                    setPagination(null);
                    setError(
                        "Terjadi gangguan koneksi saat memuat katalog anime."
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadAnimeList();
        return () => controller.abort();
    }, [query, genre, sort, type, status, page, reloadKey]);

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
        router.push(qs ? `/anime?${qs}` : "/anime");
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

                {!loading && pagination && (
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

            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0d1426] p-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    <SlidersHorizontal className="h-4 w-4 text-blue-400" />
                    Filter & Urutkan
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    <select
                        aria-label="Urutkan anime"
                        value={sort}
                        onChange={(e) => updateFilters({ sort: e.target.value })}
                        className="rounded-xl border border-white/10 bg-[#080d1a] px-3 py-2 text-xs font-medium text-white outline-none focus:border-blue-500 sm:text-sm"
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
                        onChange={(e) => updateFilters({ type: e.target.value })}
                        className="rounded-xl border border-white/10 bg-[#080d1a] px-3 py-2 text-xs font-medium text-white outline-none focus:border-blue-500 sm:text-sm"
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
                        onChange={(e) => updateFilters({ status: e.target.value })}
                        className="rounded-xl border border-white/10 bg-[#080d1a] px-3 py-2 text-xs font-medium text-white outline-none focus:border-blue-500 sm:text-sm"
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
                            onClick={() => router.push("/anime")}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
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
                preserveParams={{
                    sort: sort !== "popularity" ? sort : undefined,
                    type: type !== "all" ? type : undefined,
                    status: status !== "all" ? status : undefined,
                }}
            />

            {error ? (
                <div
                    role="alert"
                    className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 px-6 py-12 text-center"
                >
                    <AlertCircle className="h-9 w-9 text-red-400" />
                    <p className="text-sm font-medium text-red-200">{error}</p>
                    <button
                        type="button"
                        onClick={() => setReloadKey((prev) => prev + 1)}
                        className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
                    >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Coba Lagi
                    </button>
                </div>
            ) : loading ? (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {Array.from({ length: 10 }).map((_, i) => (
                        <div
                            key={i}
                            className="aspect-[16/10] animate-pulse rounded-2xl border border-white/10 bg-white/5"
                        />
                    ))}
                </div>
            ) : (
                <AnimeGrid
                    animes={animes}
                    emptyMessage="Tidak ada anime yang cocok dengan pencarian atau filter ini."
                />
            )}

            {!error && pagination && pagination.last_visible_page > 1 && (
                <div className="flex items-center justify-center gap-3 pt-4">
                    <button
                        type="button"
                        disabled={page <= 1}
                        onClick={() => updateFilters({ page: page - 1 })}
                        className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#0d1426] px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <ChevronLeft className="h-4 w-4" />
                        Sebelumnya
                    </button>

                    <span className="text-sm text-slate-400">
                        Halaman <span className="font-semibold text-white">{page}</span>{" "}
                        dari{" "}
                        <span className="font-semibold text-white">
                            {pagination.last_visible_page}
                        </span>
                    </span>

                    <button
                        type="button"
                        disabled={!pagination.has_next_page}
                        onClick={() => updateFilters({ page: page + 1 })}
                        className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#0d1426] px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Berikutnya
                        <ChevronRight className="h-4 w-4" />
                    </button>
                </div>
            )}
        </div>
    );
}

export default function AnimeListPage() {
    return (
        <Suspense
            fallback={
                <div className="mx-auto max-w-7xl px-4 py-8 text-sm text-slate-400 sm:px-6 lg:px-8">
                    Memuat daftar anime...
                </div>
            }
        >
            <AnimeCatalogContent />
        </Suspense>
    );
}
