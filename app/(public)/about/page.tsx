import type { Metadata } from "next";
import Link from "next/link";
import {
    Bookmark,
    Compass,
    Film,
    Mail,
    Search,
    ShieldCheck,
    Sparkles,
} from "lucide-react";

const ABOUT_TITLE = "Tentang Animora";
const ABOUT_DESCRIPTION =
    "Kenali Animora, platform katalog dan watchlist anime modern berbasis Next.js dan AniList GraphQL API dengan live search, filter lengkap, dan pelacakan progres tontonan.";

export const metadata: Metadata = {
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    alternates: {
        canonical: "/about",
    },
    openGraph: {
        type: "website",
        locale: "id_ID",
        siteName: "Animora",
        url: "/about",
        title: `${ABOUT_TITLE} | Animora`,
        description: ABOUT_DESCRIPTION,
        images: [
            {
                url: "/images/Logo_Animora.PNG",
                alt: "Logo Animora",
            },
        ],
    },
    twitter: {
        card: "summary",
        title: `${ABOUT_TITLE} | Animora`,
        description: ABOUT_DESCRIPTION,
        images: ["/images/Logo_Animora.PNG"],
    },
};

const features = [
    {
        icon: Search,
        title: "Live Search",
        description:
            "Cari judul anime secara instan langsung dari katalog dengan dukungan navigasi keyboard dan pratinjau cepat.",
    },
    {
        icon: Compass,
        title: "Filter Genre, Tipe & Status",
        description:
            "Temukan anime berdasarkan genre favorit, format tayangan, status rilis, hingga urutan skor dan popularitas.",
    },
    {
        icon: Film,
        title: "Detail Lengkap",
        description:
            "Lihat sinopsis, rating, jumlah episode, studio, musim tayang, hingga link trailer resmi.",
    },
    {
        icon: Bookmark,
        title: "Watchlist & Rating",
        description:
            "Simpan daftar tontonan pribadi, perbarui progres episode, dan bagikan ulasan anime favoritmu.",
    },
];

const information = [
    {
        id: "contact",
        icon: Mail,
        title: "Kontak",
        description:
            "AniMora dikembangkan oleh Tim NekoByte. Laporkan masukan atau isu melalui repositori GitHub proyek kami.",
    },
    {
        id: "privacy",
        icon: ShieldCheck,
        title: "Kebijakan Privasi",
        description:
            "Data akun dan watchlist hanya digunakan untuk kebutuhan fitur personalisasi pengguna dan tidak dibagikan ke pihak ketiga.",
    },
    {
        id: "terms",
        icon: Film,
        title: "Ketentuan Layanan",
        description:
            "Seluruh informasi dan gambar anime ditampilkan sebagai katalog referensi dan bersumber dari layanan data publik AniList.",
    },
];

export default function AboutPage() {
    return (
        <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:space-y-8 sm:px-6 sm:py-8 lg:px-8 lg:py-10">

            {/* Hero About */}
            <section className="rounded-3xl border border-white/10 bg-[#0d1426] px-5 py-7 text-center sm:px-8 sm:py-9 lg:px-12 lg:py-10">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-600/20 px-3.5 py-1 text-xs font-semibold text-blue-400">
                    <Sparkles className="h-3.5 w-3.5" />
                    Tentang AniMora
                </span>

                <h1 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
                    Find. Watch. Track.{" "}
                    <span className="text-blue-400">Enjoy.</span>
                </h1>

                <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm lg:text-base">
                    AniMora adalah platform katalog dan watchlist anime berbasis web yang
                    dibangun dengan{" "}
                    <span className="font-semibold text-white">Next.js</span> dan{" "}
                    <span className="font-semibold text-white">
                        AniList GraphQL API
                    </span>{" "}
                    serta katalog cadangan otomatis agar pengunjung tetap dapat menjelajahi,
                    mencari, memfilter, dan melihat detail anime dengan cepat dan nyaman.
                </p>

                <div className="mt-5 flex flex-wrap justify-center gap-2.5 sm:mt-6 sm:gap-3">
                    <Link
                        href="/anime"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 sm:px-5 sm:text-sm"
                    >
                        <Compass className="h-4 w-4" />
                        Jelajahi Katalog Anime
                    </Link>

                    <Link
                        href="/watchlist"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white sm:px-5 sm:text-sm"
                    >
                        <Bookmark className="h-4 w-4" />
                        Buka Watchlist
                    </Link>
                </div>
            </section>

            {/* Fitur AniMora */}
            <section>
                <div className="mb-3 sm:mb-4">
                    <h2 className="text-lg font-bold text-white sm:text-xl">
                        Fitur Ani<span className="text-blue-400">Mora</span>
                    </h2>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                    {features.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.title}
                                className="rounded-2xl border border-white/10 bg-[#0d1426] p-3 transition duration-200 hover:border-blue-500/30 sm:p-4 lg:p-5"
                            >
                                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400 sm:h-10 sm:w-10">
                                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                                </span>

                                <h3 className="mt-3 text-sm font-bold leading-snug text-white sm:text-base">
                                    {item.title}
                                </h3>

                                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400 sm:text-xs sm:leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Informasi */}
            <section>
                <div className="mb-3 sm:mb-4">
                    <h2 className="text-lg font-bold text-white sm:text-xl">
                        Informasi
                    </h2>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-4">
                    {information.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.id}
                                id={item.id}
                                className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#0d1426] p-2.5 transition duration-200 hover:border-blue-500/30 sm:p-4 lg:p-5"
                            >
                                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400 sm:h-10 sm:w-10 sm:rounded-xl">
                                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                                </span>

                                <h3 className="mt-2 text-[10px] font-bold leading-snug text-white sm:mt-3 sm:text-sm">
                                    {item.title}
                                </h3>

                                <p className="mt-1.5 text-[9px] leading-relaxed text-slate-400 sm:mt-2 sm:text-xs">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}