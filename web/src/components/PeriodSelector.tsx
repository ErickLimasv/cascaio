import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

type PeriodSelectorProps = {
    date: Date;
    annual: boolean;
    onChange: (date: Date) => void;
};

function PeriodSelector({ date, annual, onChange }: PeriodSelectorProps) {
    const year = date.getFullYear();
    const month = date.getMonth();

    function changePeriod(direction: number) {
        const step = annual ? 12 : 1;
        onChange(new Date(year, month + direction * step, 1));
    }

    return (
        <div className="flex items-center gap-2 rounded-xl border bg-card text-sm [&_svg]:size-4 [&_svg]:text-muted-foreground">
            <button className="px-2.5 py-3 hover:[&_svg]:text-primary" aria-label={annual ? "Ano anterior" : "Mês anterior"} onClick={() => changePeriod(-1)}><ChevronLeft /></button>
            <CalendarDays />
            <span className="min-w-[90px] text-center first-letter:uppercase">{annual ? year : date.toLocaleString("pt-BR", { month: "long", year: "numeric" })}</span>
            <button className="px-2.5 py-3 hover:[&_svg]:text-primary" aria-label={annual ? "Próximo ano" : "Próximo mês"} onClick={() => changePeriod(1)}><ChevronRight /></button>
        </div>
    );
}

export default PeriodSelector;
