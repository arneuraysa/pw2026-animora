import { ShieldAlert, Users } from "lucide-react";

export default function AdminUsersPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400">
                    <Users className="h-5 w-5" />
                </span>
                <div>
                    <h1 className="text-2xl font-bold text-white sm:text-3xl">
                        Manajemen Pengguna
                    </h1>
                    <p className="text-sm text-slate-400">
                        Daftar akun dan hak akses role (admin / user) pada platform
                        Animora.
                    </p>
                </div>
            </div>

            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-6">
                <div className="flex items-start gap-3">
                    <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                    <div className="space-y-1 text-sm">
                        <p className="font-semibold text-amber-300">
                            Menunggu Integrasi Database & Better Auth
                        </p>
                        <p className="text-slate-300">
                            Halaman ini akan menampilkan daftar pengguna dari tabel{" "}
                            <code className="rounded bg-black/30 px-1.5 py-0.5 text-xs text-white">
                                User
                            </code>{" "}
                            setelah branch{" "}
                            <code className="rounded bg-black/30 px-1.5 py-0.5 text-xs text-white">
                                feature/database
                            </code>{" "}
                            dan{" "}
                            <code className="rounded bg-black/30 px-1.5 py-0.5 text-xs text-white">
                                feature/auth-layout
                            </code>{" "}
                            digabungkan.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
