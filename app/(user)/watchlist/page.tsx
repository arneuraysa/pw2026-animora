import type { Metadata } from "next";
import { redirect } from "next/navigation";
import WatchlistManager from "@/components/watchlist/WatchlistManager";
import { getServerSession } from "@/lib/auth-guard";
import { getUserWatchlist } from "@/lib/watchlist";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Watchlist Saya | Animora",
    description:
        "Kelola daftar tontonan anime pribadi, perbarui status menonton, progres episode, dan berikan rating di Animora.",
};

export default async function WatchlistPage() {
    const session = await getServerSession();

    if (!session) {
        redirect("/login?redirect=/watchlist");
    }

    const items = await getUserWatchlist(session.id);

    return (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <WatchlistManager initialItems={items} userName={session.name} />
        </div>
    );
}

