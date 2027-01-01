import { useLogout } from "@/hooks/useLogout"
import { LogOut } from "lucide-react";
import { DropdownMenuItem } from "../ui/dropdown-menu";

function LogoutButton() {
    const { mutate, isPending } = useLogout();

    function handleClick() {
        mutate()
    }

    return (
        <DropdownMenuItem variant="destructive" onClick={handleClick}>
            <LogOut data-icon="inline-start" /> {isPending ? "Carregando..." : "Sair"} 
        </DropdownMenuItem>
    )
}

export default LogoutButton
