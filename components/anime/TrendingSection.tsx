import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import type { Anime } from "@/types/anime";
import AnimeGrid from "./AnimeGrid";

interface TrendingSectionProps {
    animes: Anime[];
}

export default function TrendingSection({ animes }: TrendingSectionProps) {
    return (
        <section>
            <div className="mb-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                    <Flame className="h-6 w-6 text-orange-500" />
                    <h2 className="text-xl font-bold text-white sm:text-2xl">
                        Trending Anime
                    </h2>
                </div>

                <Link
                    href="/anime"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 transition hover:text-blue-300"
                >
                    Lihat Semua
                    <ArrowRight className="h-4 w-4" />
                </Link>
            </div>

            <AnimeGrid animes={animes} />
        </section>
    );
}