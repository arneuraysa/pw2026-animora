import Link from "next/link";
import { Compass, Film, Search, Sparkles } from "lucide-react";

const features = [
    {
        icon: Search,
        title: "Live Search",
        description:
            "Cari judul anime secara instan langsung dari katalog tanpa perlu menunggu halaman dimuat ulang.",
    },
    {
        icon: Compass,
        title: "Filter Genre & Musim",
        description:
            "Temukan anime berdasarkan genre favorit atau daftar anime populer yang sedang tayang musim ini.",
    },
    {
        icon: Film,
        title: "Detail Lengkap",
        description:
            "Lihat sinopsis, rating, jumlah episode, studio, status tayang, hingga link trailer resmi.",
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
                    Animora adalah katalog anime berbasis web yang dibangun dengan{" "}
                    <span className="font-semibold text-white">Next.js</span> dan{" "}
                    <span className="font-semibold text-white">Jikan API v4</span> agar
                    pengunjung dapat menjelajahi, mencari, memfilter, dan melihat detail
                    anime dengan cepat dan nyaman.
                </p>

                <div className="mt-7 flex justify-center">
                    <Link
                        href="/anime"
                        className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
                    >
                        <Compass className="h-4 w-4" />
                        Jelajahi Katalog Anime
                    </Link>
                </div>
            </section>

            <section className="grid gap-5 md:grid-cols-3">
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
        </div>
    );
}