import LogoutButton from "@/components/LogoutButton";
import { useUser } from "@/hooks/UseUser";

function Dashboard() {
    const { data: user, isPending } = useUser();

    if (isPending) return <p>Carregando...</p>;

    return (
        <>
            <h1>Olá, {user?.name}</h1>
            <LogoutButton />
        </>
    )
}

export default Dashboard