"use client";

import Link from "next/link";
import { ArrowRight, LayoutGrid } from "lucide-react";
import type { Anime } from "@/types/anime";
import GenreFilter from "./GenreFilter";
import AnimeGrid from "./AnimeGrid";

interface SeasonSectionProps {
    animes: Anime[];
    activeGenre?: string;
    isLoading?: boolean;
    onSelectGenre?: (genreId: string) => void;
}

export default function SeasonSection({
    animes,
    activeGenre = "all",
    isLoading = false,
    onSelectGenre,
}: SeasonSectionProps) {
    const viewAllHref =
        activeGenre && activeGenre !== "all"
            ? `/anime?genre=${encodeURIComponent(activeGenre)}`
            : "/anime";

    return (
        <section className="space-y-5">
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                    <span className="mt-1 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400">
                        <LayoutGrid className="h-5 w-5" />
                    </span>

                    <div>
                        <h2 className="text-xl font-bold text-white sm:text-2xl">
                            Popular This Season
                        </h2>
                        <p className="text-xs text-slate-400 sm:text-sm">
                            Anime populer yang sedang tayang dan bisa difilter per genre.
                        </p>
                    </div>
                </div>

                <Link
                    href={viewAllHref}
                    className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-blue-400 transition hover:text-blue-300"
                >
                    Lihat Semua
                    <ArrowRight className="h-4 w-4" />
                </Link>
            </div>

            <GenreFilter
                activeGenre={activeGenre}
                onSelectGenre={onSelectGenre}
            />

            {isLoading ? (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div
                            key={i}
                            className="aspect-[16/10] animate-pulse rounded-2xl border border-white/10 bg-white/5"
                        />
                    ))}
                </div>
            ) : (
                <AnimeGrid
                    animes={animes}
                    emptyMessage="Belum ada anime musim ini untuk genre yang dipilih."
                />
            )}

            <Link
                href={viewAllHref}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#0d1426] px-6 py-4 text-sm font-semibold text-white transition hover:border-blue-500/40 hover:bg-white/10"
            >
                <LayoutGrid className="h-4 w-4 text-blue-400" />
                Jelajahi lebih banyak anime lainnya!
                <ArrowRight className="h-4 w-4 text-slate-400" />
            </Link>
        </section>
    );
}
