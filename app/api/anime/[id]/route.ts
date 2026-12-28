import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth-guard";
import {
    deleteAdminAnime,
    getAdminAnimeById,
    StoreError,
    updateAdminAnime,
    validateAnimePayload,
} from "@/lib/admin-anime-store";

type RouteContext = {
    params: Promise<{ id: string }>;
};

/**
 * GET /api/anime/[id]
 * Mengambil detail satu anime berdasarkan ID.
 */
export async function GET(_request: NextRequest, context: RouteContext) {
    const { id } = await context.params;
    const anime = await getAdminAnimeById(id);

    if (!anime) {
        return NextResponse.json(
            { message: `Anime dengan ID "${id}" tidak ditemukan.` },
            { status: 404 }
        );
    }

    return NextResponse.json({ data: anime }, { status: 200 });
}

/**
 * PATCH /api/anime/[id]
 * Memperbarui sebagian atau seluruh data anime berdasarkan ID (khusus ADMIN).
 */
export async function PATCH(request: NextRequest, context: RouteContext) {
    const session = await getServerSession();
    if (!session) {
        return NextResponse.json(
            { message: "Silakan login terlebih dahulu." },
            { status: 401 }
        );
    }
    if (session.role !== "admin") {
        return NextResponse.json(
            { message: "Akses ditolak. Hanya admin yang dapat mengubah anime." },
            { status: 403 }
        );
    }

    const { id } = await context.params;

    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json(
            { message: "Body request harus berupa JSON yang valid." },
            { status: 400 }
        );
    }

    const validation = validateAnimePayload(body, { partial: true });
    if (!validation.valid || !validation.data) {
        return NextResponse.json(
            {
                message: "Validasi pembaruan anime gagal.",
                errors: validation.errors,
            },
            { status: 400 }
        );
    }

    try {
        const updated = await updateAdminAnime(id, validation.data);
        return NextResponse.json(
            {
                message: "Data anime berhasil diperbarui.",
                data: updated,
            },
            { status: 200 }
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

/**
 * DELETE /api/anime/[id]
 * Menghapus data anime berdasarkan ID (khusus ADMIN).
 */
export async function DELETE(_request: NextRequest, context: RouteContext) {
    const session = await getServerSession();
    if (!session) {
        return NextResponse.json(
            { message: "Silakan login terlebih dahulu." },
            { status: 401 }
        );
    }
    if (session.role !== "admin") {
        return NextResponse.json(
            { message: "Akses ditolak. Hanya admin yang dapat menghapus anime." },
            { status: 403 }
        );
    }

    const { id } = await context.params;

    try {
        const deleted = await deleteAdminAnime(id);
        return NextResponse.json(
            {
                message: `Anime "${deleted.title}" berhasil dihapus.`,
                data: deleted,
            },
            { status: 200 }
        );
    } catch (error) {
        if (error instanceof StoreError) {
            return NextResponse.json(
                { message: error.message },
                { status: error.status }
            );
        }
        return NextResponse.json(
            { message: "Terjadi kesalahan pada server." },
            { status: 500 }
        );
    }
}
