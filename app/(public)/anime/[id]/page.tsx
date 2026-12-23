"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { SearchX } from "lucide-react";
import type { Anime, JikanDetailResponse } from "@/types/anime";
import AnimeDetailHero from "@/components/anime/AnimeDetailHero";

export default function AnimeDetailPage() {
    const params = useParams<{ id: string }>();
    const id = params?.id;

    const [anime, setAnime] = useState<Anime | null>(null);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        if (!id) return;
        let active = true;

        async function loadDetail() {
            setLoading(true);
            setNotFound(false);
            try {
                const res = await fetch(`https://api.jikan.moe/v4/anime/${id}/full`);
                if (res.status === 404 || !res.ok) {
                    if (active) setNotFound(true);
                    return;
                }
                const json = (await res.json()) as JikanDetailResponse<Anime>;
                if (active) setAnime(json.data);
            } catch {
                if (active) setNotFound(true);
            } finally {
                if (active) setLoading(false);
            }
        }

        loadDetail();
        return () => {
            active = false;
        };
    }, [id]);

    if (loading) {
        return (
            <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
                <div className="h-5 w-44 animate-pulse rounded bg-white/10" />
                <div className="h-[380px] animate-pulse rounded-3xl border border-white/10 bg-white/5" />
                <div className="h-40 animate-pulse rounded-3xl border border-white/10 bg-white/5" />
            </div>
        );
    }

    if (notFound || !anime) {
        return (
            <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
                <SearchX className="h-14 w-14 text-slate-500" />
                <h1 className="mt-4 text-2xl font-bold text-white">
                    Anime Tidak Ditemukan
                </h1>
                <p className="mt-2 text-sm text-slate-400">
                    Data anime dengan ID tersebut tidak tersedia atau koneksi ke API Jikan
                    sedang terputus.
                </p>
                <Link
                    href="/anime"
                    className="mt-6 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
                >
                    Kembali ke Daftar Anime
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <AnimeDetailHero anime={anime} />
        </div>
    );
}