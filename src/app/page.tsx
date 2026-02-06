"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { PlusIcon, SearchIcon } from "lucide-react";
import { TasksHeader } from "@/components/dashboard/TasksHeader";
import TasksStats from "@/components/dashboard/TasksStats";
import TasksButtons from "@/components/dashboard/TasksButtons";
import { TaskModal } from "@/components/modal/TaskModal";
import { TaskCard } from "@/components/task/TaskCard";
import { ConfirmDeleteModal } from "@/components/modal/ConfirmDeleteModal";
import { TaskSkeleton } from "@/components/task/TaskSkeleton";
import { DashboardSkeleton } from "@/components/dashboard/DashboardSkeleton";
import { Task } from "@/components/modal/interfaces";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    selectTask,
} from "@/store/slices/tasksSlice";

export default function HomePage() {
    const dispatch = useAppDispatch();

    const {
        items: tasks,
        loading,
        saving,
        deleting,
        selectedTask,
    } = useAppSelector((state) => state.tasks);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState<
        "all" | "pending" | "in_progress" | "done"
    >("all");

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [taskToDelete, setTaskToDelete] = useState<number | null>(null);

    useEffect(() => {
        dispatch(fetchTasks());
    }, [dispatch]);

    useEffect(() => {
        if (!deleting && isDeleteModalOpen && taskToDelete === null) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setIsDeleteModalOpen(false);
        }
    }, [deleting, isDeleteModalOpen, taskToDelete]);

    const handleCreate = () => {
        dispatch(selectTask(null));
        setIsModalOpen(true);
    };

    const handleEdit = useCallback((task: Task) => {
        dispatch(selectTask(task));
        setIsModalOpen(true);
    }, [dispatch]);

    const handleSave = (task: Task) => {
        setIsModalOpen(false);
        if (task.id) dispatch(updateTask(task));
        else dispatch(createTask(task));
    };

    const requestDeleteTask = useCallback((id: number) => {
        setTaskToDelete(id);
        setIsDeleteModalOpen(true);
    }, []);

    const confirmDeleteTask = async () => {
        if (taskToDelete === null) return;

        try {
            await dispatch(deleteTask(taskToDelete)).unwrap();
            setTaskToDelete(null); // 👈 ahora sí
        } catch (error) {
            // si falla, NO cerramos el modal
            console.error("Error deleting task", error);
        }
    };

    const filteredTasks = useMemo(() => {
        return tasks.filter((task) => {
            const matchesStatus =
                statusFilter === "all" || task.status === statusFilter;
            const matchesSearch =
                task.title.toLowerCase().includes(search.toLowerCase()) ||
                task.description.toLowerCase().includes(search.toLowerCase());
            return matchesStatus && matchesSearch;
        });
    }, [tasks, search, statusFilter]);

    const totalTasks = tasks.length;
    const pendingTasks = tasks.filter((t) => t.status === "pending").length;
    const inProgressTasks = tasks.filter((t) => t.status === "in_progress").length;
    const completedTasks = tasks.filter((t) => t.status === "done").length;

    return (
        <section className="flex flex-col p-5 md:p-8 space-y-8 mx-auto max-w-7xl">
            <TasksHeader />

            {loading ? (
                <DashboardSkeleton />
            ) : (
                <>
                    <TasksStats
                        total={totalTasks}
                        pending={pendingTasks}
                        inProgress={inProgressTasks}
                        completed={completedTasks}
                    />

                    <article className="flex flex-col xl:flex-row items-center justify-between gap-5">
                        <TasksButtons onFilterChange={setStatusFilter} />

                        <div className="flex flex-col md:flex-row items-center gap-5">
                            <div className="relative w-full md:w-auto">
                                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 size-4" />
                                <input
                                    type="text"
                                    placeholder="Buscar tareas..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full px-11 py-2 bg-input border border-border rounded-lg text-white placeholder:text-neutral-400 hover:border-primary duration-200 focus:outline-none focus:border-primary text-sm"
                                />
                            </div>

                            <button
                                onClick={handleCreate}
                                className="flex items-center gap-2 bg-primary hover:bg-primary/50 text-white px-5 py-2 rounded-lg font-medium text-sm transition-colors duration-200 cursor-pointer"
                            >
                                <PlusIcon className="size-4" />
                                Nueva Tarea
                            </button>
                        </div>
                    </article>

                    <article className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {saving ? (
                            Array.from({ length: 6 }).map((_, i) => (
                                <TaskSkeleton key={i} />
                            ))
                        ) : filteredTasks.length === 0 ? (
                            <p className="col-span-full text-center text-neutral-400 text-sm">
                                {tasks.length === 0
                                    ? "No hay tareas aún. Crea la primera ✨"
                                    : "No hay tareas que coincidan con el filtro 🔍"}
                            </p>
                        ) : (
                            filteredTasks.map((task) => (
                                <TaskCard
                                    key={task.id}
                                    task={task}
                                    onEdit={handleEdit}
                                    onDelete={requestDeleteTask}
                                />
                            ))
                        )}
                    </article>
                </>
            )}

            <TaskModal
                open={isModalOpen}
                task={selectedTask}
                onSave={handleSave}
                onClose={() => setIsModalOpen(false)}
            />

            <ConfirmDeleteModal
                open={isDeleteModalOpen}
                deleting={deleting}
                onCancel={() => setIsDeleteModalOpen(false)}
                onConfirm={confirmDeleteTask}
            />
        </section>
    );
}
