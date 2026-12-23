"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bookmark, Play, Sparkles } from "lucide-react";
import type { Anime } from "@/types/anime";

interface HeroCarouselProps {
    animes: Anime[];
}

export default function HeroCarousel({ animes }: HeroCarouselProps) {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        if (animes.length <= 1) return;
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % animes.length);
        }, 6000);
        return () => clearInterval(interval);
    }, [animes.length]);

    const current = animes[activeIndex];
    if (!current) return null;

    const imageUrl =
        current.images?.webp?.large_image_url ||
        current.images?.jpg?.large_image_url ||
        current.images?.jpg?.image_url;

    return (
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b1224]">
            <div className="relative min-h-[340px] w-full sm:min-h-[400px]">
                <Image
                    src={imageUrl}
                    alt={current.title_english || current.title}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center opacity-70 transition-all duration-700"
                />

                {/* Overlay gelap kiri ke kanan biar teks jelas */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#080d1a] via-[#080d1a]/80 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-transparent to-transparent" />

                {/* Konten teks */}
                <div className="relative z-10 flex min-h-[340px] max-w-xl flex-col justify-center px-6 py-10 sm:min-h-[400px] sm:px-10">
                    <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-blue-600/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                        Featured Anime
                        <Sparkles className="h-3.5 w-3.5" />
                    </span>

                    <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                        Discover Your Next Favorite{" "}
                        <span className="text-blue-400">Anime</span>
                    </h1>

                    <p className="mt-3 max-w-md text-sm text-slate-300 sm:text-base">
                        Temukan anime menarik, jelajahi berbagai genre, dan kelola daftar
                        tontonanmu.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                        <Link
                            href="/anime"
                            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
                        >
                            <Play className="h-4 w-4 fill-current" />
                            Explore Anime
                        </Link>

                        <Link
                            href="/watchlist"
                            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
                        >
                            <Bookmark className="h-4 w-4" />
                            My Watchlist
                        </Link>
                    </div>

                    {/* Indikator slide */}
                    {animes.length > 1 && (
                        <div className="mt-7 flex items-center gap-2">
                            {animes.map((item, idx) => (
                                <button
                                    key={item.mal_id}
                                    type="button"
                                    onClick={() => setActiveIndex(idx)}
                                    aria-label={`Slide ${idx + 1}`}
                                    className={`h-1.5 rounded-full transition-all ${idx === activeIndex
                                        ? "w-6 bg-blue-500"
                                        : "w-1.5 bg-white/30 hover:bg-white/50"
                                        }`}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}