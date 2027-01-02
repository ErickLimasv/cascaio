import avatar from "@/assets/avatar.svg";
import { ChevronsUpDown, Banknote, LogOut, UserPen } from "lucide-react";
import { useState, type ReactNode } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuGroup, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Spinner } from "@/components/ui/spinner";
import { useLogout } from "@/hooks/useLogout";
import { toast } from "@/lib/toast";

export function NavUser({ user }: { user: { name: string, email: string } }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [loading, setLoading] = useState<"name" | "salary" | null>(null);
    const [dialog, setDialog] = useState<ReactNode>(null);
    const { mutate: logout, isPending: signingOut } = useLogout();
    const busy = loading !== null || signingOut;

    async function openEditor(field: "name" | "salary") {
        if (busy) return;
        setLoading(field);
        const onClose = () => setDialog(null);
        try {
            if (field === "name") {
                const { default: ChangeNameDialog } = await import("./auth/ChangeNameDialog");
                setDialog(<ChangeNameDialog name={user.name} onClose={onClose} />);
            } else {
                const { default: SalaryDialog } = await import("./auth/SalaryDialog");
                setDialog(<SalaryDialog onClose={onClose} />);
            }
            setMenuOpen(false);
        } catch {
            toast.add({ type: "error", description: "Não foi possível carregar o formulário. Tente novamente." });
        } finally {
            setLoading(null);
        }
    }

    const firstName = user.name.trim().split(/\s+/)[0];

    return (
        <>
            <DropdownMenu open={menuOpen} onOpenChange={(open) => { if (!busy) setMenuOpen(open); }}>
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
                    <DropdownMenuItem
                        className="capitalize"
                        closeOnClick={false}
                        disabled={busy}
                        aria-busy={loading === "name"}
                        onClick={() => openEditor("name")}
                    >
                        {loading === "name" ? <><Spinner aria-hidden="true" /> Carregando…</> : <><UserPen /> Mudar nome</>}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        className="capitalize"
                        closeOnClick={false}
                        disabled={busy}
                        aria-busy={loading === "salary"}
                        onClick={() => openEditor("salary")}
                    >
                        {loading === "salary" ? <><Spinner aria-hidden="true" /> Carregando…</> : <><Banknote /> Salário líquido</>}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                        variant="destructive"
                        closeOnClick={false}
                        disabled={busy}
                        aria-busy={signingOut}
                        onClick={() => logout()}
                    >
                        {signingOut ? <><Spinner aria-hidden="true" /> Saindo…</> : <><LogOut /> Sair</>}
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            {dialog}
        </>
    );
}
