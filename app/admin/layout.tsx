import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { getServerSession } from "@/lib/auth-guard";

export const metadata: Metadata = {
    title: "Admin Dashboard | Animora",
    description: "Panel admin untuk mengelola katalog anime dan genre Animora.",
};

/**
 * Layout khusus area /admin dengan proteksi role ADMIN di sisi server.
 * User yang belum login diarahkan ke /login; user non-admin ditolak ke /.
 */
export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await getServerSession();

    if (!session) {
        redirect("/login?redirect=/admin/dashboard");
    }

    if (session.role !== "admin") {
        redirect("/?error=forbidden");
    }

    return (
        <div className="min-h-screen bg-[#080d1a] text-white lg:flex">
            <AdminSidebar user={session} />
            <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
                <div className="mx-auto max-w-6xl">{children}</div>
            </main>
        </div>
    );
}
