"use client";

import Link from "next/link";
import { AlertTriangle, Compass, RotateCcw } from "lucide-react";

export default function WatchlistError({
    retry,
}: {
    error: unknown;
    retry: () => void;
}) {
    return (
        <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/15 text-red-400">
                <AlertTriangle className="h-7 w-7" />
            </span>
            <h1 className="mt-4 text-2xl font-bold text-white">
                Gagal Memuat Watchlist
            </h1>
            <p className="mt-2 text-sm text-slate-400">
                Terjadi kendala saat mengambil data watchlist kamu. Silakan coba
                muat ulang halaman.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                    type="button"
                    onClick={() => retry()}
                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
                >
                    <RotateCcw className="h-4 w-4" />
                    Coba Lagi
                </button>
                <Link
                    href="/anime"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
                >
                    <Compass className="h-4 w-4" />
                    Jelajahi Anime
                </Link>
            </div>
        </div>
    );
}

