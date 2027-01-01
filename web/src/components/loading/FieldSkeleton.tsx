import { Skeleton } from "@/components/ui/skeleton";

function FieldSkeleton() {
    return (
        <div role="status">
            <span className="sr-only">Carregando opções…</span>
            <Skeleton className="h-[42px] w-full rounded-[10px]" />
        </div>
    );
}

export default FieldSkeleton;
