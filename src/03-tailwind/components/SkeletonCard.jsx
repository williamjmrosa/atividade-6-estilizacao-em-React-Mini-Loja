export default function SkeletonCard() {
    return (
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden">
            <div className="aspect-square bg-slate-200 dark:bg-slate-700 animate-pulse"></div>
            <div className="p-6">
                <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-3/4 animate-pulse mb-4"></div>
                <div className="space-y-2">
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded animate-pulse"></div>
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-5/6 animate-pulse"></div>
                </div>
                <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-1/3 animate-pulse mt-6"></div>
                <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded w-full animate-pulse mt-6"></div>
            </div>
        </div>
    );
}