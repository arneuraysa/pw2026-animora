import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Info } from "lucide-react";
import AnimeDetailHero from "@/components/anime/AnimeDetailHero";
import { fetchAnimeDetailById } from "@/lib/jikan";

interface AnimeDetailPageProps {
    params: Promise<{ id: string }>;
}

function truncateDescription(text: string | null, maxLength = 155): string | null {
    if (!text) return null;
    const normalized = text.replace(/\s+/g, " ").trim();
    if (!normalized) return null;
    if (normalized.length <= maxLength) return normalized;

    const sliced = normalized.slice(0, maxLength);
    const lastSpace = sliced.lastIndexOf(" ");
    const clean = lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced;
    return `${clean}...`;
}

export async function generateMetadata({
    params,
}: AnimeDetailPageProps): Promise<Metadata> {
    const { id } = await params;
    const numericId = Number(id);

    if (!Number.isInteger(numericId) || numericId <= 0) {
        return {
            title: "Anime Tidak Ditemukan",
            description: "Detail anime tidak ditemukan di katalog Animora.",
            robots: {
                index: false,
                follow: false,
            },
        };
    }

    try {
        const result = await fetchAnimeDetailById(numericId);
        if (!result) {
            return {
                title: "Anime Tidak Ditemukan",
                description: "Detail anime tidak ditemukan di katalog Animora.",
                robots: {
                    index: false,
                    follow: false,
                },
            };
        }

        const anime = result.data;
        const title = anime.title_english || anime.title;
        const description =
            truncateDescription(anime.synopsis) ||
            `Informasi lengkap, skor, dan watchlist untuk ${title} di Animora.`;
        const imageUrl =
            anime.banner_image ||
            anime.images?.webp?.large_image_url ||
            anime.images?.jpg?.large_image_url ||
            anime.images?.jpg?.image_url ||
            null;
        const canonical = `/anime/${numericId}`;
        const fullTitle = `${title} | Animora`;

        return {
            title,
            description,
            alternates: {
                canonical,
            },
            openGraph: {
                type: "article",
                locale: "id_ID",
                siteName: "Animora",
                url: canonical,
                title: fullTitle,
                description,
                images: [
                    imageUrl
                        ? { url: imageUrl, alt: title }
                        : { url: "/images/Logo_Animora.PNG", alt: "Logo Animora" },
                ],
            },
            twitter: {
                card: imageUrl ? "summary_large_image" : "summary",
                title: fullTitle,
                description,
                images: [imageUrl ?? "/images/Logo_Animora.PNG"],
            },
        };
    } catch {
        return {
            title: "Detail Anime",
            description: "Detail informasi anime di katalog Animora.",
            alternates: {
                canonical: `/anime/${numericId}`,
            },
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
