"use client";

import { useRouter } from "next/navigation";
import {
    Clapperboard,
    Coffee,
    Cpu,
    Eye,
    Ghost,
    Heart,
    LayoutGrid,
    Mountain,
    Search,
    Smile,
    Sparkles,
    Swords,
} from "lucide-react";
import { POPULAR_GENRES } from "@/lib/constants";

const genreIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    all: LayoutGrid,
    "1": Swords,
    "2": Mountain,
    "4": Smile,
    "7": Search,
    "8": Clapperboard,
    "10": Sparkles,
    "22": Heart,
    "24": Cpu,
    "36": Coffee,
    "37": Ghost,
    "41": Eye,
};

interface GenreFilterProps {
    activeGenre?: string;
    currentQuery?: string;
    onSelectGenre?: (genreId: string) => void;
    preserveParams?: Record<string, string | undefined>;
}

export default function GenreFilter({
    activeGenre = "all",
    currentQuery = "",
    onSelectGenre,
    preserveParams,
}: GenreFilterProps) {
    const router = useRouter();

    function handleSelect(genreId: string) {
        if (onSelectGenre) {
            onSelectGenre(genreId);
            return;
        }

        const params = new URLSearchParams();
        if (currentQuery.trim()) params.set("q", currentQuery.trim());
        if (genreId !== "all") params.set("genre", genreId);
        if (preserveParams) {
            for (const [key, value] of Object.entries(preserveParams)) {
                if (value && value !== "all") {
                    params.set(key, value);
                }
            }
        }
        const qs = params.toString();
        router.push(qs ? `/anime?${qs}` : "/anime");
    }

    return (
        <div className="flex flex-wrap items-center gap-2.5">
            {POPULAR_GENRES.map((genre) => {
                const Icon = genreIcons[genre.id] ?? LayoutGrid;
                const isActive = activeGenre === genre.id;

                return (
                    <button
                        key={genre.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => handleSelect(genre.id)}
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                            isActive
                                ? "border-blue-500 bg-blue-600 text-white shadow-md shadow-blue-600/30"
                                : "border-white/10 bg-[#0d1426] text-slate-300 hover:border-blue-500/40 hover:bg-white/10 hover:text-white"
                        }`}
                    >
                        <Icon className="h-3.5 w-3.5" />
                        {genre.label}
                    </button>
                );
            })}
        </div>
    );
}
