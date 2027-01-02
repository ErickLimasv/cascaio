import { Area, Bar, CartesianGrid, ComposedChart, LabelList, ReferenceLine, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, type ChartConfig } from "@/components/ui/chart";
import { formatMoney } from "@/lib/formatMoney";
import ChartPanel from "./ChartPanel";
import { useIsMobile } from "@/hooks/use-mobile";

type ChartProps = {
    title: string;
    data: { label: string; [key: string]: unknown }[];
    config: ChartConfig;
    layout?: "stacked" | "grouped" | "area" | "ranking" | "percent";
    salary?: number;
    goal?: number;
    headroom?: number;
    showTotals?: boolean;
    hideLegend?: boolean;
};

function percent(value: number) {
    return value.toLocaleString("pt-BR", { style: "percent", maximumFractionDigits: 1 });
}

function MovementChart({ title, data, config, layout = "stacked", salary = 0, goal, headroom = 500 * 100, showTotals, hideLegend }: ChartProps) {
    const isMobile = useIsMobile();
    const horizontal = layout === "ranking";
    const relative = layout === "percent";
    const stacked = layout === "stacked" || horizontal;
    const series = Object.entries(config);
    const rows = data.map(row => {
        const values = series.map(([key]) => Number(row[key] ?? 0));
        return { ...row, total: values.reduce((sum, n) => sum + n, 0) };
    });
    const axis = { axisLine: false, tickLine: false, interval: 0, tickMargin: 8 };
    const minimum = Math.max(goal === undefined ? 2_000 * 100 : 0, salary);
    const width = horizontal ? "min-w-[280px] md:min-w-[480px]" : showTotals ? "min-w-[1080px]" : "min-w-[660px]";
    const labelLimit = isMobile ? 24 : 36;

    return (
        <ChartPanel title={title} empty={!rows.some(row => row.total)}>
            {!hideLegend && (series.length > 1 || salary > 0 || (goal ?? 0) > 0) && (
                <div className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    {series.map(([key, item]) => (
                        <span key={key} className={`flex items-center gap-1.5 capitalize ${horizontal ? "text-gray-300" : ""}`}>
                            <i className="size-2 rounded-full" style={{ backgroundColor: item.color }} />{item.label}
                        </span>
                    ))}
                    {salary > 0 && (
                        <span className="flex items-center gap-1.5 text-finance-reserve">
                            <i className="w-5 border-t-2 border-dashed" />
                            Salário líquido · {formatMoney(salary)}
                        </span>
                    )}
                    {(goal ?? 0) > 0 && (
                        <span className="flex items-center gap-1.5 text-finance-reserve">
                            <i className="w-5 border-t-2 border-dashed" />
                            Meta · {formatMoney(goal!)}
                        </span>
                    )}
                </div>
            )}
            <div className="overflow-x-auto">
                {/* Contém o SVG durante o resize e seu arredondamento de pixels, sem remover a rolagem em telas pequenas. */}
                <ChartContainer config={config} className={`w-full overflow-hidden ${width} ${horizontal ? "h-96" : "h-64"}`}>
                    <ComposedChart data={rows} layout={horizontal ? "vertical" : "horizontal"}
                        stackOffset={relative ? "expand" : "none"} margin={{ top: 30, right: horizontal && showTotals ? 115 : 16, left: 16, bottom: 6 }}>
                        <CartesianGrid vertical={horizontal} horizontal={!horizontal} />
                        {horizontal ? <XAxis type="number" hide /> :
                            <XAxis {...axis} tick={{ className: "fill-gray-400!" }} dataKey="label" padding={layout === "area" ? { left: 10, right: 10 } : undefined} />}
                        {horizontal ? <YAxis {...axis} tick={{ className: "fill-gray-300! capitalize", fontSize: isMobile ? 10 : 12 }} type="category" width={isMobile ? 120 : 220} dataKey="label" tickFormatter={label =>
                            label.length > labelLimit ? label.slice(0, labelLimit - 1) + "…" : label} /> :
                            <YAxis hide domain={relative ? [0, 1] : [0, (max: number) => Math.max(minimum, Math.max(max, goal ?? 0) + headroom)]} />}
                        <ChartTooltip cursor={{ fill: "var(--muted)", opacity: 0.4 }} content={({ active, payload, label }) => {
                            if (!active || !payload?.length) return null;
                            const total = payload[0].payload.total;
                            return (
                                <div className="rounded-xl border bg-popover p-3 text-xs shadow-xl">
                                    <strong className="capitalize">{label}</strong>
                                    {payload.map(item => {
                                        const value = Number(item.value);
                                        const key = String(item.dataKey);
                                        if (!value && (stacked || relative)) return null;
                                        return (
                                            <div key={key} className="mt-1 flex items-center gap-2">
                                                <i className="size-2 rounded-full" style={{ backgroundColor: config[key]?.color }} />
                                                <span className="capitalize">{config[key]?.label}</span>
                                                <span className="ml-auto font-medium">{formatMoney(value)} {relative && percent(value / total)}</span>
                                            </div>
                                        );
                                    })}
                                    {stacked && <p className="mt-2 border-t pt-2 font-semibold">Total · {formatMoney(total)}</p>}
                                </div>
                            );
                        }} />
                        {series.map(([key, item], index) => layout === "area" ? (
                            <Area key={key} type="monotone" dataKey={key} stroke={item.color} strokeWidth={2}
                                fill={item.color} fillOpacity={0.14} dot={{ r: 3, fill: item.color }} />
                        ) : (
                            <Bar key={key} dataKey={key} fill={item.color} maxBarSize={horizontal ? 24 : 54}
                                stackId={layout === "grouped" ? undefined : "total"}>
                                {showTotals && index === series.length - 1 && (
                                    <LabelList dataKey="total" position={horizontal ? "right" : "top"} fill="var(--color-gray-300)"
                                        formatter={value => Number(value) ? formatMoney(Number(value)) : ""} />
                                )}
                                {relative && <LabelList position="center" fill="#101823" fontWeight={600}
                                    valueAccessor={entry => {
                                        const row = entry.payload;
                                        return row?.total && row[key] / row.total >= 0.1 ? percent(row[key] / row.total) : "";
                                    }} />}
                            </Bar>
                        ))}
                        {salary > 0 && <ReferenceLine y={salary} stroke="var(--color-finance-reserve)" strokeDasharray="6 4" />}
                        {(goal ?? 0) > 0 && <ReferenceLine y={goal} stroke="var(--color-finance-reserve)" strokeDasharray="6 4" />}
                    </ComposedChart>
                </ChartContainer>
            </div>
        </ChartPanel>
    );
}

export default MovementChart;
