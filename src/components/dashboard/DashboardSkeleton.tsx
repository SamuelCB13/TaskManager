import { TaskSkeleton } from "@/components/task/TaskSkeleton";

export function DashboardSkeleton() {
    return (
        <section className="flex flex-col p-5 md:p-8 space-y-8 animate-pulse">
            {/* Stats */}
            <article className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div
                        key={i}
                        className="flex items-center gap-4 border border-border bg-card rounded-xl p-4"
                    >
                        <div className="hidden sm:block w-10 h-10 bg-neutral-700/50 rounded-xl" />
                        <div className="flex flex-col gap-2">
                            <div className="h-6 w-12 bg-neutral-700/50 rounded" />
                            <div className="h-3 w-20 bg-neutral-700/40 rounded" />
                        </div>
                    </div>
                ))}
            </article>

            {/* Filters */}
            <div className="flex flex-col xl:flex-row items-center justify-between gap-5">
                <div className="h-10 w-64 bg-neutral-700/40 rounded-lg" />
                <div className="flex gap-4">
                    <div className="h-10 w-56 bg-neutral-700/40 rounded-lg" />
                    <div className="h-10 w-36 bg-neutral-700/40 rounded-lg" />
                </div>
            </div>

            {/* Tasks */}
            <article className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                    <TaskSkeleton key={i} />
                ))}
            </article>
        </section>
    );
}
