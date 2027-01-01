import { Skeleton } from "@/components/ui/skeleton";

function LedgerSkeleton({ title }: { title: string }) {
    return (
        <>
            <div className="page-title">
                <h1>{title}</h1>
                <Skeleton className="h-[43px] w-32 rounded-xl" />
            </div>
            <div role="status" className="surface ledger">
                <span className="sr-only">Carregando registros…</span>
                <div className="ledger-tools">
                    <Skeleton className="h-10 w-2/3 max-w-[340px] rounded-[10px]" />
                    <Skeleton className="h-4 w-14" />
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
