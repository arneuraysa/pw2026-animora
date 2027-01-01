import Link from "next/link";
import { ArrowRight, Tags } from "lucide-react";
import { listAdminGenres } from "@/lib/admin-anime-store";

export const dynamic = "force-dynamic";

export default async function AdminGenresPage() {
    const genres = await listAdminGenres();

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400">
                    <Tags className="h-5 w-5" />
                </span>
                <div>
                    <h1 className="text-2xl font-bold text-white sm:text-3xl">
                        Daftar Genre
                    </h1>
                    <p className="text-sm text-slate-400">
                        Ringkasan kategori genre dan jumlah anime pada masing-masing
                        genre.
                    </p>
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {genres.map((genre) => (
                    <div
                        key={genre.id}
                        className="flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0d1426] p-4 sm:p-5"
                    >
                        <div className="min-w-0 flex-1">
                            <h2 className="truncate text-base font-bold text-white">
                                {genre.name}
                            </h2>
                            <p className="mt-0.5 truncate text-xs text-slate-400">
                                Slug: {genre.slug} • ID: {genre.id}
                            </p>
                        </div>

                        <div className="shrink-0 text-right">
                            <p className="text-xl font-extrabold text-blue-400">
                                {genre.animeCount}
                            </p>
                            <p className="text-[11px] text-slate-400">anime</p>
                        </div>
                    </div>
                ))}
            </div>

            <div>
                <Link
                    href="/admin/anime"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300"
                >
                    Kelola anime berdasarkan genre
                    <ArrowRight className="h-4 w-4" />
                </Link>
            </div>
        </div>
    );
}
