"use client";

import { useMemo, useState } from "react";
import {
    CheckCircle2,
    Clock,
    Search,
    Shield,
    Trash2,
    User as UserIcon,
    Users,
} from "lucide-react";

export interface AdminUserItem {
    id: string;
    name: string;
    email: string;
    emailVerified: boolean;
    image: string | null;
    role: string;
    createdAt: string;
    _count: {
        watchlists: number;
        ratings: number;
    };
}

interface AdminUsersManagerProps {
    initialUsers: AdminUserItem[];
    currentUserId: string;
}

function formatDate(isoDate: string): string {
    return new Intl.DateTimeFormat("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(new Date(isoDate));
}

export default function AdminUsersManager({
    initialUsers,
    currentUserId,
}: AdminUsersManagerProps) {
    const [users, setUsers] = useState<AdminUserItem[]>(initialUsers);
    const [query, setQuery] = useState("");
    const [roleFilter, setRoleFilter] = useState<"all" | "admin" | "user">("all");
    const [busyUserId, setBusyUserId] = useState<string | null>(null);
    const [feedback, setFeedback] = useState<{
        type: "success" | "error";
        message: string;
    } | null>(null);

    const stats = useMemo(() => {
        const total = users.length;
        const admins = users.filter((u) => u.role === "admin").length;
        const members = total - admins;
        const verified = users.filter((u) => u.emailVerified).length;
        return { total, admins, members, verified };
    }, [users]);

    const filteredUsers = useMemo(() => {
        const q = query.trim().toLowerCase();
        return users.filter((user) => {
            const matchQuery =
                !q ||
                user.name.toLowerCase().includes(q) ||
                user.email.toLowerCase().includes(q);
            const matchRole = roleFilter === "all" || user.role === roleFilter;
            return matchQuery && matchRole;
        });
    }, [users, query, roleFilter]);

    async function handleRoleChange(userId: string, nextRole: "admin" | "user") {
        setBusyUserId(userId);
        setFeedback(null);

        try {
            const res = await fetch(`/api/admin/users/${userId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ role: nextRole }),
            });
            const json = await res.json();

            if (!res.ok) {
                setFeedback({
                    type: "error",
                    message: json.error || "Gagal mengubah role pengguna.",
                });
                return;
            }

            setUsers((prev) =>
                prev.map((u) =>
                    u.id === userId ? { ...u, role: json.data.role } : u
                )
            );
            setFeedback({
                type: "success",
                message: `Role ${json.data.name} berhasil diubah menjadi ${json.data.role}.`,
            });
        } catch {
            setFeedback({
                type: "error",
                message: "Terjadi kesalahan jaringan saat mengubah role.",
            });
        } finally {
            setBusyUserId(null);
        }
    }

    async function handleDeleteUser(user: AdminUserItem) {
        const confirmed = window.confirm(
            `Hapus akun "${user.name}" (${user.email})? Semua data watchlist dan rating miliknya juga akan terhapus.`
        );
        if (!confirmed) return;

        setBusyUserId(user.id);
        setFeedback(null);

        try {
            const res = await fetch(`/api/admin/users/${user.id}`, {
                method: "DELETE",
            });
            const json = await res.json();

            if (!res.ok) {
                setFeedback({
                    type: "error",
                    message: json.error || "Gagal menghapus pengguna.",
                });
                return;
            }

            setUsers((prev) => prev.filter((u) => u.id !== user.id));
            setFeedback({
                type: "success",
                message: `Akun ${user.name} berhasil dihapus.`,
            });
        } catch {
            setFeedback({
                type: "error",
                message: "Terjadi kesalahan jaringan saat menghapus pengguna.",
            });
        } finally {
            setBusyUserId(null);
        }
    }

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                <div className="rounded-2xl border border-white/10 bg-[#0d1426] p-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>Total Pengguna</span>
                        <Users className="h-4 w-4 text-blue-400" />
                    </div>
                    <p className="mt-2 text-2xl font-bold text-white">
                        {stats.total}
                    </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#0d1426] p-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>Admin</span>
                        <Shield className="h-4 w-4 text-amber-400" />
                    </div>
                    <p className="mt-2 text-2xl font-bold text-amber-300">
                        {stats.admins}
                    </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#0d1426] p-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>User Biasa</span>
                        <UserIcon className="h-4 w-4 text-slate-400" />
                    </div>
                    <p className="mt-2 text-2xl font-bold text-white">
                        {stats.members}
                    </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#0d1426] p-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>Email Terverifikasi</span>
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    </div>
                    <p className="mt-2 text-2xl font-bold text-emerald-300">
                        {stats.verified}
                    </p>
                </div>
            </div>

            {feedback && (
                <div
                    role="alert"
                    className={`rounded-xl border px-4 py-3 text-sm ${
                        feedback.type === "success"
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                            : "border-red-500/30 bg-red-500/10 text-red-300"
                    }`}
                >
                    {feedback.message}
                </div>
            )}

            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0d1426] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Cari nama atau email pengguna..."
                        className="w-full rounded-xl border border-white/10 bg-[#080d1a] py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
                    />
                </div>

                <select
                    value={roleFilter}
                    onChange={(e) =>
                        setRoleFilter(
                            e.target.value as "all" | "admin" | "user"
                        )
                    }
                    className="rounded-xl border border-white/10 bg-[#080d1a] px-3.5 py-2 text-sm text-white outline-none focus:border-blue-500"
                >
                    <option value="all">Semua Role</option>
                    <option value="admin">Admin</option>
                    <option value="user">User</option>
                </select>
            </div>

            <div className="space-y-3 md:hidden">
                {filteredUsers.length === 0 ? (
                    <div className="rounded-2xl border border-white/10 bg-[#0d1426] px-4 py-10 text-center text-sm text-slate-400">
                        Tidak ada pengguna yang sesuai dengan pencarian.
                    </div>
                ) : (
                    filteredUsers.map((user) => {
                        const isSelf = user.id === currentUserId;
                        const isBusy = busyUserId === user.id;

                        return (
                            <div
                                key={user.id}
                                className="space-y-3 rounded-2xl border border-white/10 bg-[#0d1426] p-4"
                            >
                                <div className="flex items-center gap-3">
                                    {user.image ? (
                                        <img
                                            src={user.image}
                                            alt={user.name}
                                            className="h-10 w-10 shrink-0 rounded-full border border-white/10 object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-blue-600/20 text-xs font-bold text-blue-300">
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-2">
                                            <p className="truncate font-semibold text-white">
                                                {user.name}
                                            </p>
                                            {isSelf && (
                                                <span className="shrink-0 rounded-full bg-blue-500/20 px-2 py-0.5 text-[10px] font-semibold text-blue-300">
                                                    Anda
                                                </span>
                                            )}
                                        </div>
                                        <p className="truncate text-xs text-slate-400">
                                            {user.email}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                                    {user.emailVerified ? (
                                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 font-medium text-emerald-300">
                                            <CheckCircle2 className="h-3.5 w-3.5" />
                                            Verified
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-500/15 px-2.5 py-1 font-medium text-slate-400">
                                            <Clock className="h-3.5 w-3.5" />
                                            Belum
                                        </span>
                                    )}
                                    <span className="text-slate-400">
                                        {user._count.watchlists} watchlist •{" "}
                                        {user._count.ratings} rating
                                    </span>
                                </div>

                                <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                                    <select
                                        value={user.role}
                                        disabled={isSelf || isBusy}
                                        onChange={(e) =>
                                            handleRoleChange(
                                                user.id,
                                                e.target.value as
                                                    | "admin"
                                                    | "user"
                                            )
                                        }
                                        aria-label={`Ubah role ${user.name}`}
                                        className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold outline-none transition disabled:cursor-not-allowed disabled:opacity-60 ${
                                            user.role === "admin"
                                                ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                                                : "border-white/10 bg-[#080d1a] text-slate-200"
                                        }`}
                                    >
                                        <option value="user">user</option>
                                        <option value="admin">admin</option>
                                    </select>

                                    <button
                                        type="button"
                                        disabled={isSelf || isBusy}
                                        onClick={() => handleDeleteUser(user)}
                                        className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-300 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <Trash2 className="h-3.5 w-3.5" />
                                        Hapus
                                    </button>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            <div className="hidden overflow-hidden rounded-2xl border border-white/10 bg-[#0d1426] md:block">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[720px] text-left text-sm">
                        <thead className="border-b border-white/10 bg-[#080d1a]/60 text-xs uppercase tracking-wider text-slate-400">
                            <tr>
                                <th className="px-4 py-3.5">Pengguna</th>
                                <th className="px-4 py-3.5">Role</th>
                                <th className="px-4 py-3.5">Verifikasi</th>
                                <th className="px-4 py-3.5">Aktivitas</th>
                                <th className="px-4 py-3.5">Bergabung</th>
                                <th className="px-4 py-3.5 text-right">
                                    Aksi
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {filteredUsers.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-4 py-12 text-center text-sm text-slate-400"
                                    >
                                        Tidak ada pengguna yang sesuai dengan
                                        pencarian.
                                    </td>
                                </tr>
                            ) : (
                                filteredUsers.map((user) => {
                                    const isSelf = user.id === currentUserId;
                                    const isBusy = busyUserId === user.id;

                                    return (
                                        <tr
                                            key={user.id}
                                            className="transition hover:bg-white/[0.02]"
                                        >
                                            <td className="px-4 py-3.5">
                                                <div className="flex items-center gap-3">
                                                    {user.image ? (
                                                        <img
                                                            src={user.image}
                                                            alt={user.name}
                                                            className="h-9 w-9 rounded-full border border-white/10 object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-blue-600/20 text-xs font-bold text-blue-300">
                                                            {user.name
                                                                .charAt(0)
                                                                .toUpperCase()}
                                                        </div>
                                                    )}
                                                    <div className="min-w-0">
                                                        <div className="flex items-center gap-2">
                                                            <p className="truncate font-semibold text-white">
                                                                {user.name}
                                                            </p>
                                                            {isSelf && (
                                                                <span className="rounded-full bg-blue-500/20 px-2 py-0.5 text-[10px] font-semibold text-blue-300">
                                                                    Anda
                                                                </span>
                                                            )}
                                                        </div>
                                                        <p className="truncate text-xs text-slate-400">
                                                            {user.email}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-4 py-3.5">
                                                <select
                                                    value={user.role}
                                                    disabled={isSelf || isBusy}
                                                    onChange={(e) =>
                                                        handleRoleChange(
                                                            user.id,
                                                            e.target.value as
                                                                | "admin"
                                                                | "user"
                                                        )
                                                    }
                                                    aria-label={`Ubah role ${user.name}`}
                                                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold outline-none transition disabled:cursor-not-allowed disabled:opacity-60 ${
                                                        user.role === "admin"
                                                            ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                                                            : "border-white/10 bg-[#080d1a] text-slate-200"
                                                    }`}
                                                >
                                                    <option value="user">
                                                        user
                                                    </option>
                                                    <option value="admin">
                                                        admin
                                                    </option>
                                                </select>
                                            </td>

                                            <td className="px-4 py-3.5">
                                                {user.emailVerified ? (
                                                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-300">
                                                        <CheckCircle2 className="h-3.5 w-3.5" />
                                                        Verified
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-500/15 px-2.5 py-1 text-xs font-medium text-slate-400">
                                                        <Clock className="h-3.5 w-3.5" />
                                                        Belum
                                                    </span>
                                                )}
                                            </td>

                                            <td className="px-4 py-3.5 text-xs text-slate-300">
                                                <span>
                                                    {user._count.watchlists}{" "}
                                                    watchlist
                                                </span>
                                                <span className="mx-1.5 text-slate-600">
                                                    •
                                                </span>
                                                <span>
                                                    {user._count.ratings} rating
                                                </span>
                                            </td>

                                            <td className="px-4 py-3.5 text-xs text-slate-400">
                                                {formatDate(user.createdAt)}
                                            </td>

                                            <td className="px-4 py-3.5 text-right">
                                                <button
                                                    type="button"
                                                    disabled={isSelf || isBusy}
                                                    onClick={() =>
                                                        handleDeleteUser(user)
                                                    }
                                                    title={
                                                        isSelf
                                                            ? "Tidak dapat menghapus akun sendiri"
                                                            : `Hapus ${user.name}`
                                                    }
                                                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/20 bg-red-500/10 px-2.5 py-1.5 text-xs font-semibold text-red-300 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-40"
                                                >
                                                    <Trash2 className="h-3.5 w-3.5" />
                                                    Hapus
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
