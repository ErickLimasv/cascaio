import avatar from "@/assets/avatar.svg";
import { ChevronsUpDown, Banknote, KeyRound, UserPen } from "lucide-react";
import { useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuGroup, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import SalaryDialog from "./auth/SalaryDialog";
import ChangeNameDialog from "./auth/ChangeNameDialog";
import LogoutButton from "./auth/LogoutButton";

export function NavUser({ user }: { user: { name: string, email: string } }) {
    const [editingName, setEditingName] = useState(false);
    const [editingSalary, setEditingSalary] = useState(false);
    const firstName = user.name.trim().split(/\s+/)[0];

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger className="flex w-full items-center gap-3 rounded-xl p-2.5 text-sm hover:bg-muted aria-expanded:bg-muted [&_img]:shrink-0 [&_img]:rounded-full [&_svg]:shrink-0 [&_svg]:text-muted-foreground" aria-label={`Conta de ${user.name}`}>
                    <img src={avatar} alt="" width="36" height="36" />
                    <strong className="min-w-0 flex-1 truncate text-left capitalize">{firstName}</strong>
                    <ChevronsUpDown size={15} />
                </DropdownMenuTrigger>
                <DropdownMenuContent side="top" align="start" sideOffset={10} className="w-[min(17rem,var(--available-width))]">
                    <DropdownMenuGroup>
                        <DropdownMenuLabel className="flex items-center gap-3 px-3 py-2 whitespace-normal [overflow-wrap:anywhere]">
                            <img src={avatar} alt="" width="36" height="36" className="shrink-0 rounded-full" />
                            <span className="min-w-0">
                                <strong className="block text-sm capitalize text-foreground">{user.name}</strong>
                                <span className="block">{user.email}</span>
                            </span>
                        </DropdownMenuLabel>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setEditingName(true)}>
                        <UserPen /> Mudar nome
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setEditingSalary(true)}>
                        <Banknote /> Salário líquido
                    </DropdownMenuItem>
                    <DropdownMenuItem disabled>
                        <KeyRound /> Redefinir senha
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <LogoutButton />
                </DropdownMenuContent>
            </DropdownMenu>
            {editingSalary && <SalaryDialog onClose={() => setEditingSalary(false)} />}
            {editingName && <ChangeNameDialog name={user.name} onClose={() => setEditingName(false)} />}
        </>
    );
}
