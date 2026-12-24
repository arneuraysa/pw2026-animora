import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const genresData = [
  { name: "Action", slug: "action" },
  { name: "Adventure", slug: "adventure" },
  { name: "Comedy", slug: "comedy" },
  { name: "Drama", slug: "drama" },
  { name: "Fantasy", slug: "fantasy" },
  { name: "Mystery", slug: "mystery" },
  { name: "Romance", slug: "romance" },
  { name: "Sci-Fi", slug: "sci-fi" },
  { name: "Slice of Life", slug: "slice-of-life" },
  { name: "Supernatural", slug: "supernatural" },
];

type SeedAnime = {
  title: string;
  titleEnglish: string | null;
  synopsis: string;
  type: "TV" | "Movie" | "OVA" | "ONA" | "Special";
  episodes: number | null;
  status: "Currently Airing" | "Finished Airing" | "Not yet aired";
  score: number | null;
  season: "winter" | "spring" | "summer" | "fall" | null;
  year: number | null;
  imageUrl: string;
  studio: string | null;
  genreSlugs: string[];
};

const animesData: SeedAnime[] = [
  {
    title: "Fullmetal Alchemist: Brotherhood",
    titleEnglish: "Fullmetal Alchemist: Brotherhood",
    synopsis:
      "Dua bersaudara alkemis melakukan perjalanan mencari Philosopher's Stone untuk memulihkan tubuh mereka setelah ritual transmutasi terlarang gagal.",
    type: "TV",
    episodes: 64,
    status: "Finished Airing",
    score: 9.1,
    season: "spring",
    year: 2009,
    imageUrl: "https://placehold.co/400x600/1e293b/ffffff.png?text=FMA+Brotherhood",
    studio: "Bones",
    genreSlugs: ["action", "adventure", "drama", "fantasy"],
  },
  {
    title: "Shingeki no Kyojin",
    titleEnglish: "Attack on Titan",
    synopsis:
      "Umat manusia bertahan hidup di balik tembok raksasa dari ancaman para Titan yang muncul kembali setelah ratusan tahun kedamaian.",
    type: "TV",
    episodes: 25,
    status: "Finished Airing",
    score: 8.5,
    season: "spring",
    year: 2013,
    imageUrl: "https://placehold.co/400x600/1e293b/ffffff.png?text=Attack+on+Titan",
    studio: "Wit Studio",
    genreSlugs: ["action", "drama"],
  },
  {
    title: "Death Note",
    titleEnglish: "Death Note",
    synopsis:
      "Seorang pelajar jenius menemukan buku catatan supranatural yang dapat merenggut nyawa siapa pun yang namanya tertulis di dalamnya.",
    type: "TV",
    episodes: 37,
    status: "Finished Airing",
    score: 8.6,
    season: "fall",
    year: 2006,
    imageUrl: "https://placehold.co/400x600/1e293b/ffffff.png?text=Death+Note",
    studio: "Madhouse",
    genreSlugs: ["mystery", "supernatural"],
  },
  {
    title: "Sen to Chihiro no Kamikakushi",
    titleEnglish: "Spirited Away",
    synopsis:
      "Chihiro terjebak di dunia roh setelah orang tuanya berubah menjadi babi dan harus bekerja di pemandian milik penyihir Yubaba untuk menyelamatkan mereka.",
    type: "Movie",
    episodes: 1,
    status: "Finished Airing",
    score: 8.8,
    season: "summer",
    year: 2001,
    imageUrl: "https://placehold.co/400x600/1e293b/ffffff.png?text=Spirited+Away",
    studio: "Studio Ghibli",
    genreSlugs: ["adventure", "fantasy", "supernatural"],
  },
  {
    title: "Kimi no Na wa.",
    titleEnglish: "Your Name.",
    synopsis:
      "Dua remaja yang tidak saling mengenal tiba-tiba mulai bertukar tubuh secara misterius dan berusaha mencari satu sama lain.",
    type: "Movie",
    episodes: 1,
    status: "Finished Airing",
    score: 8.8,
    season: "summer",
    year: 2016,
    imageUrl: "https://placehold.co/400x600/1e293b/ffffff.png?text=Your+Name",
    studio: "CoMix Wave Films",
    genreSlugs: ["drama", "romance", "supernatural"],
  },
  {
    title: "Kimetsu no Yaiba",
    titleEnglish: "Demon Slayer: Kimetsu no Yaiba",
    synopsis:
      "Setelah keluarganya diserang iblis, Tanjiro bergabung dengan Korps Pembasmi Iblis demi menemukan obat bagi adiknya yang berubah menjadi iblis.",
    type: "TV",
    episodes: 26,
    status: "Finished Airing",
    score: 8.4,
    season: "spring",
    year: 2019,
    imageUrl: "https://placehold.co/400x600/1e293b/ffffff.png?text=Demon+Slayer",
    studio: "ufotable",
    genreSlugs: ["action", "fantasy"],
  },
  {
    title: "Jujutsu Kaisen",
    titleEnglish: "Jujutsu Kaisen",
    synopsis:
      "Yuji Itadori menelan benda terkutuk untuk menyelamatkan teman-temannya dan masuk ke sekolah penyihir jujutsu untuk menghadapi kutukan berbahaya.",
    type: "TV",
    episodes: 24,
    status: "Finished Airing",
    score: 8.5,
    season: "fall",
    year: 2020,
    imageUrl: "https://placehold.co/400x600/1e293b/ffffff.png?text=Jujutsu+Kaisen",
    studio: "MAPPA",
    genreSlugs: ["action", "fantasy", "supernatural"],
  },
  {
    title: "Sousou no Frieren",
    titleEnglish: "Frieren: Beyond Journey's End",
    synopsis:
      "Setelah petualangan sepuluh tahun mengalahkan Raja Iblis usai, penyihir elf Frieren memulai perjalanan baru untuk lebih memahami makna kehidupan manusia.",
    type: "TV",
    episodes: 28,
    status: "Finished Airing",
    score: 9.3,
    season: "fall",
    year: 2023,
    imageUrl: "https://placehold.co/400x600/1e293b/ffffff.png?text=Frieren",
    studio: "Madhouse",
    genreSlugs: ["adventure", "drama", "fantasy"],
  },
  {
    title: "Steins;Gate",
    titleEnglish: "Steins;Gate",
    synopsis:
      "Sekelompok teman tanpa sengaja menemukan cara mengirim pesan ke masa lalu dan harus menghadapi konsekuensi rumit dari perubahan garis waktu.",
    type: "TV",
    episodes: 24,
    status: "Finished Airing",
    score: 9.1,
    season: "spring",
    year: 2011,
    imageUrl: "https://placehold.co/400x600/1e293b/ffffff.png?text=Steins+Gate",
    studio: "White Fox",
    genreSlugs: ["drama", "sci-fi"],
  },
  {
    title: "Violet Evergarden",
    titleEnglish: "Violet Evergarden",
    synopsis:
      "Mantan prajurit perempuan mulai bekerja sebagai penulis surat untuk memahami arti kata-kata terakhir yang pernah diucapkan komandannya.",
    type: "TV",
    episodes: 13,
    status: "Finished Airing",
    score: 8.7,
    season: "winter",
    year: 2018,
    imageUrl: "https://placehold.co/400x600/1e293b/ffffff.png?text=Violet+Evergarden",
    studio: "Kyoto Animation",
    genreSlugs: ["drama", "fantasy"],
  },
  {
    title: "Bocchi the Rock!",
    titleEnglish: "Bocchi the Rock!",
    synopsis:
      "Siswi SMA yang sangat pemalu dan mahir bermain gitar bergabung dengan sebuah band rock kecil dan perlahan belajar menghadapi rasa cemasnya.",
    type: "TV",
    episodes: 12,
    status: "Finished Airing",
    score: 8.8,
    season: "fall",
    year: 2022,
    imageUrl: "https://placehold.co/400x600/1e293b/ffffff.png?text=Bocchi+the+Rock",
    studio: "CloverWorks",
    genreSlugs: ["comedy", "slice-of-life"],
  },
  {
    title: "One Piece",
    titleEnglish: "One Piece",
    synopsis:
      "Monkey D. Luffy bersama kru bajak laut Topi Jerami mengarungi Grand Line demi menemukan harta karun legendaris One Piece dan menjadi Raja Bajak Laut.",
    type: "TV",
    episodes: null,
    status: "Currently Airing",
    score: 8.7,
    season: "fall",
    year: 1999,
    imageUrl: "https://placehold.co/400x600/1e293b/ffffff.png?text=One+Piece",
    studio: "Toei Animation",
    genreSlugs: ["action", "adventure", "fantasy"],
  },
];

async function main() {
  console.log("Menyiapkan seed genre...");
  const genreMap = new Map<string, string>();

  for (const genre of genresData) {
    const saved = await prisma.genre.upsert({
      where: { slug: genre.slug },
      update: { name: genre.name },
      create: genre,
    });
    genreMap.set(saved.slug, saved.id);
  }

  console.log(`Berhasil menyiapkan ${genreMap.size} genre. Menyiapkan seed anime...`);

  for (const item of animesData) {
    const { genreSlugs, ...animeFields } = item;

    const savedAnime = await prisma.anime.upsert({
      where: { title: animeFields.title },
      update: animeFields,
      create: animeFields,
    });

    for (const slug of genreSlugs) {
      const genreId = genreMap.get(slug);
      if (!genreId) continue;

      await prisma.animeGenre.upsert({
        where: {
          animeId_genreId: {
            animeId: savedAnime.id,
            genreId,
          },
        },
        update: {},
        create: {
          animeId: savedAnime.id,
          genreId,
        },
      });
    }
  }

  console.log(`Seed selesai: ${animesData.length} anime berhasil disinkronkan.`);
}

main()
  .catch((error) => {
    console.error("Seed gagal:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });