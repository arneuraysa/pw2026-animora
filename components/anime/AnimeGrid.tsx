import { SearchX } from "lucide-react";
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
            <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-white/5 px-6 py-12 text-center">
                <SearchX className="h-8 w-8 text-slate-500" />
                <p className="text-sm text-slate-400">{emptyMessage}</p>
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
