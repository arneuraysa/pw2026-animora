
"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
    ArrowLeft,
    Eye,
    EyeOff,
    Loader2,
    LockKeyhole,
    Mail,
    Play,
} from "lucide-react";

function LoginFormContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const redirectParam = searchParams.get("redirect");
    const videoRef = useRef<HTMLVideoElement>(null);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 0.85;
        }
    }, []);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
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
                setError(json.message ?? "Email atau password tidak sesuai.");
                return;
            }

            if (json.user.role === "admin") {
                const target = redirectParam?.startsWith("/admin")
                    ? redirectParam
                    : "/admin/dashboard";

                router.push(target);
            } else {
                router.push("/");
            }

            router.refresh();
        } catch {
            setError("Terjadi kesalahan jaringan. Silakan coba lagi.");
        } finally {
            setLoading(false);
        }
    }

    function handleGoogleLogin() {
        setError(
            "Google Sign-In akan tersedia setelah konfigurasi Better Auth selesai."
        );
    }

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#080f1e] text-white">

            {/* VIDEO BACKGROUND - ALL DEVICES */}
            <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="absolute inset-0 h-full w-full object-cover opacity-70"
            >
                <source
                    src="/videos/login-background.mp4"
                    type="video/mp4"
                />
            </video>

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-[#050b18]/30" />

            <div className="absolute inset-0 bg-gradient-to-r from-[#080f1e]/25 via-[#080f1e]/10 to-[#080f1e]/40" />

            {/* MAIN CONTENT */}
            <div className="relative z-10 flex min-h-screen flex-col px-4 py-5 sm:px-8 sm:py-7 lg:px-14 lg:py-8">

                {/* BRAND */}
                <header>
                    <Link href="/" className="inline-flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/30 sm:h-11 sm:w-11">
                            <Play className="h-5 w-5 fill-white text-white" />
                        </div>

                        <span className="text-xl font-bold tracking-tight sm:text-2xl">
                            Animora
                        </span>
                    </Link>
                </header>

                {/* INTRODUCTION + LOGIN */}
                <div className="flex flex-1 items-center justify-between gap-8 lg:gap-12">

                    {/* LEFT INTRODUCTION */}
                    <section className="hidden flex-1 lg:block">
                        <div className="max-w-[650px]">

                            <p className="mb-6 inline-flex items-center rounded-full border border-blue-300/25 bg-blue-950/40 px-4 py-2 text-xs font-semibold tracking-widest text-blue-200 backdrop-blur-sm">
                                YOUR PERSONAL ANIME UNIVERSE
                            </p>

                            <h1 className="text-5xl font-bold leading-[1.18] tracking-tight xl:text-6xl">
                                <span className="block whitespace-nowrap">
                                    Every anime
                                </span>

                                <span className="block whitespace-nowrap">
                                    has a story.
                                </span>

                                <span className="mt-3 block text-blue-400">
                                    Make yours memorable.
                                </span>
                            </h1>

                            <p
                                style={{ width: "360px", maxWidth: "100%" }}
                                className="mt-12 text-base leading-8 text-white drop-shadow-md"
                            >
                                Temukan anime favoritmu, simpan ke watchlist,
                                dan nikmati setiap perjalanan menontonmu
                                bersama Animora.
                            </p>

                            <div className="mt-10 flex items-center gap-3 text-sm text-white/90">
                                <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_12px_#60a5fa]" />
                                Discover. Watch. Remember.
                            </div>
                        </div>
                    </section>

                    {/* LOGIN CARD */}
                    <section className="mx-auto w-full max-w-[430px] md:max-w-[530px] lg:mx-0 lg:ml-auto lg:w-[calc(48%+86px)] lg:max-w-[726px] lg:-ml-[38px] lg:shrink-0">

                        <div className="rounded-3xl border border-white/15 bg-[#142238]/95 p-5 shadow-2xl shadow-black/25 backdrop-blur-md sm:p-7 md:border-white/25 md:bg-[#142238]/50 md:p-10">

                            {/* FORM HEADING */}
                            <div className="mb-6 md:mb-8">
                                <p className="mb-3 text-xs font-semibold tracking-widest text-blue-400 sm:text-sm">
                                    YOUR ANIME JOURNEY
                                </p>

                                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                                    Welcome to Animora
                                </h2>

                                <p className="mt-3 text-sm leading-6 text-slate-200">
                                    Masuk dan temukan kembali semua anime yang kamu sukai.
                                </p>
                            </div>

                            {/* ERROR MESSAGE */}
                            {error && (
                                <div
                                    role="alert"
                                    className="mb-5 rounded-xl border border-red-500/30 bg-red-500/15 px-4 py-3 text-sm text-red-200"
                                >
                                    {error}
                                </div>
                            )}

                            {/* LOGIN FORM */}
                            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">

                                {/* EMAIL */}
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-medium text-white"
                                    >
                                        Email
                                    </label>

                                    <div className="relative">
                                        <Mail className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-300" />

                                        <input
                                            id="email"
                                            type="email"
                                            required
                                            autoComplete="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Masukkan email kamu"
                                            className="w-full rounded-xl border border-white/20 bg-white/10 py-3 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-slate-300/70 hover:border-white/35 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 sm:py-3.5"
                                        />
                                    </div>
                                </div>

                                {/* PASSWORD */}
                                <div>
                                    <label
                                        htmlFor="password"
                                        className="mb-2 block text-sm font-medium text-white"
                                    >
                                        Password
                                    </label>

                                    <div className="relative">
                                        <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-300" />

                                        <input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            required
                                            autoComplete="current-password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Masukkan password"
                                            className="w-full rounded-xl border border-white/20 bg-white/10 py-3 pl-12 pr-12 text-sm text-white outline-none transition placeholder:text-slate-300/70 hover:border-white/35 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 sm:py-3.5"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            aria-label={
                                                showPassword
                                                    ? "Sembunyikan password"
                                                    : "Tampilkan password"
                                            }
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 transition hover:text-white"
                                        >
                                            {showPassword ? (
                                                <EyeOff className="h-[18px] w-[18px]" />
                                            ) : (
                                                <Eye className="h-[18px] w-[18px]" />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* LOGIN BUTTON */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:py-3.5"
                                >
                                    {loading && (
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                    )}

                                    {loading ? "Memproses..." : "Masuk"}
                                </button>
                            </form>

                            {/* DIVIDER */}
                            <div className="my-6 flex items-center gap-4 sm:my-7">
                                <div className="h-px flex-1 bg-white/20" />
                                <span className="text-xs text-slate-200">
                                    atau masuk dengan
                                </span>
                                <div className="h-px flex-1 bg-white/20" />
                            </div>

                            {/* GOOGLE LOGIN */}
                            <button
                                type="button"
                                onClick={handleGoogleLogin}
                                className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/20 bg-white/10 py-3 text-sm font-medium text-white transition hover:border-white/35 hover:bg-white/15 sm:py-3.5"
                            >
                                <svg
                                    viewBox="0 0 48 48"
                                    className="h-5 w-5"
                                    aria-hidden="true"
                                >
                                    <path
                                        fill="#EA4335"
                                        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                                        transform="translate(0 4)"
                                    />
                                    <path
                                        fill="#4285F4"
                                        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.72 5.99c4.51-4.17 7.08-10.31 7.08-17.64z"
                                    />
                                    <path
                                        fill="#FBBC05"
                                        d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.75-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19z"
                                        transform="translate(0 4)"
                                    />
                                    <path
                                        fill="#34A853"
                                        d="M24 48c6.48 0 11.93-2.13 15.9-5.81l-7.72-5.99c-2.14 1.45-4.88 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 43.62 14.62 48 24 48z"
                                    />
                                </svg>

                                Lanjutkan dengan Google
                            </button>

                            {/* REGISTER LINK */}
                            <p className="mt-6 text-center text-sm text-slate-200 sm:mt-8">
                                Belum punya akun?{" "}
                                <Link
                                    href="/auth/register"
                                    className="font-semibold text-blue-300 transition hover:text-blue-200"
                                >
                                    Daftar sekarang
                                </Link>
                            </p>

                            {/* BACK HOME */}
                            <div className="mt-6 border-t border-white/15 pt-5 text-center sm:mt-8 sm:pt-6">
                                <Link
                                    href="/"
                                    className="inline-flex items-center gap-2 text-sm text-slate-200 transition hover:text-white"
                                >
                                    <ArrowLeft className="h-4 w-4" />
                                    Kembali ke beranda
                                </Link>
                            </div>
                        </div>
                    </section>
                </div>

                {/* FOOTER */}
                <footer className="mt-6 flex items-center justify-between text-xs text-white/70">
                    <span>© 2026 Animora</span>
                    <span className="hidden sm:block">
                        Made for anime lovers.
                    </span>
                </footer>
            </div>
        </main>
    );
}

export default function LoginPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-screen items-center justify-center bg-[#080f1e] text-sm text-slate-400">
                    Memuat halaman login...
                </div>
            }
        >
            <LoginFormContent />
        </Suspense>
    );
}
