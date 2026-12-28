"use client";

import Link from "next/link";
import { AlertCircle, RotateCcw } from "lucide-react";

export default function AnimeDetailError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/15 text-red-400">
                <AlertCircle className="h-7 w-7" />
            </span>
            <h1 className="mt-4 text-2xl font-bold text-white">
                Gagal Memuat Detail Anime
            </h1>
            <p className="mt-2 text-sm text-slate-400">
                {error.message ||
                    "Terjadi kesalahan saat mengambil detail anime dari server API."}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                    type="button"
                    onClick={() => reset()}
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
