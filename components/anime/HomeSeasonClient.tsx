"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, Info, RotateCcw } from "lucide-react";
import type { Anime, CatalogListResponse } from "@/types/anime";
import SeasonSection from "@/components/anime/SeasonSection";

interface HomeSeasonClientProps {
    initialSeasonal: Anime[];
    initialNotice?: string | null;
}

export default function HomeSeasonClient({
    initialSeasonal,
    initialNotice = null,
}: HomeSeasonClientProps) {
    const [seasonal, setSeasonal] = useState<Anime[]>(initialSeasonal);
    const [activeGenre, setActiveGenre] = useState("all");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [seasonNotice, setSeasonNotice] = useState<string | null>(null);
    const abortRef = useRef<AbortController | null>(null);

    useEffect(() => {
        return () => {
            abortRef.current?.abort();
        };
    }, []);

    async function handleSelectGenre(genreId: string) {
        abortRef.current?.abort();
        const controller = new AbortController();
        abortRef.current = controller;

        setActiveGenre(genreId);
        setIsLoading(true);
        setError(null);
        setSeasonNotice(null);

        try {
            const qs =
                genreId !== "all"
                    ? `?section=seasonal&genre=${encodeURIComponent(genreId)}&limit=6`
                    : "?section=seasonal&limit=6";

            const res = await fetch(`/api/catalog${qs}`, {
                signal: controller.signal,
            });

            if (!res.ok) {
                throw new Error(`HTTP ${res.status}`);
            }

            const json = (await res.json()) as CatalogListResponse<Anime>;
            setSeasonal(json.data ?? []);

            if (
                json.source === "fallback" &&
                json.message &&
                json.message !== initialNotice
            ) {
                setSeasonNotice(json.message);
            }
        } catch (err) {
            if ((err as Error).name !== "AbortError") {
                setError(
                    "Gagal memuat anime musim ini untuk genre tersebut. Silakan coba lagi."
                );
            }
        } finally {
            if (!controller.signal.aborted) {
                setIsLoading(false);
            }
        }
    }

    return (
        <div className="space-y-4">
            {seasonNotice && (
                <div
                    role="status"
                    className="flex items-center gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200 sm:text-sm"
                >
                    <Info className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>{seasonNotice}</span>
                </div>
            )}

            {error && (
                <div
                    role="alert"
                    className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 px-5 py-3.5 text-sm text-red-200 sm:flex-row sm:items-center"
                >
                    <div className="flex items-center gap-2.5">
                        <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                        <span>{error}</span>
                    </div>

                    <button
                        type="button"
                        onClick={() => handleSelectGenre(activeGenre)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-red-500/20 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-red-500/30"
                    >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Coba Lagi
                    </button>
                </div>
            )}

            <SeasonSection
                animes={seasonal}
                activeGenre={activeGenre}
                isLoading={isLoading}
                onSelectGenre={handleSelectGenre}
            />
        </div>
    );
}
