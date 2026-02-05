"use client";

import { CheckSquareIcon, LogOutIcon } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { ConfirmLogoutModal } from "../modal/ConfirmLogoutModal";
import { useEffect, useState } from "react";

export default function Navbar() {
    const { isAuthenticated, user, logout } = useAuth();
    const [open, setOpen] = useState(false);
    const [logoutLoading, setLogoutLoading] = useState(false);

    useEffect(() => {
        if (!isAuthenticated) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setOpen(false);
        }
    }, [isAuthenticated]);

    if (!isAuthenticated || !user) return null;

    const initials = user.name
        .split(" ")
        .map(n => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <section className="bg-neutral-950 text-white border-b border-neutral-800">
            <nav className="flex items-center justify-between max-w-7xl mx-auto p-5">
                <Link href="/" className="flex items-center gap-3">
                    <div className="bg-primary p-2 rounded-lg">
                        <CheckSquareIcon className="text-white size-5" />
                    </div>
                    <p className="font-bold text-lg">Gestor de Tareas</p>
                </Link>

                <article className="flex items-center gap-3">
                    <div className="flex items-center justify-center bg-primary/20 w-9 h-9 rounded-full">
                        <p className="text-primary text-sm font-semibold">
                            {initials}
                        </p>
                    </div>

                    <p className="hidden md:block text-sm">
                        {user.name}
                    </p>

                    <button
                        onClick={() => setOpen(true)}
                        className="flex items-center bg-card border border-border p-2 rounded-full text-neutral-500 text-sm ml-5 hover:text-primary transition-colors cursor-pointer"
                    >
                        <LogOutIcon className="size-4" />
                    </button>
                </article>
            </nav>

            <ConfirmLogoutModal
                open={open}
                logoutLoading={logoutLoading} // <-- pasamos el estado
                onCancel={() => setOpen(false)}
                onConfirm={async () => {
                    setLogoutLoading(true); // activamos loader
                    await logout();          // llamamos al logout
                    setLogoutLoading(false); // desactivamos loader (por seguridad)
                    setOpen(false);
                }}
            />
        </section>
    );
}
