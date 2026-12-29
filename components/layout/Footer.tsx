import Link from "next/link";
import { Play } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-[#060a14] text-slate-400">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-8 sm:px-6 md:flex-row lg:px-8">
                {/* Brand */}
                <Link href="/" className="flex items-center gap-3">
                    <img
                        src="/images/Logo_Animora.PNG"
                        alt="Logo Animora"
                        className="h-9 w-9 rounded-xl object-contain"
                    />
                    <div>
                        <p className="text-sm font-bold">
                            <span className="text-white">Ani</span>
                            <span className="text-blue-500">Mora</span>
                        </p>
                        <p className="text-xs text-slate-400">
                            Find. Watch. Track. Enjoy.
                        </p>
                    </div>
                </Link>

                {/* Links */}
                <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
                    <Link href="/about" className="transition hover:text-white">
                        About
                    </Link>
                    <span>•</span>
                    <Link href="/about#contact" className="transition hover:text-white">
                        Contact
                    </Link>
                    <span>•</span>
                    <Link href="/about#privacy" className="transition hover:text-white">
                        Privacy Policy
                    </Link>
                    <span>•</span>
                    <Link href="/about#terms" className="transition hover:text-white">
                        Terms of Service
                    </Link>
                </div>

                {/* Social & Copyright */}
                <div className="flex flex-col items-center gap-3 md:flex-row md:gap-6">
                    <div className="flex items-center gap-4 text-slate-400">
                        {/* GitHub */}
                        <a
                            href="https://github.com/arneuraysa/pw2026-animora"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="transition hover:text-white"
                        >
                            <svg
                                className="h-4 w-4 fill-current"
                                viewBox="0 0 24 24"
                            >
                                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                            </svg>
                        </a>
                    </div>

                    <p className="text-xs">© 2026 AniMora</p>
                </div>
            </div>
        </footer>
    );
}
