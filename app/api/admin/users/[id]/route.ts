import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth-guard";
import { prisma } from "@/lib/prisma";

type RouteContext = {
    params: Promise<{ id: string }>;
};

export async function PATCH(request: NextRequest, context: RouteContext) {
    const session = await getServerSession();
    if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (session.role !== "admin") {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { id } = await context.params;

    if (id === session.id) {
        return NextResponse.json(
            { error: "Tidak dapat mengubah role akun Anda sendiri." },
            { status: 400 }
        );
    }

    let body: { role?: unknown };
    try {
        body = await request.json();
    } catch {
        return NextResponse.json(
            { error: "Body request tidak valid." },
            { status: 400 }
        );
    }

    if (body.role !== "admin" && body.role !== "user") {
        return NextResponse.json(
            { error: "Role harus bernilai 'admin' atau 'user'." },
            { status: 400 }
        );
    }

    const existing = await prisma.user.findUnique({
        where: { id },
        select: { id: true },
    });

    if (!existing) {
        return NextResponse.json(
            { error: "Pengguna tidak ditemukan." },
            { status: 404 }
        );
    }

    const updated = await prisma.user.update({
        where: { id },
        data: { role: body.role },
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

    return NextResponse.json({ data: updated }, { status: 200 });
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
    const session = await getServerSession();
    if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (session.role !== "admin") {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { id } = await context.params;

    if (id === session.id) {
        return NextResponse.json(
            { error: "Tidak dapat menghapus akun Anda sendiri." },
            { status: 400 }
        );
    }

    const existing = await prisma.user.findUnique({
        where: { id },
        select: { id: true },
    });

    if (!existing) {
        return NextResponse.json(
            { error: "Pengguna tidak ditemukan." },
            { status: 404 }
        );
    }

    await prisma.user.delete({ where: { id } });

    return NextResponse.json(
        { message: "Pengguna berhasil dihapus." },
        { status: 200 }
    );
}
