import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth-guard";
import { prisma } from "@/lib/prisma";

export async function GET() {
    const session = await getServerSession();
    if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (session.role !== "admin") {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const users = await prisma.user.findMany({
        orderBy: { createdAt: "desc" },
        select: {
            id: true,
            name: true,
            email: true,
            emailVerified: true,
            image: true,
            role: true,
            createdAt: true,
            _count: {
                select: {
                    watchlists: true,
                    ratings: true,
                },
            },
        },
    });

    return NextResponse.json({ data: users }, { status: 200 });
}
