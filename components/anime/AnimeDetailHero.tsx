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

    const animeInfo = [
        {
            key: "score",
            show: true,
            content: (
                <>
                    <Star className="h-4 w-4 shrink-0 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-white">
                        {anime.score ? anime.score.toFixed(2) : "N/A"}
                    </span>
                    {anime.scored_by && (
                        <span className="truncate text-[10px] text-slate-400 sm:text-xs">
                            ({anime.scored_by.toLocaleString("id-ID")} fans)
                        </span>
                    )}
                </>
            ),
        },
        {
            key: "episodes",
            show: true,
            content: (
                <>
                    <Tv className="h-4 w-4 shrink-0 text-blue-400" />
                    <span>{anime.episodes ?? "?"} Episode</span>
                </>
            ),
        },
        {
            key: "duration",
            show: Boolean(anime.duration),
            content: (
                <>
                    <Clock className="h-4 w-4 shrink-0 text-blue-400" />
                    <span>{anime.duration}</span>
                </>
            ),
        },
        {
            key: "season",
            show: Boolean(anime.season || anime.year),
            content: (
                <>
                    <Calendar className="h-4 w-4 shrink-0 text-blue-400" />
                    <span className="capitalize">
                        {[anime.season, anime.year].filter(Boolean).join(" ")}
                    </span>
                </>
            ),
        },
        {
            key: "studio",
            show: Boolean(anime.studios?.length),
            content: (
                <>
                    <Building2 className="h-4 w-4 shrink-0 text-blue-400" />
                    <span className="break-words">
                        {anime.studios?.map((s) => s.name).join(", ")}
                    </span>
                </>
            ),
        },
    ].filter((item) => item.show);

    return (
        <div className="space-y-6 sm:space-y-8">
            <Link
                href="/anime"
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 transition hover:text-white sm:text-sm"
            >
                <ArrowLeft className="h-4 w-4" />
                Kembali ke Daftar Anime
            </Link>

            <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1426] p-4 sm:rounded-3xl sm:p-8">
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

                <div className="relative z-10 flex flex-col gap-6 sm:gap-8 md:flex-row">
                    <div className="relative mx-auto flex aspect-[2/3] w-44 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl sm:w-52 md:mx-0 md:w-64">
                        {imageUrl && !posterError ? (
                            <Image
                                src={imageUrl}
                                alt={title}
                                fill
                                priority
                                sizes="(max-width: 640px) 176px, (max-width: 768px) 208px, 256px"
                                className="object-cover"
                                onError={() => setPosterError(true)}
                            />
                        ) : (
                            <Film className="h-12 w-12 text-slate-600" />
                        )}
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-center">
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

                        <h1 className="mt-4 break-words text-2xl font-extrabold leading-tight text-white sm:text-4xl">
                            {title}
                        </h1>

                        {anime.title_japanese && (
                            <p className="mt-2 break-words text-xs text-slate-400 sm:text-sm">
                                {anime.title_japanese}
                            </p>
                        )}

                        {/* Informasi Anime */}
                        <div className="mt-4 grid grid-cols-6 items-stretch gap-2 text-xs text-slate-300 sm:mt-5 sm:flex sm:flex-wrap sm:gap-3 sm:text-sm">
                            {animeInfo.map((item) => (
                                <div
                                    key={item.key}
                                    className={`col-span-2 flex min-w-0 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2 py-3 text-center sm:col-span-1 sm:justify-start sm:px-3 sm:py-2`}
                                >
                                    {item.content}
                                </div>
                            ))}
                        </div>

                        {anime.genres?.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
                                {anime.genres.map((genre) => (
                                    <Link
                                        key={genre.mal_id}
                                        href={`/anime?genre=${genre.mal_id}`}
                                        className="rounded-full border border-blue-500/30 bg-blue-600/15 px-3 py-1 text-xs font-medium text-blue-300 transition hover:bg-blue-600 hover:text-white"
                                    >
                                        {genre.name}
                                    </Link>
                                ))}
                            </div>
                        )}

                        <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3">
                            {anime.trailer?.url && (
                                <a
                                    href={anime.trailer.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 sm:w-auto"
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
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15 sm:w-auto"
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

            <section className="rounded-2xl border border-white/10 bg-[#0d1426] p-4 sm:rounded-3xl sm:p-8">
                <h2 className="mb-3 text-lg font-bold text-white sm:text-xl">
                    Sinopsis
                </h2>

                <p className="whitespace-pre-line text-sm leading-relaxed text-slate-300 sm:text-base">
                    {anime.synopsis || "Sinopsis belum tersedia untuk anime ini."}
                </p>
            </section>
        </div>
    );
}
