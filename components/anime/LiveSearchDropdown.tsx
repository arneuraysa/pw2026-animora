"use client";

import Image from "next/image";
import Link from "next/link";
import { Loader2, Star } from "lucide-react";
import type { Anime } from "@/Types/anime";

interface LiveSearchDropdownProps {
    results: Anime[];
    isLoading: boolean;
    query: string;
    onSelect: () => void;
}

export default function LiveSearchDropdown({
    results,
    isLoading,
    query,
    onSelect,
}: LiveSearchDropdownProps) {
    if (!query.trim()) return null;

    return (
        <div className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1426]/95 shadow-2xl backdrop-blur-xl">
            {isLoading ? (
                <div className="flex items-center justify-center gap-2 px-4 py-6 text-sm text-slate-400">
                    <Loader2 className="h-4 w-4 animate-spin text-blue-400" />
                    Mencari anime...
                </div>
            ) : results.length === 0 ? (
                <div className="px-4 py-6 text-center text-sm text-slate-400">
                    Tidak ditemukan hasil untuk &ldquo;{query}&rdquo;.
                </div>
            ) : (
                <ul className="divide-y divide-white/5">
                    {results.map((anime) => {
                        const img =
                            anime.images?.webp?.image_url || anime.images?.jpg?.image_url;
                        const title = anime.title_english || anime.title;

                        return (
                            <li key={anime.mal_id}>
                                <Link
                                    href={`/anime/${anime.mal_id}`}
                                    onClick={onSelect}
                                    className="flex items-center gap-3 px-4 py-3 transition hover:bg-white/5"
                                >
                                    <div className="relative h-14 w-10 shrink-0 overflow-hidden rounded-lg bg-slate-800">
                                        <Image
                                            src={img}
                                            alt={title}
                                            fill
                                            sizes="40px"
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-semibold text-white">
                                            {title}
                                        </p>
                                        <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-400">
                                            <span className="inline-flex items-center gap-1">
                                                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                                {anime.score ? anime.score.toFixed(1) : "N/A"}
                                            </span>
                                            {anime.type && <span>• {anime.type}</span>}
                                            {anime.year && <span>• {anime.year}</span>}
                                        </div>
                                    </div>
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
                            Lihat semua hasil untuk &ldquo;{query}&rdquo; →
                        </Link>
                    </li>
                </ul>
            )}
        </div>
    );
}