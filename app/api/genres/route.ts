import { NextResponse } from "next/server";
import { listAdminGenres } from "@/lib/admin-anime-store";

/**
 * GET /api/genres
 * Mengambil seluruh daftar genre beserta jumlah anime pada masing-masing genre.
 */
export async function GET() {
    const genres = listAdminGenres();
    return NextResponse.json({ data: genres }, { status: 200 });
}
