import { Skeleton } from "@/components/ui/skeleton";

function ChartsSkeleton() {
    return (
        <>
            <div className="page-title">
                <h1>Gráficos</h1>
                <Skeleton className="h-11 w-56" />
            </div>
            <div role="status">
                <span className="sr-only">Carregando gráficos…</span>
                <Skeleton className="mb-4 h-5 w-64 max-w-full" />
                <div className="metrics comparisons">
                    <Skeleton className="h-40 rounded-2xl" />
                    <Skeleton className="h-40 rounded-2xl" />
                </div>
                <div className="analysis-grid">
                    <Skeleton className="h-72 rounded-2xl" />
                    <Skeleton className="h-72 rounded-2xl" />
                </div>
            </div>
        </>
    );
}

export default ChartsSkeleton;
