"use client";

import { useEffect, useState } from "react";
import { CheckCircle2Icon, CircleDashedIcon, Clock4Icon, EditIcon, ListFilterIcon, PlusIcon, SearchIcon, Trash2Icon } from "lucide-react";
import { toast } from "@pheralb/toast";

export default function HomePage() {
    const [search, setSearch] = useState('');

    useEffect(() => {
        toast.default({
            text: "¡Bienvenidx Samuel! ✨",
            description: "Explora y organiza tus tareas de manera eficiente. ¡Comienza ahora!",
            icon: "🎉",
        });
    }, []);

    return (
        <section className="flex flex-col p-5 md:p-8 space-y-8 mx-auto max-w-7xl">
            <header className="max-w-7xl mx-auto w-full">
                <h1 className="text-2xl md:text-3xl 2xl:text-4xl font-black text-balance leading-tight text-white">
                    Listado de Tareas
                </h1>

                <p className="text-sm md:text-base xl:text-lg text-neutral-400 text-pretty leading-relaxed">
                    Gestiona y organiza tus tareas diarias de manera eficiente, fácil y rápida.
                </p>
            </header>

            <article className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="flex items-center max-sm:justify-center border gap-4 border-border bg-card rounded-xl p-4">
                    <section className="hidden sm:flex items-center justify-center bg-blue-500/10 p-3 rounded-xl">
                        <ListFilterIcon className="text-blue-500 size-4 md:size-5" />
                    </section>
                    <section className="flex flex-col max-sm:items-center max-sm:gap-3">
                        <p className="text-blue-500 font-bold text-xl md:text-2xl">6</p>
                        <p className="text-neutral-400 text-xs md:text-sm">Total</p>
                    </section>
                </div>
                <div className="flex items-center max-sm:justify-center border gap-4 border-border bg-card rounded-xl p-4">
                    <section className="hidden sm:flex items-center justify-center bg-red-500/10 p-3 rounded-xl">
                        <CircleDashedIcon className="text-red-500 size-4 md:size-5" />
                    </section>
                    <section className="flex flex-col max-sm:items-center max-sm:gap-3">
                        <p className="text-red-500 font-bold text-xl md:text-2xl">3</p>
                        <p className="text-neutral-400 text-xs md:text-sm">Pendientes</p>
                    </section>
                </div>
                <div className="flex items-center max-sm:justify-center border gap-4 border-border bg-card rounded-xl p-4">
                    <section className="hidden sm:flex items-center justify-center bg-white/10 p-3 rounded-xl">
                        <Clock4Icon className="text-white size-4 md:size-5" />
                    </section>
                    <section className="flex flex-col max-sm:items-center max-sm:gap-3">
                        <p className="text-white font-bold text-xl md:text-2xl">2</p>
                        <p className="text-neutral-400 text-xs md:text-sm">En progreso</p>
                    </section>
                </div>
                <div className="flex items-center max-sm:justify-center border gap-4 border-border bg-card rounded-xl p-4">
                    <section className="hidden sm:flex items-center justify-center bg-green-500/10 p-3 rounded-xl">
                        <CheckCircle2Icon className="text-green-500 size-4 md:size-5" />
                    </section>
                    <section className="flex flex-col max-sm:items-center max-sm:gap-3">
                        <p className="text-green-500 font-bold text-xl md:text-2xl">1</p>
                        <p className="text-neutral-400 text-xs md:text-sm">Completadas</p>
                    </section>
                </div>
            </article>

            <article className="flex flex-col xl:flex-row items-center justify-between gap-5">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                    <button className="flex items-center justify-center gap-2 py-2 px-5 rounded-lg bg-dark-blue hover:bg-blue-950 transition-colors duration-200 border border-blue-950 text-light-blue text-xs md:text-sm cursor-pointer">
                        <p>Todas</p>
                    </button>
                    <button className="flex items-center justify-center gap-2 py-2 px-5 rounded-lg bg-dark-red hover:bg-red-950 transition-colors duration-200 border border-red-950 text-light-red text-xs md:text-sm cursor-pointer">
                        <p>Pendientes</p>
                    </button>
                    <button className="flex items-center justify-center gap-2 py-2 px-5 rounded-lg bg-zinc-950 hover:bg-zinc-700 transition-colors duration-200 border border-zinc-700 text-white text-xs md:text-sm cursor-pointer">
                        <p>En progreso</p>
                    </button>
                    <button className="flex items-center justify-center gap-2 py-2 px-5 rounded-lg bg-dark-green hover:bg-green-900 transition-colors duration-200 border border-green-900 text-light-green text-xs md:text-sm cursor-pointer">
                        <p>Completadas</p>
                    </button>
                </div>
                <div className="flex flex-col md:flex-row items-center justify-end gap-5">
                    {/* Buscador */}
                    <div className="relative w-full md:w-auto">
                        <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 size-4" />
                        <input
                            type="text"
                            placeholder="Buscar tareas..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full px-10 py-2 bg-input border border-neutral-800 rounded-lg text-white placeholder:text-neutral-400 hover:border-primary duration-200 focus:outline-none focus:border-primary text-sm"
                        />
                    </div>
                    <button
                        onClick={() => { }}
                        className="flex items-center gap-2 bg-primary text-white hover:bg-primary/40 transition duration-200 px-5 py-2 rounded-lg font-semibold text-xs md:text-sm w-full md:w-auto justify-center cursor-pointer">
                        <PlusIcon className="size-4 md:size-5" />
                        Nueva Tarea
                    </button>
                </div>
            </article>

            <article className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <div className="space-y-5 bg-card border border-border border-l border-l-green-500 hover:border-green-500 transition-colors duration-200 p-5 rounded-2xl">
                    <header className="inline-flex items-center justify-center gap-1 bg-dark-green text-green-500 border border-green-500 py-1 px-2 rounded-full text-xs">
                        <CheckCircle2Icon className="size-3" />
                        <p>Completada</p>
                    </header>
                    <div className="space-y-2">
                        <h2 className="text-white text-base md:text-lg">Diseñar interfaz de usuario</h2>
                        <p className="text-neutral-500 text-xs md:text-sm">Crear los mockups y prototipos de la nueva landing page</p>
                    </div>
                    <footer className="flex items-center justify-between border-t border-border pt-5">
                        <div className="bg-primary/20 p-2 rounded-full">
                            <p className="text-primary text-xs font-medium">SC</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="flex items-center gap-2 py-2 px-4 rounded-lg bg-zinc-950 hover:bg-zinc-700 transition-colors duration-200 border border-zinc-700 text-white text-xs cursor-pointer">
                                <EditIcon className=" size-4" />
                                Editar Tarea
                            </button>
                            <button className="py-2 px-4 rounded-lg bg-dark-red hover:bg-red-950 transition-colors duration-200 border border-red-950 text-light-red cursor-pointer">
                                <Trash2Icon className="size-4" />
                            </button>
                        </div>
                    </footer>
                </div>
            </article>
        </section>
    );
}
