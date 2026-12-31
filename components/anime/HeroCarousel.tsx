"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Bookmark,
    ChevronLeft,
    ChevronRight,
    Play,
    Sparkles,
    Star,
    Tv,
} from "lucide-react";
import type { Anime } from "@/types/anime";

interface HeroCarouselProps {
    animes: Anime[];
}

export default function HeroCarousel({ animes }: HeroCarouselProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

    const safeIndex = animes.length > 0 ? activeIndex % animes.length : 0;

    useEffect(() => {
        if (animes.length <= 1 || isPaused) return;
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % animes.length);
        }, 6500);
        return () => clearInterval(interval);
    }, [animes.length, isPaused]);

    const current = animes[safeIndex];
    if (!current) return null;

    const imageUrl =
        current.banner_image ||
        current.images?.webp?.large_image_url ||
        current.images?.jpg?.large_image_url ||
        current.images?.jpg?.image_url;

    const title = current.title_english || current.title;
    const showFallback = !imageUrl || failedImages[current.mal_id];

    function handlePrev() {
        setActiveIndex((prev) => (prev - 1 + animes.length) % animes.length);
    }

    function handleNext() {
        setActiveIndex((prev) => (prev + 1) % animes.length);
    }

    return (
        <section
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b1224]"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            aria-roledescription="carousel"
            aria-label="Anime Unggulan"
        >
            <div className="relative min-h-[360px] w-full sm:min-h-[420px]">
                {!showFallback ? (
                    <Image
                        key={current.mal_id}
                        src={imageUrl}
                        alt={title}
                        fill
                        loading="eager"
                        fetchPriority="high"
                        sizes="100vw"
                        className="object-cover object-center opacity-75 transition-all duration-700"
                        onError={() =>
                            setFailedImages((prev) => ({
                                ...prev,
                                [current.mal_id]: true,
                            }))
                        }
                    />
                ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-950/60 via-[#0b1224] to-[#080d1a]" />
                )}

                <div className="absolute inset-0 bg-gradient-to-r from-[#080d1a] via-[#080d1a]/80 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-transparent to-[#080d1a]/30" />

                <div className="relative z-10 flex min-h-[360px] max-w-2xl flex-col justify-center px-6 py-10 sm:min-h-[420px] sm:px-12">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-blue-600/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                            Featured Anime
                            <Sparkles className="h-3.5 w-3.5" />
                        </span>
                        {current.score && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-[#080d1a]/70 px-3 py-1 text-xs font-semibold text-amber-300 backdrop-blur-sm">
                                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                {current.score.toFixed(1)}
                            </span>
                        )}
                        {current.type && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#080d1a]/70 px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur-sm">
                                <Tv className="h-3 w-3 text-blue-400" />
                                {current.type}
                                {current.episodes ? ` • ${current.episodes} Ep` : ""}
                            </span>
                        )}
                    </div>

                    <h1 className="line-clamp-2 text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                        {title}
                    </h1>

                    {current.genres?.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                            {current.genres.slice(0, 3).map((genre) => (
                                <Link
                                    key={genre.mal_id}
                                    href={`/anime?genre=${genre.mal_id}`}
                                    className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-slate-200 backdrop-blur-sm transition hover:border-blue-400/50 hover:bg-blue-600/30 hover:text-white"
                                >
                                    {genre.name}
                                </Link>
                            ))}
                        </div>
                    )}

                    <p className="mt-3 line-clamp-2 max-w-xl text-sm leading-relaxed text-slate-300 sm:line-clamp-3 sm:text-base">
                        {current.synopsis ||
                            "Temukan anime menarik, jelajahi berbagai genre, dan kelola daftar tontonanmu di Animora."}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                        <Link
                            href={`/anime/${current.mal_id}`}
                            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
                        >
                            <Play className="h-4 w-4 fill-current" />
                            Lihat Detail
                        </Link>

                        <Link
                            href="/anime"
                            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                        >
                            Explore Anime
                        </Link>

                        <Link
                            href="/watchlist"
                            className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-200 backdrop-blur-sm transition hover:bg-white/15 hover:text-white sm:inline-flex"
                        >
                            <Bookmark className="h-4 w-4" />
                            My Watchlist
                        </Link>
                    </div>

                    {animes.length > 1 && (
                        <div className="mt-7 flex items-center gap-2">
                            {animes.map((item, idx) => (
                                <button
                                    key={item.mal_id}
                                    type="button"
                                    onClick={() => setActiveIndex(idx)}
                                    aria-label={`Tampilkan slide ${idx + 1}: ${item.title_english || item.title}`}
                                    aria-current={idx === safeIndex}
                                    className={`h-1.5 rounded-full transition-all ${
                                        idx === safeIndex
                                            ? "w-8 bg-blue-500"
                                            : "w-2 bg-white/30 hover:bg-white/60"
                                    }`}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {animes.length > 1 && (
                    <div className="absolute bottom-6 right-6 z-20 hidden items-center gap-2 sm:flex">
                        <button
                            type="button"
                            onClick={handlePrev}
                            aria-label="Slide sebelumnya"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#080d1a]/70 text-white backdrop-blur-sm transition hover:border-blue-500/50 hover:bg-blue-600/80"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                            type="button"
                            onClick={handleNext}
                            aria-label="Slide berikutnya"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#080d1a]/70 text-white backdrop-blur-sm transition hover:border-blue-500/50 hover:bg-blue-600/80"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
