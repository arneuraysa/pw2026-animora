"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import type { Anime, CatalogListResponse } from "@/types/anime";
import { useDebounce } from "@/hooks/useDebounce";
import LiveSearchDropdown from "./LiveSearchDropdown";

interface SearchBarProps {
    initialQuery?: string;
}

export default function SearchBar({ initialQuery = "" }: SearchBarProps) {
    const router = useRouter();
    const listboxId = useId();
    const wrapperRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const [prevInitial, setPrevInitial] = useState(initialQuery);
    const [query, setQuery] = useState(initialQuery);
    const [results, setResults] = useState<Anime[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isFallback, setIsFallback] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const [retryCount, setRetryCount] = useState(0);

    if (prevInitial !== initialQuery) {
        setPrevInitial(initialQuery);
        setQuery(initialQuery);
        setActiveIndex(-1);
    }

    const debouncedQuery = useDebounce(query, 350);

    useEffect(() => {
        const trimmed = debouncedQuery.trim();
        if (trimmed.length < 2) return;

        const controller = new AbortController();

        async function searchAnime() {
            setIsLoading(true);
            setError(null);
            setActiveIndex(-1);

            try {
                const res = await fetch(
                    `/api/catalog?q=${encodeURIComponent(trimmed)}&limit=6`,
                    { signal: controller.signal }
                );

                if (!res.ok) {
                    setResults([]);
                    setIsFallback(false);
                    setError("Gagal memuat hasil pencarian. Silakan coba lagi.");
                    return;
                }

                const json = (await res.json()) as CatalogListResponse<Anime>;
                setResults(json.data ?? []);
                setIsFallback(json.source === "fallback");
            } catch (err) {
                if ((err as Error).name !== "AbortError") {
                    setResults([]);
                    setIsFallback(false);
                    setError("Koneksi pencarian terganggu. Periksa jaringan kamu.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }

        searchAnime();
        return () => controller.abort();
    }, [debouncedQuery, retryCount]);

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(e.target as Node)
            ) {
                setIsOpen(false);
                setActiveIndex(-1);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const showDropdown = isOpen && query.trim().length >= 2;

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (showDropdown && activeIndex >= 0 && results[activeIndex]) {
            setIsOpen(false);
            router.push(`/anime/${results[activeIndex].mal_id}`);
            return;
        }

        const trimmed = query.trim();
        setIsOpen(false);
        setActiveIndex(-1);

        if (trimmed) {
            router.push(`/anime?q=${encodeURIComponent(trimmed)}`);
        } else {
            router.push("/anime");
        }
    }

    function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
        if (!showDropdown) return;

        if (e.key === "Escape") {
            setIsOpen(false);
            setActiveIndex(-1);
            return;
        }

        if (results.length === 0) return;

        if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveIndex((prev) => (prev + 1) % results.length);
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveIndex((prev) =>
                prev <= 0 ? results.length - 1 : prev - 1
            );
        }
    }

    function handleClear() {
        setQuery("");
        setResults([]);
        setError(null);
        setIsFallback(false);
        setIsLoading(false);
        setActiveIndex(-1);
        inputRef.current?.focus();
    }

    return (
        <div ref={wrapperRef} className="relative w-full min-w-0">
            <form
                onSubmit={handleSubmit}
                className="flex min-w-0 items-center gap-1 rounded-full border border-white/10 bg-[#0d1426] p-1.5 pl-3 shadow-lg transition focus-within:border-blue-500/60 sm:gap-2 sm:pl-4"
            >
                <Search className="h-4 w-4 shrink-0 text-slate-400" />

                <input
                    ref={inputRef}
                    type="text"
                    role="combobox"
                    aria-autocomplete="list"
                    aria-expanded={showDropdown}
                    aria-controls={listboxId}
                    aria-activedescendant={
                        showDropdown && activeIndex >= 0
                            ? `${listboxId}-option-${activeIndex}`
                            : undefined
                    }
                    value={query}
                    onChange={(e) => {
                        const nextValue = e.target.value;
                        setQuery(nextValue);
                        setIsOpen(true);
                        setActiveIndex(-1);

                        if (nextValue.trim().length < 2) {
                            setResults([]);
                            setError(null);
                            setIsFallback(false);
                            setIsLoading(false);
                        }
                    }}
                    onFocus={() => setIsOpen(true)}
                    onKeyDown={handleKeyDown}
                    placeholder="Cari anime favoritmu... (min. 2 huruf)"
                    className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-[11px] placeholder:text-slate-400 focus:outline-none sm:placeholder:text-sm"
                />

                {query && (
                    <button
                        type="button"
                        onClick={handleClear}
                        aria-label="Hapus pencarian"
                        className="shrink-0 rounded-full p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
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

            {showDropdown && (
                <LiveSearchDropdown
                    id={listboxId}
                    results={results}
                    isLoading={isLoading}
                    error={error}
                    isFallback={isFallback}
                    query={query}
                    activeIndex={activeIndex}
                    onHoverIndex={setActiveIndex}
                    onRetry={() => setRetryCount((prev) => prev + 1)}
                    onSelect={() => {
                        setIsOpen(false);
                        setActiveIndex(-1);
                    }}
                />
            )}
        </div>
    );
}
