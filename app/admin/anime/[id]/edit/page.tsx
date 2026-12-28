import { notFound } from "next/navigation";
import { Edit3 } from "lucide-react";
import {
    getAdminAnimeById,
    listAdminGenres,
} from "@/lib/admin-anime-store";
import AnimeForm from "@/components/admin/AnimeForm";

export const dynamic = "force-dynamic";

interface EditAnimePageProps {
    params: Promise<{ id: string }>;
}

export default async function EditAnimePage({ params }: EditAnimePageProps) {
    const { id } = await params;
    const anime = await getAdminAnimeById(id);

    if (!anime) {
        notFound();
    }

    const genres = await listAdminGenres();

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400">
                    <Edit3 className="h-5 w-5" />
                </span>
                <div>
                    <h1 className="text-2xl font-bold text-white sm:text-3xl">
                        Edit Anime
                    </h1>
                    <p className="text-sm text-slate-400">
                        Perbarui informasi untuk{" "}
                        <span className="font-semibold text-white">
                            {anime.title}
                        </span>
                        .
                    </p>
                </div>
            </div>

            <AnimeForm mode="edit" genres={genres} initialData={anime} />
        </div>
    );
}
