import { formatMoney } from "@/lib/formatMoney";

type Bar = {
    label: string;
    income: number;
    expense: number;
};

function MovementChart({ bars, annual }: { bars: Bar[]; annual: boolean }) {
    const max = Math.max(0, ...bars.map(bar => Math.max(bar.income, bar.expense)));
    const scale = max > 0 ? 90 / max : 0;

    return (
        <section className="surface chart-panel">
            <h2>Ganhos e gastos</h2>
            <div className="legend"><span>Ganhos</span><span>Gastos</span></div>
            <div className="plot-scroll">
                <div className={annual ? "plot annual" : "plot"}>
                    {bars.map(bar => (
                        <div className="bar" key={bar.label} tabIndex={0}>
                            <div style={{ height: bar.income * scale + "%" }} />
                            <div style={{ height: bar.expense * scale + "%" }} />
                            <small>{bar.label}</small>
                            <aside>Ganhos {formatMoney(bar.income)}<br />Gastos {formatMoney(bar.expense)}</aside>
                        </div>
                    ))}
                    {max === 0 && <p>Sem lançamentos neste período</p>}
                </div>
            </div>
        </section>
    );
}

export default MovementChart;
