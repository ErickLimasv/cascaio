import { expenseTypeColor } from "@/lib/expenseTypeColors";
import FieldSkeleton from "@/components/loading/FieldSkeleton";
import MovementDialogFooter from "@/components/MovementDialogFooter";
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList, useComboboxAnchor } from "@/components/ui/combobox";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FieldError, FieldGroup, FieldLegend, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import AmountInput from "@/components/AmountInput";
import { Label } from "@/components/ui/label";
import { useEstablishments } from "@/hooks/useEstablishments";
import { useCreateExpense, useExpensesTypes, useUpdateExpense } from "@/hooks/useExpenses";
import { expenseSchema, type ExpenseForm, type ExpenseSchema } from "@/lib/schemas/expenseSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { expenseClassifications } from "@/lib/expenseClassifications";
import { cn } from "cn";
import type { ExpenseResponse } from "@/services/expenses";
import { useMatch, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";

function ExpenseDialog({ children, expense, onCloseEdit }: {
    children: React.ReactNode,
    expense: ExpenseResponse | null,
    onCloseEdit: () => void,
}) {
    const isAdding = !!useMatch("/gastos/adicionar");
    const navigate = useNavigate();
    const open = isAdding || expense !== null;
    const { data: expensesTypes = [], isPending: isLoadingTypes, isError: hasTypesError } = useExpensesTypes(open);
    const establishmentAnchor = useComboboxAnchor();
    const expenseTypeAnchor = useComboboxAnchor();
    const { data: establishments = [], isPending: isLoadingEstablishments, isError: hasEstablishmentsError } = useEstablishments(open);
    const createExpense = useCreateExpense();
    const updateExpense = useUpdateExpense();
    const isPending = createExpense.isPending || updateExpense.isPending;
    const { register, control, handleSubmit, reset, setValue, formState: { errors } } = useForm<ExpenseForm, unknown, ExpenseSchema>({
        resolver: zodResolver(expenseSchema),
        values: {
            description: expense?.description ?? "",
            amount: expense ? String(expense.amount).replace(".", ",") : "",
            date: expense?.date.slice(0, 10) ?? "",
            classification: expense?.classification ?? "",
            installmentCount: expense?.installmentCount?.toString() ?? "",
            expenseTypeId: expense?.expenseType.id ?? null,
            establishmentId: expense?.establishment?.id ?? null,
        },
    });
    const classification = useWatch({ control, name: "classification" });
    const isNewReserve = !expense && classification === "RESERVE";
    const showExpenseType = !!expense || classification === "ESSENTIAL" || classification === "NON_ESSENTIAL";
    const reserveType = expensesTypes.find(type => type.name.trim().toLowerCase() === "reserva");
    const missingReserveType = isNewReserve && !reserveType && !isLoadingTypes;

    useEffect(() => {
        if (isNewReserve) setValue("expenseTypeId", reserveType?.id ?? null);
    }, [isNewReserve, reserveType?.id, setValue]);

    function changeOpen(nextOpen: boolean) {
        if (nextOpen) navigate("/gastos/adicionar");
        else if (isAdding) navigate("/gastos", { replace: true });
        if (!nextOpen) {
            reset();
            onCloseEdit();
        }
    }

    function submitHandler(data: ExpenseSchema) {
        if (isPending || isLoadingTypes || isLoadingEstablishments || hasTypesError || missingReserveType) return;
        const onSuccess = () => changeOpen(false);

        if (expense) {
            updateExpense.mutate({
                id: expense.id,
                body: {
                    ...data,
                    description: data.description ?? null,
                    installmentCount: data.installmentCount ?? null,
                    establishmentId: data.establishmentId ?? null,
                },
            }, { onSuccess });
        } else {
            createExpense.mutate(data, { onSuccess });
        }
    }

    return (
        <Dialog open={open} onOpenChange={(nextOpen) => { if (!isPending) changeOpen(nextOpen); }}>
            {children}
            <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-xl" showCloseButton={!isPending}>
                <DialogHeader>
                    <DialogTitle>{expense ? "Editar gasto" : "Incluir gasto"}</DialogTitle>
                </DialogHeader>
                <form noValidate onSubmit={handleSubmit(submitHandler)}>
                    <FieldGroup className="gap-4">
                        <FieldSet className="gap-2" disabled={isPending}>
                            <Label htmlFor="description">Descrição</Label>
                            <Input id="description" {...register("description")} aria-invalid={!!errors.description} autoComplete="off" />
                            {errors.description && <FieldError>{errors.description.message}</FieldError>}
                        </FieldSet>

                        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
                            <FieldSet className="gap-2" disabled={isPending}>
                                <Label htmlFor="amount">Valor <span className="text-destructive">*</span></Label>
                                <Controller
                                    name="amount"
                                    control={control}
                                    render={({ field }) => <AmountInput {...field} id="amount" aria-invalid={!!errors.amount} />}
                                />
                                {errors.amount && <FieldError>{errors.amount.message}</FieldError>}
                            </FieldSet>
                            <FieldSet className="w-24 gap-2" disabled={isPending}>
                                <Label htmlFor="installmentCount">Parcelas</Label>
                                <Input
                                    id="installmentCount"
                                    {...register("installmentCount")}
                                    type="number"
                                    inputMode="numeric"
                                    min={1}
                                    step={1}
                                    aria-invalid={!!errors.installmentCount}
                                    className="text-center tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                                />
                                {errors.installmentCount && <FieldError>{errors.installmentCount.message}</FieldError>}
                            </FieldSet>
                            <FieldSet className="col-span-2 gap-2 sm:col-span-1" disabled={isPending}>
                                <Label htmlFor="date">Data <span className="text-destructive">*</span></Label>
                                <Input id="date" {...register("date")} type="date" required aria-invalid={!!errors.date} />
                                {errors.date && <FieldError>{errors.date.message}</FieldError>}
                            </FieldSet>
                        </div>

                        <FieldSet className="gap-2" disabled={isPending}>
                            <FieldLegend variant="label">Classificação <span className="text-destructive">*</span></FieldLegend>
                            <div className="flex flex-wrap gap-2">
                                {Object.entries(expenseClassifications).map(([value, { label, icon: Icon, tone, selectedTone }]) => (
                                    <Label key={value} className={cn(
                                        "relative min-h-10.5 flex-1 cursor-pointer justify-center whitespace-nowrap capitalize has-checked:inset-ring has-checked:inset-ring-white/25 rounded-md border px-3 transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/50 has-disabled:cursor-not-allowed has-disabled:opacity-50",
                                        tone,
                                        selectedTone,
                                    )}>
                                        <input
                                            {...register("classification", {
                                                onChange: () => {
                                                    if (isNewReserve && value !== "RESERVE") {
                                                        setValue("expenseTypeId", null);
                                                    }
                                                },
                                            })}
                                            type="radio"
                                            value={value}
                                            className="sr-only"
                                            required
                                            aria-invalid={!!errors.classification}
                                            aria-describedby={errors.classification ? "classification-error" : undefined}
                                        />
                                        <Icon aria-hidden="true" className="size-4 shrink-0" />
                                        {label}
                                    </Label>
                                ))}
                            </div>
                            {errors.classification && <FieldError id="classification-error">{errors.classification.message}</FieldError>}
                            {missingReserveType && <FieldError>Não foi possível carregar o tipo Reserva.</FieldError>}
                        </FieldSet>

                        <div className="grid gap-4 sm:grid-cols-2">
                            {([
                                { name: "establishmentId", label: "Estabelecimento", items: establishments, anchor: establishmentAnchor, required: false, error: hasEstablishmentsError, loading: isLoadingEstablishments },
                                { name: "expenseTypeId", label: "Tipo de gasto", items: expensesTypes, anchor: expenseTypeAnchor, required: true, error: hasTypesError, loading: isLoadingTypes },
                            ] as const).filter(({ name }) => name !== "expenseTypeId" || showExpenseType)
                            .map(({ name, label, items, anchor, required, error, loading }) => (
                                <FieldSet className="gap-2" key={name}>
                                    <Label htmlFor={name}>{label} {required && <span className="text-destructive">*</span>}</Label>
                                    {loading ? <FieldSkeleton /> : (
                                        <Controller
                                            name={name}
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <>
                                                    <Combobox
                                                        items={items}
                                                        value={items.find((item) => item.id === field.value) ?? null}
                                                        onValueChange={(item) => field.onChange(item?.id ?? null)}
                                                        itemToStringLabel={(item) => item.name}
                                                        isItemEqualToValue={(item, value) => item.id === value.id}
                                                        disabled={isPending || error}
                                                    >
                                                        <ComboboxInput className={name === "establishmentId" ? "[&_input]:capitalize" : undefined} anchorRef={anchor} id={name} ref={field.ref} onBlur={field.onBlur} showClear aria-required={required} aria-invalid={fieldState.invalid} placeholder="Selecione" />
                                                        <ComboboxContent anchor={anchor}>
                                                            <ComboboxEmpty>Nenhum item encontrado.</ComboboxEmpty>
                                                            <ComboboxList>
                                                                {(item) => <ComboboxItem key={item.id} value={item} className={name === "establishmentId" ? "capitalize" : undefined}>
                                                                    {name === "expenseTypeId" && <span aria-hidden="true" className="size-2 shrink-0 rounded-full" style={{ backgroundColor: expenseTypeColor(item.name) }} />}
                                                                    {item.name}
                                                                </ComboboxItem>}
                                                            </ComboboxList>
                                                        </ComboboxContent>
                                                    </Combobox>
                                                    {error && <FieldError>Não foi possível carregar as opções.</FieldError>}
                                                    {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                                                </>
                                            )}
                                        />
                                    )}
                                </FieldSet>
                            ))}
                        </div>

                        <MovementDialogFooter
                            isEditing={!!expense}
                            isPending={isPending}
                            submitDisabled={isLoadingTypes || isLoadingEstablishments || hasTypesError || missingReserveType}
                            onClear={() => reset()}
                        />
                    </FieldGroup>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export default ExpenseDialog;
