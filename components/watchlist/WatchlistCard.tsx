"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    AlertTriangle,
    Check,
    Loader2,
    MessageSquare,
    Minus,
    Plus,
    Star,
    Trash2,
    Tv,
} from "lucide-react";
import Badge from "@/components/ui/Badge";
import type { WatchlistItem, WatchlistStatus } from "@/types/watchlist";

const STATUS_OPTIONS: Array<{ value: WatchlistStatus; label: string }> = [
    { value: "PLAN_TO_WATCH", label: "Plan to Watch" },
    { value: "WATCHING", label: "Watching" },
    { value: "COMPLETED", label: "Completed" },
    { value: "DROPPED", label: "Dropped" },
];

const STATUS_BADGE_VARIANT: Record<
    WatchlistStatus,
    "default" | "primary" | "success" | "danger"
> = {
    PLAN_TO_WATCH: "default",
    WATCHING: "primary",
    COMPLETED: "success",
    DROPPED: "danger",
};

interface WatchlistCardProps {
    item: WatchlistItem;
    onUpdated: (updated: WatchlistItem) => void;
    onDeleted: (deletedId: string) => void;
    onNotify: (type: "success" | "error", message: string) => void;
}

export default function WatchlistCard({
    item,
    onUpdated,
    onDeleted,
    onNotify,
}: WatchlistCardProps) {
    const [updatingStatus, setUpdatingStatus] = useState(false);
    const [updatingProgress, setUpdatingProgress] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

    const [ratingOpen, setRatingOpen] = useState(false);
    const [scoreInput, setScoreInput] = useState<number>(
        item.userRating?.score ?? 8
    );
    const [reviewInput, setReviewInput] = useState<string>(
        item.userRating?.review ?? ""
    );
    const [savingRating, setSavingRating] = useState(false);

    const displayTitle = item.anime.titleEnglish || item.anime.title;
    const totalEpisodes = item.anime.episodes;
    const progressPercent =
        totalEpisodes && totalEpisodes > 0
            ? Math.min(100, Math.round((item.progress / totalEpisodes) * 100))
            : 0;

    const statusLabel =
        STATUS_OPTIONS.find((opt) => opt.value === item.status)?.label ??
        item.status;

    async function handleStatusChange(nextStatus: WatchlistStatus) {
        if (nextStatus === item.status) return;
        setUpdatingStatus(true);
        try {
            const res = await fetch(`/api/watchlist/${item.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: nextStatus }),
            });
            const json = (await res.json()) as {
                message?: string;
                data?: WatchlistItem;
            };

            if (!res.ok || !json.data) {
                onNotify(
                    "error",
                    json.message ?? "Gagal mengubah status menonton."
                );
                return;
            }

            onUpdated(json.data);
            onNotify("success", `Status "${displayTitle}" diperbarui.`);
        } catch {
            onNotify(
                "error",
                "Terjadi kesalahan jaringan saat memperbarui status."
            );
        } finally {
            setUpdatingStatus(false);
        }
    }

    async function handleProgressChange(nextProgress: number) {
        if (nextProgress < 0) return;
        if (totalEpisodes !== null && nextProgress > totalEpisodes) return;
        if (nextProgress === item.progress) return;

        setUpdatingProgress(true);
        try {
            const res = await fetch(`/api/watchlist/${item.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ progress: nextProgress }),
            });
            const json = (await res.json()) as {
                message?: string;
                data?: WatchlistItem;
            };

            if (!res.ok || !json.data) {
                onNotify(
                    "error",
                    json.message ?? "Gagal memperbarui progres episode."
                );
                return;
            }

            onUpdated(json.data);
        } catch {
            onNotify(
                "error",
                "Terjadi kesalahan jaringan saat memperbarui progres."
            );
        } finally {
            setUpdatingProgress(false);
        }
    }

    async function handleSaveRating(e: React.FormEvent) {
        e.preventDefault();
        setSavingRating(true);
        try {
            const res = await fetch("/api/ratings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    animeId: item.animeId,
                    score: scoreInput,
                    review: reviewInput,
                }),
            });
            const json = (await res.json()) as {
                message?: string;
                data?: WatchlistItem["userRating"];
            };

            if (!res.ok || !json.data) {
                onNotify("error", json.message ?? "Gagal menyimpan rating.");
                return;
            }

            onUpdated({
                ...item,
                userRating: json.data,
            });
            setRatingOpen(false);
            onNotify("success", `Rating untuk "${displayTitle}" disimpan.`);
        } catch {
            onNotify(
                "error",
                "Terjadi kesalahan jaringan saat menyimpan rating."
            );
        } finally {
            setSavingRating(false);
        }
    }

    async function handleDeleteRating() {
        setSavingRating(true);
        try {
            const res = await fetch(
                `/api/ratings?animeId=${encodeURIComponent(item.animeId)}`,
                { method: "DELETE" }
            );
            const json = (await res.json()) as { message?: string };

            if (!res.ok) {
                onNotify("error", json.message ?? "Gagal menghapus rating.");
                return;
            }

            onUpdated({
                ...item,
                userRating: null,
            });
            setReviewInput("");
            setScoreInput(8);
            setRatingOpen(false);
            onNotify("success", `Rating "${displayTitle}" dihapus.`);
        } catch {
            onNotify(
                "error",
                "Terjadi kesalahan jaringan saat menghapus rating."
            );
        } finally {
            setSavingRating(false);
        }
    }

    async function handleDeleteWatchlist() {
        setDeleting(true);
        try {
            const res = await fetch(`/api/watchlist/${item.id}`, {
                method: "DELETE",
            });
            const json = (await res.json()) as { message?: string };

            if (!res.ok) {
                onNotify(
                    "error",
                    json.message ?? "Gagal menghapus anime dari watchlist."
                );
                return;
            }

            setConfirmDeleteOpen(false);
            onDeleted(item.id);
            onNotify(
                "success",
                `"${displayTitle}" dihapus dari watchlist kamu.`
            );
        } catch {
            onNotify(
                "error",
                "Terjadi kesalahan jaringan saat menghapus watchlist."
            );
        } finally {
            setDeleting(false);
        }
    }

    const detailHref = item.anime.malId
        ? `/anime/${item.anime.malId}`
        : "/anime";

    return (
        <>
            <article className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0d1426] p-4 transition hover:border-blue-500/30 sm:flex-row sm:p-5">
                <Link
                    href={detailHref}
                    className="relative mx-auto aspect-[2/3] w-28 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-slate-900 sm:mx-0 sm:w-32"
                >
                    <Image
                        src={item.anime.imageUrl}
                        alt={displayTitle}
                        fill
                        sizes="(max-width: 640px) 112px, 128px"
                        unoptimized={
                            !item.anime.imageUrl.includes("cdn.myanimelist.net")
                        }
                        className="object-cover transition duration-300 hover:scale-105"
                    />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                                <Link
                                    href={detailHref}
                                    className="line-clamp-1 text-base font-bold text-white transition hover:text-blue-400 sm:text-lg"
                                >
                                    {displayTitle}
                                </Link>
                                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                                    <span>{item.anime.type}</span>
                                    <span>•</span>
                                    <span className="inline-flex items-center gap-1">
                                        <Tv className="h-3.5 w-3.5 text-blue-400" />
                                        {totalEpisodes ?? "?"} Episode
                                    </span>
                                    {item.anime.studio && (
                                        <>
                                            <span>•</span>
                                            <span>{item.anime.studio}</span>
                                        </>
                                    )}
                                </div>
                            </div>

                            <Badge variant={STATUS_BADGE_VARIANT[item.status]}>
                                {statusLabel}
                            </Badge>
                        </div>

                        {item.anime.genres.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                                {item.anime.genres.slice(0, 3).map((genre) => (
                                    <span
                                        key={genre.id}
                                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-300"
                                    >
                                        {genre.name}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="space-y-3 border-t border-white/10 pt-3">
                        <div className="grid gap-3 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor={`status-${item.id}`}
                                    className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-400"
                                >
                                    Status Menonton
                                </label>
                                <select
                                    id={`status-${item.id}`}
                                    value={item.status}
                                    disabled={updatingStatus}
                                    onChange={(e) =>
                                        handleStatusChange(
                                            e.target.value as WatchlistStatus
                                        )
                                    }
                                    className="w-full rounded-xl border border-white/10 bg-[#080d1a] px-3 py-2 text-xs font-medium text-white outline-none transition focus:border-blue-500 disabled:opacity-50"
                                >
                                    {STATUS_OPTIONS.map((opt) => (
                                        <option
                                            key={opt.value}
                                            value={opt.value}
                                        >
                                            {opt.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                                    Progres Episode
                                </span>
                                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#080d1a] px-2.5 py-1.5">
                                    <button
                                        type="button"
                                        aria-label="Kurangi episode"
                                        disabled={
                                            updatingProgress ||
                                            item.progress <= 0
                                        }
                                        onClick={() =>
                                            handleProgressChange(
                                                item.progress - 1
                                            )
                                        }
                                        className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <Minus className="h-3.5 w-3.5" />
                                    </button>

                                    <span className="text-xs font-semibold text-white">
                                        {updatingProgress ? (
                                            <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-400" />
                                        ) : (
                                            `${item.progress} / ${totalEpisodes ?? "?"}`
                                        )}
                                    </span>

                                    <button
                                        type="button"
                                        aria-label="Tambah episode"
                                        disabled={
                                            updatingProgress ||
                                            (totalEpisodes !== null &&
                                                item.progress >= totalEpisodes)
                                        }
                                        onClick={() =>
                                            handleProgressChange(
                                                item.progress + 1
                                            )
                                        }
                                        className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400 transition hover:bg-blue-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <Plus className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {totalEpisodes !== null && totalEpisodes > 0 && (
                            <div className="space-y-1">
                                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                                    <div
                                        className="h-full rounded-full bg-blue-500 transition-all duration-300"
                                        style={{ width: `${progressPercent}%` }}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                            <button
                                type="button"
                                onClick={() => {
                                    setScoreInput(
                                        item.userRating?.score ?? 8
                                    );
                                    setReviewInput(
                                        item.userRating?.review ?? ""
                                    );
                                    setRatingOpen((prev) => !prev);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:bg-amber-500/20"
                            >
                                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                                {item.userRating
                                    ? `Rating Kamu: ${item.userRating.score}/10`
                                    : "Beri Rating"}
                            </button>

                            <button
                                type="button"
                                onClick={() => setConfirmDeleteOpen(true)}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-400 transition hover:bg-red-500/20 hover:text-red-300"
                            >
                                <Trash2 className="h-3.5 w-3.5" />
                                Hapus
                            </button>
                        </div>

                        {item.userRating?.review && !ratingOpen && (
                            <p className="flex items-start gap-1.5 rounded-xl border border-white/5 bg-[#080d1a] px-3 py-2 text-xs text-slate-300">
                                <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
                                <span className="line-clamp-2">
                                    {item.userRating.review}
                                </span>
                            </p>
                        )}

                        {ratingOpen && (
                            <form
                                onSubmit={handleSaveRating}
                                className="space-y-3 rounded-xl border border-white/10 bg-[#080d1a] p-3"
                            >
                                <div>
                                    <p className="mb-1.5 text-xs font-semibold text-slate-300">
                                        Pilih Skor (1 - 10)
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {Array.from(
                                            { length: 10 },
                                            (_, idx) => idx + 1
                                        ).map((value) => (
                                            <button
                                                key={value}
                                                type="button"
                                                onClick={() =>
                                                    setScoreInput(value)
                                                }
                                                className={`h-7 w-7 rounded-lg text-xs font-bold transition ${
                                                    scoreInput === value
                                                        ? "bg-amber-500 text-slate-950"
                                                        : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                                                }`}
                                            >
                                                {value}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor={`review-${item.id}`}
                                        className="mb-1 block text-xs font-medium text-slate-400"
                                    >
                                        Ulasan Singkat (Opsional)
                                    </label>
                                    <textarea
                                        id={`review-${item.id}`}
                                        rows={2}
                                        maxLength={1000}
                                        value={reviewInput}
                                        onChange={(e) =>
                                            setReviewInput(e.target.value)
                                        }
                                        placeholder="Tulis kesan kamu tentang anime ini..."
                                        className="w-full rounded-xl border border-white/10 bg-[#0d1426] px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    {item.userRating ? (
                                        <button
                                            type="button"
                                            disabled={savingRating}
                                            onClick={handleDeleteRating}
                                            className="text-xs font-medium text-red-400 transition hover:text-red-300 disabled:opacity-50"
                                        >
                                            Hapus Rating
                                        </button>
                                    ) : (
                                        <span />
                                    )}

                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setRatingOpen(false)}
                                            className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-white/10"
                                        >
                                            Batal
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={savingRating}
                                            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-500 disabled:opacity-50"
                                        >
                                            {savingRating ? (
                                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                            ) : (
                                                <Check className="h-3.5 w-3.5" />
                                            )}
                                            Simpan
                                        </button>
                                    </div>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </article>

            {confirmDeleteOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby={`delete-watchlist-${item.id}`}
                        className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0d1426] p-6 shadow-2xl"
                    >
                        <div className="flex items-start gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-400">
                                <AlertTriangle className="h-5 w-5" />
                            </span>
                            <div>
                                <h3
                                    id={`delete-watchlist-${item.id}`}
                                    className="text-base font-bold text-white"
                                >
                                    Hapus dari Watchlist?
                                </h3>
                                <p className="mt-1 text-sm text-slate-400">
                                    Apakah kamu yakin ingin menghapus{" "}
                                    <span className="font-semibold text-white">
                                        {displayTitle}
                                    </span>{" "}
                                    dari daftar watchlist pribadi kamu?
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 flex items-center justify-end gap-2.5">
                            <button
                                type="button"
                                disabled={deleting}
                                onClick={() => setConfirmDeleteOpen(false)}
                                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
                            >
                                Batal
                            </button>
                            <button
                                type="button"
                                disabled={deleting}
                                onClick={handleDeleteWatchlist}
                                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-500 disabled:opacity-50"
                            >
                                {deleting && (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                )}
                                Hapus
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

