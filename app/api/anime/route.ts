import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth-guard";
import {
    createAdminAnime,
    listAdminAnimes,
    StoreError,
    validateAnimePayload,
} from "@/lib/admin-anime-store";
import type { AdminAnimeInput } from "@/types/admin";

/**
 * GET /api/anime
 * Mengambil daftar anime dengan filter opsional (q, genre, status, page, limit).
 */
export async function GET(request: NextRequest) {
    const { searchParams } = request.nextUrl;
    const q = searchParams.get("q") ?? undefined;
    const genre = searchParams.get("genre") ?? undefined;
    const status = searchParams.get("status") ?? undefined;
    const page = Number(searchParams.get("page") ?? "1") || 1;
    const limit = Number(searchParams.get("limit") ?? "20") || 20;

    const result = listAdminAnimes({ q, genre, status, page, limit });
    return NextResponse.json(result, { status: 200 });
}

/**
 * POST /api/anime
 * Menambahkan anime baru (khusus role ADMIN, dengan validasi server-side).
 */
export async function POST(request: NextRequest) {
    const session = await getServerSession();
    if (!session) {
        return NextResponse.json(
            { message: "Silakan login terlebih dahulu." },
            { status: 401 }
        );
    }
    if (session.role !== "admin") {
        return NextResponse.json(
            { message: "Akses ditolak. Hanya admin yang dapat menambah anime." },
            { status: 403 }
        );
    }

    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json(
            { message: "Body request harus berupa JSON yang valid." },
            { status: 400 }
        );
    }

    const validation = validateAnimePayload(body, { partial: false });
    if (!validation.valid || !validation.data) {
        return NextResponse.json(
            {
                message: "Validasi data anime gagal.",
                errors: validation.errors,
            },
            { status: 400 }
        );
    }

    try {
        const created = createAdminAnime(validation.data as AdminAnimeInput);
        return NextResponse.json(
            {
                message: "Anime berhasil ditambahkan.",
                data: created,
            },
            { status: 201 }
        );
    } catch (error) {
        if (error instanceof StoreError) {
            return NextResponse.json(
                { message: error.message, errors: error.errors },
                { status: error.status }
            );
        }
        return NextResponse.json(
            { message: "Terjadi kesalahan pada server." },
            { status: 500 }
        );
    }
}
