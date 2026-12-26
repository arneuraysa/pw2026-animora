"use client";

import { useEffect, useState } from "react";
import { AlertCircle, Info, RotateCcw } from "lucide-react";
import type { Anime, CatalogListResponse } from "@/types/anime";
import HeroCarousel from "@/components/anime/HeroCarousel";
import SearchBar from "@/components/anime/SearchBar";
import TrendingSection from "@/components/anime/TrendingSection";
import SeasonSection from "@/components/anime/SeasonSection";

async function fetchCatalogSection(
    url: string,
    signal?: AbortSignal
): Promise<CatalogListResponse<Anime>> {
    const res = await fetch(url, { signal });
    if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
    }
    return (await res.json()) as CatalogListResponse<Anime>;
}

export default function HomePage() {
    const [featured, setFeatured] = useState<Anime[]>([]);
    const [trending, setTrending] = useState<Anime[]>([]);
    const [seasonal, setSeasonal] = useState<Anime[]>([]);
    const [activeGenre, setActiveGenre] = useState("all");

    const [loading, setLoading] = useState(true);
    const [seasonLoading, setSeasonLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [notice, setNotice] = useState<string | null>(null);
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        async function loadHomeData() {
            setLoading(true);
            setError(null);
            setNotice(null);

            const [featuredRes, trendingRes, seasonalRes] =
                await Promise.allSettled([
                    fetchCatalogSection(
                        "/api/catalog?section=featured&limit=3",
                        controller.signal
                    ),
                    fetchCatalogSection(
                        "/api/catalog?section=trending&limit=5",
                        controller.signal
                    ),
                    fetchCatalogSection(
                        "/api/catalog?section=seasonal&limit=5",
                        controller.signal
                    ),
                ]);

            if (controller.signal.aborted) return;

            let failedCount = 0;
            let fallbackMsg: string | null = null;

            if (featuredRes.status === "fulfilled") {
                setFeatured(featuredRes.value.data ?? []);
                if (featuredRes.value.source === "fallback") {
                    fallbackMsg = featuredRes.value.message ?? null;
                }
            } else {
                failedCount += 1;
            }

            if (trendingRes.status === "fulfilled") {
                setTrending(trendingRes.value.data ?? []);
                if (!fallbackMsg && trendingRes.value.source === "fallback") {
                    fallbackMsg = trendingRes.value.message ?? null;
                }
            } else {
                failedCount += 1;
            }

            if (seasonalRes.status === "fulfilled") {
                setSeasonal(seasonalRes.value.data ?? []);
                if (!fallbackMsg && seasonalRes.value.source === "fallback") {
                    fallbackMsg = seasonalRes.value.message ?? null;
                }
            } else {
                failedCount += 1;
            }

            if (failedCount === 3) {
                setError(
                    "Gagal memuat daftar anime. Periksa koneksi internet kamu lalu coba lagi."
                );
            } else if (fallbackMsg) {
                setNotice(fallbackMsg);
            }

            setLoading(false);
        }

        loadHomeData();

        return () => controller.abort();
    }, [reloadKey]);

    async function handleSelectGenre(genreId: string) {
        setActiveGenre(genreId);
        setSeasonLoading(true);
        try {
            const qs =
                genreId !== "all"
                    ? `?section=seasonal&genre=${encodeURIComponent(genreId)}&limit=5`
                    : "?section=seasonal&limit=5";
            const json = await fetchCatalogSection(`/api/catalog${qs}`);
            setSeasonal(json.data ?? []);
            if (json.source === "fallback" && json.message) {
                setNotice(json.message);
            }
        } catch {
            setSeasonal([]);
        } finally {
            setSeasonLoading(false);
        }
    }

    return (
        <div className="mx-auto max-w-7xl space-y-10 px-4 py-6 sm:px-6 lg:px-8">
            {notice && (
                <div
                    role="status"
                    className="flex items-center gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200 sm:text-sm"
                >
                    <Info className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>{notice}</span>
                </div>
            )}

            {error && (
                <div
                    role="alert"
                    className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm text-red-200 sm:flex-row sm:items-center"
                >
                    <div className="flex items-center gap-2.5">
                        <AlertCircle className="h-5 w-5 shrink-0 text-red-400" />
                        <span>{error}</span>
                    </div>
                    <button
                        type="button"
                        onClick={() => setReloadKey((prev) => prev + 1)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-red-500/20 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-red-500/30"
                    >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Coba Lagi
                    </button>
                </div>
            )}

            {loading ? (
                <div className="h-[340px] w-full animate-pulse rounded-3xl border border-white/10 bg-white/5 sm:h-[400px]" />
            ) : featured.length > 0 ? (
                <HeroCarousel animes={featured} />
            ) : (
                <div className="flex min-h-[260px] flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#0d1426] px-6 py-10 text-center">
                    <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
                        Discover Your Next Favorite{" "}
                        <span className="text-blue-400">Anime</span>
                    </h1>
                    <p className="mt-2 max-w-md text-sm text-slate-400">
                        Data unggulan belum tersedia saat ini. Gunakan kolom pencarian
                        atau jelajahi katalog anime.
                    </p>
                </div>
            )}

            <SearchBar />

            {loading ? (
                <div className="space-y-4">
                    <div className="h-7 w-48 animate-pulse rounded-lg bg-white/10" />
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <div
                                key={i}
                                className="aspect-[16/10] animate-pulse rounded-2xl border border-white/10 bg-white/5"
                            />
                        ))}
                    </div>
                </div>
            ) : (
                <TrendingSection animes={trending} />
            )}

            {loading ? (
                <div className="space-y-4">
                    <div className="h-7 w-56 animate-pulse rounded-lg bg-white/10" />
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <div
                                key={i}
                                className="aspect-[16/10] animate-pulse rounded-2xl border border-white/10 bg-white/5"
                            />
                        ))}
                    </div>
                </div>
            ) : (
                <SeasonSection
                    animes={seasonal}
                    activeGenre={activeGenre}
                    isLoading={seasonLoading}
                    onSelectGenre={handleSelectGenre}
                />
            )}
        </div>
    );
}
