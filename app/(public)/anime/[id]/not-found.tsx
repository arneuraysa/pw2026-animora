import Link from "next/link";
import { SearchX } from "lucide-react";

export default function AnimeDetailNotFound() {
    return (
        <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
            <SearchX className="h-14 w-14 text-slate-500" />
            <h1 className="mt-4 text-2xl font-bold text-white">
                Anime Tidak Ditemukan
            </h1>
            <p className="mt-2 text-sm text-slate-400">
                Data anime yang kamu cari tidak tersedia atau telah dihapus.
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
