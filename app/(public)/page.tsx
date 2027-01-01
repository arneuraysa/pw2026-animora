import type { Metadata } from "next";
import { AlertCircle, Info } from "lucide-react";
import {
    fetchFeaturedAnime,
    fetchSeasonalAnime,
    fetchTrendingAnime,
} from "@/lib/jikan";
import HeroCarousel from "@/components/anime/HeroCarousel";
import SearchBar from "@/components/anime/SearchBar";
import TrendingSection from "@/components/anime/TrendingSection";
import HomeSeasonClient from "@/components/anime/HomeSeasonClient";

export const revalidate = 600;

const HOME_TITLE = "Animora — Jelajahi & Kelola Watchlist Anime";
const HOME_DESCRIPTION =
    "Temukan anime unggulan, trending, dan musiman terbaru. Cari judul secara instan, filter per genre, dan kelola watchlist pribadimu di Animora.";

export const metadata: Metadata = {
    description: HOME_DESCRIPTION,
    alternates: {
        canonical: "/",
    },
    openGraph: {
        type: "website",
        locale: "id_ID",
        siteName: "Animora",
        url: "/",
        title: HOME_TITLE,
        description: HOME_DESCRIPTION,
        images: [
            {
                url: "/images/Logo_Animora.PNG",
                alt: "Logo Animora",
            },
        ],
    },
    twitter: {
        card: "summary",
        title: HOME_TITLE,
        description: HOME_DESCRIPTION,
        images: ["/images/Logo_Animora.PNG"],
    },
};

export default async function HomePage() {
    const [featuredRes, trendingRes, seasonalRes] = await Promise.allSettled([
        fetchFeaturedAnime(3),
        fetchTrendingAnime(6),
        fetchSeasonalAnime(6),
    ]);

    const featured =
        featuredRes.status === "fulfilled" ? featuredRes.value.data : [];
    const trending =
        trendingRes.status === "fulfilled" ? trendingRes.value.data : [];
    const seasonal =
        seasonalRes.status === "fulfilled" ? seasonalRes.value.data : [];

    const failedCount = [featuredRes, trendingRes, seasonalRes].filter(
        (res) => res.status === "rejected"
    ).length;

    const fallbackNotice =
        [featuredRes, trendingRes, seasonalRes]
            .filter(
                (res) => res.status === "fulfilled" && res.value.source === "fallback"
            )
            .map((res) => (res.status === "fulfilled" ? res.value.message : null))
            .find(Boolean) ?? null;

    const error =
        failedCount === 3
            ? "Gagal memuat daftar anime. Periksa koneksi internet kamu lalu muat ulang halaman."
            : null;

    return (
        <div className="mx-auto max-w-7xl space-y-10 px-4 py-6 sm:px-6 lg:px-8">
            {fallbackNotice && (
                <div
                    role="status"
                    className="flex items-center gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200 sm:text-sm"
                >
                    <Info className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>{fallbackNotice}</span>
                </div>
            )}

            {error && (
                <div
                    role="alert"
                    className="flex items-center gap-2.5 rounded-2xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm text-red-200"
                >
                    <AlertCircle className="h-5 w-5 shrink-0 text-red-400" />
                    <span>{error}</span>
                </div>
            )}

            {featured.length > 0 ? (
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

            <TrendingSection animes={trending} />

            <HomeSeasonClient
                initialSeasonal={seasonal}
                initialNotice={fallbackNotice}
            />
        </div>
    );
}
