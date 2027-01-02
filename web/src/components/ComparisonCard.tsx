import { comparison } from "@/lib/financialPeriod";
import { formatMoney } from "@/lib/formatMoney";
import { Minus, TrendingDown, TrendingUp } from "lucide-react";

type ComparisonCardProps = {
    title: "Ganhos" | "Gastos";
    current: number;
    previous: number;
};

function ComparisonCard({ title, current, previous }: ComparisonCardProps) {
    const difference = current - previous;
    const sign = difference > 0 ? "+" : "";
    const favorable = title === "Ganhos" ? difference > 0 : difference < 0;
    const color = difference === 0
        ? current === 0
            ? "text-muted-foreground"
            : title === "Ganhos" ? "text-finance-positive-card" : "text-finance-negative-card"
        : favorable ? "text-finance-positive-card" : "text-finance-negative-card";
    const TrendIcon = difference === 0 ? Minus : difference > 0 ? TrendingUp : TrendingDown;

    return (
        <section className={`min-w-0 rounded-[18px] border-t-[3px] border-current bg-card p-3.5 sm:p-4 min-[1080px]:p-6 ${color}`}>
            <div className="flex items-center justify-between gap-3">
                <h2 className="text-base font-[630] tracking-tight sm:text-lg">{title}</h2>
                <TrendIcon size={24} aria-hidden="true" />
            </div>
            <div className="mt-3 grid grid-cols-[minmax(0,max-content)_minmax(0,max-content)] items-baseline gap-x-5 gap-y-1 sm:mt-4.5">
                <div className="row-span-2 grid grid-rows-subgrid items-baseline">
                    <span className="block text-xs text-muted-foreground">Mês atual</span>
                    <strong className="text-[19px] font-[650] tracking-[-.04em] wrap-anywhere text-foreground sm:text-[clamp(21px,2.1vw,34px)]">{formatMoney(current)}</strong>
                </div>
                <div className="row-span-2 self-start text-muted-foreground">
                    <span className="block text-xs">Mês anterior</span>
                    <span className="text-sm">{formatMoney(previous)}</span>
                </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-[13px] font-[550] min-[1080px]:gap-3 min-[1080px]:text-[15px]">
                <b>{sign}{formatMoney(difference)}</b>
                <span className="text-sm text-muted-foreground">{comparison(current, previous, true)}</span>
            </div>
        </section>
    );
}

export default ComparisonCard;
