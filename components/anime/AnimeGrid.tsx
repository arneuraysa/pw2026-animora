import type { Anime } from "@/types/anime";
import AnimeCard from "./AnimeCard";

interface AnimeGridProps {
    animes: Anime[];
    emptyMessage?: string;
}

export default function AnimeGrid({
    animes,
    emptyMessage = "Belum ada anime yang ditemukan.",
}: AnimeGridProps) {
    if (!animes.length) {
        return (
            <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-12 text-center text-sm text-slate-400">
                {emptyMessage}
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {animes.map((anime) => (
                <AnimeCard key={anime.mal_id} anime={anime} />
            ))}
        </div>
    );
}