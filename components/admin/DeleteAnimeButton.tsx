"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Loader2, Trash2 } from "lucide-react";

interface DeleteAnimeButtonProps {
    animeId: string;
    animeTitle: string;
    onDeleted?: (id: string) => void;
}

export default function DeleteAnimeButton({
    animeId,
    animeTitle,
    onDeleted,
}: DeleteAnimeButtonProps) {
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleDelete() {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(`/api/anime/${animeId}`, {
                method: "DELETE",
            });
            const json = (await res.json()) as { message?: string };

            if (!res.ok) {
                setError(json.message ?? "Gagal menghapus anime.");
                return;
            }

            setOpen(false);
            if (onDeleted) {
                onDeleted(animeId);
            }
            router.refresh();
        } catch {
            setError("Terjadi kesalahan jaringan saat menghapus data.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <button
                type="button"
                onClick={() => {
                    setError(null);
                    setOpen(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/20 bg-red-500/10 px-2.5 py-1.5 text-xs font-medium text-red-400 transition hover:bg-red-500/20 hover:text-red-300"
            >
                <Trash2 className="h-3.5 w-3.5" />
                Hapus
            </button>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-dialog-title"
                        className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0d1426] p-6 shadow-2xl"
                    >
                        <div className="flex items-start gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-400">
                                <AlertTriangle className="h-5 w-5" />
                            </span>
                            <div>
                                <h3
                                    id="delete-dialog-title"
                                    className="text-base font-bold text-white"
                                >
                                    Konfirmasi Hapus Anime
                                </h3>
                                <p className="mt-1 text-sm text-slate-400">
                                    Apakah Anda yakin ingin menghapus{" "}
                                    <span className="font-semibold text-white">
                                        {animeTitle}
                                    </span>
                                    ? Tindakan ini tidak dapat dibatalkan.
                                </p>
                            </div>
                        </div>

                        {error && (
                            <p className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                                {error}
                            </p>
                        )}

                        <div className="mt-6 flex items-center justify-end gap-2.5">
                            <button
                                type="button"
                                disabled={loading}
                                onClick={() => setOpen(false)}
                                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 disabled:opacity-50"
                            >
                                Batal
                            </button>
                            <button
                                type="button"
                                disabled={loading}
                                onClick={handleDelete}
                                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-500 disabled:opacity-50"
                            >
                                {loading && (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                )}
                                Ya, Hapus
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
