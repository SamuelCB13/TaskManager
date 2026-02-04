import { useState } from "react";
import { Task } from "@/components/modal/interfaces";
import { toast } from "@pheralb/toast";

export function useTasks() {
    const [tasks, setTasks] = useState<Task[]>([
        {
            id: 1,
            title: "Diseñar interfaz de usuario",
            description: "Crear los mockups y prototipos de la nueva landing page",
            status: "done",
        },
    ]);

    const [selectedTask, setSelectedTask] = useState<Task | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [taskToDelete, setTaskToDelete] = useState<number | null>(null);

    // Crear
    const createTask = () => {
        setSelectedTask(null);
        setIsModalOpen(true);
    };

    // Editar
    const editTask = (task: Task) => {
        setSelectedTask(task);
        setIsModalOpen(true);
    };

    // Guardar (crear o editar)
    const saveTask = (task: Task) => {
        setTasks((prev) => {
            const exists = prev.find((t) => t.id === task.id);
            if (exists) {
                return prev.map((t) => (t.id === task.id ? task : t));
            }
            return [...prev, task];
        });

        setIsModalOpen(false);
    };

    // Abrir confirmación de borrado
    const requestDeleteTask = (id: number) => {
        setTaskToDelete(id);
        setIsDeleteModalOpen(true);
    };

    // Confirmar borrado
    const confirmDeleteTask = () => {
        if (taskToDelete === null) return;

        setTasks((prev) => prev.filter((t) => t.id !== taskToDelete));

        toast.success({
            text: "Tarea eliminada",
            description: "La tarea se eliminó correctamente.",
            icon: "🗑️",
        });

        setTaskToDelete(null);
        setIsDeleteModalOpen(false);
    };

    return {
        tasks,

        // modal crear / editar
        selectedTask,
        isModalOpen,
        createTask,
        editTask,
        saveTask,
        closeModal: () => setIsModalOpen(false),

        // borrar
        isDeleteModalOpen,
        requestDeleteTask,
        confirmDeleteTask,
        cancelDelete: () => setIsDeleteModalOpen(false),
    };
}
