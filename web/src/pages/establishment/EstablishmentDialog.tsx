import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FieldError, FieldGroup, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { useCreateEstablishment, useUpdateEstablishment } from "@/hooks/useEstablishments";
import { establishmentSchema, type EstablishmentSchema } from "@/lib/schemas/establishmentSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Save, X } from "lucide-react";
import type { EstablishmentResponse } from "@/services/establishments";
import { useForm } from "react-hook-form";

function EstablishmentDialog({ establishment, onClose }: { establishment?: EstablishmentResponse, onClose: () => void }) {
    const create = useCreateEstablishment();
    const update = useUpdateEstablishment();
    const isPending = create.isPending || update.isPending;

    const { register, handleSubmit, formState: { errors } } = useForm<EstablishmentSchema>({
        resolver: zodResolver(establishmentSchema),
        defaultValues: { name: establishment?.name ?? "" },
    });

    function submitHandler(data: EstablishmentSchema) {
        if (isPending) return;
        if (establishment) {
            update.mutate({ id: establishment.id, body: data }, { onSuccess: onClose });
        } else {
            create.mutate(data, { onSuccess: onClose });
        }
    }

    return (
        <Dialog open onOpenChange={(open) => { if (!open && !isPending) onClose(); }}>
            <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto" showCloseButton={!isPending}>
                <DialogHeader>
                    <DialogTitle>{establishment ? "Editar estabelecimento" : "Adicionar estabelecimento"}</DialogTitle>
                </DialogHeader>
                <form noValidate onSubmit={handleSubmit(submitHandler)}>
                    <FieldGroup>
                        <FieldSet className="gap-3" disabled={isPending}>
                            <Label htmlFor="name">Nome <span className="text-destructive">*</span></Label>
                            <Input id="name" aria-invalid={!!errors.name} {...register("name")} type="text" placeholder="Nome do estabelecimento" required autoComplete="off" />
                            {errors.name && <FieldError>{errors.name.message}</FieldError>}
                        </FieldSet>

                        <DialogFooter>
                            <DialogClose render={<Button type="button" variant="outline" disabled={isPending} />}>
                                Cancelar <X />
                            </DialogClose>
                            <Button type="submit" disabled={isPending}>
                                {isPending ? <><Spinner /> Salvando...</> : establishment ? <>Salvar <Save /></> : <>Adicionar <Plus /></>}
                            </Button>
                        </DialogFooter>
                    </FieldGroup>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export default EstablishmentDialog;
