interface SkeletonProps {
    className?: string;
}

export default function Skeleton({ className = "h-6 w-full" }: SkeletonProps) {
    return (
        <div
            className={`animate-pulse rounded-xl border border-white/10 bg-white/5 ${className}`}
        />
    );
}
