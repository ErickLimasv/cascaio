import { useState } from "react";
import PeriodSelector from "@/components/PeriodSelector";
import MovementChart from "@/components/MovementChart";
import ExpenseDistribution from "@/components/ExpenseDistribution";
import ChartsSkeleton from "@/components/loading/ChartsSkeleton";
import ComparisonCard from "@/components/ComparisonCard";
import { useFinancialPeriod } from "@/hooks/useFinancialPeriod";

function Charts() {
    const [date, setDate] = useState(() => new Date());
    const [annual, setAnnual] = useState(false);
    const { current, previous, previousDate, isError } = useFinancialPeriod(date, annual);

    if (isError) return <p>Não foi possível carregar os lançamentos.</p>;
    if (!current || !previous || !previousDate) return <ChartsSkeleton />;

    const year = date.getFullYear();
    const month = date.getMonth();
    const days = new Date(year, month + 1, 0).getDate();
    const bars = [];
    if (annual) {
        for (let i = 0; i < 12; i++) {
            const label = new Date(year, i).toLocaleString("pt-BR", { month: "short" }).replace(".", "");
            bars.push({ label, income: 0, expense: 0 });
        }
    } else {
        for (let start = 1; start <= days; start += 5) {
            const end = Math.min(start + 4, days);
            const label = start === end ? String(start) : `${start}–${end}`;
            bars.push({ label, income: 0, expense: 0 });
        }
    }


    for (const item of current.entries) {
        const amount = Math.round(Number(item.amount) * 100);
        const index = annual ? Number(item.date.slice(5, 7)) - 1 : Math.floor((Number(item.date.slice(8, 10)) - 1) / 5);
        if (item.incoming) bars[index].income += amount;
        else bars[index].expense += amount;
    }

    function periodName(value: Date) {
        if (annual) return String(value.getFullYear());
        return value.toLocaleString("pt-BR", { month: "long", year: "numeric" });
    }

    return (
        <div className="overview">
            <div className="page-title">
                <h1>Gráficos</h1>
                <div className="flex flex-wrap items-center gap-3">
                    <div className="period-mode">
                        <button aria-pressed={!annual} onClick={() => setAnnual(false)}>Mensal</button>
                        <button aria-pressed={annual} onClick={() => setAnnual(true)}>Anual</button>
                    </div>
                    <PeriodSelector date={date} annual={annual} onChange={setDate} />
                </div>
            </div>
            <div key={annual ? "annual" : "monthly"} className="motion-safe:animate-fade-slide-in">
                <h2 className="comparison-title">{periodName(date)} em comparação com {periodName(previousDate)}</h2>
                <div className="metrics comparisons">
                    <ComparisonCard title="Ganhos" current={current.income} previous={previous.income} />
                    <ComparisonCard title="Gastos" current={current.expense} previous={previous.expense} />
                </div>
                <div className="analysis-grid">
                    <MovementChart bars={bars} annual={annual} />
                    <ExpenseDistribution groups={current.groups} expense={current.expense} />
                </div>
            </div>
        </div>
    );
}

export default Charts;
