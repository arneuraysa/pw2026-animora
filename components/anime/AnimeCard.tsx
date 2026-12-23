import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import type { Anime } from "@/Types/anime";

interface AnimeCardProps {
    anime: Anime;
}

export default function AnimeCard({ anime }: AnimeCardProps) {
    const imageUrl =
        anime.images?.webp?.large_image_url ||
        anime.images?.jpg?.large_image_url ||
        anime.images?.jpg?.image_url;

    const mainGenre = anime.genres?.[0]?.name;
    const displayTitle = anime.title_english || anime.title;

    return (
        <Link
            href={`/anime/${anime.mal_id}`}
            className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-blue-600/20"
        >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                    src={imageUrl}
                    alt={displayTitle}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-[#080d1a]/30 to-transparent" />

                {mainGenre && (
                    <span className="absolute right-2.5 top-2.5 rounded-full bg-blue-600/90 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                        {mainGenre}
                    </span>
                )}

                <div className="absolute inset-x-0 bottom-0 p-3">
                    <h3 className="line-clamp-1 text-sm font-bold text-white group-hover:text-blue-300">
                        {displayTitle}
                    </h3>
                    <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-300">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        <span className="font-medium text-white">
                            {anime.score ? anime.score.toFixed(1) : "N/A"}
                        </span>
                        {anime.type && (
                            <>
                                <span>•</span>
                                <span>{anime.type}</span>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
}