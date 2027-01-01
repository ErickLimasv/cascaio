import FieldSkeleton from "@/components/loading/FieldSkeleton";
import MovementDialogFooter from "@/components/MovementDialogFooter";
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList, useComboboxAnchor } from "@/components/ui/combobox";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FieldError, FieldGroup, FieldLegend, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import AmountInput from "@/components/AmountInput";
import { Label } from "@/components/ui/label";
import { useEstablishments } from "@/hooks/useEstablishments";
import { useCreateIncome, useUpdateIncome } from "@/hooks/useIncomes";
import { incomeSchema, type IncomeForm, type IncomeSchema } from "@/lib/schemas/incomeSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { incomeTypes } from "@/lib/incomeTypes";
import { cn } from "cn";
import type { IncomeResponse } from "@/services/incomes";
import { Controller, useForm } from "react-hook-form";

function IncomeDialog({ income, onClose }: { income?: IncomeResponse, onClose: () => void }) {
    const establishmentAnchor = useComboboxAnchor();
    const { data: establishments = [], isPending: loading, isError: error } = useEstablishments();
    const createIncome = useCreateIncome();
    const updateIncome = useUpdateIncome();
    const isPending = createIncome.isPending || updateIncome.isPending;
    const { register, control, handleSubmit, reset, formState: { errors } } = useForm<IncomeForm, unknown, IncomeSchema>({
        resolver: zodResolver(incomeSchema),
        values: {
            description: income?.description ?? "",
            amount: income ? String(income.amount).replace(".", ",") : "",
            date: income?.date.slice(0, 10) ?? "",
            incomeType: income?.incomeType ?? "",
            establishmentId: income?.establishment?.id ?? null,
        },
    });

    function submitHandler(data: IncomeSchema) {
        if (isPending || loading) return;
        const onSuccess = onClose;

        if (income) {
            updateIncome.mutate({
                id: income.id,
                body: {
                    ...data,
                    description: data.description ?? null,
                    establishmentId: data.establishmentId ?? null,
                },
            }, { onSuccess });
        } else {
            createIncome.mutate(data, { onSuccess });
        }
    }

    return (
        <Dialog open onOpenChange={(open) => { if (!open && !isPending) onClose(); }}>
            <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-xl" showCloseButton={!isPending}>
                <DialogHeader>
                    <DialogTitle>{income ? "Editar ganho" : "Incluir ganho"}</DialogTitle>
                </DialogHeader>
                <form noValidate onSubmit={handleSubmit(submitHandler)}>
                    <FieldGroup className="gap-4">
                        <FieldSet className="gap-2" disabled={isPending}>
                            <Label htmlFor="description">Descrição</Label>
                            <Input id="description" {...register("description")} aria-invalid={!!errors.description} autoComplete="off" />
                            {errors.description && <FieldError>{errors.description.message}</FieldError>}
                        </FieldSet>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <FieldSet className="gap-2" disabled={isPending}>
                                <Label htmlFor="amount">Valor <span className="text-destructive">*</span></Label>
                                <Controller
                                    name="amount"
                                    control={control}
                                    render={({ field }) => <AmountInput {...field} id="amount" aria-invalid={!!errors.amount} />}
                                />
                                {errors.amount && <FieldError>{errors.amount.message}</FieldError>}
                            </FieldSet>
                            <FieldSet className="gap-2" disabled={isPending}>
                                <Label htmlFor="date">Data <span className="text-destructive">*</span></Label>
                                <Input id="date" {...register("date")} type="date" required aria-invalid={!!errors.date} />
                                {errors.date && <FieldError>{errors.date.message}</FieldError>}
                            </FieldSet>
                        </div>

                        <FieldSet className="gap-2" disabled={isPending}>
                            <FieldLegend variant="label">Tipo de ganho <span className="text-destructive">*</span></FieldLegend>
                            <div className="flex flex-wrap gap-2">
                                {Object.entries(incomeTypes).map(([value, { label, icon: Icon, tone, selectedTone }]) => (
                                    <Label key={value} className={cn(
                                        "relative min-h-10.5 flex-1 cursor-pointer justify-center whitespace-nowrap capitalize has-checked:inset-ring has-checked:inset-ring-white/25 rounded-md border px-3 transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/50 has-disabled:cursor-not-allowed has-disabled:opacity-50",
                                        tone,
                                        selectedTone,
                                    )}>
                                        <input
                                            {...register("incomeType")}
                                            type="radio"
                                            value={value}
                                            className="sr-only"
                                            required
                                            aria-invalid={!!errors.incomeType}
                                            aria-describedby={errors.incomeType ? "incomeType-error" : undefined}
                                        />
                                        <Icon aria-hidden="true" className="size-4 shrink-0" />
                                        {label}
                                    </Label>
                                ))}
                            </div>
                            {errors.incomeType && <FieldError id="incomeType-error">{errors.incomeType.message}</FieldError>}
                        </FieldSet>

                        <FieldSet className="gap-2">
                            <Label htmlFor="establishmentId">Estabelecimento</Label>
                            {loading ? <FieldSkeleton /> : (
                                <Controller
                                    name="establishmentId"
                                    control={control}
                                    render={({ field }) => (
                                        <Combobox
                                            items={establishments}
                                            value={establishments.find((item) => item.id === field.value) ?? null}
                                            onValueChange={(item) => field.onChange(item?.id ?? null)}
                                            itemToStringLabel={(item) => item.name}
                                            isItemEqualToValue={(item, value) => item.id === value.id}
                                            disabled={isPending || error}
                                        >
                                            <ComboboxInput className="[&_input]:capitalize" anchorRef={establishmentAnchor} id="establishmentId" ref={field.ref} onBlur={field.onBlur} showClear placeholder="Selecione" />
                                            <ComboboxContent anchor={establishmentAnchor}>
                                                <ComboboxEmpty>Nenhum item encontrado.</ComboboxEmpty>
                                                <ComboboxList>
                                                    {(item) => <ComboboxItem key={item.id} value={item} className="capitalize">{item.name}</ComboboxItem>}
                                                </ComboboxList>
                                            </ComboboxContent>
                                        </Combobox>
                                    )}
                                />
                            )}
                            {error && <FieldError>Não foi possível carregar os estabelecimentos.</FieldError>}
                        </FieldSet>

                        <MovementDialogFooter
                            isEditing={!!income}
                            isPending={isPending}
                            submitDisabled={loading}
                            onClear={() => reset()}
                        />
                    </FieldGroup>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export default IncomeDialog;
