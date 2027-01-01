import { Skeleton } from "@/components/ui/skeleton";

function LoadingScreen() {
    return (
        <div role="status" className="flex min-h-svh">
            <span className="sr-only">Carregando a sessão…</span>
            <div className="hidden w-60 shrink-0 space-y-5 border-r bg-sidebar p-6 md:block">
                <Skeleton className="mb-10 h-10 w-36" />
                {Array.from({ length: 6 }, (_, index) => (
                    <Skeleton key={index} className="h-10 w-full" />
                ))}
            </div>
            <div className="min-w-0 flex-1">
                <div className="flex h-[84px] items-center border-b px-6">
                    <Skeleton className="h-5 w-36" />
                </div>
                <div className="mx-auto max-w-[1510px] px-[clamp(18px,3.5vw,64px)] pt-6 pb-15 sm:pt-9 space-y-6">
                    <Skeleton className="h-10 w-40" />
                    <Skeleton className="h-64 w-full rounded-2xl" />
                </div>
            </div>
        </div>
    );
}

export default LoadingScreen;
