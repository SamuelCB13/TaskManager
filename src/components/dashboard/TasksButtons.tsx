const buttons = [
    { id: 1, label: "Todas", status: "all", color: "light-blue", bg: "dark-blue", borderHover: "blue-950" },
    { id: 2, label: "Pendientes", status: "pending", color: "light-red", bg: "dark-red", borderHover: "red-950" },
    { id: 3, label: "En progreso", status: "in_progress", color: "white", bg: "zinc-950", borderHover: "zinc-700" },
    { id: 4, label: "Completadas", status: "done", color: "light-green", bg: "dark-green", borderHover: "green-900" },
];

const bgClasses: Record<string, string> = {
    "dark-blue": "bg-dark-blue hover:bg-blue-950 border border-blue-950",
    "dark-red": "bg-dark-red hover:bg-red-950 border border-red-950",
    "zinc-950": "bg-zinc-950 hover:bg-zinc-700 border border-zinc-700",
    "dark-green": "bg-dark-green hover:bg-green-900 border border-green-900",
};

const textClasses: Record<string, string> = {
    "light-blue": "text-light-blue",
    "light-red": "text-light-red",
    "white": "text-white",
    "light-green": "text-light-green",
};

interface TasksButtonsProps {
    onFilterChange: (status: "all" | "pending" | "in_progress" | "done") => void;
}

export default function TasksButtons({ onFilterChange }: TasksButtonsProps) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {buttons.map((button) => (
                <button
                    onClick={() => onFilterChange(button.status as "all" | "pending" | "in_progress" | "done")}
                    key={button.id}
                    className={`flex items-center justify-center gap-2 py-2 px-5 rounded-lg transition-colors duration-200 cursor-pointer text-xs md:text-sm ${bgClasses[button.bg]} ${textClasses[button.color]}`}
                >
                    <p>{button.label}</p>
                </button>
            ))}
        </div>
    )
}
