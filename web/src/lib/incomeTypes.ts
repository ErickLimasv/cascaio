import { BriefcaseBusiness, HandCoins, Wallet } from "lucide-react";
import type { IncomeType } from "@/services/incomes";

export const incomeTypes = {
    SALARY: {
        label: "Salário",
        icon: BriefcaseBusiness,
        tone: "border-table-positive/25 bg-table-positive/10 text-table-positive",
        selectedTone: "has-checked:border-emerald-400 has-checked:inset-ring has-checked:inset-ring-emerald-400 has-checked:text-emerald-200",
    },
    EXTRA_INCOME: {
        label: "Renda extra",
        icon: HandCoins,
        tone: "border-table-blue/25 bg-table-blue/10 text-table-blue",
        selectedTone: "has-checked:border-blue-400 has-checked:inset-ring has-checked:inset-ring-blue-400 has-checked:text-blue-200",
    },
    OTHER: {
        label: "Outros",
        icon: Wallet,
        tone: "border-table-purple/25 bg-table-purple/10 text-table-purple",
        selectedTone: "has-checked:border-purple-400 has-checked:inset-ring has-checked:inset-ring-purple-400 has-checked:text-purple-200",
    },
} satisfies Record<IncomeType, {
    label: string;
    icon: typeof BriefcaseBusiness;
    tone: string;
    selectedTone: string;
}>;
