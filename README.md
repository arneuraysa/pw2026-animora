# Animora
Platform Watchlist Anime
Animora adalah aplikasi web untuk menjelajahi berbagai anime, melihat informasi detail anime, mengelola watchlist pribadi, memperbarui status tontonan, memantau progres episode, dan memberikan rating anime.
- **Tim** : NekoByte
- **Live** : [URL Vercel]
- **Mentor** : [Nama Mentor]

## Anggota & Pembagian Fitur
| Nama                    | NPM       | Peran                   | Fitur yang Dipegang     |
|-------------------------|-----------|-------------------------|-------------------------|
| Arneu Raysa             | 243040089 | Ketua / Project Manager | Autentikasi & Otorisasi |
| Dwi Dzaky Wibowo        | 243040011 | Anggota 1               | Dashboard Admin & CRUD  |
| Banyu Biankca Ardansyah | 243040085 | Anggota 2               | Katalog Anime Publik    |
| Muhammad Farrel T.A     | 243040087 | Anggota 3               | Database & Prisma       |
| Raflitya Rahman         | 243040095 | Anggota 4               | Watchlist & Rating      |

## Akun Demo
- **Admin** : [Email demo] / [Password demo]
- **User** : [Email demo] / [Password demo]

## ERD

![ERD Animora](docs/erd.png)

Struktur database PostgreSQL (Supabase) dikelola menggunakan Prisma v6 (`prisma/schema.prisma`) dan terdiri dari 9 tabel:
- **Better Auth:** `user`, `session`, `account`, dan `verification` (standalone, tanpa foreign key).
- **Fitur Animora:** `animes`, `genres`, `anime_genres` (tabel penghubung *many-to-many*), `watchlists`, dan `ratings` (dengan enum `WatchStatus`: `PLAN_TO_WATCH`, `WATCHING`, `COMPLETED`, `DROPPED`).

Seluruh relasi memakai `ON DELETE CASCADE`, dengan *unique constraint* pada `user.email`, `session.token`, `animes.title`, `animes.malId`, `genres.name`, `genres.slug`, `(userId, animeId)` pada `watchlists` dan `ratings`, serta *composite primary key* `(animeId, genreId)` pada `anime_genres`. Tabel internal `_prisma_migrations` sengaja tidak ditampilkan di ERD.

## Tech Stack & API Publik

### Tech Stack
- Next.js 16
- React
- TypeScript
- Tailwind CSS
- Prisma ORM
- Supabase PostgreSQL
- Better Auth
- Google OAuth
- Lucide React

### API Publik
**Jikan API v4**
Digunakan untuk mengambil informasi anime dari MyAnimeList.
Dokumentasi: https://docs.api.jikan.moe/

## Cara Menjalankan di Lokal
1. Clone repository dan masuk ke folder proyek.
```bash
git clone [https://github.com/arneuraysa/pw2026-animora.git](https://github.com/arneuraysa/pw2026-animora.git)
cd pw2026-animora
```
2. Install package yang dibutuhkan.
```bash
npm install
```
3. Buat file `.env` dari `.env.example`, lalu isi konfigurasi database dan autentikasi.
```bash
cp .env.example .env
```
*(Windows CMD: `copy .env.example .env`)*

4. Generate Prisma Client.
```bash
npx prisma generate
```
5. Jika menggunakan **database Supabase bersama** milik tim, cukup cek status migrasi (jangan jalankan `migrate dev` / `db push` / `db reset` sendiri):
```bash
npx prisma migrate status
```
Jika membuat **database PostgreSQL baru** di lokal/Supabase sendiri, jalankan migration dan seed:
```bash
npx prisma migrate deploy
npx prisma db seed
```
*(Opsional)* Verifikasi relasi tabel, *unique constraint*, dan `onDelete: Cascade` tanpa meninggalkan data uji:
```bash
npx tsx --env-file=.env prisma/verify-relations.ts
```
6. Jalankan aplikasi.
```bash
npm run dev
```
Buka `http://localhost:3000` di browser.

## AI Log
| Tanggal | Anggota | Tool | Untuk apa | File / fitur |
|---|---|---|---|---|
| 2026-12-24 | Dzaky | Gemini | Validasi field input & pesan error | `lib/admin-anime-store.ts` |
| 2026-12-24 | Farrel | Gemini | Perancangan skema & relasi Prisma sesuai `types/admin.ts` | `prisma/schema.prisma` |
| 2026-12-24 | Farrel | Gemini | Singleton Prisma Client untuk koneksi PostgreSQL di Next.js | `lib/prisma.ts` |
| 2026-12-24 | Farrel | Gemini | Script seed 10 genre dan 12 data anime beserta relasi many-to-many | `prisma/seed.ts` |
| 2026-12-24 | Arneu | ChatGPT | Analisis migrasi sistem login demo ke Better Auth | Fitur autentikasi |
| 2026-12-24 | Arneu | ChatGPT | Perancangan alur Register, Login, Logout, dan role admin/user | Fitur autentikasi dan otorisasi |
| 2026-12-25 | Dzaky | Gemini | Pembuatan UI komponen manajemen pengguna dan integrasi ke Prisma | `components/admin/AdminUsersManager.tsx`, `app/admin/users/page.tsx` |
| 2026-12-25 | Dzaky | Gemini | Perbaikan error ESLint `set-state-in-effect` dan warning navigasi register | `components/anime/SearchBar.tsx`, `app/(auth)/register/page.tsx` |
| 2026-12-25 | Arneu | ChatGPT | Integrasi Login Google dengan Better Auth | `lib/auth.ts`, `app/(auth)/login/page.tsx` |
| 2026-12-25 | Arneu | ChatGPT | Konfigurasi Google OAuth dan environment variable | `.env.example` |
| 2026-12-27 | Farrel | Gemini | Penyusunan XML ERD draw.io final (9 tabel termasuk Better Auth) dan pembaruan dokumentasi setup DB | `docs/erd.png`, `README.md` |
| 2026-12-27 | Farrel | Gemini | Pembuatan skrip pengujian relasi many-to-many, unique constraint, dan cascade | `prisma/verify-relations.ts` |

## Fitur Eksplorasi yang Diklaim
- Login menggunakan Google melalui Google OAuth.