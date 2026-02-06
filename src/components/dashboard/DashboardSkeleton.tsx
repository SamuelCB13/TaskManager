import { TaskSkeleton } from "@/components/task/TaskSkeleton";

export function DashboardSkeleton() {
    return (
        <section className="flex flex-col p-4 sm:p-5 md:p-8 space-y-6 sm:space-y-8 animate-pulse">
            {/* Stats */}
            <article className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div
                        key={i}
                        className="flex items-center gap-3 sm:gap-4 border border-border bg-card rounded-xl p-4"
                    >
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-neutral-700/50 rounded-xl shrink-0" />
                        <div className="flex flex-col gap-2 min-w-0">
                            <div className="h-5 sm:h-6 w-12 sm:w-14 bg-neutral-700/50 rounded" />
                            <div className="h-3 sm:h-3.5 w-16 sm:w-20 bg-neutral-700/40 rounded" />
                        </div>
                    </div>
                ))}
            </article>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row xl:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 lg:gap-5">
                <div className="h-10 w-full sm:w-64 bg-neutral-700/40 rounded-lg" />
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
                    <div className="h-10 w-full sm:w-48 lg:w-56 bg-neutral-700/40 rounded-lg" />
                    <div className="h-10 w-full sm:w-32 lg:w-36 bg-neutral-700/40 rounded-lg" />
                </div>
            </div>

            {/* Tasks */}
            <article className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                    <TaskSkeleton key={i} />
                ))}
            </article>
        </section>
    );
}
