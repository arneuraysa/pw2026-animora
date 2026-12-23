import { NextRequest, NextResponse } from "next/server";
import {
    authenticateDemoUser,
    createSessionToken,
    SESSION_COOKIE_NAME,
} from "@/lib/auth-guard";

export async function POST(request: NextRequest) {
    let body: { email?: string; password?: string };
    try {
        body = (await request.json()) as { email?: string; password?: string };
    } catch {
        return NextResponse.json(
            { message: "Body request harus berupa JSON yang valid." },
            { status: 400 }
        );
    }

    const email = body.email ?? "";
    const password = body.password ?? "";

    if (!email.trim() || !password) {
        return NextResponse.json(
            { message: "Email dan password wajib diisi." },
            { status: 400 }
        );
    }

    const user = authenticateDemoUser(email, password);
    if (!user) {
        return NextResponse.json(
            { message: "Email atau password salah." },
            { status: 401 }
        );
    }

    const token = createSessionToken(user);
    const response = NextResponse.json(
        {
            message: "Login berhasil.",
            user,
        },
        { status: 200 }
    );

    response.cookies.set(SESSION_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
    });

    return response;
}
