"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { AlertCircle, Info, RotateCcw, SearchX } from "lucide-react";
import type { Anime, CatalogDetailResponse } from "@/types/anime";
import AnimeDetailHero from "@/components/anime/AnimeDetailHero";

export default function AnimeDetailPage() {
    const params = useParams<{ id: string }>();
    const id = params?.id;

    const [anime, setAnime] = useState<Anime | null>(null);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [notice, setNotice] = useState<string | null>(null);
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        if (!id) return;
        const controller = new AbortController();

        async function loadDetail() {
            setLoading(true);
            setNotFound(false);
            setError(null);
            setNotice(null);
            try {
                const res = await fetch(`/api/catalog/${encodeURIComponent(id)}`, {
                    signal: controller.signal,
                });
                if (res.status === 404 || res.status === 400) {
                    setNotFound(true);
                    return;
                }
                if (!res.ok) {
                    setError(
                        "Gagal memuat detail anime dari server. Silakan coba lagi."
                    );
                    return;
                }
                const json = (await res.json()) as CatalogDetailResponse<Anime>;
                setAnime(json.data);
                if (json.source === "fallback" && json.message) {
                    setNotice(json.message);
                }
            } catch (err) {
                if ((err as Error).name !== "AbortError") {
                    setError(
                        "Koneksi terputus saat mengambil detail anime. Silakan coba lagi."
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadDetail();
        return () => controller.abort();
    }, [id, reloadKey]);

    if (loading) {
        return (
            <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
                <div className="h-5 w-44 animate-pulse rounded bg-white/10" />
                <div className="h-[380px] animate-pulse rounded-3xl border border-white/10 bg-white/5" />
                <div className="h-40 animate-pulse rounded-3xl border border-white/10 bg-white/5" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/15 text-red-400">
                    <AlertCircle className="h-7 w-7" />
                </span>
                <h1 className="mt-4 text-2xl font-bold text-white">
                    Gagal Memuat Detail Anime
                </h1>
                <p className="mt-2 text-sm text-slate-400">{error}</p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                        type="button"
                        onClick={() => setReloadKey((prev) => prev + 1)}
                        className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
                    >
                        <RotateCcw className="h-4 w-4" />
                        Coba Lagi
                    </button>
                    <Link
                        href="/anime"
                        className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
                    >
                        Kembali ke Katalog
                    </Link>
                </div>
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
                    Data anime dengan ID tersebut tidak tersedia di katalog kami.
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
        <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
            {notice && (
                <div
                    role="status"
                    className="flex items-center gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200 sm:text-sm"
                >
                    <Info className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>{notice}</span>
                </div>
            )}
            <AnimeDetailHero anime={anime} />
        </div>
    );
}
