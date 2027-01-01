import { CircleCheckBig, CircleDollarSign, CreditCardX } from "lucide-react";
import type { Classification } from "@/services/expenses";

export const expenseClassifications = {
    ESSENTIAL: {
        label: "Essencial",
        icon: CircleCheckBig,
        valueColor: "text-emerald-300",
        tone: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
        selectedTone: "has-checked:border-emerald-300/60 has-checked:bg-emerald-400/20",
    },
    NON_ESSENTIAL: {
        label: "Não essencial",
        icon: CreditCardX,
        valueColor: "text-rose-300",
        tone: "border-rose-300/25 bg-rose-300/10 text-rose-200",
        selectedTone: "has-checked:border-rose-300/60 has-checked:bg-rose-300/20",
    },
    RESERVE: {
        label: "Reserva",
        icon: CircleDollarSign,
        valueColor: "text-blue-300",
        tone: "border-blue-400/25 bg-blue-400/10 text-blue-200",
        selectedTone: "has-checked:border-blue-300/60 has-checked:bg-blue-400/20",
    },
} satisfies Record<Classification, { label: string; icon: typeof CircleCheckBig; valueColor: string; tone: string; selectedTone: string }>;
