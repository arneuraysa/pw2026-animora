"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowLeft,
    Building2,
    Calendar,
    Clock,
    Film,
    Play,
    Star,
    Tv,
} from "lucide-react";
import type { Anime } from "@/types/anime";
import AnimeWatchlistActions from "@/components/watchlist/AnimeWatchlistActions";

interface AnimeDetailHeroProps {
    anime: Anime;
}

export default function AnimeDetailHero({ anime }: AnimeDetailHeroProps) {
    const [posterError, setPosterError] = useState(false);
    const [bannerError, setBannerError] = useState(false);

    const imageUrl =
        anime.images?.webp?.large_image_url ||
        anime.images?.jpg?.large_image_url ||
        anime.images?.jpg?.image_url;

    const backdropUrl = anime.banner_image || imageUrl;
    const title = anime.title_english || anime.title;

    return (
        <div className="space-y-8">
            <Link
                href="/anime"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
            >
                <ArrowLeft className="h-4 w-4" />
                Kembali ke Daftar Anime
            </Link>

            <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0d1426] p-6 sm:p-8">
                {backdropUrl && !bannerError && (
                    <div className="absolute inset-0 opacity-25">
                        <Image
                            src={backdropUrl}
                            alt={title}
                            fill
                            sizes="100vw"
                            className="object-cover blur-xl"
                            onError={() => setBannerError(true)}
                        />
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-[#080d1a]/75 to-[#080d1a]/60" />

                <div className="relative z-10 flex flex-col gap-8 md:flex-row">
                    <div className="relative mx-auto flex aspect-[2/3] w-52 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl md:mx-0 md:w-64">
                        {imageUrl && !posterError ? (
                            <Image
                                src={imageUrl}
                                alt={title}
                                fill
                                priority
                                sizes="(max-width: 768px) 208px, 256px"
                                className="object-cover"
                                onError={() => setPosterError(true)}
                            />
                        ) : (
                            <Film className="h-12 w-12 text-slate-600" />
                        )}
                    </div>

                    <div className="flex flex-1 flex-col justify-center">
                        <div className="flex flex-wrap items-center gap-2">
                            {anime.type && (
                                <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                                    {anime.type}
                                </span>
                            )}
                            {anime.status && (
                                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
                                    {anime.status}
                                </span>
                            )}
                            {anime.rating && (
                                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-300">
                                    {anime.rating}
                                </span>
                            )}
                        </div>

                        <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
                            {title}
                        </h1>
                        {anime.title_japanese && (
                            <p className="mt-1 text-sm text-slate-400">
                                {anime.title_japanese}
                            </p>
                        )}

                        <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-300">
                            <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                <span className="font-bold text-white">
                                    {anime.score ? anime.score.toFixed(2) : "N/A"}
                                </span>
                                {anime.scored_by && (
                                    <span className="text-xs text-slate-400">
                                        ({anime.scored_by.toLocaleString("id-ID")} fans)
                                    </span>
                                )}
                            </div>

                            <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                                <Tv className="h-4 w-4 text-blue-400" />
                                <span>{anime.episodes ?? "?"} Episode</span>
                            </div>

                            {anime.duration && (
                                <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                                    <Clock className="h-4 w-4 text-blue-400" />
                                    <span>{anime.duration}</span>
                                </div>
                            )}

                            {(anime.season || anime.year) && (
                                <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 capitalize">
                                    <Calendar className="h-4 w-4 text-blue-400" />
                                    <span>
                                        {[anime.season, anime.year].filter(Boolean).join(" ")}
                                    </span>
                                </div>
                            )}

                            {anime.studios?.length > 0 && (
                                <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                                    <Building2 className="h-4 w-4 text-blue-400" />
                                    <span>{anime.studios.map((s) => s.name).join(", ")}</span>
                                </div>
                            )}
                        </div>

                        {anime.genres?.length > 0 && (
                            <div className="mt-5 flex flex-wrap gap-2">
                                {anime.genres.map((genre) => (
                                    <Link
                                        key={genre.mal_id}
                                        href={`/anime?genre=${genre.mal_id}`}
                                        className="rounded-full border border-blue-500/30 bg-blue-600/15 px-3.5 py-1 text-xs font-medium text-blue-300 transition hover:bg-blue-600 hover:text-white"
                                    >
                                        {genre.name}
                                    </Link>
                                ))}
                            </div>
                        )}

                        <div className="mt-6 flex flex-wrap gap-3">
                            {anime.trailer?.url && (
                                <a
                                    href={anime.trailer.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
                                >
                                    <Play className="h-4 w-4 fill-current" />
                                    Tonton Trailer
                                </a>
                            )}
                            {anime.url && (
                                <a
                                    href={anime.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15"
                                >
                                    <Film className="h-4 w-4" />
                                    Lihat Sumber Anime
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <AnimeWatchlistActions anime={anime} />

            <section className="rounded-3xl border border-white/10 bg-[#0d1426] p-6 sm:p-8">
                <h2 className="mb-3 text-xl font-bold text-white">Sinopsis</h2>
                <p className="whitespace-pre-line text-sm leading-relaxed text-slate-300 sm:text-base">
                    {anime.synopsis || "Sinopsis belum tersedia untuk anime ini."}
                </p>
            </section>
        </div>
    );
}
