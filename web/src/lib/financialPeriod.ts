import type { ExpenseResponse } from "@/services/expenses";
import type { IncomeResponse } from "@/services/incomes";


function totals() {
    return { income: 0, expense: 0, essential: 0, optional: 0, reserve: 0 };
}

export function budgetLimits(salary: number) {
    const essential = Math.round(salary * 0.6);
    const reserve = Math.round(salary * 0.1);
    return { essential, optional: salary - essential - reserve, reserve };
}

export function financialPeriod(date: Date, expenses: ExpenseResponse[], incomes: IncomeResponse[], annual = false) {
    const start = date.getFullYear() * 12 + (annual ? 0 : date.getMonth());
    const end = start + (annual ? 12 : 1);
    const total = totals();
    const months = Array.from({ length: 12 }, (_, index) => ({
        ...totals(),
        label: new Date(2000, index).toLocaleString("pt-BR", { month: "short" }).replace(".", ""),
        types: new Map<string, number>(),
        bills: new Map<string, number>(),
    }));
    const stores = new Map<number, { label: string; essential: number; optional: number }>();
    const groups = new Map<string, number>();
    const billNames = new Set<string>();

    for (const item of incomes) {
        const [year, month] = item.date.split("-").map(Number);
        const index = year * 12 + month - 1;
        if (index < start || index >= end) continue;
        const cents = Math.round(Number(item.amount) * 100);
        total.income += cents;
        months[month - 1].income += cents;
    }

    for (const item of expenses) {
        const [year, month] = item.date.split("-").map(Number);
        const purchase = year * 12 + month - 1;
        const count = item.installmentCount || 1;
        const amount = Math.round(Number(item.amount) * 100);
        const type = item.expenseType.name;
        const store = item.establishment;

        // A primeira parcela entra no mês da compra. As primeiras recebem os centavos restantes.
        for (let i = Math.max(0, start - purchase); i < count && purchase + i < end; i++) {
            const row = months[(purchase + i) % 12];
            const cents = Math.floor(amount / count) + (i < amount % count ? 1 : 0);
            if (!cents) continue;
            if (item.classification === "RESERVE") {
                total.reserve += cents;
                row.reserve += cents;
                continue;
            }

            const key = item.classification === "ESSENTIAL" ? "essential" : "optional";
            total[key] += cents;
            row[key] += cents;
            total.expense += cents;
            row.expense += cents;
            groups.set(type, (groups.get(type) ?? 0) + cents);
            row.types.set(type, (row.types.get(type) ?? 0) + cents);

            if (["conta", "mensalidade"].includes(type.trim().toLowerCase())) {
                const name = store?.name ?? "Sem estabelecimento";
                billNames.add(name);
                row.bills.set(name, (row.bills.get(name) ?? 0) + cents);
            }
            if (store) {
                const entry = stores.get(store.id) ?? { label: store.name, essential: 0, optional: 0 };
                entry[key] += cents;
                stores.set(store.id, entry);
            }
        }
    }

    const ranking = [...stores.values()]
        .sort((a, b) => (b.essential + b.optional) - (a.essential + a.optional))
        .slice(0, 10);
    return { ...total, months, groups, billNames, ranking };
}

export type FinancialPeriod = ReturnType<typeof financialPeriod>;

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
