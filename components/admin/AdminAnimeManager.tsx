"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Edit3, Plus, Search, Star } from "lucide-react";
import type { AdminAnime, AdminGenre } from "@/types/admin";
import DeleteAnimeButton from "@/components/admin/DeleteAnimeButton";

interface AdminAnimeManagerProps {
    initialAnimes: AdminAnime[];
    genres: AdminGenre[];
}

export default function AdminAnimeManager({
    initialAnimes,
    genres,
}: AdminAnimeManagerProps) {
    const [animes, setAnimes] = useState<AdminAnime[]>(initialAnimes);
    const [query, setQuery] = useState("");
    const [genreFilter, setGenreFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");

    const filteredAnimes = useMemo(() => {
        const q = query.trim().toLowerCase();
        return animes.filter((item) => {
            const matchQuery =
                !q ||
                item.title.toLowerCase().includes(q) ||
                (item.titleEnglish?.toLowerCase().includes(q) ?? false) ||
                (item.studio?.toLowerCase().includes(q) ?? false);

            const matchGenre =
                genreFilter === "all" ||
                item.genres.some((g) => g.id === genreFilter);

            const matchStatus =
                statusFilter === "all" || item.status === statusFilter;

            return matchQuery && matchGenre && matchStatus;
        });
    }, [animes, query, genreFilter, statusFilter]);

    function handleDeleted(deletedId: string) {
        setAnimes((prev) => prev.filter((item) => item.id !== deletedId));
    }

    return (
        <div className="space-y-6">
            {/* Filter & Search Bar */}
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0d1426] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 flex-col gap-3 sm:flex-row">
                    <div className="relative flex-1">
                        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Cari judul atau studio..."
                            className="w-full rounded-xl border border-white/10 bg-[#080d1a] py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
                        />
                    </div>

                    <select
                        value={genreFilter}
                        onChange={(e) => setGenreFilter(e.target.value)}
                        className="rounded-xl border border-white/10 bg-[#080d1a] px-3.5 py-2 text-sm text-white outline-none focus:border-blue-500"
                    >
                        <option value="all">Semua Genre</option>
                        {genres.map((g) => (
                            <option key={g.id} value={g.id}>
                                {g.name}
                            </option>
                        ))}
                    </select>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="rounded-xl border border-white/10 bg-[#080d1a] px-3.5 py-2 text-sm text-white outline-none focus:border-blue-500"
                    >
                        <option value="all">Semua Status</option>
                        <option value="Currently Airing">
                            Currently Airing
                        </option>
                        <option value="Finished Airing">Finished Airing</option>
                        <option value="Not yet aired">Not yet aired</option>
                    </select>
                </div>

                <Link
                    href="/admin/anime/create"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-600/30 transition hover:bg-blue-500"
                >
                    <Plus className="h-4 w-4" />
                    Tambah Anime
                </Link>
            </div>

            {/* Daftar Mobile (Card) */}
            <div className="space-y-3 md:hidden">
                {filteredAnimes.length === 0 ? (
                    <div className="rounded-2xl border border-white/10 bg-[#0d1426] px-4 py-10 text-center text-sm text-slate-400">
                        Tidak ada anime yang cocok dengan filter pencarian.
                    </div>
                ) : (
                    filteredAnimes.map((anime) => (
                        <div
                            key={anime.id}
                            className="space-y-3 rounded-2xl border border-white/10 bg-[#0d1426] p-4"
                        >
                            <div className="flex items-start gap-3">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={anime.imageUrl}
                                    alt={anime.title}
                                    className="h-16 w-12 shrink-0 rounded-lg border border-white/10 object-cover"
                                />
                                <div className="min-w-0 flex-1">
                                    <p className="truncate font-semibold text-white">
                                        {anime.title}
                                    </p>
                                    <p className="truncate text-xs text-slate-400">
                                        {anime.studio ?? "-"}
                                        {anime.year ? ` • ${anime.year}` : ""}
                                    </p>
                                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                                        <span className="text-slate-300">
                                            {anime.type} •{" "}
                                            {anime.episodes ?? "?"} Eps
                                        </span>
                                        <span className="inline-flex items-center gap-1 font-semibold text-amber-400">
                                            <Star className="h-3.5 w-3.5 fill-current" />
                                            {anime.score ?? "-"}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                                <span
                                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                                        anime.status === "Currently Airing"
                                            ? "bg-emerald-500/15 text-emerald-400"
                                            : anime.status === "Finished Airing"
                                              ? "bg-blue-500/15 text-blue-400"
                                              : "bg-amber-500/15 text-amber-400"
                                    }`}
                                >
                                    {anime.status}
                                </span>
                                {anime.genres.slice(0, 2).map((g) => (
                                    <span
                                        key={g.id}
                                        className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-slate-300"
                                    >
                                        {g.name}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center justify-end gap-2 border-t border-white/10 pt-3">
                                <Link
                                    href={`/admin/anime/${anime.id}/edit`}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
                                >
                                    <Edit3 className="h-3.5 w-3.5" />
                                    Edit
                                </Link>
                                <DeleteAnimeButton
                                    animeId={anime.id}
                                    animeTitle={anime.title}
                                    onDeleted={handleDeleted}
                                />
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Tabel Data Anime (Desktop/Tablet) */}
            <div className="hidden overflow-hidden rounded-2xl border border-white/10 bg-[#0d1426] md:block">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[720px] text-left text-sm">
                        <thead className="border-b border-white/10 bg-[#080d1a]/60 text-xs uppercase tracking-wider text-slate-400">
                            <tr>
                                <th className="px-4 py-3.5">Anime</th>
                                <th className="px-4 py-3.5">Tipe & Eps</th>
                                <th className="px-4 py-3.5">Genre</th>
                                <th className="px-4 py-3.5">Status</th>
                                <th className="px-4 py-3.5">Skor</th>
                                <th className="px-4 py-3.5 text-right">
                                    Aksi
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {filteredAnimes.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-4 py-12 text-center text-sm text-slate-400"
                                    >
                                        Tidak ada anime yang cocok dengan filter
                                        pencarian.
                                    </td>
                                </tr>
                            ) : (
                                filteredAnimes.map((anime) => (
                                    <tr
                                        key={anime.id}
                                        className="transition hover:bg-white/[0.03]"
                                    >
                                        <td className="px-4 py-3.5">
                                            <div className="flex items-center gap-3">
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img
                                                    src={anime.imageUrl}
                                                    alt={anime.title}
                                                    className="h-12 w-9 shrink-0 rounded-lg border border-white/10 object-cover"
                                                />
                                                <div>
                                                    <p className="font-semibold text-white">
                                                        {anime.title}
                                                    </p>
                                                    <p className="text-xs text-slate-400">
                                                        {anime.studio ?? "-"}
                                                        {anime.year
                                                            ? ` • ${anime.year}`
                                                            : ""}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3.5 text-slate-300">
                                            {anime.type} •{" "}
                                            {anime.episodes ?? "?"} Eps
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <div className="flex flex-wrap gap-1">
                                                {anime.genres
                                                    .slice(0, 2)
                                                    .map((g) => (
                                                        <span
                                                            key={g.id}
                                                            className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-slate-300"
                                                        >
                                                            {g.name}
                                                        </span>
                                                    ))}
                                                {anime.genres.length > 2 && (
                                                    <span className="rounded-full bg-white/5 px-2 py-0.5 text-[11px] text-slate-400">
                                                        +
                                                        {anime.genres.length -
                                                            2}
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <span
                                                className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                                    anime.status ===
                                                    "Currently Airing"
                                                        ? "bg-emerald-500/15 text-emerald-400"
                                                        : anime.status ===
                                                            "Finished Airing"
                                                          ? "bg-blue-500/15 text-blue-400"
                                                          : "bg-amber-500/15 text-amber-400"
                                                }`}
                                            >
                                                {anime.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <span className="inline-flex items-center gap-1 font-semibold text-amber-400">
                                                <Star className="h-3.5 w-3.5 fill-current" />
                                                {anime.score ?? "-"}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link
                                                    href={`/admin/anime/${anime.id}/edit`}
                                                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
                                                >
                                                    <Edit3 className="h-3.5 w-3.5" />
                                                    Edit
                                                </Link>
                                                <DeleteAnimeButton
                                                    animeId={anime.id}
                                                    animeTitle={anime.title}
                                                    onDeleted={handleDeleted}
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
