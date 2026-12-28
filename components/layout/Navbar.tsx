"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    Bookmark,
    ChevronDown,
    Compass,
    Home,
    Info,
    LayoutDashboard,
    LogIn,
    LogOut,
    Menu,
    Play,
    Search,
    User,
    X,
} from "lucide-react";
import type { SessionUser } from "@/lib/auth-guard";
import { authClient } from "@/lib/auth-client";

const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Explore", href: "/anime", icon: Compass },
    { label: "Watchlist", href: "/watchlist", icon: Bookmark },
    { label: "About", href: "/about", icon: Info },
];

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const [user, setUser] = useState<SessionUser | null>(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let active = true;

        async function loadSession() {
            try {
                const res = await fetch("/api/auth/me", {
                    cache: "no-store",
                });

                if (!res.ok) return;

                const json = (await res.json()) as {
                    user: SessionUser | null;
                };

                if (active) setUser(json.user);
            } catch {
                // ignore network error
            }
        }

        loadSession();

        return () => {
            active = false;
        };
    }, [pathname]);

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (
                menuRef.current &&
                !menuRef.current.contains(e.target as Node)
            ) {
                setMenuOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    async function handleLogout() {
        const { error } = await authClient.signOut();

        if (error) {
            console.error("Logout gagal:", error.message);
            return;
        }

        setUser(null);
        setMenuOpen(false);
        setMobileMenuOpen(false);
        router.push("/login");
        router.refresh();
    }

    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080d1a]/85 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                {/* Logo */}
                <Link href="/" className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/30">
                        <Play className="h-4 w-4 fill-current" />
                    </span>

                    <span className="text-lg font-bold tracking-tight">
                        <span className="text-white">Ani</span>
                        <span className="text-blue-500">Mora</span>
                    </span>
                </Link>

                {/* Menu Tengah */}
                <nav className="hidden items-center gap-1 md:flex">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive =
                            item.href === "/"
                                ? pathname === "/"
                                : pathname.startsWith(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${isActive
                                        ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                                        : "text-slate-300 hover:bg-white/10 hover:text-white"
                                    }`}
                            >
                                <Icon className="h-4 w-4" />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Search & Login / Profile Dropdown */}
                <div className="flex items-center gap-3">
                    <Link
                        href="/anime"
                        aria-label="Cari anime"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                    >
                        <Search className="h-4 w-4" />
                    </Link>

                    {!user ? (
                        <Link
                            href="/login"
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
                        >
                            <LogIn className="h-3.5 w-3.5" />
                            <span>Login</span>
                        </Link>
                    ) : (
                        <div className="relative" ref={menuRef}>
                            <button
                                type="button"
                                onClick={() => setMenuOpen((prev) => !prev)}
                                aria-expanded={menuOpen}
                                aria-label="Buka menu akun"
                                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 pr-3 text-slate-200 transition hover:bg-white/10 hover:text-white"
                            >
                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white">
                                    <User className="h-4 w-4" />
                                </span>

                                <span className="hidden max-w-[120px] truncate text-xs font-semibold sm:inline">
                                    {user.name}
                                </span>

                                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                            </button>

                            {menuOpen && (
                                <div className="absolute right-0 mt-3 w-64 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1426] p-2 shadow-2xl shadow-black/30">

                                    {/* Informasi Akun */}
                                    <div className="border-b border-white/10 px-3 py-3">
                                        <p className="truncate text-sm font-semibold text-white">
                                            {user.name}
                                        </p>

                                        <p className="mt-1 truncate text-xs text-slate-400">
                                            {user.email}
                                        </p>
<<<<<<< HEAD
                                        <span
                                            className={`mt-1.5 inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${user.role === "admin"
                                                    ? "bg-blue-600/20 text-blue-400"
                                                    : "bg-white/10 text-slate-300"
                                                }`}
                                        >
                                            Role: {user.role}
                                        </span>
=======
>>>>>>> origin/main
                                    </div>

                                    {/* Menu Akun */}
                                    <div className="mt-2 space-y-1">
                                        {user.role === "admin" && (
                                            <Link
                                                href="/admin/dashboard"
                                                onClick={() =>
                                                    setMenuOpen(false)
                                                }
                                                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-blue-300 transition hover:bg-blue-600/20 hover:text-white"
                                            >
                                                <LayoutDashboard className="h-4 w-4" />
                                                Dashboard Admin
                                            </Link>
                                        )}

                                        <Link
                                            href="/watchlist"
                                            onClick={() =>
                                                setMenuOpen(false)
                                            }
                                            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
                                        >
                                            <Bookmark className="h-4 w-4" />
                                            Watchlist Saya
                                        </Link>

                                        <div className="my-2 border-t border-white/10" />

                                        <button
                                            type="button"
                                            onClick={handleLogout}
                                            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-red-400 transition hover:bg-red-500/15 hover:text-red-300"
                                        >
                                            <LogOut className="h-4 w-4" />
                                            Logout
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Tombol Menu Mobile */}
                    <button
                        type="button"
                        onClick={() =>
                            setMobileMenuOpen((prev) => !prev)
                        }
                        aria-label={
                            mobileMenuOpen
                                ? "Tutup menu navigasi"
                                : "Buka menu navigasi"
                        }
                        aria-expanded={mobileMenuOpen}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white md:hidden"
                    >
                        {mobileMenuOpen ? (
                            <X className="h-4 w-4" />
                        ) : (
                            <Menu className="h-4 w-4" />
                        )}
                    </button>
                </div>
            </div>

            {/* Navigasi Mobile */}
            {mobileMenuOpen && (
                <nav
                    aria-label="Navigasi mobile"
                    className="border-t border-white/10 bg-[#080d1a]/95 px-4 py-3 backdrop-blur-md md:hidden"
                >
                    <div className="mx-auto flex max-w-7xl flex-col gap-1">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive =
                                item.href === "/"
                                    ? pathname === "/"
                                    : pathname.startsWith(item.href);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
<<<<<<< HEAD
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition ${isActive
=======
                                    onClick={() =>
                                        setMobileMenuOpen(false)
                                    }
                                    className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                                        isActive
>>>>>>> origin/main
                                            ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                                            : "text-slate-300 hover:bg-white/10 hover:text-white"
                                        }`}
                                >
                                    <Icon className="h-4 w-4" />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </div>
                </nav>
            )}
        </header>
    );
}
