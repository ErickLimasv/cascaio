import { comparison } from "@/lib/financialPeriod";
import { formatMoney } from "@/lib/formatMoney";

type ComparisonCardProps = {
    title: "Ganhos" | "Gastos";
    current: number;
    previous: number;
};

function ComparisonCard({ title, current, previous }: ComparisonCardProps) {
    const difference = current - previous;
    const sign = difference > 0 ? "+" : "";

    return (
        <section className={`min-w-0 rounded-[18px] border-t-[3px] border-current bg-card p-3.5 sm:p-4 min-[1080px]:p-6 ${title === "Ganhos" ? "text-[#4fe0ae]" : "text-[#ff8195]"}`}>
            <h2 className="text-base font-[630] tracking-tight sm:text-lg">{title}</h2>
            <strong className="mt-3 block text-[19px] font-[650] tracking-[-.04em] wrap-anywhere text-foreground sm:mt-4.5 sm:text-[clamp(21px,2.1vw,34px)]">{formatMoney(current)}</strong>
            <p className="mt-1 text-sm text-muted-foreground">Mês anterior · {formatMoney(previous)}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-[13px] font-[550] min-[1080px]:gap-3 min-[1080px]:text-[15px]">
                <b>{sign}{formatMoney(difference)}</b>
                <span className="text-sm text-foreground">{comparison(current, previous, true)}</span>
            </div>
        </section>
    );
}

export default ComparisonCard;
