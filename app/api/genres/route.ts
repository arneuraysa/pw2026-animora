import { NextResponse } from "next/server";
import { listAdminGenres } from "@/lib/admin-anime-store";
export async function GET() {
    const genres = listAdminGenres();
    return NextResponse.json({ data: genres }, { status: 200 });
}
