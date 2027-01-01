import Link from "next/link";
import {
    Edit3,
    Film,
    LayoutDashboard,
    Plus,
    Radio,
    Star,
    Tags,
} from "lucide-react";
import { getAdminDashboardStats } from "@/lib/admin-anime-store";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
    const stats = await getAdminDashboardStats();
    const maxGenreCount = Math.max(
        1,
        ...stats.genreDistribution.map((g) => g.count)
    );

    const summaryCards = [
        {
            label: "Total Anime",
            value: stats.totalAnime,
            helper: "Terdaftar di katalog admin",
            icon: Film,
            accent: "bg-blue-600/20 text-blue-400",
        },
        {
            label: "Total Genre",
            value: stats.totalGenres,
            helper: "Kategori genre aktif",
            icon: Tags,
            accent: "bg-indigo-600/20 text-indigo-400",
        },
        {
            label: "Sedang Tayang",
            value: stats.airingCount,
            helper: "Status Currently Airing",
            icon: Radio,
            accent: "bg-emerald-600/20 text-emerald-400",
        },
        {
            label: "Rata-rata Skor",
            value: stats.averageScore ?? "-",
            helper: "Dari seluruh anime bernilai",
            icon: Star,
            accent: "bg-amber-500/20 text-amber-400",
        },
    ];

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400">
                        <LayoutDashboard className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                        <h1 className="text-xl font-bold text-white sm:text-3xl">
                            Dashboard Admin
                        </h1>
                        <p className="text-xs text-slate-400 sm:text-sm">
                            Ringkasan data anime, distribusi genre, dan aktivitas
                            terbaru.
                        </p>
                    </div>
                </div>

                <Link
                    href="/admin/anime/create"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
                >
                    <Plus className="h-4 w-4" />
                    Tambah Anime
                </Link>
            </div>

            {/* Summary Cards (ADM-02) */}
            <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
                {summaryCards.map((card) => {
                    const Icon = card.icon;
                    return (
                        <div
                            key={card.label}
                            className="min-w-0 rounded-2xl border border-white/10 bg-[#0d1426] p-4 sm:p-5"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                                    {card.label}
                                </p>
                                <span
                                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.accent}`}
                                >
                                    <Icon className="h-4 w-4" />
                                </span>
                            </div>
                            <p className="mt-3 text-3xl font-extrabold text-white">
                                {card.value}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                                {card.helper}
                            </p>
                        </div>
                    );
                })}
            </section>

            <div className="grid gap-6 lg:grid-cols-5">
                {/* Distribusi Genre */}
                <section className="min-w-0 rounded-2xl border border-white/10 bg-[#0d1426] p-4 sm:p-6 lg:col-span-2">
                    <div className="flex items-center justify-between">
                        <h2 className="text-base font-bold text-white">
                            Statistik Genre
                        </h2>
                        <span className="text-xs text-slate-400">
                            {stats.totalGenres} genre
                        </span>
                    </div>

                    <div className="mt-5 space-y-3.5">
                        {stats.genreDistribution.map((genre) => {
                            const widthPct = Math.round(
                                (genre.count / maxGenreCount) * 100
                            );
                            return (
                                <div key={genre.id} className="space-y-1.5">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="font-medium text-slate-200">
                                            {genre.name}
                                        </span>
                                        <span className="text-slate-400">
                                            {genre.count} anime
                                        </span>
                                    </div>
                                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                                        <div
                                            className="h-full rounded-full bg-blue-600 transition-all"
                                            style={{ width: `${widthPct}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Daftar Anime Terbaru */}
                <section className="min-w-0 rounded-2xl border border-white/10 bg-[#0d1426] p-4 sm:p-6 lg:col-span-3">
                    <div className="flex items-center justify-between">
                        <h2 className="text-base font-bold text-white">
                            Anime Terbaru Diperbarui
                        </h2>
                        <Link
                            href="/admin/anime"
                            className="text-xs font-semibold text-blue-400 hover:text-blue-300"
                        >
                            Lihat Semua →
                        </Link>
                    </div>

                    <div className="mt-5 divide-y divide-white/10">
                        {stats.recentAnimes.map((anime) => (
                            <div
                                key={anime.id}
                                className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                            >
                                <div className="flex min-w-0 items-center gap-3">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={anime.imageUrl}
                                        alt={anime.title}
                                        className="h-12 w-9 shrink-0 rounded-lg border border-white/10 object-cover"
                                    />
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-semibold text-white">
                                            {anime.title}
                                        </p>
                                        <p className="truncate text-xs text-slate-400">
                                            {anime.type} • {anime.status} •{" "}
                                            {anime.genres
                                                .map((g) => g.name)
                                                .slice(0, 2)
                                                .join(", ")}
                                        </p>
                                    </div>
                                </div>

                                <Link
                                    href={`/admin/anime/${anime.id}/edit`}
                                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
                                >
                                    <Edit3 className="h-3.5 w-3.5" />
                                    Edit
                                </Link>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
