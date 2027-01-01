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
        <section className={title === "Ganhos" ? "surface metric inflow" : "surface metric outflow"}>
            <h2>{title}</h2>
            <strong>{formatMoney(current)}</strong>
            <p className="mt-1">Período anterior · {formatMoney(previous)}</p>
            <div className="mt-4 flex-wrap">
                <b>{sign}{formatMoney(difference)}</b>
                <span>{comparison(current, previous)}</span>
            </div>
        </section>
    );
}

export default ComparisonCard;
