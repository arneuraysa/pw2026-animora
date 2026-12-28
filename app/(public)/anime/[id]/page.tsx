import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Info } from "lucide-react";
import AnimeDetailHero from "@/components/anime/AnimeDetailHero";
import { fetchAnimeDetailById } from "@/lib/jikan";

interface AnimeDetailPageProps {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({
    params,
}: AnimeDetailPageProps): Promise<Metadata> {
    const { id } = await params;
    const numericId = Number(id);

    if (!Number.isInteger(numericId) || numericId <= 0) {
        return {
            title: "Anime Tidak Ditemukan | Animora",
            description: "Detail anime tidak ditemukan di katalog Animora.",
        };
    }

    try {
        const result = await fetchAnimeDetailById(numericId);
        if (!result) {
            return {
                title: "Anime Tidak Ditemukan | Animora",
                description: "Detail anime tidak ditemukan di katalog Animora.",
            };
        }

        const title = result.data.title_english || result.data.title;
        return {
            title: `${title} | Animora`,
            description:
                result.data.synopsis?.slice(0, 155) ||
                `Informasi lengkap, skor, dan watchlist untuk ${title} di Animora.`,
        };
    } catch {
        return {
            title: "Detail Anime | Animora",
            description: "Detail informasi anime di katalog Animora.",
        };
    }
}

export default async function AnimeDetailPage({
    params,
}: AnimeDetailPageProps) {
    const { id } = await params;
    const numericId = Number(id);

    if (!Number.isInteger(numericId) || numericId <= 0) {
        notFound();
    }

    const result = await fetchAnimeDetailById(numericId);
    if (!result) {
        notFound();
    }

    return (
        <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
            {result.source === "fallback" && result.message && (
                <div
                    role="status"
                    className="flex items-center gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200 sm:text-sm"
                >
                    <Info className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>{result.message}</span>
                </div>
            )}
            <AnimeDetailHero anime={result.data} />
        </div>
    );
}
