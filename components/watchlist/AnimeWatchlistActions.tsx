"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    Bookmark,
    BookmarkCheck,
    Check,
    Loader2,
    LogIn,
    Minus,
    Plus,
    Star,
    Trash2,
} from "lucide-react";
import type { SessionUser } from "@/lib/auth-guard";
import type { Anime } from "@/types/anime";
import type {
    AnimeRatingSummary,
    WatchlistItem,
    WatchlistStatus,
} from "@/types/watchlist";

const STATUS_OPTIONS: Array<{ value: WatchlistStatus; label: string }> = [
    { value: "PLAN_TO_WATCH", label: "Plan to Watch" },
    { value: "WATCHING", label: "Watching" },
    { value: "COMPLETED", label: "Completed" },
    { value: "DROPPED", label: "Dropped" },
];

interface AnimeWatchlistActionsProps {
    anime: Anime;
}

export default function AnimeWatchlistActions({
    anime,
}: AnimeWatchlistActionsProps) {
    const [user, setUser] = useState<SessionUser | null>(null);
    const [authChecked, setAuthChecked] = useState(false);

    const [watchlistItem, setWatchlistItem] = useState<WatchlistItem | null>(
        null
    );
    const [selectedStatus, setSelectedStatus] =
        useState<WatchlistStatus>("PLAN_TO_WATCH");
    const [loadingWatchlist, setLoadingWatchlist] = useState(false);
    const [savingWatchlist, setSavingWatchlist] = useState(false);

    const [ratingSummary, setRatingSummary] =
        useState<AnimeRatingSummary | null>(null);
    const [scoreInput, setScoreInput] = useState<number>(8);
    const [reviewInput, setReviewInput] = useState<string>("");
    const [savingRating, setSavingRating] = useState(false);

    const [feedback, setFeedback] = useState<{
        type: "success" | "error";
        message: string;
    } | null>(null);

    useEffect(() => {
        let active = true;

        async function loadData() {
            try {
                const [meRes, ratingRes] = await Promise.all([
                    fetch("/api/auth/me", { cache: "no-store" }),
                    fetch(`/api/ratings?malId=${anime.mal_id}`, {
                        cache: "no-store",
                    }),
                ]);

                if (ratingRes.ok) {
                    const ratingJson = (await ratingRes.json()) as {
                        data: AnimeRatingSummary;
                    };
                    if (active) {
                        setRatingSummary(ratingJson.data);
                        if (ratingJson.data.userRating) {
                            setScoreInput(ratingJson.data.userRating.score);
                            setReviewInput(
                                ratingJson.data.userRating.review ?? ""
                            );
                        }
                    }
                }

                if (!meRes.ok) {
                    if (active) setAuthChecked(true);
                    return;
                }

                const meJson = (await meRes.json()) as {
                    user: SessionUser | null;
                };
                if (!active) return;
                setUser(meJson.user);
                setAuthChecked(true);

                if (meJson.user) {
                    setLoadingWatchlist(true);
                    const wlRes = await fetch(
                        `/api/watchlist?malId=${anime.mal_id}`,
                        { cache: "no-store" }
                    );
                    if (wlRes.ok) {
                        const wlJson = (await wlRes.json()) as {
                            data: WatchlistItem[];
                        };
                        const found = wlJson.data[0] ?? null;
                        if (active) {
                            setWatchlistItem(found);
                            if (found) {
                                setSelectedStatus(found.status);
                            }
                        }
                    }
                    if (active) setLoadingWatchlist(false);
                }
            } catch {
                if (active) {
                    setAuthChecked(true);
                    setLoadingWatchlist(false);
                }
            }
        }

        loadData();

        return () => {
            active = false;
        };
    }, [anime.mal_id]);

    function buildAnimeMetadataPayload() {
        const imageUrl =
            anime.images?.webp?.large_image_url ||
            anime.images?.jpg?.large_image_url ||
            anime.images?.jpg?.image_url ||
            "https://placehold.co/400x600/1e293b/ffffff.png?text=Animora";

        return {
            malId: anime.mal_id,
            title: anime.title,
            titleEnglish: anime.title_english ?? null,
            synopsis: anime.synopsis ?? "Sinopsis belum tersedia.",
            type: anime.type ?? "TV",
            episodes: anime.episodes ?? null,
            animeStatus: anime.status ?? "Finished Airing",
            score: anime.score ?? null,
            season: anime.season ?? null,
            year: anime.year ?? null,
            imageUrl,
            studio: anime.studios?.[0]?.name ?? null,
            genres: (anime.genres ?? []).map((g) => g.name),
        };
    }

    async function handleAddToWatchlist() {
        setSavingWatchlist(true);
        setFeedback(null);
        try {
            const res = await fetch("/api/watchlist", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...buildAnimeMetadataPayload(),
                    status: selectedStatus,
                }),
            });

            const json = (await res.json()) as {
                message?: string;
                data?: WatchlistItem;
            };

            if (!res.ok || !json.data) {
                setFeedback({
                    type: "error",
                    message:
                        json.message ?? "Gagal menambahkan ke watchlist.",
                });
                return;
            }

            setWatchlistItem(json.data);
            setSelectedStatus(json.data.status);
            setFeedback({
                type: "success",
                message: "Anime berhasil ditambahkan ke watchlist kamu.",
            });
        } catch {
            setFeedback({
                type: "error",
                message: "Terjadi kesalahan jaringan saat menambah watchlist.",
            });
        } finally {
            setSavingWatchlist(false);
        }
    }

    async function handleUpdateWatchlist(payload: {
        status?: WatchlistStatus;
        progress?: number;
    }) {
        if (!watchlistItem) return;
        setSavingWatchlist(true);
        setFeedback(null);
        try {
            const res = await fetch(`/api/watchlist/${watchlistItem.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const json = (await res.json()) as {
                message?: string;
                data?: WatchlistItem;
            };

            if (!res.ok || !json.data) {
                setFeedback({
                    type: "error",
                    message: json.message ?? "Gagal memperbarui watchlist.",
                });
                return;
            }

            setWatchlistItem(json.data);
            setSelectedStatus(json.data.status);
            setFeedback({
                type: "success",
                message: "Watchlist berhasil diperbarui.",
            });
        } catch {
            setFeedback({
                type: "error",
                message: "Terjadi kesalahan jaringan saat memperbarui watchlist.",
            });
        } finally {
            setSavingWatchlist(false);
        }
    }

    async function handleRemoveFromWatchlist() {
        if (!watchlistItem) return;
        setSavingWatchlist(true);
        setFeedback(null);
        try {
            const res = await fetch(`/api/watchlist/${watchlistItem.id}`, {
                method: "DELETE",
            });
            const json = (await res.json()) as { message?: string };

            if (!res.ok) {
                setFeedback({
                    type: "error",
                    message: json.message ?? "Gagal menghapus dari watchlist.",
                });
                return;
            }

            setWatchlistItem(null);
            setSelectedStatus("PLAN_TO_WATCH");
            setFeedback({
                type: "success",
                message: "Anime berhasil dihapus dari watchlist.",
            });
        } catch {
            setFeedback({
                type: "error",
                message: "Terjadi kesalahan jaringan saat menghapus watchlist.",
            });
        } finally {
            setSavingWatchlist(false);
        }
    }

    async function refreshRatingSummary() {
        const res = await fetch(`/api/ratings?malId=${anime.mal_id}`, {
            cache: "no-store",
        });
        if (res.ok) {
            const json = (await res.json()) as { data: AnimeRatingSummary };
            setRatingSummary(json.data);
        }
    }

    async function handleSubmitRating(e: React.FormEvent) {
        e.preventDefault();
        setSavingRating(true);
        setFeedback(null);
        try {
            const metadata = buildAnimeMetadataPayload();
            const res = await fetch("/api/ratings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    malId: metadata.malId,
                    title: metadata.title,
                    titleEnglish: metadata.titleEnglish,
                    synopsis: metadata.synopsis,
                    type: metadata.type,
                    episodes: metadata.episodes,
                    animeStatus: metadata.animeStatus,
                    animeScore: metadata.score,
                    season: metadata.season,
                    year: metadata.year,
                    imageUrl: metadata.imageUrl,
                    studio: metadata.studio,
                    genres: metadata.genres,
                    score: scoreInput,
                    review: reviewInput,
                }),
            });

            const json = (await res.json()) as { message?: string };

            if (!res.ok) {
                setFeedback({
                    type: "error",
                    message: json.message ?? "Gagal menyimpan rating.",
                });
                return;
            }

            await refreshRatingSummary();
            setFeedback({
                type: "success",
                message: json.message ?? "Rating kamu berhasil disimpan.",
            });
        } catch {
            setFeedback({
                type: "error",
                message: "Terjadi kesalahan jaringan saat menyimpan rating.",
            });
        } finally {
            setSavingRating(false);
        }
    }

    async function handleDeleteRating() {
        setSavingRating(true);
        setFeedback(null);
        try {
            const res = await fetch(`/api/ratings?malId=${anime.mal_id}`, {
                method: "DELETE",
            });
            const json = (await res.json()) as { message?: string };

            if (!res.ok) {
                setFeedback({
                    type: "error",
                    message: json.message ?? "Gagal menghapus rating.",
                });
                return;
            }

            setScoreInput(8);
            setReviewInput("");
            await refreshRatingSummary();
            setFeedback({
                type: "success",
                message: "Rating kamu berhasil dihapus.",
            });
        } catch {
            setFeedback({
                type: "error",
                message: "Terjadi kesalahan jaringan saat menghapus rating.",
            });
        } finally {
            setSavingRating(false);
        }
    }

    const totalEpisodes = anime.episodes;

    return (
        <section className="rounded-3xl border border-white/10 bg-[#0d1426] p-6 sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-xl font-bold text-white">
                        Watchlist & Rating Pengguna
                    </h2>
                    <p className="text-sm text-slate-400">
                        Simpan anime ke daftar tontonan pribadi dan bagikan
                        rating kamu di Animora.
                    </p>
                </div>

                {ratingSummary && ratingSummary.totalRatings > 0 && (
                    <div className="inline-flex items-center gap-2 self-start rounded-2xl border border-amber-500/20 bg-amber-500/10 px-4 py-2 text-sm">
                        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                        <span className="font-bold text-white">
                            {ratingSummary.averageScore} / 10
                        </span>
                        <span className="text-xs text-slate-300">
                            ({ratingSummary.totalRatings} rating Animora)
                        </span>
                    </div>
                )}
            </div>

            {feedback && (
                <div
                    className={`mt-4 rounded-2xl border px-4 py-3 text-sm ${
                        feedback.type === "success"
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                            : "border-red-500/30 bg-red-500/10 text-red-300"
                    }`}
                >
                    {feedback.message}
                </div>
            )}

            {!authChecked ? (
                <div className="mt-5 h-24 animate-pulse rounded-2xl border border-white/10 bg-white/5" />
            ) : !user ? (
                <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#080d1a] p-5 sm:flex-row sm:items-center">
                    <div>
                        <p className="text-sm font-semibold text-white">
                            Masuk untuk mengelola Watchlist & Rating
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                            Login dengan akun Animora kamu untuk menambahkan
                            anime ini ke watchlist dan memberi rating.
                        </p>
                    </div>
                    <Link
                        href="/login"
                        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
                    >
                        <LogIn className="h-4 w-4" />
                        Login Sekarang
                    </Link>
                </div>
            ) : (
                <div className="mt-6 grid gap-6 lg:grid-cols-2">
                    <div className="space-y-4 rounded-2xl border border-white/10 bg-[#080d1a] p-5">
                        <div className="flex items-center justify-between">
                            <h3 className="flex items-center gap-2 text-base font-bold text-white">
                                {watchlistItem ? (
                                    <BookmarkCheck className="h-4 w-4 text-blue-400" />
                                ) : (
                                    <Bookmark className="h-4 w-4 text-blue-400" />
                                )}
                                Status Watchlist
                            </h3>
                            {watchlistItem && (
                                <Link
                                    href="/watchlist"
                                    className="text-xs font-semibold text-blue-400 transition hover:text-blue-300"
                                >
                                    Lihat Semua Watchlist
                                </Link>
                            )}
                        </div>

                        {loadingWatchlist ? (
                            <div className="h-20 animate-pulse rounded-xl bg-white/5" />
                        ) : watchlistItem ? (
                            <div className="space-y-4">
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="detail-watchlist-status"
                                            className="mb-1.5 block text-xs font-semibold text-slate-400"
                                        >
                                            Status Menonton
                                        </label>
                                        <select
                                            id="detail-watchlist-status"
                                            value={watchlistItem.status}
                                            disabled={savingWatchlist}
                                            onChange={(e) =>
                                                handleUpdateWatchlist({
                                                    status: e.target
                                                        .value as WatchlistStatus,
                                                })
                                            }
                                            className="w-full rounded-xl border border-white/10 bg-[#0d1426] px-3 py-2 text-sm text-white outline-none focus:border-blue-500 disabled:opacity-50"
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
                                        <span className="mb-1.5 block text-xs font-semibold text-slate-400">
                                            Progres Episode
                                        </span>
                                        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0d1426] px-3 py-1.5">
                                            <button
                                                type="button"
                                                aria-label="Kurangi progres episode"
                                                disabled={
                                                    savingWatchlist ||
                                                    watchlistItem.progress <= 0
                                                }
                                                onClick={() =>
                                                    handleUpdateWatchlist({
                                                        progress:
                                                            watchlistItem.progress -
                                                            1,
                                                    })
                                                }
                                                className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white disabled:opacity-40"
                                            >
                                                <Minus className="h-3.5 w-3.5" />
                                            </button>

                                            <span className="text-sm font-semibold text-white">
                                                {watchlistItem.progress} /{" "}
                                                {totalEpisodes ?? "?"}
                                            </span>

                                            <button
                                                type="button"
                                                aria-label="Tambah progres episode"
                                                disabled={
                                                    savingWatchlist ||
                                                    (totalEpisodes !== null &&
                                                        watchlistItem.progress >=
                                                            totalEpisodes)
                                                }
                                                onClick={() =>
                                                    handleUpdateWatchlist({
                                                        progress:
                                                            watchlistItem.progress +
                                                            1,
                                                    })
                                                }
                                                className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400 transition hover:bg-blue-600 hover:text-white disabled:opacity-40"
                                            >
                                                <Plus className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-end">
                                    <button
                                        type="button"
                                        disabled={savingWatchlist}
                                        onClick={handleRemoveFromWatchlist}
                                        className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/20 bg-red-500/10 px-3.5 py-2 text-xs font-semibold text-red-400 transition hover:bg-red-500/20 hover:text-red-300 disabled:opacity-50"
                                    >
                                        {savingWatchlist ? (
                                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                        ) : (
                                            <Trash2 className="h-3.5 w-3.5" />
                                        )}
                                        Hapus dari Watchlist
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                <p className="text-xs text-slate-400">
                                    Pilih status awal lalu tambahkan anime ini
                                    ke watchlist pribadi kamu.
                                </p>
                                <div className="flex flex-col gap-3 sm:flex-row">
                                    <select
                                        value={selectedStatus}
                                        onChange={(e) =>
                                            setSelectedStatus(
                                                e.target
                                                    .value as WatchlistStatus
                                            )
                                        }
                                        className="flex-1 rounded-xl border border-white/10 bg-[#0d1426] px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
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

                                    <button
                                        type="button"
                                        disabled={savingWatchlist}
                                        onClick={handleAddToWatchlist}
                                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 disabled:opacity-50"
                                    >
                                        {savingWatchlist ? (
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                        ) : (
                                            <Bookmark className="h-4 w-4" />
                                        )}
                                        Tambah ke Watchlist
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    <form
                        onSubmit={handleSubmitRating}
                        className="space-y-4 rounded-2xl border border-white/10 bg-[#080d1a] p-5"
                    >
                        <div className="flex items-center justify-between">
                            <h3 className="flex items-center gap-2 text-base font-bold text-white">
                                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                Rating Pribadi Kamu
                            </h3>
                            {ratingSummary?.userRating && (
                                <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-bold text-amber-300">
                                    Skor: {ratingSummary.userRating.score}/10
                                </span>
                            )}
                        </div>

                        <div>
                            <p className="mb-2 text-xs font-semibold text-slate-400">
                                Berikan Skor (1 - 10)
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                                {Array.from(
                                    { length: 10 },
                                    (_, idx) => idx + 1
                                ).map((value) => (
                                    <button
                                        key={value}
                                        type="button"
                                        onClick={() => setScoreInput(value)}
                                        className={`h-8 w-8 rounded-lg text-xs font-bold transition ${
                                            scoreInput === value
                                                ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20"
                                                : "border border-white/10 bg-[#0d1426] text-slate-300 hover:bg-white/10"
                                        }`}
                                    >
                                        {value}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="detail-rating-review"
                                className="mb-1.5 block text-xs font-semibold text-slate-400"
                            >
                                Ulasan Singkat (Opsional)
                            </label>
                            <textarea
                                id="detail-rating-review"
                                rows={2}
                                maxLength={1000}
                                value={reviewInput}
                                onChange={(e) => setReviewInput(e.target.value)}
                                placeholder="Bagikan pendapatmu tentang anime ini..."
                                className="w-full rounded-xl border border-white/10 bg-[#0d1426] px-3.5 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
                            />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2">
                            {ratingSummary?.userRating ? (
                                <button
                                    type="button"
                                    disabled={savingRating}
                                    onClick={handleDeleteRating}
                                    className="text-xs font-semibold text-red-400 transition hover:text-red-300 disabled:opacity-50"
                                >
                                    Hapus Rating
                                </button>
                            ) : (
                                <span />
                            )}

                            <button
                                type="submit"
                                disabled={savingRating}
                                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500 disabled:opacity-50"
                            >
                                {savingRating ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                ) : (
                                    <Check className="h-3.5 w-3.5" />
                                )}
                                {ratingSummary?.userRating
                                    ? "Perbarui Rating"
                                    : "Simpan Rating"}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {ratingSummary &&
                ratingSummary.reviews.some((item) => item.review) && (
                    <div className="mt-6 border-t border-white/10 pt-5">
                        <h3 className="text-sm font-bold text-white">
                            Ulasan Pengguna Animora
                        </h3>
                        <div className="mt-3 grid gap-3 sm:grid-cols-2">
                            {ratingSummary.reviews
                                .filter((item) => item.review)
                                .slice(0, 4)
                                .map((entry) => (
                                    <div
                                        key={entry.id}
                                        className="rounded-2xl border border-white/10 bg-[#080d1a] p-4"
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="truncate text-xs font-bold text-white">
                                                {entry.userName}
                                            </span>
                                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                                                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                                {entry.score}/10
                                            </span>
                                        </div>
                                        <p className="mt-2 text-xs leading-relaxed text-slate-300">
                                            {entry.review}
                                        </p>
                                    </div>
                                ))}
                        </div>
                    </div>
                )}
        </section>
    );
}

