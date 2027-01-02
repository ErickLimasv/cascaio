import { Skeleton } from "@/components/ui/skeleton";

function NotFoundSkeleton() {
    return (
        <main className="grid min-h-svh place-items-center p-6">
            <div role="status" className="flex w-full max-w-sm flex-col items-center">
                <span className="sr-only">Carregando página…</span>
                <Skeleton className="h-24 w-52 rounded-2xl sm:h-32 sm:w-72" />
                <Skeleton className="mt-6 h-8 w-4/5" />
                <Skeleton className="mt-3 h-5 w-full" />
                <Skeleton className="mt-2 h-5 w-1/3" />
                <Skeleton className="mt-7 h-11 w-44 rounded-xl" />
            </div>
        </main>
    );
}

export default NotFoundSkeleton;
