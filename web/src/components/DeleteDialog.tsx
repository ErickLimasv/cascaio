import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { Trash } from "lucide-react";

function DeleteDialog({ title, description, isPending, onClose, onConfirm }: {
    title: string;
    description: string;
    isPending: boolean;
    onClose: () => void;
    onConfirm: () => void;
}) {
    return (
        <Dialog open onOpenChange={(open) => { if (!open && !isPending) onClose(); }}>
            <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto" showCloseButton={!isPending}>
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    <DialogDescription className="wrap-anywhere">{description}</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <DialogClose render={<Button variant="outline" disabled={isPending} />}>
                        Cancelar
                    </DialogClose>
                    <Button variant="destructive" disabled={isPending} onClick={onConfirm}>
                        {isPending ? <><Spinner /> Excluindo...</> : <>Excluir <Trash /></>}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default DeleteDialog;
