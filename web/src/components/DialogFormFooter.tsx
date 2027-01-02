import type { ReactNode } from "react";
import { Trash, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogFooter } from "@/components/ui/dialog";

function DialogFormFooter({ children, onClear, disabled = false }: {
    children: ReactNode;
    onClear?: () => void;
    disabled?: boolean;
}) {
    return (
        <DialogFooter className="flex-col sm:flex-row sm:justify-between">
            {onClear && <Button type="button" variant="outline" className="w-full sm:w-auto" disabled={disabled} onClick={onClear}>
                Limpar <Trash />
            </Button>}
            <div className="flex w-full flex-col gap-2 sm:ml-auto sm:w-auto sm:flex-row sm:justify-end">
                <DialogClose render={<Button type="button" variant="outline" disabled={disabled} />}>
                    Cancelar <X />
                </DialogClose>
                {children}
            </div>
        </DialogFooter>
    );
}

export default DialogFormFooter;
