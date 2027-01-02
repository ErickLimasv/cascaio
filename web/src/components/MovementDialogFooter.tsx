import { Button } from "@/components/ui/button";
import DialogFormFooter from "@/components/DialogFormFooter";
import { Spinner } from "@/components/ui/spinner";
import { Plus, Save } from "lucide-react";

type MovementDialogFooterProps = {
    isEditing: boolean;
    isPending: boolean;
    submitDisabled?: boolean;
    onClear: () => void;
};

function MovementDialogFooter({ isEditing, isPending, submitDisabled, onClear }: MovementDialogFooterProps) {
    return (
        <DialogFormFooter onClear={isEditing ? undefined : onClear} disabled={isPending}>
                <Button type="submit" disabled={isPending || submitDisabled}>
                    {isPending ? <><Spinner /> Salvando...</> : isEditing ? <>Salvar <Save /></> : <>Incluir <Plus /></>}
                </Button>
        </DialogFormFooter>
    );
}

export default MovementDialogFooter;
