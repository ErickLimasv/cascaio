import { useExpenses } from "./useExpenses";
import { useIncomes } from "./useIncomes";
import { financialPeriod } from "@/lib/financialPeriod";

export function useFinancialPeriod(date: Date, year: Date) {
    const expenses = useExpenses();
    const incomes = useIncomes();
    if (expenses.isError || incomes.isError) return { isError: true };
    if (!expenses.data || !incomes.data) return { isError: false };

    const previousDate = new Date(date.getFullYear(), date.getMonth() - 1, 1);
    return {
        isError: false,
        current: financialPeriod(date, expenses.data, incomes.data),
        previous: financialPeriod(previousDate, expenses.data, incomes.data),
        annual: financialPeriod(year, expenses.data, incomes.data, true),
    };
}
