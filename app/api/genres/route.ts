import { NextResponse } from "next/server";
import { listAdminGenres } from "@/lib/admin-anime-store";
export async function GET() {
    const genres = await listAdminGenres();
    return NextResponse.json({ data: genres }, { status: 200 });
}
