import z from "zod";
import { expenseSchema } from "./expenseSchema";

export const incomeSchema = expenseSchema.pick({
    description: true,
    amount: true,
    date: true,
    establishmentId: true,
}).extend({
    incomeType: z.string().pipe(z.enum(["SALARY", "EXTRA_INCOME", "OTHER"], "Escolha um tipo de ganho.")),
});

export type IncomeSchema = z.infer<typeof incomeSchema>;
export type IncomeForm = z.input<typeof incomeSchema>;
