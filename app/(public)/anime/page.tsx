"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, Compass } from "lucide-react";
import type { Anime, JikanListResponse, JikanPagination } from "@/types/anime";
import SearchBar from "@/components/anime/SearchBar";
import GenreFilter from "@/components/anime/GenreFilter";
import AnimeGrid from "@/components/anime/AnimeGrid";

function AnimeCatalogContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const query = searchParams.get("q") ?? "";
    const genre = searchParams.get("genre") ?? "all";
    const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);

    const [animes, setAnimes] = useState<Anime[]>([]);
    const [pagination, setPagination] = useState<JikanPagination | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;
        const controller = new AbortController();

        async function loadAnimeList() {
            setLoading(true);
            try {
                const params = new URLSearchParams();
                if (query.trim()) params.set("q", query.trim());
                if (genre && genre !== "all") params.set("genres", genre);
                params.set("page", String(page));
                params.set("limit", "20");
                if (!query.trim()) {
                    params.set("order_by", "popularity");
                    params.set("sort", "asc");
                }

                const res = await fetch(
                    `https://api.jikan.moe/v4/anime?${params.toString()}`,
                    { signal: controller.signal }
                );
                if (!res.ok) {
                    if (active) {
                        setAnimes([]);
                        setPagination(null);
                    }
                    return;
                }
                const json = (await res.json()) as JikanListResponse<Anime>;
                if (active) {
                    setAnimes(json.data ?? []);
                    setPagination(json.pagination ?? null);
                }
            } catch (err) {
                if ((err as Error).name !== "AbortError" && active) {
                    setAnimes([]);
                    setPagination(null);
                }
            } finally {
                if (active) setLoading(false);
            }
        }

        loadAnimeList();
        return () => {
            active = false;
            controller.abort();
        };
    }, [query, genre, page]);

    function goToPage(nextPage: number) {
        const params = new URLSearchParams();
        if (query.trim()) params.set("q", query.trim());
        if (genre !== "all") params.set("genre", genre);
        if (nextPage > 1) params.set("page", String(nextPage));
        const qs = params.toString();
        router.push(qs ? `/anime?${qs}` : "/anime");
    }

    return (
        <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400">
                    <Compass className="h-5 w-5" />
                </span>
                <div>
                    <h1 className="text-2xl font-bold text-white sm:text-3xl">
                        {query ? `Hasil Pencarian: "${query}"` : "Daftar Anime"}
                    </h1>
                    <p className="text-sm text-slate-400">
                        Jelajahi katalog anime berdasarkan judul atau genre favoritmu.
                    </p>
                </div>
            </div>

            <SearchBar initialQuery={query} />
            <GenreFilter activeGenre={genre} currentQuery={query} />

            {loading ? (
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

            {pagination && pagination.last_visible_page > 1 && (
                <div className="flex items-center justify-center gap-3 pt-4">
                    <button
                        type="button"
                        disabled={page <= 1}
                        onClick={() => goToPage(page - 1)}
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
                        onClick={() => goToPage(page + 1)}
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