import { useState } from "react";
import { Banknote, CircleCheckBig, CircleDollarSign, CreditCardX } from "lucide-react";
import { Button } from "@/components/ui/button";
import SalaryDialog from "./auth/SalaryDialog";
import { budgetLimits, type FinancialPeriod } from "@/lib/financialPeriod";
import { formatMoney } from "@/lib/formatMoney";

function BudgetCards({ salary, current }: { salary: number; current: FinancialPeriod }) {
    const [editing, setEditing] = useState(false);
    const limits = budgetLimits(salary);
    const cards = [
        { key: "essential", name: "Essencial", icon: CircleCheckBig, color: "text-emerald-300" },
        { key: "optional", name: "Não essencial", icon: CreditCardX, color: "text-rose-300" },
        { key: "reserve", name: "Reserva", icon: CircleDollarSign, color: "text-blue-300" },
    ] as const;

    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <section className="flex flex-col rounded-2xl bg-card p-5">
                <h3 className="flex items-center gap-2 text-sm font-medium"><Banknote size={17} />Salário líquido</h3>
                <strong className="mt-3 mb-4 block text-xl">{salary ? formatMoney(salary) : "Não definido"}</strong>
                <Button variant="outline" className="mt-auto w-full normal-case" onClick={() => setEditing(true)}>
                    {salary ? "Alterar salário" : "Configurar salário"}
                </Button>
                {editing && <SalaryDialog onClose={() => setEditing(false)} />}
            </section>
            {cards.map(({ key, name, icon: Icon, color }) => {
                const limit = limits[key];
                const difference = limit - current[key];
                const reached = key === "reserve" && difference <= 0;
                const message = key === "reserve"
                    ? difference > 0 ? "Falta guardar" : "Meta atingida"
                    : difference < 0 ? "Acima do limite" : "Disponível";
                return (
                    <section key={key} className="min-w-0 rounded-2xl bg-card p-5">
                        <h3 className={`flex items-center gap-2 text-sm font-medium ${color}`}>
                            <Icon size={17} />{name}
                        </h3>
                        <strong className="mt-3 block text-xl">{salary ? formatMoney(limit) : "—"}</strong>
                        <div className="my-3 h-1.5 overflow-hidden rounded-full bg-muted">
                            <div className={`h-full rounded-full bg-current ${color}`}
                                style={{ width: limit ? Math.min(100, current[key] / limit * 100) + "%" : 0 }} />
                        </div>
                        <p className="text-xs text-muted-foreground">{key === "reserve" ? "Guardado" : "Gasto"} · {formatMoney(current[key])}</p>
                        {!!salary && <p className="mt-1 text-sm">{message}
                            {!reached && " · " + formatMoney(Math.abs(difference))}
                        </p>}
                    </section>
                );
            })}
        </div>
    );
}

export default BudgetCards;
