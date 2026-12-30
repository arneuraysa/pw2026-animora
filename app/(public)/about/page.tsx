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

export default function AboutPage() {
    return (
        <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
            <section className="rounded-3xl border border-white/10 bg-[#0d1426] p-8 text-center sm:p-12">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-600/20 px-3.5 py-1 text-xs font-semibold text-blue-400">
                    <Sparkles className="h-3.5 w-3.5" />
                    Tentang Animora
                </span>
                <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
                    Find. Watch. Track. <span className="text-blue-400">Enjoy.</span>
                </h1>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                    Animora adalah platform katalog dan watchlist anime berbasis web yang
                    dibangun dengan <span className="font-semibold text-white">Next.js</span>{" "}
                    dan{" "}
                    <span className="font-semibold text-white">AniList GraphQL API</span>{" "}
                    serta katalog cadangan otomatis agar pengunjung tetap dapat menjelajahi,
                    mencari, memfilter, dan melihat detail anime dengan cepat dan nyaman.
                </p>

                <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <Link
                        href="/anime"
                        className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
                    >
                        <Compass className="h-4 w-4" />
                        Jelajahi Katalog Anime
                    </Link>
                    <Link
                        href="/watchlist"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
                    >
                        <Bookmark className="h-4 w-4" />
                        Buka Watchlist
                    </Link>
                </div>
            </section>

            <section className="grid gap-5 sm:grid-cols-2">
                {features.map((item) => {
                    const Icon = item.icon;
                    return (
                        <div
                            key={item.title}
                            className="rounded-2xl border border-white/10 bg-[#0d1426] p-6"
                        >
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400">
                                <Icon className="h-5 w-5" />
                            </span>
                            <h2 className="mt-4 text-lg font-bold text-white">
                                {item.title}
                            </h2>
                            <p className="mt-2 text-sm leading-relaxed text-slate-400">
                                {item.description}
                            </p>
                        </div>
                    );
                })}
            </section>

            <section className="grid gap-5 md:grid-cols-3">
                <div
                    id="contact"
                    className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#0d1426] p-6"
                >
                    <h2 className="flex items-center gap-2 text-base font-bold text-white">
                        <Mail className="h-4 w-4 text-blue-400" />
                        Kontak
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        Animora dikembangkan oleh Tim NekoByte. Laporkan masukan atau isu
                        melalui repositori GitHub proyek kami.
                    </p>
                </div>

                <div
                    id="privacy"
                    className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#0d1426] p-6"
                >
                    <h2 className="flex items-center gap-2 text-base font-bold text-white">
                        <ShieldCheck className="h-4 w-4 text-blue-400" />
                        Kebijakan Privasi
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        Data akun dan watchlist hanya digunakan untuk kebutuhan fitur
                        personalisasi pengguna dan tidak dibagikan ke pihak ketiga.
                    </p>
                </div>

                <div
                    id="terms"
                    className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#0d1426] p-6"
                >
                    <h2 className="flex items-center gap-2 text-base font-bold text-white">
                        <Film className="h-4 w-4 text-blue-400" />
                        Ketentuan Layanan
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        Seluruh informasi dan gambar anime ditampilkan sebagai katalog
                        referensi dan bersumber dari layanan data publik AniList.
                    </p>
                </div>
            </section>
        </div>
    );
}
