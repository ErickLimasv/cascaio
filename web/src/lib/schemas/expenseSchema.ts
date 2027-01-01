import z from "zod";

export const expenseSchema = z.object({
    description: z.string().trim()
        .pipe(z.union([z.literal(""), z.string().min(3, "Digite pelo menos 3 caracteres.").max(150, "Digite até 150 caracteres.")]))
        .transform((value) => value || undefined),
    amount: z.string().trim()
        .regex(/^\d{1,8}([,.]\d{0,2})?$/, "Digite um valor com até 8 dígitos inteiros e 2 casas decimais.")
        .transform((value) => Number(value.replace(",", ".")))
        .pipe(z.number().positive("Digite um valor maior que zero.")),
    date: z.iso.date("Digite uma data válida."),
    classification: z.string().pipe(z.enum(["ESSENTIAL", "NON_ESSENTIAL", "RESERVE"], "Escolha uma classificação.")),
    installmentCount: z.string()
        .pipe(z.union([z.literal(""), z.string().regex(/^\d+$/, "Digite uma quantidade de parcelas válida.")]))
        .transform((value) => value === "" ? undefined : Number(value))
        .pipe(z.number().int().min(1, "Digite pelo menos uma parcela.").max(2147483647, "Quantidade de parcelas muito alta.").optional()),
    expenseTypeId: z.number().nullable()
        .pipe(z.number("Escolha um tipo de gasto.").int().positive()),
    establishmentId: z.number().int().positive().nullable()
        .transform((value) => value ?? undefined),
});

export type ExpenseSchema = z.infer<typeof expenseSchema>;
export type ExpenseForm = z.input<typeof expenseSchema>;
