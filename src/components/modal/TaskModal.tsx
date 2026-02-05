import { AlertCircleIcon, CheckCircle2Icon, MessageSquareMoreIcon, SaveIcon, ScrollTextIcon, XIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Task, TaskFormState } from "./interfaces";

interface TaskModalProps {
    open: boolean;
    task: Task | null;
    onClose: () => void;
    onSave: (task: Task) => void;
}

export function TaskModal({ open, task, onClose, onSave }: TaskModalProps) {
    const [form, setForm] = useState<TaskFormState>({
        title: "",
        description: "",
        status: "pending",
    });

    useEffect(() => {
        if (task) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setForm({
                title: task.title,
                description: task.description,
                status: task.status,
            });
        } else {
            setForm({
                title: "",
                description: "",
                status: "pending",
            });
        }
    }, [task, open]);

    const handleSave = () => {
        if (task) {
            // ✏️ Editar
            onSave({
                id: task.id,
                ...form,
            });
        } else {
            // ➕ Crear
            onSave({
                ...form,
            });
        }

        onClose();
    };

    const isFormValid = form.title.trim() !== ""
        && form.description.trim() !== ""
        && form.status.trim() !== "";

    if (!open) return null;

    return (
        <section className="fixed inset-0 z-50 flex items-center justify-center p-5">
            {/* Overlay */}
            <article
                className="absolute inset-0 bg-black/90 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <article className="relative z-10 w-full max-w-4xl bg-card border border-neutral-800 rounded-xl p-5 px-7 animate-fadeOut space-y-5 max-h-[90dvh] overflow-y-auto">
                <header className="space-y-3">
                    <div className="flex flex-col md:flex-row text-center items-center justify-between gap-2">
                        <h2 className="text-2xl md:text-3xl 2xl:text-4xl font-black text-balance leading-tight text-white">
                            {task ? "Editar Tarea" : "Nueva Tarea"}
                        </h2>
                        <p className="block text-xs md:text-sm text-neutral-600 italic">
                            Los campos marcados con  <span className="text-primary font-bold">*</span> son obligatorios.
                        </p>
                    </div>

                    <p className="text-sm md:text-base text-neutral-400 text-pretty leading-relaxed">
                        {task ? "Modifica los detalles de la tarea según sea necesario." : "Crea una nueva tarea llenando los detalles a continuación."}
                    </p>
                </header>

                <article className="grid grid-cols-1 md:grid-cols-2 items-center gap-5">
                    <div className="col-span-2 md:col-span-1 space-y-2">
                        <label className="block text-xs md:text-sm ml-1 text-white">
                            Título <span className="text-primary font-bold">*</span>
                        </label>
                        <div className="relative w-full">
                            <ScrollTextIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400 size-4" />
                            <input
                                type="text"
                                placeholder="Diseñar interfaz de usuario"
                                value={form.title}
                                onChange={(e) =>
                                    setForm({ ...form, title: e.target.value })
                                }
                                className="w-full px-11 py-2 bg-input border border-border rounded-lg text-white placeholder:text-neutral-400 hover:border-primary duration-200 focus:outline-none focus:border-primary text-sm"
                            />
                        </div>
                    </div>
                    <div className="col-span-2 md:col-span-1 space-y-2">
                        <label className="block text-xs md:text-sm ml-1 text-white">
                            Estado <span className="text-primary font-bold">*</span>
                        </label>
                        <div className="relative w-full">
                            <CheckCircle2Icon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400 size-4" />
                            <select
                                value={form.status}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        status: e.target.value as TaskFormState["status"],
                                    })
                                }
                                className="w-full px-11 py-2 bg-input border border-border rounded-lg text-white placeholder:text-neutral-400 hover:border-primary duration-200 focus:outline-none focus:border-primary text-sm"
                            >
                                <option value="" disabled className="bg-neutral-900 text-neutral-500">
                                    Selecciona un tono
                                </option>
                                <option value="pending" className="bg-neutral-900 text-white py-2 hover:bg-primary/20">
                                    Pendiente
                                </option>
                                <option value="in_progress" className="bg-neutral-900 text-white py-2 hover:bg-primary/20">
                                    En progreso
                                </option>
                                <option value="done" className="bg-neutral-900 text-white py-2 hover:bg-primary/20">
                                    Completada
                                </option>
                            </select>
                        </div>
                    </div>
                    <div className="w-full col-span-2 space-y-2">
                        <label className="block text-xs md:text-sm ml-1 text-white">
                            Descripción <span className="text-primary font-bold">*</span>
                        </label>
                        <div className="relative w-full">
                            <MessageSquareMoreIcon className="absolute left-4 top-1/5 transform -translate-y-1/2 text-neutral-400 size-4" />
                            <textarea
                                placeholder="Describe brevemente tu tarea."
                                value={form.description}
                                onChange={(e) =>
                                    setForm({ ...form, description: e.target.value })
                                }
                                className="w-full px-11 py-2 bg-input border border-border rounded-lg text-white placeholder:text-neutral-400 hover:border-primary duration-200 focus:outline-none focus:border-primary text-sm transition-colors resize-none h-20 md:h-24"></textarea>
                        </div>
                    </div>
                </article>

                {!isFormValid && (
                    <p className="flex items-center justify-center gap-1 text-xs text-red-500 italic font-bold">
                        <AlertCircleIcon className="size-4" />
                        Por favor, completa todos los campos obligatorios antes de guardar.
                    </p>
                )}

                <div className="flex items-center justify-between gap-3">
                    <button
                        onClick={() => onClose()}
                        className="flex items-center gap-2 text-white bg-black hover:bg-neutral-800 transition duration-200 px-5 py-2 rounded-lg font-semibold text-xs xl:text-sm justify-center border border-neutral-800 cursor-pointer"
                    >
                        <XIcon className="size-4 md:size-5" />
                        Cancelar
                    </button>

                    <button
                        onClick={() => handleSave()}
                        disabled={!isFormValid}
                        className={`flex items-center gap-2 text-white bg-primary hover:bg-primary/40 transition duration-200 px-5 py-2 rounded-lg font-semibold text-xs xl:text-sm justify-center ${!isFormValid ? "opacity-70 cursor-not-allowed" : "cursor-pointer"}`}
                    >
                        {task ? "Editar Tarea" : "Crear Tarea"}
                        <SaveIcon className="size-4 md:size-5" />
                    </button>
                </div>
            </article>
        </section>
    );
}
