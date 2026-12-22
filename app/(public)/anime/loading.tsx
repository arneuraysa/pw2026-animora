export default function AnimeListLoading() {
    return (
        <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
            <div className="h-9 w-56 animate-pulse rounded-lg bg-white/10" />
            <div className="h-12 w-full animate-pulse rounded-full bg-white/5" />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {Array.from({ length: 10 }).map((_, i) => (
                    <div
                        key={i}
                        className="aspect-[16/10] animate-pulse rounded-2xl border border-white/10 bg-white/5"
                    />
                ))}
            </div>
        </div>
    );
}