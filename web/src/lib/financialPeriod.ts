import type { ExpenseResponse } from "@/services/expenses";
import type { IncomeResponse } from "@/services/incomes";

const incomeLabels = { SALARY: "Salário", EXTRA_INCOME: "Renda extra", OTHER: "Outros" };

export function financialPeriod(date: Date, expenses: ExpenseResponse[], incomes: IncomeResponse[], annual = false) {
    const year = date.getFullYear();
    const month = date.getMonth();
    const period = annual ? String(year) : `${year}-${String(month + 1).padStart(2, "0")}`;
    const entries = [
        ...expenses.map(item => ({ ...item, category: item.expenseType.name, incoming: false })),
        ...incomes.map(item => ({ ...item, category: incomeLabels[item.incomeType], incoming: true })),
    ].filter(item => item.date.startsWith(period)).sort((a, b) => b.date.localeCompare(a.date));

    const groups = new Map<string, number>();

    let income = 0;
    let expense = 0;
    for (const item of entries) {
        const amount = Math.round(Number(item.amount) * 100);
        if (item.incoming) {
            income += amount;
        } else {
            expense += amount;
            groups.set(item.category, (groups.get(item.category) ?? 0) + amount);
        }
    }
    return { income, expense, entries, groups };
}

export function comparison(current: number, previous: number, monthly = false) {
    const reference = monthly ? "mês anterior" : "período anterior";
    if (current === previous) return current === 0 ? "Sem registros nos dois períodos" : "Sem alteração em relação ao " + reference;
    const direction = current > previous ? "a mais" : "a menos";
    if (previous === 0) return "Sem registros no " + reference;
    const change = Math.abs(current - previous) / previous;
    const percent = change.toLocaleString("pt-BR", { style: "percent", maximumFractionDigits: 2 });
    const result = `${change < 0.0001 ? "Menos de 0,01%" : percent} ${direction}`;
    return monthly ? result + " que no mês anterior" : result;
}
