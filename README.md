# Animora

Platform Watchlist Anime

Animora adalah aplikasi web untuk menjelajahi anime, mengelola watchlist pribadi, memperbarui status tontonan, dan memberikan rating anime.

## Teknologi

- Next.js
- React
- Tailwind CSS
- Prisma
- Supabase PostgreSQL
- Better Auth

## Status Pengembangan

Proyek ini dikembangkan untuk memenuhi Tugas Besar Praktikum Web.

## AI Log

| Tanggal | Anggota | Tool | Untuk apa | File / fitur |
|---|---|---|---|---|
| 2026-12-24 | Dzaky | Gemini | Validasi field input & pesan error | `lib/admin-anime-store.ts` |
| 2026-12-25 | Dzaky | Gemini | Pembuatan UI komponen manajemen pengguna dan integrasi ke Prisma | `components/admin/AdminUsersManager.tsx`, `app/admin/users/page.tsx` |
| 2026-12-25 | Dzaky | Gemini | Perbaikan error ESLint `set-state-in-effect` dan warning navigasi register | `components/anime/SearchBar.tsx`, `app/(auth)/register/page.tsx` |

| 2026-12-24 | Farrel | Gemini | Perancangan skema & relasi Prisma sesuai `types/admin.ts` | `prisma/schema.prisma` |
| 2026-12-24 | Farrel | Gemini | Singleton Prisma Client untuk koneksi PostgreSQL di Next.js | `lib/prisma.ts` |
| 2026-12-24 | Farrel | Gemini | Script seed 10 genre dan 12 data anime beserta relasi many-to-many | `prisma/seed.ts` |