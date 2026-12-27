"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, Film, Loader2, RotateCcw, Star } from "lucide-react";
import type { Anime } from "@/types/anime";

interface LiveSearchDropdownProps {
    id?: string;
    results: Anime[];
    isLoading: boolean;
    error: string | null;
    isFallback?: boolean;
    query: string;
    activeIndex: number;
    onHoverIndex: (index: number) => void;
    onRetry: () => void;
    onSelect: () => void;
}

export default function LiveSearchDropdown({
    id = "live-search-listbox",
    results,
    isLoading,
    error,
    isFallback = false,
    query,
    activeIndex,
    onHoverIndex,
    onRetry,
    onSelect,
}: LiveSearchDropdownProps) {
    const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

    if (!query.trim()) return null;

    return (
        <div
            id={id}
            role="listbox"
            className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1426]/95 shadow-2xl backdrop-blur-xl"
        >
            {isLoading ? (
                <div className="flex items-center justify-center gap-2 px-4 py-6 text-sm text-slate-400">
                    <Loader2 className="h-4 w-4 animate-spin text-blue-400" />
                    Mencari anime &ldquo;{query.trim()}&rdquo;...
                </div>
            ) : error ? (
                <div className="flex flex-col items-center gap-2.5 px-4 py-6 text-center">
                    <div className="flex items-center gap-2 text-sm text-red-300">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{error}</span>
                    </div>
                    <button
                        type="button"
                        onClick={onRetry}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/10"
                    >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Coba Lagi
                    </button>
                </div>
            ) : results.length === 0 ? (
                <div className="px-4 py-6 text-center text-sm text-slate-400">
                    Tidak ditemukan hasil untuk &ldquo;{query.trim()}&rdquo;.
                </div>
            ) : (
                <ul className="divide-y divide-white/5">
                    {isFallback && (
                        <li className="bg-amber-500/10 px-4 py-1.5 text-[11px] font-medium text-amber-200">
                            Menampilkan hasil dari katalog cadangan.
                        </li>
                    )}
                    {results.map((anime, idx) => {
                        const img =
                            anime.images?.webp?.image_url ||
                            anime.images?.jpg?.image_url;
                        const title = anime.title_english || anime.title;
                        const isActive = idx === activeIndex;
                        const showFallback = !img || failedImages[anime.mal_id];

                        return (
                            <li
                                key={anime.mal_id}
                                id={`${id}-option-${idx}`}
                                role="option"
                                aria-selected={isActive}
                            >
                                <Link
                                    href={`/anime/${anime.mal_id}`}
                                    onClick={onSelect}
                                    onMouseEnter={() => onHoverIndex(idx)}
                                    className={`flex items-center gap-3 px-4 py-3 transition ${
                                        isActive ? "bg-blue-600/20" : "hover:bg-white/5"
                                    }`}
                                >
                                    <div className="relative flex h-14 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-800">
                                        {showFallback ? (
                                            <Film className="h-4 w-4 text-slate-500" />
                                        ) : (
                                            <Image
                                                src={img}
                                                alt={title}
                                                fill
                                                sizes="40px"
                                                className="object-cover"
                                                onError={() =>
                                                    setFailedImages((prev) => ({
                                                        ...prev,
                                                        [anime.mal_id]: true,
                                                    }))
                                                }
                                            />
                                        )}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-semibold text-white">
                                            {title}
                                        </p>
                                        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-400">
                                            <span className="inline-flex items-center gap-1">
                                                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                                {anime.score
                                                    ? anime.score.toFixed(1)
                                                    : "N/A"}
                                            </span>
                                            {anime.type && <span>• {anime.type}</span>}
                                            {anime.episodes && (
                                                <span>• {anime.episodes} ep</span>
                                            )}
                                            {anime.year && <span>• {anime.year}</span>}
                                        </div>
                                    </div>
                                    {anime.genres?.[0]?.name && (
                                        <span className="hidden shrink-0 rounded-full border border-blue-500/30 bg-blue-600/15 px-2.5 py-0.5 text-[10px] font-semibold text-blue-300 sm:inline-flex">
                                            {anime.genres[0].name}
                                        </span>
                                    )}
                                </Link>
                            </li>
                        );
                    })}
                    <li>
                        <Link
                            href={`/anime?q=${encodeURIComponent(query.trim())}`}
                            onClick={onSelect}
                            className="block px-4 py-2.5 text-center text-xs font-semibold text-blue-400 transition hover:bg-white/5 hover:text-blue-300"
                        >
                            Lihat semua hasil untuk &ldquo;{query.trim()}&rdquo; →
                        </Link>
                    </li>
                </ul>
            )}
        </div>
    );
}
