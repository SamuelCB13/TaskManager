"use client";

import { RegisterForm } from "@/types/auth";
import { CheckSquareIcon, EyeIcon, EyeOffIcon, Loader2Icon, LockIcon, LogInIcon, MailCheckIcon, UserRoundCheckIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import api from "@/lib/api";
import { toast } from "@pheralb/toast";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
    const [showPassword, setShowPassword] = useState(false)
    const [form, setForm] = useState<RegisterForm>({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (form.password !== form.password_confirmation) {
            toast.error({
                text: "Las contraseñas no coinciden.",
            });
            return;
        }

        try {
            setLoading(true);

            await api.post("/register", {
                name: form.name,
                email: form.email,
                password: form.password,
            });

            toast.success({
                text: "Cuenta creada con éxito.",
            });

            router.push("/login");
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            console.warn("Register error:", error);
            toast.error({
                text: "Ocurrió un error al registrar.",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="flex flex-col items-center justify-center p-5 sm:p-8 space-y-8 mx-auto max-w-7xl min-h-screen">
            <header className="flex flex-col items-center justify-center">
                <div className="bg-primary p-3 rounded-lg mb-4">
                    <CheckSquareIcon className="text-white size-6 md:size-7" />
                </div>
                <h1 className="text-xl md:text-2xl 2xl:text-3xl font-extrabold text-balance leading-tight text-white">
                    Gestor de Tareas
                </h1>
                <p className="text-xs md:text-sm xl:text-base text-neutral-400 text-pretty leading-relaxed">
                    Crea tu cuenta de forma gratuita y comienza a organizar tus tareas.
                </p>
            </header>

            <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-border bg-card p-8 shadow-xl shadow-black/20 w-full max-w-md">
                <header className="flex flex-col justify-center items-center">
                    <h2 className="text-lg text-primary font-bold">Crear Cuenta</h2>
                    <p className="text-sm text-neutral-400">Completa el formulario para registrarte</p>
                </header>
                <div className="col-span-3 md:col-span-1 space-y-2">
                    <label className="block text-xs md:text-sm ml-1 text-white">
                        Nombre Completo
                    </label>
                    <div className="relative w-full">
                        <MailCheckIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400 size-4" />
                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            type="text"
                            placeholder="Tu nombre"
                            className="w-full px-11 py-3 bg-input border border-neutral-800 rounded-lg text-white placeholder:text-neutral-400 hover:border-primary duration-200 focus:outline-none focus:border-primary text-sm"
                        />
                    </div>
                </div>
                <div className="col-span-3 md:col-span-1 space-y-2">
                    <label className="block text-xs md:text-sm ml-1 text-white">
                        Correo electrónico
                    </label>
                    <div className="relative w-full">
                        <MailCheckIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400 size-4" />
                        <input
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            type="email"
                            placeholder="correo@gmail.com"
                            className="w-full px-11 py-3 bg-input border border-neutral-800 rounded-lg text-white placeholder:text-neutral-400 hover:border-primary duration-200 focus:outline-none focus:border-primary text-sm"
                        />
                    </div>
                </div>
                <div className="col-span-3 md:col-span-1 space-y-2">
                    <label className="block text-xs md:text-sm ml-1 text-white">
                        Contraseña
                    </label>
                    <div className="relative w-full">
                        <LockIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400 size-4" />
                        <input
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            type={showPassword ? "text" : "password"}
                            placeholder="Ingresa una contraseña"
                            className="w-full px-11 py-3 bg-input border border-border rounded-lg text-white placeholder:text-neutral-400 hover:border-primary duration-200 focus:outline-none focus:border-primary text-sm"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-primary transition-colors cursor-pointer"
                        >
                            {showPassword ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
                        </button>
                    </div>
                </div>
                <div className="col-span-3 md:col-span-1 space-y-2">
                    <label className="block text-xs md:text-sm ml-1 text-white">
                        Confirmar Contraseña
                    </label>
                    <div className="relative w-full">
                        <LockIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400 size-4" />
                        <input
                            name="password_confirmation"
                            value={form.password_confirmation}
                            onChange={handleChange}
                            type={showPassword ? "text" : "password"}
                            placeholder="Repite tu contraseña"
                            className="w-full px-11 py-3 bg-input border border-border rounded-lg text-white placeholder:text-neutral-400 hover:border-primary duration-200 focus:outline-none focus:border-primary text-sm"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-primary transition-colors cursor-pointer"
                        >
                            {showPassword ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
                        </button>
                    </div>
                </div>
                <article className="flex flex-col items-center justify-center space-y-5">
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-primary hover:bg-primary/50 w-full py-3 rounded-lg text-white font-medium text-sm transition-colors duration-200 cursor-pointer"
                    >
                        {loading ? (
                            <div className="flex items-center justify-center gap-2">
                                <Loader2Icon className="size-4 animate-spin" />
                                <p>Creando cuenta...</p>
                            </div>
                        ) : (
                            <div className="flex items-center justify-center gap-2">
                                <UserRoundCheckIcon className="size-4" />
                                <p>Crear Cuenta</p>
                            </div>
                        )}
                    </button>
                    <div className="flex items-center w-full">
                        <div className="grow border-t border-neutral-600"></div>
                        <span className="mx-4 text-xs text-neutral-400">¿Ya tienes cuenta?</span>
                        <div className="grow border-t border-neutral-600"></div>
                    </div>
                    <Link
                        href={"/login"}
                        className="flex items-center justify-center gap-2 border border-border bg-transparent hover:bg-secondary w-full py-3 rounded-lg text-white font-medium text-sm transition-colors duration-200 text-center">
                            <LogInIcon className="size-4" />
                            Iniciar Sesión
                    </Link>
                </article>
            </form>
        </section>
    )
}
