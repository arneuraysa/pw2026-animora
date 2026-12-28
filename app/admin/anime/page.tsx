import { Film } from "lucide-react";
import {
    listAdminAnimes,
    listAdminGenres,
} from "@/lib/admin-anime-store";
import AdminAnimeManager from "@/components/admin/AdminAnimeManager";

export const dynamic = "force-dynamic";

export default async function AdminAnimeListPage() {
    const [{ data: animes }, genres] = await Promise.all([
        listAdminAnimes({ limit: 50 }),
        listAdminGenres(),
    ]);

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400">
                    <Film className="h-5 w-5" />
                </span>
                <div>
                    <h1 className="text-2xl font-bold text-white sm:text-3xl">
                        Kelola Anime
                    </h1>
                    <p className="text-sm text-slate-400">
                        Tambah, ubah, filter, dan hapus data anime pada katalog
                        Animora.
                    </p>
                </div>
            </div>

            <AdminAnimeManager initialAnimes={animes} genres={genres} />
        </div>
    );
}
