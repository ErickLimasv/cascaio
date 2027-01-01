import { useExpenses } from "./useExpenses";
import { useIncomes } from "./useIncomes";
import { financialPeriod } from "@/lib/financialPeriod";

export function useFinancialPeriod(date: Date, annual = false) {
    const expenses = useExpenses();
    const incomes = useIncomes();
    if (expenses.isError || incomes.isError) return { isError: true };
    if (!expenses.data || !incomes.data) return { isError: false };

    const previousDate = new Date(date.getFullYear(), date.getMonth() - (annual ? 12 : 1), 1);
    return {
        isError: false,
        current: financialPeriod(date, expenses.data, incomes.data, annual),
        previous: financialPeriod(previousDate, expenses.data, incomes.data, annual),
        previousDate,
    };
}
