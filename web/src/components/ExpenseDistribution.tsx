import { Pie, PieChart } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { formatMoney } from "@/lib/formatMoney";
import ChartPanel from "./ChartPanel";

type Slice = { name: string; value: number; fill: string };

function ExpenseDistribution({ title, slices, note }: { title: string; slices: Slice[]; note?: string }) {
    const data = slices.filter(item => item.value > 0);
    const total = data.reduce((sum, item) => sum + item.value, 0);

    return (
        <ChartPanel title={title} empty={!total}>
            <ChartContainer config={{ value: { label: title } }} className="h-48 w-full">
                <PieChart>
                    <Pie data={data} dataKey="value" nameKey="name" innerRadius={61} outerRadius={88}
                        stroke="var(--card)" strokeWidth={2} />
                    <ChartTooltip content={<ChartTooltipContent hideLabel formatter={(value, name) => (
                        <>{name} <strong>{formatMoney(Number(value))}</strong></>
                    )} />} />
                </PieChart>
            </ChartContainer>
            <ul className="mt-3 space-y-2 text-sm text-gray-300">
                {data.map(item => (
                    <li key={item.name} className="flex items-center gap-2">
                        <i className="size-2 shrink-0 rounded-full" style={{ backgroundColor: item.fill }} />
                        {item.name}
                        <span className="ml-auto tabular-nums">
                            {(item.value / total).toLocaleString("pt-BR", { style: "percent", maximumFractionDigits: 2 })}
                        </span>
                    </li>
                ))}
            </ul>
            {note && <p className="mt-3 text-sm text-finance-negative">{note}</p>}
        </ChartPanel>
    );
}

export default ExpenseDistribution;
