"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    Eye,
    EyeOff,
    Loader2,
    LockKeyhole,
    Mail,
    Play,
    UserRound,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
    const router = useRouter();
    const videoRef = useRef<HTMLVideoElement>(null);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 0.85;
        }
    }, []);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError(null);

        if (password.length < 8) {
            setError("Password harus terdiri dari minimal 8 karakter.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Konfirmasi password tidak sesuai.");
            return;
        }

        setLoading(true);

        try {
            const { error: signUpError } = await authClient.signUp.email({
                name: name.trim(),
                email: email.trim(),
                password,
            });

            if (signUpError) {
                setError(
                    signUpError.message || "Pendaftaran gagal. Silakan coba lagi."
                );
                return;
            }

            router.push("/login?registered=true");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Terjadi kesalahan saat membuat akun."
            );
        } finally {
            setLoading(false);
        }
    }

    async function handleGoogleRegister() {
        setError(null);
        setLoading(true);

        try {
            const { error: googleError } =
                await authClient.signIn.social({
                    provider: "google",
                    requestSignUp: true,
                    callbackURL: "/google-register-complete",
                });

            if (googleError) {
                setError(
                    googleError.message ||
                        "Gagal mendaftar menggunakan Google. Silakan coba lagi."
                );
                setLoading(false);
            }
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Terjadi kesalahan saat mendaftar dengan Google."
            );
            setLoading(false);
        }
    }

    return (
        <main className="relative min-h-dvh overflow-hidden bg-[#080f1e] text-white">
            {/* VIDEO BACKGROUND */}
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
            <div className="relative z-10 flex min-h-dvh flex-col px-4 py-3 sm:px-6 sm:py-4 md:px-8 md:py-4 lg:min-h-screen lg:px-14 lg:py-8">

                {/* BRAND */}
                <header>
                    <Link href="/" className="inline-flex items-center gap-2 sm:gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 shadow-lg shadow-blue-600/30 sm:h-9 sm:w-9 md:h-10 md:w-10 lg:h-11 lg:w-11 lg:rounded-xl">
                            <Play className="h-4 w-4 fill-white text-white sm:h-4 sm:w-4 lg:h-5 lg:w-5" />
                        </div>

                        <span className="text-lg font-bold tracking-tight sm:text-xl lg:text-2xl">
                            <span className="text-white">Ani</span>
                            <span className="text-blue-400">Mora</span>
                        </span>
                    </Link>
                </header>

                {/* INTRODUCTION + REGISTER */}
                <div className="flex flex-1 items-center justify-between gap-6 lg:gap-12">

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
                                    Start yours today.
                                </span>
                            </h1>

                            <p
                                style={{ width: "360px", maxWidth: "100%" }}
                                className="mt-12 text-base leading-8 text-white drop-shadow-md"
                            >
                                Buat akun AniMora dan mulai perjalananmu
                                menjelajahi dunia anime, menyimpan favorit,
                                serta mencatat setiap cerita yang kamu tonton.
                            </p>

                            <div className="mt-10 flex items-center gap-3 text-sm text-white/90">
                                <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_12px_#60a5fa]" />
                                Discover. Watch. Remember.
                            </div>
                        </div>
                    </section>

                    {/* REGISTER CARD */}
                    <section className="mx-auto w-full max-w-[430px] sm:max-w-[440px] md:max-w-[450px] lg:mx-0 lg:ml-auto lg:w-[calc(48%+86px)] lg:max-w-[726px] lg:-ml-[38px] lg:shrink-0">

                        {/* CARD */}
                        <div className="rounded-2xl border border-white/15 bg-[#142238]/50 p-4 shadow-2xl shadow-black/25 backdrop-blur-md sm:rounded-2xl sm:px-5 sm:py-6 md:rounded-3xl md:border-white/25 md:px-6 md:py-7 lg:px-8 lg:py-8 xl:px-10 xl:py-9">

                            {/* FORM HEADING */}
                            <div className="mb-4 sm:mb-4 md:mb-5 lg:mb-6">
                                <p className="mb-2 text-[10px] font-semibold tracking-widest text-blue-400 sm:text-xs md:text-xs lg:mb-3 lg:text-sm">
                                    JOIN THE ANIMORA COMMUNITY
                                </p>

                                <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-2xl lg:text-3xl">
                                    Create your account
                                </h2>

                                <p className="mt-2 text-xs leading-5 text-slate-200 sm:text-xs md:mt-2 lg:mt-3 lg:text-sm lg:leading-6">
                                    Bergabung dan mulai perjalanan anime-mu bersama AniMora.
                                </p>
                            </div>

                            {/* ERROR MESSAGE */}
                            {error && (
                                <div
                                    role="alert"
                                    className="mb-3 rounded-xl border border-red-500/30 bg-red-500/15 px-3 py-2 text-xs leading-5 text-red-200 md:mb-3 lg:mb-4 lg:px-4 lg:py-3 lg:text-sm"
                                >
                                    {error}
                                </div>
                            )}

                            {/* REGISTER FORM */}
                            <form
                                onSubmit={handleSubmit}
                                className="space-y-3 md:space-y-3 lg:space-y-4"
                            >
                                {/* FULL NAME */}
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="mb-1 block text-xs font-medium text-white md:mb-1 lg:mb-2 lg:text-sm"
                                    >
                                        Nama lengkap
                                    </label>

                                    <div className="relative">
                                        <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300 lg:left-4 lg:h-[18px] lg:w-[18px]" />

                                        <input
                                            id="name"
                                            type="text"
                                            required
                                            autoComplete="name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Masukkan nama lengkap"
                                            className="w-full rounded-xl border border-white/20 bg-white/10 py-2.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-300/70 hover:border-white/35 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 md:py-2.5 lg:py-3 lg:pl-12"
                                        />
                                    </div>
                                </div>

                                {/* EMAIL */}
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-1 block text-xs font-medium text-white md:mb-1 lg:mb-2 lg:text-sm"
                                    >
                                        Email
                                    </label>

                                    <div className="relative">
                                        <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300 lg:left-4 lg:h-[18px] lg:w-[18px]" />

                                        <input
                                            id="email"
                                            type="email"
                                            required
                                            autoComplete="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Masukkan email kamu"
                                            className="w-full rounded-xl border border-white/20 bg-white/10 py-2.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-300/70 hover:border-white/35 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 md:py-2.5 lg:py-3 lg:pl-12"
                                        />
                                    </div>
                                </div>

                                {/* PASSWORD */}
                                <div>
                                    <label
                                        htmlFor="password"
                                        className="mb-1 block text-xs font-medium text-white md:mb-1 lg:mb-2 lg:text-sm"
                                    >
                                        Password
                                    </label>

                                    <div className="relative">
                                        <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300 lg:left-4 lg:h-[18px] lg:w-[18px]" />

                                        <input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            required
                                            minLength={8}
                                            autoComplete="new-password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Minimal 8 karakter"
                                            className="w-full rounded-xl border border-white/20 bg-white/10 py-2.5 pl-11 pr-11 text-sm text-white outline-none transition placeholder:text-slate-300/70 hover:border-white/35 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 md:py-2.5 lg:py-3 lg:pl-12"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-300 transition hover:text-white lg:right-4"
                                        >
                                            {showPassword ? (
                                                <EyeOff className="h-4 w-4 lg:h-[18px] lg:w-[18px]" />
                                            ) : (
                                                <Eye className="h-4 w-4 lg:h-[18px] lg:w-[18px]" />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* CONFIRM PASSWORD */}
                                <div>
                                    <label
                                        htmlFor="confirmPassword"
                                        className="mb-1 block text-xs font-medium text-white md:mb-1 lg:mb-2 lg:text-sm"
                                    >
                                        Konfirmasi password
                                    </label>

                                    <div className="relative">
                                        <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300 lg:left-4 lg:h-[18px] lg:w-[18px]" />

                                        <input
                                            id="confirmPassword"
                                            type={showConfirmPassword ? "text" : "password"}
                                            required
                                            minLength={8}
                                            autoComplete="new-password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            placeholder="Ulangi password kamu"
                                            className="w-full rounded-xl border border-white/20 bg-white/10 py-2.5 pl-11 pr-11 text-sm text-white outline-none transition placeholder:text-slate-300/70 hover:border-white/35 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 md:py-2.5 lg:py-3 lg:pl-12"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            aria-label={showConfirmPassword ? "Sembunyikan password" : "Tampilkan password"}
                                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-300 transition hover:text-white lg:right-4"
                                        >
                                            {showConfirmPassword ? (
                                                <EyeOff className="h-4 w-4 lg:h-[18px] lg:w-[18px]" />
                                            ) : (
                                                <Eye className="h-4 w-4 lg:h-[18px] lg:w-[18px]" />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* REGISTER BUTTON */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 lg:py-3.5"
                                >
                                    {loading && (
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                    )}

                                    {loading ? "Memproses..." : "Buat akun"}
                                </button>
                            </form>

                            {/* DIVIDER */}
                            <div className="my-3 flex items-center gap-3 sm:my-3 md:my-4 lg:my-5 lg:gap-4">
                                <div className="h-px flex-1 bg-white/20" />
                                <span className="text-[10px] text-slate-200 sm:text-[10px] lg:text-xs">
                                    atau daftar dengan
                                </span>
                                <div className="h-px flex-1 bg-white/20" />
                            </div>

                            {/* GOOGLE REGISTER */}
                            <button
                                type="button"
                                onClick={handleGoogleRegister}
                                disabled={loading}
                                className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/20 bg-white/10 py-2.5 text-xs font-medium text-white transition hover:border-white/35 hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-60 lg:py-3.5 lg:text-sm"
                            >
                                {loading ? (
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                ) : (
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
                                )}

                                {loading ? "Menghubungkan..." : "Daftar dengan Google"}
                            </button>

                            {/* LOGIN LINK */}
                            <p className="mt-3 text-center text-xs text-slate-200 md:mt-4 lg:mt-6 lg:text-sm">
                                Sudah punya akun?{" "}
                                <Link
                                    href="/login"
                                    className="font-semibold text-blue-300 transition hover:text-blue-200"
                                >
                                    Masuk sekarang
                                </Link>
                            </p>

                            {/* BACK HOME */}
                            <div className="mt-3 border-t border-white/15 pt-3 text-center md:mt-4 md:pt-3 lg:mt-6 lg:pt-5">
                                <Link
                                    href="/"
                                    className="inline-flex items-center gap-2 text-xs text-slate-200 transition hover:text-white lg:text-sm"
                                >
                                    <ArrowLeft className="h-4 w-4" />
                                    Kembali ke beranda
                                </Link>
                            </div>
                        </div>
                    </section>
                </div>

                {/* FOOTER */}
                <footer className="mt-2 hidden items-center justify-between text-xs text-white/70 sm:flex">
                    <span>© 2026 AniMora</span>
                    <span>Made for anime lovers.</span>
                </footer>
            </div>
        </main>
    );
}
