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
        <div className="w-full min-w-0 space-y-6">
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0d1426] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row">
                    <div className="relative min-w-0 flex-1">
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
                        className="w-full min-w-0 rounded-xl border border-white/10 bg-[#080d1a] px-3.5 py-2 text-sm text-white outline-none focus:border-blue-500 sm:w-auto sm:max-w-[150px]"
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
                        className="w-full min-w-0 rounded-xl border border-white/10 bg-[#080d1a] px-3.5 py-2 text-sm text-white outline-none focus:border-blue-500 sm:w-auto sm:max-w-[170px]"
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
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-600/30 transition hover:bg-blue-500"
                >
                    <Plus className="h-4 w-4" />
                    Tambah Anime
                </Link>
            </div>

            {/* Tampilan kartu HP */}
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

            {/* Tabel responsif tablet dan laptop */}
            <div className="hidden w-full min-w-0 rounded-2xl border border-white/10 bg-[#0d1426] md:block">
                <table className="w-full table-fixed text-left text-xs lg:text-sm">
                    <thead className="border-b border-white/10 bg-[#080d1a]/60 text-[10px] uppercase tracking-wide text-slate-400 sm:text-xs">
                        <tr>
                            <th className="w-[30%] px-2 py-3 sm:px-3 lg:px-4">
                                Anime
                            </th>
                            <th className="w-[14%] px-2 py-3 sm:px-3 lg:px-4">
                                Tipe & Eps
                            </th>
                            <th className="w-[20%] px-2 py-3 sm:px-3 lg:px-4">
                                Genre
                            </th>
                            <th className="w-[16%] px-2 py-3 sm:px-3 lg:px-4">
                                Status
                            </th>
                            <th className="w-[8%] px-2 py-3 sm:px-3 lg:px-4">
                                Skor
                            </th>
                            <th className="w-[12%] px-2 py-3 text-right sm:px-3 lg:px-4">
                                Aksi
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-white/10">
                        {filteredAnimes.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="px-2 py-12 text-center text-slate-400 sm:px-4"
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
                                    <td className="px-2 py-3 sm:px-3 lg:px-4">
                                        <div className="flex min-w-0 items-center gap-2 lg:gap-3">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={anime.imageUrl}
                                                alt={anime.title}
                                                className="h-10 w-7 shrink-0 rounded-md border border-white/10 object-cover sm:h-12 sm:w-9"
                                            />
                                            <div className="min-w-0">
                                                <p className="break-words font-semibold text-white">
                                                    {anime.title}
                                                </p>
                                                <p className="break-words text-[10px] text-slate-400 sm:text-xs">
                                                    {anime.studio ?? "-"}
                                                    {anime.year
                                                        ? ` • ${anime.year}`
                                                        : ""}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="break-words px-2 py-3 text-slate-300 sm:px-3 lg:px-4">
                                        {anime.type} •{" "}
                                        {anime.episodes ?? "?"} Eps
                                    </td>

                                    <td className="px-2 py-3 sm:px-3 lg:px-4">
                                        <div className="flex flex-wrap gap-1">
                                            {anime.genres
                                                .slice(0, 2)
                                                .map((g) => (
                                                    <span
                                                        key={g.id}
                                                        className="break-words rounded-full bg-white/10 px-1.5 py-0.5 text-[9px] text-slate-300 sm:px-2 sm:text-[11px]"
                                                    >
                                                        {g.name}
                                                    </span>
                                                ))}
                                            {anime.genres.length > 2 && (
                                                <span className="rounded-full bg-white/5 px-1.5 py-0.5 text-[9px] text-slate-400 sm:px-2 sm:text-[11px]">
                                                    +{anime.genres.length - 2}
                                                </span>
                                            )}
                                        </div>
                                    </td>

                                    <td className="px-2 py-3 sm:px-3 lg:px-4">
                                        <span
                                            className={`inline-flex max-w-full whitespace-normal break-words rounded-full px-1.5 py-1 text-[9px] font-medium sm:px-2.5 sm:text-xs ${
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

                                    <td className="px-2 py-3 sm:px-3 lg:px-4">
                                        <span className="inline-flex items-center gap-1 font-semibold text-amber-400">
                                            <Star className="h-3 w-3 shrink-0 fill-current sm:h-3.5 sm:w-3.5" />
                                            {anime.score ?? "-"}
                                        </span>
                                    </td>

                                    <td className="px-1 py-3 sm:px-2 lg:px-4">
                                        <div className="flex flex-wrap items-center justify-end gap-1">
                                            <Link
                                                href={`/admin/anime/${anime.id}/edit`}
                                                title="Edit anime"
                                                className="inline-flex items-center justify-center gap-1 rounded-lg border border-white/10 bg-white/5 px-1.5 py-1.5 text-[10px] font-medium text-slate-200 transition hover:bg-white/10 hover:text-white sm:px-2 lg:px-2.5 lg:text-xs"
                                            >
                                                <Edit3 className="h-3 w-3 shrink-0" />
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
    );
}