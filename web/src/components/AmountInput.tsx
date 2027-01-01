import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import type { ComponentProps } from "react";

function AmountInput({ value, onChange, ...props }: Omit<ComponentProps<"input">, "value" | "onChange"> & {
    value: string;
    onChange: (value: string) => void;
}) {
    const decimals = value.split(",")[1];
    return (
        <InputGroup>
            <label htmlFor="amount" className="flex w-full cursor-text items-baseline px-2.5 text-base md:text-sm tabular-nums">
                <span aria-hidden="true" className="mr-1">R$</span>
                <InputGroupInput
                    {...props}
                    value={value}
                    aria-label="Valor em reais"
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder="0"
                    required
                    className="h-auto w-auto min-w-[1ch] flex-none [field-sizing:content] p-0 placeholder:text-inherit tabular-nums"
                    onChange={(event) => {
                        const entered = event.target.value.replace(/^R\$\s*/, "").trim();
                        const value = entered.includes(",") ? entered.replace(/\./g, "") : entered.replace(".", ",");
                        if (/^\d{0,8}(,\d{0,2})?$/.test(value)) {
                            onChange(value.startsWith(",") ? `0${value}` : value);
                        }
                    }}
                />
                <span aria-hidden="true">{decimals === undefined ? ",00" : "0".repeat(2 - decimals.length)}</span>
            </label>
        </InputGroup>
    );
}

export default AmountInput;
