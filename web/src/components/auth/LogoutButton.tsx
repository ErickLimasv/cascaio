import { useLogout } from "@/hooks/useLogout"
import { LogOut } from "lucide-react";
import { DropdownMenuItem } from "../ui/dropdown-menu";

function LogoutButton() {
    const { mutate, isPending } = useLogout();

    function handleClick() {
        mutate()
    }

    return (
        <DropdownMenuItem className="cursor-pointer bg-destructive/65 focus:bg-destructive/50" onClick={handleClick}>
            <LogOut data-icon="inline-start" /> {isPending ? "Carregando..." : "Logout"} 
        </DropdownMenuItem>
    )
}

export default LogoutButton