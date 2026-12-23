import Link from "next/link";
import { Compass, Home } from "lucide-react";

export default function GlobalNotFound() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#080d1a] px-4 text-center text-white">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-400">
                404
            </p>
            <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                Halaman Tidak Ditemukan
            </h1>
            <p className="mt-3 max-w-md text-sm text-slate-400">
                Maaf, halaman yang kamu tuju tidak tersedia atau sudah dipindahkan.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
                >
                    <Home className="h-4 w-4" />
                    Ke Beranda
                </Link>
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
