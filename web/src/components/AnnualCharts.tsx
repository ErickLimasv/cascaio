import { expenseTypeColor } from "@/lib/expenseTypeColors";
import { formatMoney } from "@/lib/formatMoney";
import { budgetLimits, type FinancialPeriod } from "@/lib/financialPeriod";
import ExpenseDistribution from "./ExpenseDistribution";
import MovementChart from "./MovementChart";

const green = "var(--color-finance-positive)";
const red = "var(--color-finance-negative)";
const blue = "var(--color-finance-reserve)";
const classification = {
    essential: { label: "Essencial", color: green },
    optional: { label: "Não essencial", color: red },
};
const movements = {
    income: { label: "Ganhos", color: green },
    expense: { label: "Gastos", color: red },
};

function AnnualCharts({ annual, salary }: { annual: FinancialPeriod; salary: number }) {
    const { months, groups, billNames, ranking } = annual;
    const remaining = annual.income - annual.expense;
    const types = [...groups].sort((a, b) => b[1] - a[1]).map(([name, value]) => ({
        name, value, fill: expenseTypeColor(name),
    }));
    const bills = [...billNames].map((name, i) => ({
        name, fill: `hsl(214 82% ${48 + 35 * i / billNames.size}%)`,
    }));

    // As chaves das séries não dependem de espaços ou símbolos nos nomes.
    function stackedData(items: { name: string; fill: string }[], field: "types" | "bills") {
        const config = Object.fromEntries(items.map((item, i) => ["s" + i, { label: item.name, color: item.fill }]));
        const data = months.map(month => ({
            label: month.label,
            ...Object.fromEntries(items.map((item, i) => ["s" + i, month[field].get(item.name) ?? 0])),
        }));
        return { config, data };
    }

    return (
        <div className="grid min-w-0 grid-cols-1 gap-5">
            <MovementChart title="Gastos por tipo" {...stackedData(types, "types")} />
            <MovementChart title="Essenciais × Não essenciais" data={months} config={classification} layout="percent" />
            <MovementChart title="Contas e mensalidades" {...stackedData(bills, "bills")} hideLegend />
            <MovementChart title="Gastos × Ganhos" data={months} config={movements} layout="grouped" salary={salary} />
            <MovementChart title="Ganhos" data={months} config={{ income: movements.income }} layout="area" salary={salary} />
            <MovementChart title="Reserva" data={months} config={{ reserve: { label: "Reserva", color: blue } }} layout="area"
                goal={budgetLimits(salary).reserve} headroom={500 * 100} />
            <div className="grid gap-5 xl:grid-cols-3">
                <ExpenseDistribution title="Essenciais × Não essenciais" slices={[
                    { name: "Essencial", value: annual.essential, fill: green },
                    { name: "Não essencial", value: annual.optional, fill: red },
                ]} />
                <ExpenseDistribution title="Ganhos × Gastos"
                    note={remaining < 0 ? "Gastos acima dos ganhos em " + formatMoney(-remaining) : undefined}
                    slices={[
                    { name: "Ganhos", value: Math.max(0, remaining), fill: green },
                    { name: "Gastos", value: annual.expense, fill: red },
                ]} />
                <ExpenseDistribution title="Tipos de gasto" slices={types} />
            </div>
            <MovementChart title="Top 10 estabelecimentos com mais gastos" data={ranking} config={classification} layout="ranking" />
        </div>
    );
}

export default AnnualCharts;
