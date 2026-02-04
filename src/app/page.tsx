"use client";

import { useEffect, useState } from "react";
import { PlusIcon, SearchIcon } from "lucide-react";
import { toast } from "@pheralb/toast";

import { TasksHeader } from "@/components/dashboard/TasksHeader";
import TasksStats from "@/components/dashboard/TasksStats";
import TasksButtons from "@/components/dashboard/TasksButtons";
import { TaskModal } from "@/components/modal/TaskModal";
import { TaskCard } from "@/components/task/TaskCard";
import { ConfirmDeleteModal } from "@/components/modal/ConfirmDeleteModal";
import { useTasks } from "@/hooks/useTasks";

export default function HomePage() {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState<
        "all" | "pending" | "in_progress" | "done"
    >("all");

    const {
        tasks,
        selectedTask,
        isModalOpen,
        createTask,
        editTask,
        saveTask,
        closeModal,
        isDeleteModalOpen,
        requestDeleteTask,
        confirmDeleteTask,
        cancelDelete,
    } = useTasks();

    useEffect(() => {
        toast.default({
            text: "¡Bienvenidx Samuel! ✨",
            description: "Explora y organiza tus tareas de manera eficiente.",
            icon: "🎉",
        });
    }, []);

    const filteredTasks = tasks.filter((task) => {
        const matchesStatus =
            statusFilter === "all" || task.status === statusFilter;

        const matchesSearch =
            task.title.toLowerCase().includes(search.toLowerCase()) ||
            task.description.toLowerCase().includes(search.toLowerCase());

        return matchesStatus && matchesSearch;
    });

    const totalTasks = tasks.length;
    const pendingTasks = tasks.filter((t) => t.status === "pending").length;
    const inProgressTasks = tasks.filter(
        (t) => t.status === "in_progress"
    ).length;
    const completedTasks = tasks.filter((t) => t.status === "done").length;

    return (
        <section className="flex flex-col p-5 md:p-8 space-y-8 mx-auto max-w-7xl">
            <TasksHeader />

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
                        onClick={createTask}
                        className="flex items-center gap-2 bg-primary text-white px-5 py-2 rounded-lg text-sm"
                    >
                        <PlusIcon className="size-4" />
                        Nueva Tarea
                    </button>
                </div>
            </article>

            <article className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredTasks.length === 0 ? (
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
                            onEdit={editTask}
                            onDelete={requestDeleteTask}
                        />
                    ))
                )}
            </article>

            <TaskModal
                open={isModalOpen}
                task={selectedTask}
                onSave={saveTask}
                onClose={closeModal}
            />

            <ConfirmDeleteModal
                open={isDeleteModalOpen}
                onCancel={cancelDelete}
                onConfirm={confirmDeleteTask}
            />
        </section>
    );
}
