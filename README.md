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
*Akun khusus demonstrasi, bukan password pribadi anggota.*

## ERD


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
git clone https://github.com/arneuraysa/pw2026-animora.git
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
4. Generate Prisma Client.
```bash
npx prisma generate
```
5. Jalankan migration dan seed database.
```bash
npx prisma migrate dev
npx prisma db seed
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

## Fitur Eksplorasi yang Diklaim
- Login menggunakan Google melalui Google OAuth.