import { PlusCircle } from "lucide-react";
import { listAdminGenres } from "@/lib/admin-anime-store";
import AnimeForm from "@/components/admin/AnimeForm";

export const dynamic = "force-dynamic";

export default async function CreateAnimePage() {
    const genres = await listAdminGenres();

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400">
                    <PlusCircle className="h-5 w-5" />
                </span>
                <div>
                    <h1 className="text-2xl font-bold text-white sm:text-3xl">
                        Tambah Anime Baru
                    </h1>
                    <p className="text-sm text-slate-400">
                        Lengkapi detail anime di bawah ini. Validasi dilakukan di
                        server melalui endpoint POST /api/anime.
                    </p>
                </div>
            </div>

            <AnimeForm mode="create" genres={genres} />
        </div>
    );
}
