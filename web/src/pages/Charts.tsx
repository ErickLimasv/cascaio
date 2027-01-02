import { Info } from "lucide-react";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import PeriodSelector from "@/components/PeriodSelector";
import AnnualCharts from "@/components/AnnualCharts";
import BudgetCards from "@/components/BudgetCards";
import ChartsSkeleton from "@/components/loading/ChartsSkeleton";
import ComparisonCard from "@/components/ComparisonCard";
import { useFinancialPeriod } from "@/hooks/useFinancialPeriod";
import { useUser } from "@/hooks/useUser";

function Charts() {
    const [month, setMonth] = useState(() => new Date());
    const [year, setYear] = useState(() => new Date());
    const { current, previous, annual, isError } = useFinancialPeriod(month, year);
    const { data: user } = useUser();

    if (isError) return <p role="alert">Não foi possível carregar os lançamentos.</p>;
    if (!current || !previous || !annual || !user) return <ChartsSkeleton />;

    const salary = Math.round(Number(user.netSalary ?? 0) * 100);
    return (
        <>
            <PageHeader title="Gráficos">
                <PeriodSelector date={month} annual={false} onChange={setMonth} />
            </PageHeader>
            <div className="mb-5 grid gap-5 min-[540px]:grid-cols-2">
                <ComparisonCard title="Ganhos" current={current.income} previous={previous.income} />
                <ComparisonCard title="Gastos" current={current.expense} previous={previous.expense} />
            </div>
            <div className="mb-4 flex items-center gap-1">
                <h2 className="text-lg font-semibold">Divisão do salário</h2>
                <Popover>
                    <PopoverTrigger aria-label="Para que servem esses cards?"
                        className="grid size-8 place-items-center rounded-full text-gray-400 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
                        <Info size={17} />
                    </PopoverTrigger>
                    <PopoverContent align="start" className="w-80 max-w-[calc(100vw-2rem)] text-sm">
                        <PopoverTitle className="text-gray-400">Para que servem esses cards?</PopoverTitle>
                        <p>Esses cards ajudam você a planejar quanto gastar e quanto guardar por mês. A regra 60-30-10 divide seu salário líquido em três partes:</p>
                        <ul className="space-y-1">
                            <li><strong className="text-finance-positive">60%</strong> - Para gastos essenciais.</li>
                            <li><strong className="text-finance-negative">30%</strong> - Para gastos não essenciais.</li>
                            <li><strong className="text-finance-reserve">10%</strong> - Para guardar na reserva.</li>
                        </ul>
                    </PopoverContent>
                </Popover>
            </div>
            <BudgetCards salary={salary} current={current} />
            <div className="mt-9 mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-semibold tracking-tight">Análise anual</h2>
                <PeriodSelector date={year} annual onChange={setYear} />
            </div>
            <AnnualCharts annual={annual} salary={salary} />
        </>
    );
}

export default Charts;
