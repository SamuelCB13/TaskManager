import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "@pheralb/toast";
import Navbar from "@/components/layout/Navbar";
import { XIcon } from "lucide-react";
import { AuthProvider } from "@/context/AuthContext";
const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: "Gestor de Tareas | Aplicativo de gestión de tareas",
    keywords: ["gestor de tareas", "aplicativo de gestión de tareas", "tareas", "productividad", "organización"],
    description: "Gestor de Tareas: Una aplicación para gestionar y organizar tus tareas diarias de manera eficiente.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es">
            <body className={inter.className}>
                <div className="flex h-dvh">
                    {/* Contenido principal */}
                    <div className="flex flex-col flex-1">
                        <AuthProvider>
                            <Navbar />
                            <main className="flex-1 overflow-y-scroll bg-neutral-950">
                                {children}
                                <Toaster
                                    position="bottom-right"
                                    toastOptions={{
                                        animationOnClose: "swipe",
                                        defaultCloseContent: <XIcon />,
                                        classNames: {
                                            toast: "toast-dark",
                                        }
                                    }}
                                />
                            </main>
                        </AuthProvider>
                    </div>
                </div>
            </body>
        </html >
    );
}
