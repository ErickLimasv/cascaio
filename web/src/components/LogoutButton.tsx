import { useLogout } from "@/hooks/UseLogout"
import { Button } from "./ui/button"

function LogoutButton() {
    const { mutate, isPending } = useLogout();

    function handleClick() {
        mutate()
    }

    return (
        <Button onClick={handleClick} type="button">
            {isPending ? "Carregando..." : "Logout"}
        </Button>
    )
}

export default LogoutButton