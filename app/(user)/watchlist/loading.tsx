export default function WatchlistLoading() {
    return (
        <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2">
                    <div className="h-8 w-52 animate-pulse rounded-lg bg-white/10" />
                    <div className="h-4 w-72 animate-pulse rounded-lg bg-white/5" />
                </div>
                <div className="h-10 w-40 animate-pulse rounded-full bg-white/10" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div
                        key={i}
                        className="h-28 animate-pulse rounded-2xl border border-white/10 bg-white/5"
                    />
                ))}
            </div>

            <div className="h-16 animate-pulse rounded-2xl border border-white/10 bg-white/5" />

            <div className="grid gap-4 md:grid-cols-2">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div
                        key={i}
                        className="h-52 animate-pulse rounded-2xl border border-white/10 bg-white/5"
                    />
                ))}
            </div>
        </div>
    );
}

