import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export type UserRole = "admin" | "user";

export interface SessionUser {
    id: string;
    name: string;
    email: string;
    role: UserRole;
}

/**
 * Mengambil session pengguna dari Better Auth.
 * Role diperiksa di server untuk menjaga keamanan akses.
 */
export async function getServerSession(): Promise<SessionUser | null> {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        return null;
    }

    const role = session.user.role;

    if (role !== "admin" && role !== "user") {
        return null;
    }

    return {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        role,
    };
}