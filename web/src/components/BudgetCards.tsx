import { useState } from "react";
import { Banknote, CircleCheckBig, CircleDollarSign, CreditCardX, TrendingDown, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import SalaryDialog from "./auth/SalaryDialog";
import { budgetLimits, type FinancialPeriod } from "@/lib/financialPeriod";
import { formatMoney } from "@/lib/formatMoney";

function BudgetCards({ salary, current }: { salary: number; current: FinancialPeriod }) {
    const [editing, setEditing] = useState(false);
    const limits = budgetLimits(salary);
    const cards = [
        { key: "essential", name: "Essencial", icon: CircleCheckBig, color: "text-finance-positive-card" },
        { key: "optional", name: "Não essencial", icon: CreditCardX, color: "text-finance-negative-card" },
        { key: "reserve", name: "Reserva", icon: CircleDollarSign, color: "text-finance-reserve" },
    ] as const;

    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <section className="flex flex-col rounded-2xl bg-card p-5">
                <h3 className="flex items-center gap-2 text-sm font-medium"><Banknote size={17} />Salário líquido</h3>
                <strong className="mt-3 mb-4 block text-xl">{salary ? formatMoney(salary) : "Não definido"}</strong>
                <Button variant="ghost" className="mt-auto w-full border-gray-500/50 bg-transparent normal-case hover:border-gray-400 hover:bg-transparent dark:hover:bg-transparent" onClick={() => setEditing(true)}>
                    {salary ? "Alterar salário" : "Configurar salário"}
                </Button>
                {editing && <SalaryDialog onClose={() => setEditing(false)} />}
            </section>
            {cards.map(({ key, name, icon: Icon }) => {
                const limit = limits[key];
                const difference = limit - current[key];
                const reached = key === "reserve" && difference <= 0;
                const favorable = key === "reserve" ? reached : difference >= 0;
                const color = !salary ? "text-muted-foreground" : favorable ? "text-finance-positive-card" : "text-finance-negative-card";
                const StatusIcon = key === "reserve"
                    ? reached ? TrendingUp : TrendingDown
                    : difference < 0 ? TrendingUp : TrendingDown;
                const message = key === "reserve"
                    ? difference > 0 ? "Falta guardar" : "Meta atingida"
                    : difference < 0 ? "Acima do limite" : "Disponível";
                return (
                    <section key={key} className="min-w-0 rounded-2xl bg-card p-5">
                        <h3 className={`flex items-center gap-2 text-sm font-medium ${color}`}>
                            <Icon size={17} />{name}
                            {!!salary && <StatusIcon size={22} className="ml-auto" aria-hidden="true" />}
                        </h3>
                        <div className="mt-3 grid grid-cols-[minmax(0,max-content)_minmax(0,max-content)] items-baseline gap-x-5 gap-y-1">
                            <div className="row-span-2 grid grid-rows-subgrid items-baseline">
                                <span className="block text-xs text-muted-foreground">{key === "reserve" ? "Guardado" : "Gasto"}</span>
                                <strong className="text-xl">{formatMoney(current[key])}</strong>
                            </div>
                            <div className="row-span-2 grid grid-rows-subgrid items-baseline text-muted-foreground">
                                <span className="block text-xs">{key === "reserve" ? "Meta" : "Limite"}</span>
                                <span className="text-sm">{salary ? formatMoney(limit) : "—"}</span>
                            </div>
                        </div>
                        <div className="my-3 h-1.5 overflow-hidden rounded-full bg-muted">
                            <div className={`h-full rounded-full bg-current ${color}`}
                                style={{ width: limit ? Math.min(100, current[key] / limit * 100) + "%" : 0 }} />
                        </div>
                        {!!salary && <p className={`mt-1 text-sm font-medium ${color}`}>{message}
                            {!reached && " · " + formatMoney(Math.abs(difference))}
                        </p>}
                    </section>
                );
            })}
        </div>
    );
}

export default BudgetCards;
