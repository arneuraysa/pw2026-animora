import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Animora — Jelajahi & Kelola Watchlist Anime",
    template: "%s | Animora",
  },
  description:
    "Platform katalog dan watchlist anime modern. Temukan anime populer, cari judul secara instan, filter berdasarkan genre, dan pantau progres tontonanmu.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#080d1a] text-white">
        {children}
      </body>
    </html>
  );
}
