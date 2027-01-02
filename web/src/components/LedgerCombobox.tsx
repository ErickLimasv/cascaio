import { useComboboxAnchor } from "@/hooks/useComboboxAnchor";
import { useId } from "react";
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from "@/components/ui/combobox";

type LedgerComboboxProps = {
    label: string;
    value: string;
    onChange: (value: string) => void;
    options: { value: string; label: string }[];
};

function LedgerCombobox({ label, value, onChange, options }: LedgerComboboxProps) {
    const id = useId();
    const anchor = useComboboxAnchor();
    const selected = options.find(option => option.value === value) ?? null;

    return (
        <div className="flex min-w-0 flex-[1_1_calc(50%_-_12px)] flex-col gap-1.5 text-[13px] text-muted-foreground sm:flex-[0_1_145px]">
            <label htmlFor={id}>{label}</label>
            <Combobox
                items={options}
                value={selected}
                onValueChange={option => onChange(option?.value ?? options[0].value)}
                itemToStringLabel={option => option.label}
                isItemEqualToValue={(option, current) => option.value === current.value}
            >
                <ComboboxInput className="h-9 w-full rounded-lg bg-[#171b29] text-foreground dark:bg-[#171b29]" id={id} anchorRef={anchor} placeholder="Selecione" />
                <ComboboxContent anchor={anchor}>
                    <ComboboxEmpty>Nenhuma opção encontrada.</ComboboxEmpty>
                    <ComboboxList>
                        {option => <ComboboxItem key={option.value} value={option}>{option.label}</ComboboxItem>}
                    </ComboboxList>
                </ComboboxContent>
            </Combobox>
        </div>
    );
}

export default LedgerCombobox;
