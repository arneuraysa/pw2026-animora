import { Users } from "lucide-react";
import AdminUsersManager, {
    type AdminUserItem,
} from "@/components/admin/AdminUsersManager";
import { getServerSession } from "@/lib/auth-guard";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
    const [session, users] = await Promise.all([
        getServerSession(),
        prisma.user.findMany({
            orderBy: { createdAt: "desc" },
            select: {
                id: true,
                name: true,
                email: true,
                emailVerified: true,
                image: true,
                role: true,
                createdAt: true,
                _count: {
                    select: {
                        watchlists: true,
                        ratings: true,
                    },
                },
            },
        }),
    ]);

    const initialUsers: AdminUserItem[] = users.map((user) => ({
        ...user,
        createdAt: user.createdAt.toISOString(),
    }));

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
                        Daftar akun dan hak akses role (admin / user) pada
                        platform Animora.
                    </p>
                </div>
            </div>

            <AdminUsersManager
                initialUsers={initialUsers}
                currentUserId={session?.id ?? ""}
            />
        </div>
    );
}
