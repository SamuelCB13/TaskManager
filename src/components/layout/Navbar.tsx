import { CheckSquareIcon, LogOutIcon } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
    return (
        <section className="bg-neutral-950 text-white border-b border-neutral-800">
            <nav className="flex items-center justify-between max-w-7xl mx-auto p-5">
                {/* Logo y nombre */}
                <Link href="/" className="flex items-center gap-3">
                    <div className="bg-primary p-2 rounded-lg">
                        <CheckSquareIcon className="text-white size-4 md:size-5" />
                    </div>
                    <p className="font-bold text-lg">Gestor de Tareas</p>
                </Link>

                {/* Menú de navegación */}
                <article className="flex items-center gap-2">
                    <div className="flex items-center justify-center bg-primary/20 p-2 rounded-full">
                        <p className="text-primary text-sm">SC</p>
                    </div>
                    <div className="hidden md:flex w-full">
                        <p className="text-sm text-nowrap">Samuel Carvajal</p>
                    </div>
                    <Link href={"/login"} className="flex items-center w-full text-nowrap gap-1 bg-card border border-border p-2 rounded-full text-neutral-500 text-sm ml-5 hover:text-primary transition-colors duration-200">
                        <LogOutIcon className="size-4" />
                    </Link>
                </article>
            </nav>
        </section>
    );
}
