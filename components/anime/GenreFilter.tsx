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
        <div className="grid w-full grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-2 lg:grid-cols-12 lg:gap-1.5">
            {POPULAR_GENRES.map((genre) => {
                const Icon = genreIcons[genre.id] ?? LayoutGrid;
                const isActive = activeGenre === genre.id;

                return (
                    <button
                        key={genre.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => handleSelect(genre.id)}
                        className={`flex min-w-0 w-full items-center justify-center gap-0.5 rounded-xl border px-0.5 py-2 text-[10px] font-semibold leading-tight transition sm:gap-1 sm:px-1 sm:text-[10px] lg:gap-0.5 lg:px-0.5 lg:text-[9px] ${
                            isActive
                                ? "border-blue-500 bg-blue-600 text-white shadow-md shadow-blue-600/30"
                                : "border-white/10 bg-[#0d1426] text-slate-300 hover:border-blue-500/40 hover:bg-white/10 hover:text-white"
                        }`}
                    >
                        <Icon className="h-3 w-3 shrink-0 lg:h-2.5 lg:w-2.5" />
                        <span className="whitespace-nowrap">
                            {genre.label}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}