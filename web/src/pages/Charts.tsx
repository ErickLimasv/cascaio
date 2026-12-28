import { useExpenses } from "@/hooks/useExpenses"
import LoadingPage from "@/components/LoadingPage";

function Charts() {
    const { data: expenses, isPending } = useExpenses();

    if (isPending || !expenses) return <LoadingPage />;

    return (
        <>
        </>
    )
}

export default Charts