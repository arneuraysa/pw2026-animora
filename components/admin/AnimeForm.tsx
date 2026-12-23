"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ImageOff, Loader2, Save } from "lucide-react";
import type {
    AdminAnime,
    AdminGenre,
    AnimeSeason,
    AnimeStatus,
    AnimeType,
} from "@/types/admin";

interface AnimeFormProps {
    mode: "create" | "edit";
    genres: AdminGenre[];
    initialData?: AdminAnime;
}

const ANIME_TYPES: AnimeType[] = ["TV", "Movie", "OVA", "ONA", "Special"];
const ANIME_STATUSES: AnimeStatus[] = [
    "Currently Airing",
    "Finished Airing",
    "Not yet aired",
];
const ANIME_SEASONS: AnimeSeason[] = ["winter", "spring", "summer", "fall"];

export default function AnimeForm({
    mode,
    genres,
    initialData,
}: AnimeFormProps) {
    const router = useRouter();

    const [title, setTitle] = useState(initialData?.title ?? "");
    const [titleEnglish, setTitleEnglish] = useState(
        initialData?.titleEnglish ?? ""
    );
    const [synopsis, setSynopsis] = useState(initialData?.synopsis ?? "");
    const [type, setType] = useState<AnimeType>(initialData?.type ?? "TV");
    const [status, setStatus] = useState<AnimeStatus>(
        initialData?.status ?? "Currently Airing"
    );
    const [episodes, setEpisodes] = useState(
        initialData?.episodes !== null && initialData?.episodes !== undefined
            ? String(initialData.episodes)
            : ""
    );
    const [score, setScore] = useState(
        initialData?.score !== null && initialData?.score !== undefined
            ? String(initialData.score)
            : ""
    );
    const [season, setSeason] = useState<string>(initialData?.season ?? "");
    const [year, setYear] = useState(
        initialData?.year !== null && initialData?.year !== undefined
            ? String(initialData.year)
            : ""
    );
    const [studio, setStudio] = useState(initialData?.studio ?? "");
    const [imageUrl, setImageUrl] = useState(initialData?.imageUrl ?? "");
    const [selectedGenres, setSelectedGenres] = useState<string[]>(
        initialData?.genres.map((g) => g.id) ?? []
    );

    const [submitting, setSubmitting] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

    function toggleGenre(id: string) {
        setSelectedGenres((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setSubmitting(true);
        setFormError(null);
        setFieldErrors({});

        const payload = {
            title,
            titleEnglish: titleEnglish.trim() || null,
            synopsis,
            type,
            status,
            episodes: episodes.trim() ? Number(episodes) : null,
            score: score.trim() ? Number(score) : null,
            season: season ? (season as AnimeSeason) : null,
            year: year.trim() ? Number(year) : null,
            studio: studio.trim() || null,
            imageUrl,
            genreIds: selectedGenres,
        };

        try {
            const endpoint =
                mode === "create"
                    ? "/api/anime"
                    : `/api/anime/${initialData?.id}`;
            const method = mode === "create" ? "POST" : "PATCH";

            const res = await fetch(endpoint, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const json = (await res.json()) as {
                message?: string;
                errors?: Record<string, string>;
            };

            if (!res.ok) {
                setFormError(json.message ?? "Gagal menyimpan data anime.");
                if (json.errors) setFieldErrors(json.errors);
                return;
            }

            router.push("/admin/anime");
            router.refresh();
        } catch {
            setFormError("Terjadi kesalahan jaringan saat menghubungi server.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {formError && (
                <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                    {formError}
                </div>
            )}

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Kolom Form Utama */}
                <div className="space-y-5 rounded-2xl border border-white/10 bg-[#0d1426] p-6 lg:col-span-2">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Judul Anime *
                            </label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Contoh: Sousou no Frieren"
                                className="w-full rounded-xl border border-white/10 bg-[#080d1a] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
                            />
                            {fieldErrors.title && (
                                <p className="mt-1 text-xs text-red-400">
                                    {fieldErrors.title}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Judul Inggris
                            </label>
                            <input
                                type="text"
                                value={titleEnglish}
                                onChange={(e) => setTitleEnglish(e.target.value)}
                                placeholder="Contoh: Frieren: Beyond Journey's End"
                                className="w-full rounded-xl border border-white/10 bg-[#080d1a] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
                            />
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Tipe *
                            </label>
                            <select
                                value={type}
                                onChange={(e) =>
                                    setType(e.target.value as AnimeType)
                                }
                                className="w-full rounded-xl border border-white/10 bg-[#080d1a] px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                            >
                                {ANIME_TYPES.map((t) => (
                                    <option key={t} value={t}>
                                        {t}
                                    </option>
                                ))}
                            </select>
                            {fieldErrors.type && (
                                <p className="mt-1 text-xs text-red-400">
                                    {fieldErrors.type}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Status *
                            </label>
                            <select
                                value={status}
                                onChange={(e) =>
                                    setStatus(e.target.value as AnimeStatus)
                                }
                                className="w-full rounded-xl border border-white/10 bg-[#080d1a] px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                            >
                                {ANIME_STATUSES.map((s) => (
                                    <option key={s} value={s}>
                                        {s}
                                    </option>
                                ))}
                            </select>
                            {fieldErrors.status && (
                                <p className="mt-1 text-xs text-red-400">
                                    {fieldErrors.status}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Studio
                            </label>
                            <input
                                type="text"
                                value={studio}
                                onChange={(e) => setStudio(e.target.value)}
                                placeholder="Contoh: Madhouse"
                                className="w-full rounded-xl border border-white/10 bg-[#080d1a] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
                            />
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-4">
                        <div>
                            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Episode
                            </label>
                            <input
                                type="number"
                                min={1}
                                value={episodes}
                                onChange={(e) => setEpisodes(e.target.value)}
                                placeholder="24"
                                className="w-full rounded-xl border border-white/10 bg-[#080d1a] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
                            />
                            {fieldErrors.episodes && (
                                <p className="mt-1 text-xs text-red-400">
                                    {fieldErrors.episodes}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Skor (0-10)
                            </label>
                            <input
                                type="number"
                                min={0}
                                max={10}
                                step="0.01"
                                value={score}
                                onChange={(e) => setScore(e.target.value)}
                                placeholder="8.75"
                                className="w-full rounded-xl border border-white/10 bg-[#080d1a] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
                            />
                            {fieldErrors.score && (
                                <p className="mt-1 text-xs text-red-400">
                                    {fieldErrors.score}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Musim
                            </label>
                            <select
                                value={season}
                                onChange={(e) => setSeason(e.target.value)}
                                className="w-full rounded-xl border border-white/10 bg-[#080d1a] px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                            >
                                <option value="">-</option>
                                {ANIME_SEASONS.map((s) => (
                                    <option key={s} value={s}>
                                        {s.charAt(0).toUpperCase() + s.slice(1)}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Tahun
                            </label>
                            <input
                                type="number"
                                min={1950}
                                max={2035}
                                value={year}
                                onChange={(e) => setYear(e.target.value)}
                                placeholder="2024"
                                className="w-full rounded-xl border border-white/10 bg-[#080d1a] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
                            />
                            {fieldErrors.year && (
                                <p className="mt-1 text-xs text-red-400">
                                    {fieldErrors.year}
                                </p>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300">
                            URL Poster Gambar *
                        </label>
                        <input
                            type="url"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            placeholder="https://cdn.myanimelist.net/images/anime/..."
                            className="w-full rounded-xl border border-white/10 bg-[#080d1a] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
                        />
                        {fieldErrors.imageUrl && (
                            <p className="mt-1 text-xs text-red-400">
                                {fieldErrors.imageUrl}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-300">
                            Genre * (pilih minimal 1)
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {genres.map((genre) => {
                                const active = selectedGenres.includes(genre.id);
                                return (
                                    <button
                                        key={genre.id}
                                        type="button"
                                        onClick={() => toggleGenre(genre.id)}
                                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                                            active
                                                ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30"
                                                : "border border-white/10 bg-[#080d1a] text-slate-300 hover:bg-white/10"
                                        }`}
                                    >
                                        {genre.name}
                                    </button>
                                );
                            })}
                        </div>
                        {fieldErrors.genreIds && (
                            <p className="mt-1.5 text-xs text-red-400">
                                {fieldErrors.genreIds}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300">
                            Sinopsis *
                        </label>
                        <textarea
                            rows={4}
                            value={synopsis}
                            onChange={(e) => setSynopsis(e.target.value)}
                            placeholder="Tuliskan ringkasan cerita anime (minimal 10 karakter)..."
                            className="w-full rounded-xl border border-white/10 bg-[#080d1a] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
                        />
                        {fieldErrors.synopsis && (
                            <p className="mt-1 text-xs text-red-400">
                                {fieldErrors.synopsis}
                            </p>
                        )}
                    </div>
                </div>

                {/* Kolom Preview Poster */}
                <div className="space-y-4 rounded-2xl border border-white/10 bg-[#0d1426] p-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                        Preview Poster
                    </p>
                    <div className="aspect-[3/4] overflow-hidden rounded-xl border border-white/10 bg-[#080d1a]">
                        {imageUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={imageUrl}
                                alt={title || "Preview poster anime"}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-full flex-col items-center justify-center gap-2 text-slate-500">
                                <ImageOff className="h-8 w-8" />
                                <span className="text-xs">
                                    Masukkan URL poster
                                </span>
                            </div>
                        )}
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#080d1a] p-3 text-xs text-slate-400">
                        <p className="font-semibold text-white">
                            {title || "Judul Anime"}
                        </p>
                        <p className="mt-1">
                            {type} • {status}
                            {episodes ? ` • ${episodes} Eps` : ""}
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                    href="/admin/anime"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Kembali
                </Link>

                <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 disabled:opacity-50"
                >
                    {submitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                        <Save className="h-4 w-4" />
                    )}
                    {mode === "create" ? "Simpan Anime" : "Perbarui Anime"}
                </button>
            </div>
        </form>
    );
}
