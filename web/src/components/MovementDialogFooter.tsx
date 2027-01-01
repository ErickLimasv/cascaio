import { Button } from "@/components/ui/button";
import { DialogClose, DialogFooter } from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { Plus, Save, Trash, X } from "lucide-react";

type MovementDialogFooterProps = {
    isEditing: boolean;
    isPending: boolean;
    submitDisabled?: boolean;
    onClear: () => void;
};

function MovementDialogFooter({ isEditing, isPending, submitDisabled, onClear }: MovementDialogFooterProps) {
    return (
        <DialogFooter className="flex-row flex-wrap justify-between sm:justify-between">
            {!isEditing && (
                <Button type="button" variant="outline" disabled={isPending} onClick={onClear}>
                    Limpar <Trash />
                </Button>
            )}
            <div className="ml-auto flex flex-wrap justify-end gap-2">
                <DialogClose render={<Button type="button" variant="outline" disabled={isPending} />}>
                    Cancelar <X />
                </DialogClose>
                <Button type="submit" disabled={isPending || submitDisabled}>
                    {isPending ? <><Spinner /> Salvando...</> : isEditing ? <>Salvar <Save /></> : <>Incluir <Plus /></>}
                </Button>
            </div>
        </DialogFooter>
    );
}

export default MovementDialogFooter;
