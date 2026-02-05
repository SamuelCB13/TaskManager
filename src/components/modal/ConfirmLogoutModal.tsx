import { Loader2Icon, LogOutIcon, XIcon } from "lucide-react";

interface Props {
    open: boolean;
    logoutLoading?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

export function ConfirmLogoutModal({
    open,
    logoutLoading = false,
    onConfirm,
    onCancel,
}: Props) {
    if (!open) return null;

    return (
        <section className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-5">
            {/* Overlay */}
            <article
                className="absolute inset-0 bg-black/90 backdrop-blur-sm"
                onClick={onCancel}
            />

            <article className="relative z-10 w-full max-w-lg bg-card border border-neutral-800 rounded-xl p-5 px-7 animate-fadeOut space-y-5 overflow-y-auto">
                <h2 className="text-2xl md:text-3xl 2xl:text-4xl font-black text-balance leading-tight text-white">
                    ¿Cerrar sesión?
                </h2>

                <p className="text-sm md:text-base text-neutral-400 text-pretty leading-relaxed">
                    Tendrás que iniciar sesión nuevamente para acceder a tus tareas.
                </p>

                <div className="flex items-center justify-between gap-3">
                    <button
                        onClick={onCancel}
                        className="flex items-center gap-2 text-white bg-black hover:bg-neutral-800 transition duration-200 px-5 py-2 rounded-lg font-semibold text-xs xl:text-sm justify-center border border-neutral-800 cursor-pointer"
                    >
                        <XIcon className="size-4 md:size-5" />
                        Cancelar
                    </button>

                    <button
                        onClick={onConfirm}
                        disabled={logoutLoading}
                        className={`flex items-center gap-2 text-white bg-primary hover:bg-primary/40 transition duration-200 px-5 py-2 rounded-lg font-semibold text-xs xl:text-sm justify-center ${logoutLoading ? "cursor-not-allowed opacity-70" : "cursor-pointer"}`}
                    >
                        {logoutLoading ? (
                            <div className="flex items-center justify-center gap-2">
                                <Loader2Icon className="size-4 md:size-5 animate-spin" />
                                Cerrando...
                            </div>
                        ) : (
                            <div className="flex items-center justify-center gap-2">
                                Cerrar Sesión
                                <LogOutIcon className="size-4 md:size-5" />
                            </div>
                        )}
                    </button>
                </div>
            </article>
        </section>
    );
}
