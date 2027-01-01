import PageHeader from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";

function ChartsSkeleton() {
    return (
        <>
            <PageHeader title="Gráficos">
                <Skeleton className="h-11 w-56" />
            </PageHeader>
            <div role="status">
                <span className="sr-only">Carregando gráficos…</span>
                <div className="mb-5 grid gap-5 min-[540px]:grid-cols-2">
                    <Skeleton className="h-40 rounded-2xl" />
                    <Skeleton className="h-40 rounded-2xl" />
                </div>
                <Skeleton className="mb-4 h-6 w-44" />
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {[1, 2, 3, 4].map(item => <Skeleton key={item} className="h-36 rounded-2xl" />)}
                </div>
                <div className="mt-9 mb-5 flex items-center justify-between">
                    <Skeleton className="h-7 w-40" />
                    <Skeleton className="h-11 w-36" />
                </div>
                <Skeleton className="h-80 rounded-2xl" />
            </div>
        </>
    );
}

export default ChartsSkeleton;
