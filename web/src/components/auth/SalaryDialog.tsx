import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import AmountInput from "@/components/AmountInput";
import { useUser } from "@/hooks/useUser";
import { useUpdateSalary } from "@/hooks/useUpdateSalary";

function SalaryDialog({ onClose }: { onClose: () => void }) {
    const { data } = useUser();
    const [value, setValue] = useState(data?.netSalary?.replace(".", ",") ?? "");
    const [error, setError] = useState("");
    const { mutate, isPending } = useUpdateSalary();

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (isPending) return;

        const salary = Number(value.replace(",", "."));
        if (!(salary > 0)) {
            setError("Informe um salário maior que zero.");
            return;
        }
        mutate(salary, { onSuccess: onClose });
    }

    return (
        <Dialog open onOpenChange={open => { if (!open && !isPending) onClose(); }}>
            <DialogContent showCloseButton={!isPending}>
                <DialogHeader>
                    <DialogTitle>Salário líquido mensal</DialogTitle>
                </DialogHeader>
                <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                    <Field>
                        <FieldLabel htmlFor="amount">Salário líquido</FieldLabel>
                        <AmountInput id="amount" value={value} disabled={isPending} aria-invalid={!!error}
                            onChange={amount => { setValue(amount); setError(""); }} />
                        <p className="text-sm text-muted-foreground">A divisão 60/30/10 usa este valor em todos os meses.</p>
                        {error && <FieldError>{error}</FieldError>}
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

export default SalaryDialog;
