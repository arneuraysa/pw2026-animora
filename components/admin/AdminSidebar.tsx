"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    ArrowLeft,
    Film,
    LayoutDashboard,
    LogOut,
    Menu,
    PlusCircle,
    ShieldCheck,
    Tags,
    Users,
    X,
} from "lucide-react";
import type { SessionUser } from "@/lib/auth-guard";
import { authClient } from "@/lib/auth-client";

const adminNavItems = [
    {
        label: "Dashboard",
        href: "/admin/dashboard",
        icon: LayoutDashboard,
    },
    {
        label: "Kelola Anime",
        href: "/admin/anime",
        icon: Film,
    },
    {
        label: "Tambah Anime",
        href: "/admin/anime/create",
        icon: PlusCircle,
    },
    {
        label: "Genre",
        href: "/admin/genres",
        icon: Tags,
    },
    {
        label: "Pengguna",
        href: "/admin/users",
        icon: Users,
    },
];

export default function AdminSidebar({ user }: { user: SessionUser }) {
    const pathname = usePathname();
    const router = useRouter();
    const [mobileOpen, setMobileOpen] = useState(false);

    async function handleLogout() {
        const { error } = await authClient.signOut();

        if (error) {
            console.error("Logout gagal:", error.message);
            return;
        }

        setMobileOpen(false);
        router.push("/login");
        router.refresh();
    }

    const renderNav = (onNavigate?: () => void) => (
        <div className="flex h-full flex-col justify-between p-4">
            <div className="space-y-6">
                <Link
                    href="/admin/dashboard"
                    onClick={onNavigate}
                    className="hidden items-center gap-2.5 px-2 md:flex"
                >
                    <div className="relative h-9 w-9 shrink-0">
                        <Image
                            src="/images/Logo_Animora.PNG"
                            alt="Logo AniMora"
                            fill
                            sizes="36px"
                            className="object-contain"
                        />
                    </div>
                    <div>
                        <p className="text-base font-bold tracking-tight text-white">
                            Ani<span className="text-blue-400">Mora</span>
                        </p>
                        <p className="text-[11px] font-medium text-blue-400">
                            Admin Panel
                        </p>
                    </div>
                </Link>

                <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 px-3 py-2.5 text-xs text-blue-300">
                    <div className="flex items-center gap-2 font-semibold">
                        <ShieldCheck className="h-4 w-4 shrink-0 text-blue-400" />
                        <span className="truncate">{user.name}</span>
                    </div>
                    <p className="mt-0.5 truncate pl-6 text-[11px] text-slate-400">
                        {user.email}
                    </p>
                </div>

                <nav className="space-y-1">
                    {adminNavItems.map((item) => {
                        const Icon = item.icon;
                        const isActive =
                            item.href === "/admin/anime"
                                ? pathname === "/admin/anime" ||
                                  (pathname.startsWith("/admin/anime/") &&
                                      pathname !== "/admin/anime/create")
                                : pathname === item.href;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={onNavigate}
                                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                                    isActive
                                        ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                                        : "text-slate-300 hover:bg-white/10 hover:text-white"
                                }`}
                            >
                                <Icon className="h-4 w-4 shrink-0" />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="space-y-1 border-t border-white/10 pt-4">
                <Link
                    href="/"
                    onClick={onNavigate}
                    className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-400 transition hover:bg-white/10 hover:text-white"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Kembali ke Publik
                </Link>

                <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-red-400 transition hover:bg-red-500/15 hover:text-red-300"
                >
                    <LogOut className="h-4 w-4" />
                    Logout
                </button>
            </div>
        </div>
    );

    return (
        <>
            {/* Header khusus HP */}
            <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080d1a]/95 backdrop-blur-md md:hidden">
                <div className="flex items-center justify-between px-4 py-3">
                    <Link
                        href="/admin/dashboard"
                        className="flex items-center gap-2"
                    >
                        <div className="relative h-8 w-8 shrink-0">
                            <Image
                                src="/images/Logo_Animora.PNG"
                                alt="Logo AniMora"
                                fill
                                sizes="32px"
                                className="object-contain"
                            />
                        </div>

                        <span className="text-sm font-bold text-white">
                            Ani<span className="text-blue-400">Mora</span> Admin
                        </span>
                    </Link>

                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        aria-label="Toggle menu admin"
                        aria-expanded={mobileOpen}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
                    >
                        {mobileOpen ? (
                            <X className="h-5 w-5" />
                        ) : (
                            <Menu className="h-5 w-5" />
                        )}
                    </button>
                </div>
            </header>

            {/* Full-screen menu khusus HP */}
            {mobileOpen && (
                <div className="fixed inset-0 z-50 flex flex-col bg-[#080d1a] md:hidden">
                    {/* Header menu */}
                    <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-3">
                        <Link
                            href="/admin/dashboard"
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-2"
                        >
                            <div className="relative h-8 w-8 shrink-0">
                                <Image
                                    src="/images/Logo_Animora.PNG"
                                    alt="Logo AniMora"
                                    fill
                                    sizes="32px"
                                    className="object-contain"
                                />
                            </div>

                            <span className="text-sm font-bold text-white">
                                Ani<span className="text-blue-400">Mora</span> Admin
                            </span>
                        </Link>

                        <button
                            type="button"
                            onClick={() => setMobileOpen(false)}
                            aria-label="Tutup menu admin"
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Isi menu */}
                    <div className="min-h-0 flex-1 overflow-y-auto bg-[#0d1426]">
                        {renderNav(() => setMobileOpen(false))}
                    </div>
                </div>
            )}

            {/* Sidebar tetap untuk tablet dan laptop */}
            <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 overflow-y-auto border-r border-white/10 bg-[#0d1426] md:block">
                {renderNav()}
            </aside>
        </>
    );
}