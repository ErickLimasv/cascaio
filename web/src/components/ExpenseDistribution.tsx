import { formatMoney } from "@/lib/formatMoney";

const colors = ["#76a5ff", "#52ddad", "#ffab71", "#ff7895", "#76dfef"];

type ExpenseDistributionProps = {
    groups: Map<string, number>;
    expense: number;
};

function ExpenseDistribution({ groups, expense }: ExpenseDistributionProps) {
    const categories = [...groups].sort((a, b) => b[1] - a[1]);
    if (categories.length > 5) {
        const rest = categories.splice(4);
        categories.push(["Demais tipos", rest.reduce((sum, [, value]) => sum + value, 0)]);
    }
    let offset = 0;
    const segments = categories.map(([, value], i) => {
        const start = offset;
        offset += value / expense * 100;
        return `${colors[i]} ${start}% ${offset}%`;
    });

    return (
        <section className="surface distribution">
            <h2>Gastos por tipo</h2>
            <div className="ring-chart" style={{ background: expense ? `conic-gradient(${segments.join(",")})` : undefined }}>
                <strong>{formatMoney(expense)}</strong>
            </div>
            {categories.map(([category, value], i) => (
                <div className="category" key={category}><i style={{ background: colors[i] }} />{category}<span>{formatMoney(value)}</span></div>
            ))}
            {!expense && <p>Sem gastos neste período</p>}
        </section>
    );
}

export default ExpenseDistribution;
