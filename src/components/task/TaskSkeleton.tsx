export function TaskSkeleton() {
    return (
        <div className="bg-card border border-border rounded-xl p-5 space-y-4 animate-pulse">
            <div className="h-4 bg-neutral-700 rounded w-3/4" />
            <div className="h-3 bg-neutral-700 rounded w-full" />
            <div className="h-3 bg-neutral-700 rounded w-5/6" />

            <div className="flex justify-between items-center pt-3">
                <div className="h-6 w-20 bg-neutral-700 rounded-full" />
                <div className="flex gap-2">
                    <div className="h-8 w-8 bg-neutral-700 rounded-full" />
                    <div className="h-8 w-8 bg-neutral-700 rounded-full" />
                </div>
            </div>
        </div>
    );
}
