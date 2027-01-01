"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
    Bookmark,
    CheckCircle2,
    Clock,
    Compass,
    PlayCircle,
    Search,
    Star,
    XCircle,
} from "lucide-react";
import WatchlistCard from "@/components/watchlist/WatchlistCard";
import type { WatchlistItem, WatchlistStatus } from "@/types/watchlist";

type FilterValue = "all" | WatchlistStatus;

const FILTER_TABS: Array<{ value: FilterValue; label: string }> = [
    { value: "all", label: "Semua" },
    { value: "WATCHING", label: "Watching" },
    { value: "PLAN_TO_WATCH", label: "Plan to Watch" },
    { value: "COMPLETED", label: "Completed" },
    { value: "DROPPED", label: "Dropped" },
];

interface WatchlistManagerProps {
    initialItems: WatchlistItem[];
    userName: string;
}

export default function WatchlistManager({
    initialItems,
    userName,
}: WatchlistManagerProps) {
    const [items, setItems] = useState<WatchlistItem[]>(initialItems);
    const [statusFilter, setStatusFilter] = useState<FilterValue>("all");
    const [query, setQuery] = useState("");
    const [notice, setNotice] = useState<{
        type: "success" | "error";
        message: string;
    } | null>(null);

    const stats = useMemo(() => {
        const counts: Record<WatchlistStatus, number> = {
            PLAN_TO_WATCH: 0,
            WATCHING: 0,
            COMPLETED: 0,
            DROPPED: 0,
        };

        let ratedCount = 0;
        let ratingSum = 0;

        for (const item of items) {
            counts[item.status] += 1;

            if (item.userRating) {
                ratedCount += 1;
                ratingSum += item.userRating.score;
            }
        }

        return {
            total: items.length,
            counts,
            averageRating:
                ratedCount > 0 ? (ratingSum / ratedCount).toFixed(1) : "-",
        };
    }, [items]);

    const filteredItems = useMemo(() => {
        const keyword = query.trim().toLowerCase();

        return items.filter((item) => {
            const matchesStatus =
                statusFilter === "all" || item.status === statusFilter;

            const matchesQuery =
                !keyword ||
                item.anime.title.toLowerCase().includes(keyword) ||
                (item.anime.titleEnglish?.toLowerCase().includes(keyword) ??
                    false) ||
                (item.anime.studio?.toLowerCase().includes(keyword) ?? false);

            return matchesStatus && matchesQuery;
        });
    }, [items, statusFilter, query]);

    function handleUpdated(updated: WatchlistItem) {
        setItems((prev) =>
            prev.map((item) => (item.id === updated.id ? updated : item))
        );
    }

    function handleDeleted(deletedId: string) {
        setItems((prev) => prev.filter((item) => item.id !== deletedId));
    }

    function handleNotify(type: "success" | "error", message: string) {
        setNotice({ type, message });
    }

    const summaryCards = [
        {
            label: "Total Watchlist",
            value: stats.total,
            icon: Bookmark,
            accent: "bg-blue-600/20 text-blue-400",
        },
        {
            label: "Watching",
            value: stats.counts.WATCHING,
            icon: PlayCircle,
            accent: "bg-indigo-600/20 text-indigo-400",
        },
        {
            label: "Plan to Watch",
            value: stats.counts.PLAN_TO_WATCH,
            icon: Clock,
            accent: "bg-slate-600/20 text-slate-300",
        },
        {
            label: "Completed",
            value: stats.counts.COMPLETED,
            icon: CheckCircle2,
            accent: "bg-emerald-600/20 text-emerald-400",
        },
        {
            label: "Rata-rata Rating",
            value: stats.averageRating,
            icon: Star,
            accent: "bg-amber-500/20 text-amber-400",
        },
    ];

    return (
        <div className="space-y-6 sm:space-y-8">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400">
                        <Bookmark className="h-5 w-5" />
                    </span>

                    <div>
                        <h1 className="text-2xl font-bold text-white sm:text-3xl">
                            Watchlist Saya
                        </h1>

                        <p className="text-sm text-slate-400">
                            Daftar anime pribadi milik{" "}
                            <span className="font-semibold text-white">
                                {userName}
                            </span>
                            . Atur status menonton, progres, dan rating kamu.
                        </p>
                    </div>
                </div>

                <Link
                    href="/anime"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
                >
                    <Compass className="h-4 w-4" />
                    Jelajahi Anime
                </Link>
            </div>

            {/* Statistik Watchlist */}
            <section className="grid grid-cols-6 gap-2.5 sm:grid-cols-5 sm:gap-3 lg:gap-4">
                {summaryCards.map((card, index) => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.label}
                            className={`min-w-0 ${
                                index < 3 ? "col-span-2" : "col-span-3"
                            } sm:col-span-1`}
                        >
                            <div className="flex min-h-[108px] flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#0d1426] px-2 py-3 text-center sm:min-h-[120px] sm:px-2 sm:py-4">
                                <span
                                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${card.accent}`}
                                >
                                    <Icon className="h-4 w-4" />
                                </span>

                                <p className="text-[9px] font-semibold uppercase leading-tight tracking-wide text-slate-400 sm:text-[10px] lg:text-xs">
                                    {card.label}
                                </p>

                                <p className="text-xl font-extrabold leading-none text-white sm:text-2xl">
                                    {card.value}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </section>

            {/* Notifikasi */}
            {notice && (
                <div
                    className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm ${
                        notice.type === "success"
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                            : "border-red-500/30 bg-red-500/10 text-red-300"
                    }`}
                >
                    <span>{notice.message}</span>

                    <button
                        type="button"
                        onClick={() => setNotice(null)}
                        className="text-slate-400 transition hover:text-white"
                        aria-label="Tutup notifikasi"
                    >
                        <XCircle className="h-4 w-4" />
                    </button>
                </div>
            )}

            {/* Filter dan Pencarian */}
            <section className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0d1426] p-2 sm:p-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="grid w-full min-w-0 grid-cols-5 gap-1">
                    {FILTER_TABS.map((tab) => {
                        const count =
                            tab.value === "all"
                                ? stats.total
                                : stats.counts[tab.value];

                        const isActive = statusFilter === tab.value;

                        return (
                            <button
                                key={tab.value}
                                type="button"
                                onClick={() => setStatusFilter(tab.value)}
                                className={`flex min-h-[48px] min-w-0 flex-row items-center justify-center gap-0.5 rounded-lg px-0.5 py-2 text-[clamp(6px,2vw,9px)] font-semibold leading-none tracking-tight transition sm:min-h-0 sm:gap-1 sm:px-2 sm:text-xs ${
                                    isActive
                                        ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                                        : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                                }`}
                            >
                                <span className="min-w-0 whitespace-nowrap">
                                    {tab.label}
                                </span>

                                <span
                                    className={`shrink-0 rounded-full px-1 py-0.5 text-[7px] tracking-normal sm:text-[10px] ${
                                        isActive
                                            ? "bg-white/20 text-white"
                                            : "bg-white/10 text-slate-400"
                                    }`}
                                >
                                    {count}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div className="relative w-full shrink-0 lg:w-72">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Cari judul di watchlist..."
                        className="w-full rounded-xl border border-white/10 bg-[#080d1a] py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
                    />
                </div>
            </section>

            {/* Daftar Watchlist */}
            {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-[#0d1426] px-6 py-16 text-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400">
                        <Bookmark className="h-7 w-7" />
                    </span>

                    <h2 className="mt-4 text-xl font-bold text-white">
                        Watchlist Kamu Masih Kosong
                    </h2>

                    <p className="mt-2 max-w-md text-sm text-slate-400">
                        Mulai jelajahi katalog anime dan tambahkan judul
                        favoritmu ke watchlist untuk melacak progres tontonan.
                    </p>

                    <Link
                        href="/anime"
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
                    >
                        <Compass className="h-4 w-4" />
                        Cari Anime Sekarang
                    </Link>
                </div>
            ) : filteredItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#0d1426] px-6 py-14 text-center">
                    <p className="text-base font-semibold text-white">
                        Tidak ada anime yang sesuai dengan filter ini.
                    </p>

                    <p className="mt-1 text-sm text-slate-400">
                        Coba ubah status filter atau kata kunci pencarian.
                    </p>

                    <button
                        type="button"
                        onClick={() => {
                            setStatusFilter("all");
                            setQuery("");
                        }}
                        className="mt-5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
                    >
                        Reset Filter
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                    {filteredItems.map((item) => (
                        <WatchlistCard
                            key={item.id}
                            item={item}
                            onUpdated={handleUpdated}
                            onDeleted={handleDeleted}
                            onNotify={handleNotify}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}