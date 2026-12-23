import crypto from "node:crypto";
import { cookies } from "next/headers";

export type UserRole = "admin" | "user";

export interface SessionUser {
    id: string;
    name: string;
    email: string;
    role: UserRole;
}

export const SESSION_COOKIE_NAME = "animora_session";

const SESSION_SECRET =
    process.env.BETTER_AUTH_SECRET || "animora-dev-session-secret-key";

/**
 * Akun demo sementara sebelum integrasi Better Auth (feature/auth-layout)
 * dan Prisma (feature/database) digabungkan ke main.
 */
export const DEMO_ACCOUNTS: Array<SessionUser & { password: string }> = [
    {
        id: "user-admin-1",
        name: "Dzaky (Admin)",
        email: "admin@animora.id",
        password: "admin123",
        role: "admin",
    },
    {
        id: "user-member-1",
        name: "User Demo",
        email: "user@animora.id",
        password: "user123",
        role: "user",
    },
];

function signPayload(encodedPayload: string): string {
    return crypto
        .createHmac("sha256", SESSION_SECRET)
        .update(encodedPayload)
        .digest("base64url");
}

export function createSessionToken(user: SessionUser): string {
    const payload = Buffer.from(
        JSON.stringify({
            ...user,
            exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 hari
        }),
        "utf8"
    ).toString("base64url");

    const signature = signPayload(payload);
    return `${payload}.${signature}`;
}

export function verifySessionToken(token: string | undefined): SessionUser | null {
    if (!token || !token.includes(".")) return null;
    const [payload, signature] = token.split(".");
    if (!payload || !signature) return null;

    const expectedSig = signPayload(payload);
    const sigBuf = Buffer.from(signature);
    const expectedBuf = Buffer.from(expectedSig);
    if (
        sigBuf.length !== expectedBuf.length ||
        !crypto.timingSafeEqual(sigBuf, expectedBuf)
    ) {
        return null;
    }

    try {
        const parsed = JSON.parse(
            Buffer.from(payload, "base64url").toString("utf8")
        ) as SessionUser & { exp?: number };

        if (!parsed.exp || Date.now() > parsed.exp) {
            return null;
        }

        if (!parsed.id || !parsed.email || !parsed.role) {
            return null;
        }

        return {
            id: parsed.id,
            name: parsed.name,
            email: parsed.email,
            role: parsed.role,
        };
    } catch {
        return null;
    }
}

export async function getServerSession(): Promise<SessionUser | null> {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    return verifySessionToken(token);
}

export function authenticateDemoUser(
    email: string,
    password: string
): SessionUser | null {
    const normalizedEmail = email.trim().toLowerCase();
    const found = DEMO_ACCOUNTS.find(
        (acc) =>
            acc.email.toLowerCase() === normalizedEmail &&
            acc.password === password
    );
    if (!found) return null;

    return {
        id: found.id,
        name: found.name,
        email: found.email,
        role: found.role,
    };
}
