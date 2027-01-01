import PageHeader from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";

function LedgerSkeleton({ title }: { title: string }) {
    return (
        <>
            <PageHeader title={title}>
                <Skeleton className="h-[43px] w-32 rounded-xl" />
            </PageHeader>
            <div role="status" className="@container min-w-0 rounded-[18px] bg-card p-4 sm:px-5.5 sm:pt-2 sm:pb-4">
                <span className="sr-only">Carregando registros…</span>
                <div className="flex items-center justify-between gap-3 pb-5 text-xs text-muted-foreground sm:pt-3 sm:text-sm">
                    <Skeleton className="h-10 w-2/3 max-w-[340px] rounded-[10px]" />
                    <Skeleton className="h-9 w-44" />
                </div>
                {Array.from({ length: 5 }, (_, index) => (
                    <div key={index} className="grid grid-cols-3 items-center gap-4 border-t px-2 py-5 sm:grid-cols-5">
                        <Skeleton className="h-4 w-5/6" />
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="hidden h-4 w-3/4 sm:block" />
                        <Skeleton className="hidden h-4 w-2/3 sm:block" />
                        <Skeleton className="ml-auto h-6 w-6" />
                    </div>
                ))}
            </div>
        </>
    );
}

export default LedgerSkeleton;
