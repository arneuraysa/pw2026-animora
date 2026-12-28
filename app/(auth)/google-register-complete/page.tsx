"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function GoogleRegisterCompletePage() {
    const router = useRouter();

    useEffect(() => {
        let active = true;

        async function completeRegistration() {
            try {
                await authClient.signOut();
            } finally {
                if (active) {
                    router.replace("/login?registered=true");
                }
            }
        }

        completeRegistration();

        return () => {
            active = false;
        };
    }, [router]);

    return (
        <main className="flex min-h-dvh items-center justify-center bg-[#080f1e] text-white">
            <div className="flex flex-col items-center gap-4 text-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-400" />

                <h1 className="text-lg font-semibold">
                    Pendaftaran berhasil
                </h1>

                <p className="text-sm text-slate-300">
                    Mengarahkan kamu ke halaman login...
                </p>
            </div>
        </main>
    );
}
