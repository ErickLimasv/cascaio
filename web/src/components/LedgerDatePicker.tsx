import { Input } from "@/components/ui/input";

type LedgerDatePickerProps = {
    from: string;
    to: string;
    onChange: (from: string, to: string) => void;
};

const fieldStyle = "flex min-w-0 flex-1 basis-[calc(50%_-_6px)] flex-col gap-1.5 text-[13px] text-muted-foreground sm:flex-none sm:w-40";
const inputStyle = "h-9 rounded-lg bg-[#171b29] text-sm text-foreground scheme-dark dark:bg-[#171b29]";

function LedgerDatePicker({ from, to, onChange }: LedgerDatePickerProps) {
    const invalid = !!from && !!to && from > to;

    return (
        <>
            <label className={fieldStyle}>
                Data inicial
                <Input type="date" className={inputStyle} value={from} max={to || undefined}
                    aria-invalid={invalid} onChange={event => onChange(event.target.value, to)} />
            </label>
            <label className={fieldStyle}>
                Data final
                <Input type="date" className={inputStyle} value={to} min={from || undefined}
                    aria-invalid={invalid} onChange={event => onChange(from, event.target.value)} />
            </label>
            {invalid && <p className="order-last w-full text-sm text-destructive" role="alert">
                A data inicial deve ser anterior ou igual à data final.
            </p>}
        </>
    );
}

export default LedgerDatePicker;
