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

const DEFAULT_TITLE = "Animora — Jelajahi & Kelola Watchlist Anime";
const DEFAULT_DESCRIPTION =
  "Platform katalog dan watchlist anime modern. Temukan anime populer, cari judul secara instan, filter berdasarkan genre, dan pantau progres tontonanmu.";

function getMetadataBase(): URL {
  const envUrl = process.env.NEXT_PUBLIC_APP_URL?.trim();
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const raw = envUrl || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");

  try {
    return new URL(raw);
  } catch {
    return new URL("http://localhost:3000");
  }
}

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Animora",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "anime",
    "katalog anime",
    "watchlist anime",
    "rating anime",
    "AniList",
    "Animora",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Animora",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/images/Logo_Animora.PNG",
        alt: "Logo Animora",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/images/Logo_Animora.PNG"],
  },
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
