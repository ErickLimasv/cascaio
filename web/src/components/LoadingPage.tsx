import { Skeleton } from "./ui/skeleton"

function LoadingPage() {
    return (
        <div className="h-100">
            <Skeleton className="h-20 mb-3" />
            <Skeleton className="w-full h-full" />
        </div>
    )
}

export default LoadingPage