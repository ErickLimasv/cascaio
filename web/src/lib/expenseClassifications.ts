import { CircleCheckBig, CircleDollarSign, CreditCardX } from "lucide-react";
import type { Classification } from "@/services/expenses";

export const expenseClassifications = {
    ESSENTIAL: {
        label: "Essencial",
        icon: CircleCheckBig,
        valueColor: "text-table-positive",
        tone: "border-emerald-400/25 bg-emerald-400/10 text-classification-essential",
        selectedTone: "has-checked:border-emerald-400 has-checked:inset-ring has-checked:inset-ring-emerald-400 has-checked:text-emerald-200",
    },
    NON_ESSENTIAL: {
        label: "Não essencial",
        icon: CreditCardX,
        valueColor: "text-table-negative",
        tone: "border-rose-300/25 bg-rose-300/10 text-classification-non-essential",
        selectedTone: "has-checked:border-rose-400 has-checked:inset-ring has-checked:inset-ring-rose-400 has-checked:text-rose-200",
    },
    RESERVE: {
        label: "Reserva",
        icon: CircleDollarSign,
        valueColor: "text-table-blue",
        tone: "border-blue-400/25 bg-blue-400/10 text-classification-reserve",
        selectedTone: "has-checked:border-blue-400 has-checked:inset-ring has-checked:inset-ring-blue-400 has-checked:text-blue-200",
    },
} satisfies Record<Classification, { label: string; icon: typeof CircleCheckBig; valueColor: string; tone: string; selectedTone: string }>;
