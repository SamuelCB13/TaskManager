import {
    CheckCircle2Icon,
    CircleDashedIcon,
    Clock4Icon,
    ListFilterIcon,
} from "lucide-react";

interface TasksStatsProps {
    total: number;
    pending: number;
    inProgress: number;
    completed: number;
}

export default function TasksStats({
    total,
    pending,
    inProgress,
    completed,
}: TasksStatsProps) {
    const stats = [
        {
            id: 1,
            label: "Total",
            value: total,
            icon: ListFilterIcon,
            color: "text-blue-500",
            bg: "bg-blue-500/10",
        },
        {
            id: 2,
            label: "Pendientes",
            value: pending,
            icon: CircleDashedIcon,
            color: "text-red-500",
            bg: "bg-red-500/10",
        },
        {
            id: 3,
            label: "En progreso",
            value: inProgress,
            icon: Clock4Icon,
            color: "text-white",
            bg: "bg-white/10",
        },
        {
            id: 4,
            label: "Completadas",
            value: completed,
            icon: CheckCircle2Icon,
            color: "text-green-500",
            bg: "bg-green-500/10",
        },
    ];

    return (
        <article className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((stat) => (
                <div
                    key={stat.id}
                    className="flex items-center max-sm:justify-center border gap-4 border-border bg-card rounded-xl p-4"
                >
                    <section
                        className={`hidden sm:flex items-center justify-center ${stat.bg} p-3 rounded-xl`}
                    >
                        <stat.icon className={`${stat.color} size-4 md:size-5`} />
                    </section>

                    <section className="flex flex-col max-sm:items-center max-sm:gap-3">
                        <p className={`${stat.color} font-bold text-xl md:text-2xl`}>
                            {stat.value}
                        </p>
                        <p className="text-neutral-400 text-xs md:text-sm">
                            {stat.label}
                        </p>
                    </section>
                </div>
            ))}
        </article>
    );
}
