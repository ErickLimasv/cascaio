import { api } from './api'

export type IncomeType = "SALARY" | "EXTRA_INCOME" | "OTHER";

export type IncomeResponse = {
    id: number,
    description: string | undefined,
    amount: number,
    date: Date,
    incomeType: IncomeType,
    createdAt: Date,
    establishment: {
        id: number,
        name: string
    } | undefined,
}

export async function getIncomes() {
    const { data } = await api.get<IncomeResponse[]>("/incomes")
    return data
}