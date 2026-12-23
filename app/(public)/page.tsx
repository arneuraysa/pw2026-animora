"use client";

import { useEffect, useState } from "react";
import type { Anime, JikanListResponse } from "@/types/anime";
import HeroCarousel from "@/components/anime/HeroCarousel";
import SearchBar from "@/components/anime/SearchBar";
import TrendingSection from "@/components/anime/TrendingSection";
import SeasonSection from "@/components/anime/SeasonSection";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchJikanList(endpoint: string): Promise<Anime[]> {
    try {
        const res = await fetch(`https://api.jikan.moe/v4${endpoint}`);
        if (!res.ok) return [];
        const json = (await res.json()) as JikanListResponse<Anime>;
        return json.data ?? [];
    } catch {
        return [];
    }
}

export default function HomePage() {
    const [featured, setFeatured] = useState<Anime[]>([]);
    const [trending, setTrending] = useState<Anime[]>([]);
    const [seasonal, setSeasonal] = useState<Anime[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;

        async function loadHomeData() {
            const topAiring = await fetchJikanList("/top/anime?filter=airing&limit=3");
            if (active) setFeatured(topAiring);

            await wait(400);
            const topPopular = await fetchJikanList(
                "/top/anime?filter=bypopularity&limit=5"
            );
            if (active) setTrending(topPopular);

            await wait(400);
            const nowSeason = await fetchJikanList("/seasons/now?limit=5");
            if (active) {
                setSeasonal(nowSeason);
                setLoading(false);
            }
        }

        loadHomeData();
        return () => {
            active = false;
        };
    }, []);

    return (
        <div className="mx-auto max-w-7xl space-y-10 px-4 py-6 sm:px-6 lg:px-8">
            {featured.length > 0 ? (
                <HeroCarousel animes={featured} />
            ) : (
                <div className="h-[340px] w-full animate-pulse rounded-3xl border border-white/10 bg-white/5 sm:h-[400px]" />
            )}

            <SearchBar />

            {loading && trending.length === 0 ? (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div
                            key={i}
                            className="aspect-[16/10] animate-pulse rounded-2xl border border-white/10 bg-white/5"
                        />
                    ))}
                </div>
            ) : (
                <TrendingSection animes={trending} />
            )}

            {loading && seasonal.length === 0 ? (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div
                            key={i}
                            className="aspect-[16/10] animate-pulse rounded-2xl border border-white/10 bg-white/5"
                        />
                    ))}
                </div>
            ) : (
                <SeasonSection animes={seasonal} />
            )}
        </div>
    );
}