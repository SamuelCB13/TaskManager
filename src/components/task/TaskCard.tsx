import { CheckCircle2Icon, CircleDashedIcon, Clock4Icon, EditIcon, Trash2Icon } from "lucide-react";
import { Task } from "@/components/modal/interfaces";
import { useAuth } from "@/context/AuthContext";

interface TaskCardProps {
    task: Task;
    onEdit: (task: Task) => void;
    onDelete: (id: number) => void;
}

const statusStyles = {
    done: {
        border: "border-l-green-900 hover:border-green-900",
        badge: "bg-dark-green text-light-green border-green-900",
        label: "Completada",
        icon: CheckCircle2Icon
    },
    pending: {
        border: "border-l-red-950 hover:border-red-950",
        badge: "bg-dark-red text-light-red border-yellow-950",
        label: "Pendiente",
        icon: CircleDashedIcon
    },
    in_progress: {
        border: "border-l-zinc-700 hover:border-zinc-700",
        badge: "bg-zinc-950 text-white border-zinc-700",
        label: "En progreso",
        icon: Clock4Icon
    },
};

export function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
    const styles = statusStyles[task.status];

    const { isAuthenticated, user } = useAuth();

    if (!isAuthenticated || !user) return null;

    const initials = user.name
        .split(" ")
        .map(n => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <div
            className={`
                space-y-5 bg-card border border-border
                border-l-2 ${styles.border}
                transition-colors duration-200
                p-5 rounded-2xl animate-fadeIn
            `}
        >
            <header
                className={`
                    inline-flex items-center gap-1
                    py-1 px-2 rounded-full text-xs border
                    ${styles.badge}
                `}
            >
                <styles.icon className="size-3" />
                <p>{styles.label}</p>
            </header>

            <div className="space-y-2">
                <h2 className="text-white text-base md:text-lg">
                    {task.title}
                </h2>
                <p className="text-neutral-500 text-xs md:text-sm">
                    {task.description}
                </p>
            </div>

            <footer className="flex items-center justify-between border-t border-border pt-5">
                <div className="bg-zinc-950 border border-zinc-700 p-2 rounded-full">
                    <p className="text-white text-xs font-medium">{initials}</p>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => onEdit(task)}
                        className="flex items-center gap-2 py-2 px-4 rounded-lg bg-zinc-950 hover:bg-zinc-700 transition-colors duration-200 border border-zinc-700 text-white text-xs cursor-pointer"
                    >
                        <EditIcon className="size-4" />
                        Editar Tarea
                    </button>

                    <button
                        onClick={() => task.id !== undefined && onDelete(task.id)}
                        className="py-2 px-4 rounded-lg bg-dark-red hover:bg-red-950 transition-colors duration-200 border border-red-950 text-light-red cursor-pointer"
                    >
                        <Trash2Icon className="size-4" />
                    </button>
                </div>
            </footer>
        </div>
    );
}
