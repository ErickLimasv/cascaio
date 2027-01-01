import { useId, useState } from "react";
import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type LedgerDatePickerProps = {
    label: string;
    value: string;
    onChange: (value: string) => void;
    invalid?: boolean;
};

function LedgerDatePicker({ label, value, onChange, invalid }: LedgerDatePickerProps) {
    const id = useId();
    const [open, setOpen] = useState(false);
    const selected = value ? parseISO(value) : undefined;

    return (
        <div className="ledger-filter">
            <label htmlFor={id}>{label}</label>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger render={<Button id={id} type="button" variant="outline" className="date-trigger" aria-invalid={invalid} />}>
                    {selected ? format(selected, "dd/MM/yyyy") : "Selecionar data"}
                    <CalendarDays aria-hidden="true" />
                </PopoverTrigger>
                <PopoverContent align="start" className="w-auto gap-1 p-1">
                    <Calendar
                        mode="single"
                        locale={ptBR}
                        selected={selected}
                        defaultMonth={selected}
                        onSelect={date => {
                            onChange(date ? format(date, "yyyy-MM-dd") : "");
                            setOpen(false);
                        }}
                    />
                    {selected && (
                        <Button type="button" variant="ghost" size="sm" onClick={() => { onChange(""); setOpen(false); }}>
                            Limpar data
                        </Button>
                    )}
                </PopoverContent>
            </Popover>
        </div>
    );
}

export default LedgerDatePicker;
