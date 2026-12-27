import assert from "node:assert/strict";
import { Prisma, PrismaClient, WatchStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function expectUniqueError(label: string, fn: () => Promise<unknown>) {
    let caught = false;
    try {
        await fn();
    } catch (error) {
        if (
            error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === "P2002"
        ) {
            caught = true;
        } else {
            throw error;
        }
    }
    assert.equal(caught, true, `Expected P2002 for ${label}`);
    console.log(`PASS: unique constraint -> ${label}`);
}

async function main() {
    const suffix = `${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const userId = `verify-user-${suffix}`;
    const sessionId = `verify-session-${suffix}`;
    const accountId = `verify-account-${suffix}`;
    const animeTitle = `Verify Anime ${suffix}`;
    const genreSlug = `verify-genre-${suffix}`;
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 60 * 60 * 1000);

    let createdAnimeId: string | null = null;
    let createdGenreId: string | null = null;

    try {
        const user = await prisma.user.create({
            data: {
                id: userId,
                name: "Verify User",
                email: `verify-${suffix}@example.local`,
            },
        });

        await prisma.session.create({
            data: {
                id: sessionId,
                token: `verify-token-${suffix}`,
                expiresAt,
                createdAt: now,
                updatedAt: now,
                userId: user.id,
            },
        });

        await prisma.account.create({
            data: {
                id: accountId,
                accountId: user.id,
                providerId: "credential",
                userId: user.id,
                createdAt: now,
                updatedAt: now,
            },
        });

        const genre = await prisma.genre.create({
            data: {
                name: `Verify Genre ${suffix}`,
                slug: genreSlug,
            },
        });
        createdGenreId = genre.id;

        const anime = await prisma.anime.create({
            data: {
                title: animeTitle,
                synopsis: "Temporary record for relation verification.",
                imageUrl: "https://placehold.co/300x420/png",
                score: 8.5,
                genres: {
                    create: [{ genreId: genre.id }],
                },
            },
            include: {
                genres: {
                    include: { genre: true },
                },
            },
        });
        createdAnimeId = anime.id;

        assert.equal(anime.genres.length, 1);
        assert.equal(anime.genres[0].genre.id, genre.id);
        console.log("PASS: many-to-many Anime <-> Genre via AnimeGenre");

        await expectUniqueError("Anime.title", () =>
            prisma.anime.create({
                data: {
                    title: animeTitle,
                    synopsis: "Duplicate title test.",
                    imageUrl: "https://placehold.co/300x420/png",
                },
            })
        );

        await prisma.watchlist.create({
            data: {
                userId: user.id,
                animeId: anime.id,
                status: WatchStatus.WATCHING,
                progress: 1,
            },
        });

        await expectUniqueError("Watchlist(userId, animeId)", () =>
            prisma.watchlist.create({
                data: {
                    userId: user.id,
                    animeId: anime.id,
                    status: WatchStatus.COMPLETED,
                    progress: 12,
                },
            })
        );

        await prisma.rating.create({
            data: {
                userId: user.id,
                animeId: anime.id,
                score: 9,
                review: "Temporary rating check.",
            },
        });

        await expectUniqueError("Rating(userId, animeId)", () =>
            prisma.rating.create({
                data: {
                    userId: user.id,
                    animeId: anime.id,
                    score: 7,
                },
            })
        );

        await prisma.user.delete({ where: { id: user.id } });
        assert.equal(await prisma.session.count({ where: { userId: user.id } }), 0);
        assert.equal(await prisma.account.count({ where: { userId: user.id } }), 0);
        assert.equal(await prisma.watchlist.count({ where: { userId: user.id } }), 0);
        assert.equal(await prisma.rating.count({ where: { userId: user.id } }), 0);
        console.log("PASS: onDelete Cascade User -> Session, Account, Watchlist, Rating");

        await prisma.anime.delete({ where: { id: anime.id } });
        assert.equal(
            await prisma.animeGenre.count({ where: { animeId: anime.id } }),
            0
        );
        const remainingGenre = await prisma.genre.findUnique({
            where: { id: genre.id },
        });
        assert.notEqual(remainingGenre, null);
        createdAnimeId = null;
        console.log("PASS: onDelete Cascade Anime -> AnimeGenre (Genre tetap utuh)");

        console.log("ALL DB-07 CHECKS PASSED");
    } finally {
        if (createdAnimeId) {
            await prisma.anime.deleteMany({ where: { id: createdAnimeId } });
        }
        if (createdGenreId) {
            await prisma.genre.deleteMany({ where: { id: createdGenreId } });
        }
        await prisma.user.deleteMany({ where: { id: userId } });
        await prisma.$disconnect();
    }
}

main().catch((error) => {
    console.error("DB-07 FAILED:", error);
    process.exit(1);
});