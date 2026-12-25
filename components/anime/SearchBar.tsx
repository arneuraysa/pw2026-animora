"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import type { Anime, JikanListResponse } from "@/types/anime";
import { useDebounce } from "@/hooks/useDebounce";
import LiveSearchDropdown from "./LiveSearchDropdown";

interface SearchBarProps {
    initialQuery?: string;
}

export default function SearchBar({ initialQuery = "" }: SearchBarProps) {
    const router = useRouter();
    const wrapperRef = useRef<HTMLDivElement>(null);

    const [query, setQuery] = useState(initialQuery);
    const [results, setResults] = useState<Anime[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const debouncedQuery = useDebounce(query, 450);

    useEffect(() => {
        const trimmed = debouncedQuery.trim();
        if (trimmed.length < 2) {
            return;
        }

        const controller = new AbortController();

        async function searchAnime() {
            setIsLoading(true);
            try {
                const res = await fetch(
                    `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(trimmed)}&limit=5`,
                    { signal: controller.signal }
                );
                if (!res.ok) return;
                const json = (await res.json()) as JikanListResponse<Anime>;
                setResults(json.data ?? []);
            } catch (err) {
                if ((err as Error).name !== "AbortError") {
                    setResults([]);
                }
            } finally {
                setIsLoading(false);
            }
        }

        searchAnime();
        return () => controller.abort();
    }, [debouncedQuery]);

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(e.target as Node)
            ) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        const trimmed = query.trim();
        setIsOpen(false);
        if (trimmed) {
            router.push(`/anime?q=${encodeURIComponent(trimmed)}`);
        } else {
            router.push("/anime");
        }
    }

    return (
        <div ref={wrapperRef} className="relative w-full">
            <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-[#0d1426] p-1.5 pl-4 shadow-lg focus-within:border-blue-500/60"
            >
                <Search className="h-4 w-4 shrink-0 text-slate-400" />
                <input
                    type="text"
                    value={query}
                    onChange={(e) => {
                        const nextValue = e.target.value;
                        setQuery(nextValue);
                        setIsOpen(true);
                        if (nextValue.trim().length < 2) {
                            setResults([]);
                            setIsLoading(false);
                        }
                    }}
                    onFocus={() => setIsOpen(true)}
                    placeholder="Cari anime favoritmu..."
                    className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
                />
                {query && (
                    <button
                        type="button"
                        onClick={() => {
                            setQuery("");
                            setResults([]);
                            setIsLoading(false);
                        }}
                        aria-label="Hapus pencarian"
                        className="rounded-full p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                    >
                        <X className="h-4 w-4" />
                    </button>
                )}
                <button
                    type="submit"
                    className="shrink-0 rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-500"
                >
                    Search
                </button>
            </form>

            {isOpen && query.trim().length >= 2 && (
                <LiveSearchDropdown
                    results={results}
                    isLoading={isLoading}
                    query={query}
                    onSelect={() => setIsOpen(false)}
                />
            )}
        </div>
    );
}