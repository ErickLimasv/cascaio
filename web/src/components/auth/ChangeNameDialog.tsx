import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useUpdateName } from "@/hooks/useUpdateName";
import { profileNameSchema } from "@/lib/schemas/profileNameSchema";

function ChangeNameDialog({ name, onClose }: { name: string; onClose: () => void }) {
    const [value, setValue] = useState(name);
    const [error, setError] = useState("");
    const { mutate, isPending } = useUpdateName();

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (isPending) return;

        const result = profileNameSchema.safeParse(value);
        if (!result.success) {
            setError(result.error.issues[0].message);
            return;
        }
        mutate(result.data, { onSuccess: onClose });
    }

    return (
        <Dialog open onOpenChange={open => { if (!open && !isPending) onClose(); }}>
            <DialogContent showCloseButton={!isPending}>
                <DialogHeader>
                    <DialogTitle>Mudar nome</DialogTitle>
                </DialogHeader>
                <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                    <Field>
                        <FieldLabel htmlFor="profile-name">Nome</FieldLabel>
                        <Input id="profile-name" value={value} autoComplete="name" required
                            disabled={isPending} aria-invalid={!!error} aria-describedby={error ? "profile-name-error" : undefined}
                            onChange={event => { setValue(event.target.value); setError(""); }}
                        />
                        {error && <FieldError id="profile-name-error">{error}</FieldError>}
                    </Field>
                    <DialogFooter>
                        <DialogClose render={<Button type="button" variant="outline" disabled={isPending} />}>Cancelar</DialogClose>
                        <Button type="submit" disabled={isPending}>{isPending ? "Salvando..." : "Salvar"}</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export default ChangeNameDialog;
