import { api } from './api'

export type Classification = "ESSENTIAL" | "NON_ESSENTIAL" | "RESERVE";

export type ExpenseResponse = {
    id: number,
    description: string | undefined,
    amount: number,
    date: Date,
    classification: Classification,
    installmentCount: number | undefined,
    createdAt: Date,
    expenseType: {
        id: number,
        name: string
    },
    establishment: {
        id: number,
        name: string
    } | undefined,
}

export async function getExpenses() {
    const { data } = await api.get<ExpenseResponse[]>("/expenses")
    return data
}