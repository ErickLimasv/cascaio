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
        <div className="period">
            <button aria-label="Período anterior" onClick={() => changePeriod(-1)}><ChevronLeft /></button>
            <CalendarDays />
            <span>{annual ? year : date.toLocaleString("pt-BR", { month: "long", year: "numeric" })}</span>
            <button aria-label="Próximo período" onClick={() => changePeriod(1)}><ChevronRight /></button>
        </div>
    );
}

export default PeriodSelector;
