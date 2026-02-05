"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Task } from "@/components/modal/interfaces";
import { toast } from "@pheralb/toast";
import api from "@/lib/api";

export function useTasks() {
    const router = useRouter();

    const [tasks, setTasks] = useState<Task[]>([]);
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [taskToDelete, setTaskToDelete] = useState<number | null>(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);

    // 🔐 Auth + cargar tareas
    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            router.push("/login");
            return;
        }

        api.get("/tasks")
            .then((res) => {
                setTasks(res.data);
            })
            .catch((error) => {
                if (error.response?.status === 401) {
                    localStorage.removeItem("token");
                    router.push("/login");
                }
            });
    }, [router]);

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
    const saveTask = async (task: Task) => {
        // 👉 cerrar modal de una
        setIsModalOpen(false);
        setSaving(true);

        try {
            if (task.id) {
                // ✏️ Editar
                const res = await api.put(`/tasks/${task.id}`, {
                    title: task.title,
                    description: task.description,
                    status: task.status,
                });

                setTasks((prev) =>
                    prev.map((t) =>
                        t.id === res.data.id ? { ...t, ...res.data } : t
                    )
                );

                toast.success({ text: "Tarea actualizada con éxito." });
            } else {
                // ➕ Crear
                const res = await api.post("/tasks", {
                    title: task.title,
                    description: task.description,
                    status: task.status,
                });

                setTasks((prev) => [res.data, ...prev]);

                toast.success({ text: "Tarea creada con éxito." });
            }
        } catch (error) {
            console.warn("Error saving task:", error);
            toast.error({ text: "Error al guardar la tarea." });
        } finally {
            setSaving(false);
        }
    };

    // Abrir confirmación de borrado
    const requestDeleteTask = (id: number) => {
        setTaskToDelete(id);
        setIsDeleteModalOpen(true);
    };

    // Confirmar borrado
    const confirmDeleteTask = async () => {
        if (taskToDelete === null) return;

        setDeleting(true);

        try {
            await api.delete(`/tasks/${taskToDelete}`);
            setTasks((prev) => prev.filter((t) => t.id !== taskToDelete));

            toast.success({
                text: "Tarea eliminada con éxito.",
            });
        } catch {
            toast.error({
                text: "No se pudo eliminar la tarea.",
            });
        } finally {
            setTaskToDelete(null);
            setIsDeleteModalOpen(false);
            setDeleting(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const res = await api.get("/tasks");
            setTasks(res.data);
        } catch (error) {
            console.error("Error loading tasks", error);
        } finally {
            setLoading(false);
        }
    };

    return {
        tasks,
        loading,
        saving,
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
        deleting,
    };
}
