import { NextRequest, NextResponse } from "next/server";
import { fetchAnimeDetailById } from "@/lib/jikan";

type RouteContext = {
    params: Promise<{ id: string }>;
};

export async function GET(_request: NextRequest, context: RouteContext) {
    const { id } = await context.params;
    const numericId = Number(id);

    if (!Number.isInteger(numericId) || numericId <= 0) {
        return NextResponse.json(
            { message: "ID anime tidak valid." },
            { status: 400 }
        );
    }

    try {
        const result = await fetchAnimeDetailById(numericId);
        if (!result) {
            return NextResponse.json(
                { message: `Anime dengan ID ${numericId} tidak ditemukan.` },
                { status: 404 }
            );
        }

        return NextResponse.json(result, { status: 200 });
    } catch {
        return NextResponse.json(
            { message: "Gagal mengambil detail anime dari server API." },
            { status: 502 }
        );
    }
}
