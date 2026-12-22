"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Bookmark,
    ChevronDown,
    Compass,
    Home,
    Info,
    Play,
    Search,
    User,
} from "lucide-react";

const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Explore", href: "/anime", icon: Compass },
    { label: "Watchlist", href: "/watchlist", icon: Bookmark },
    { label: "About", href: "/about", icon: Info },
];

export default function Navbar() {
    const pathname = usePathname();

    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080d1a]/85 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/30">
                        <Play className="h-4 w-4 fill-current" />
                    </span>
                    <span className="text-lg font-bold tracking-tight text-white">
                        Animora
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

                {/* Kanan: Search & Avatar */}
                <div className="flex items-center gap-3">
                    <Link
                        href="/anime"
                        aria-label="Cari anime"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                    >
                        <Search className="h-4 w-4" />
                    </Link>

                    <Link
                        href="/login"
                        className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 p-1 pr-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
                    >
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-700 text-slate-200">
                            <User className="h-4 w-4" />
                        </span>
                        <ChevronDown className="h-3.5 w-3.5" />
                    </Link>
                </div>
            </div>
        </header>
    );
}