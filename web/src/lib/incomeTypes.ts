import { BriefcaseBusiness, HandCoins, Wallet } from "lucide-react";
import type { IncomeType } from "@/services/incomes";

export const incomeTypes = {
    SALARY: {
        label: "Salário",
        icon: BriefcaseBusiness,
        tone: "border-teal-400/25 bg-teal-400/10 text-teal-200",
        selectedTone: "has-checked:border-teal-300/60 has-checked:bg-teal-400/20",
    },
    EXTRA_INCOME: {
        label: "Renda extra",
        icon: HandCoins,
        tone: "border-blue-400/25 bg-blue-400/10 text-blue-200",
        selectedTone: "has-checked:border-blue-300/60 has-checked:bg-blue-400/20",
    },
    OTHER: {
        label: "Outros",
        icon: Wallet,
        tone: "border-violet-400/25 bg-violet-400/10 text-violet-200",
        selectedTone: "has-checked:border-violet-300/60 has-checked:bg-violet-400/20",
    },
} satisfies Record<IncomeType, {
    label: string;
    icon: typeof BriefcaseBusiness;
    tone: string;
    selectedTone: string;
}>;
