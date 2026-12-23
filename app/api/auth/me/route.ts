import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth-guard";

export async function GET() {
    const user = await getServerSession();
    return NextResponse.json({ user }, { status: 200 });
}
