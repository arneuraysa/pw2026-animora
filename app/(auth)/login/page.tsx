"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Loader2, Lock, Mail, Play } from "lucide-react";

function LoginFormContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const redirectParam = searchParams.get("redirect");

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });
            const json = (await res.json()) as {
                message?: string;
                user?: { role: "admin" | "user" };
            };

            if (!res.ok || !json.user) {
                setError(json.message ?? "Login gagal.");
                return;
            }

            if (json.user.role === "admin") {
                const target =
                    redirectParam && redirectParam.startsWith("/admin")
                        ? redirectParam
                        : "/admin/dashboard";
                router.push(target);
            } else {
                router.push("/");
            }
            router.refresh();
        } catch {
            setError("Terjadi kesalahan jaringan saat mencoba login.");
        } finally {
            setLoading(false);
        }
    }

    function fillDemo(demoEmail: string, demoPassword: string) {
        setEmail(demoEmail);
        setPassword(demoPassword);
        setError(null);
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#080d1a] px-4 py-12 text-white">
            <div className="w-full max-w-md space-y-6">
                {/* Brand */}
                <div className="text-center">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2.5"
                    >
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/30">
                            <Play className="h-4 w-4 fill-current" />
                        </span>
                        <span className="text-2xl font-bold tracking-tight text-white">
                            Animora
                        </span>
                    </Link>
                    <h1 className="mt-5 text-2xl font-bold text-white">
                        Masuk ke Akun
                    </h1>
                    <p className="mt-1 text-sm text-slate-400">
                        Login sesuai role untuk mengakses fitur pengguna atau
                        dashboard admin.
                    </p>
                </div>

                {/* Card Form */}
                <div className="rounded-3xl border border-white/10 bg-[#0d1426] p-6 shadow-2xl sm:p-8">
                    {error && (
                        <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Email
                            </label>
                            <div className="relative">
                                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="nama@animora.id"
                                    className="w-full rounded-xl border border-white/10 bg-[#080d1a] py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300">
                                Password
                            </label>
                            <div className="relative">
                                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full rounded-xl border border-white/10 bg-[#080d1a] py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 disabled:opacity-50"
                        >
                            {loading && (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            )}
                            Masuk
                        </button>
                    </form>

                    {/* Akun Demo */}
                    <div className="mt-6 border-t border-white/10 pt-5">
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                            Akun Demo (Testing Role)
                        </p>
                        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                            <button
                                type="button"
                                onClick={() =>
                                    fillDemo("admin@animora.id", "admin123")
                                }
                                className="rounded-xl border border-blue-500/20 bg-blue-500/10 px-3 py-2 text-left text-xs transition hover:bg-blue-500/20"
                            >
                                <p className="font-semibold text-blue-300">
                                    Isi Akun Admin
                                </p>
                                <p className="mt-0.5 text-[11px] text-slate-400">
                                    admin@animora.id
                                </p>
                            </button>

                            <button
                                type="button"
                                onClick={() =>
                                    fillDemo("user@animora.id", "user123")
                                }
                                className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left text-xs transition hover:bg-white/10"
                            >
                                <p className="font-semibold text-slate-200">
                                    Isi Akun User
                                </p>
                                <p className="mt-0.5 text-[11px] text-slate-400">
                                    user@animora.id
                                </p>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="text-center">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-white"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Kembali ke Beranda
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-screen items-center justify-center bg-[#080d1a] text-sm text-slate-400">
                    Memuat halaman login...
                </div>
            }
        >
            <LoginFormContent />
        </Suspense>
    );
}
