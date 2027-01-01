import { api } from './api'

export type IncomeType = "SALARY" | "EXTRA_INCOME" | "OTHER";

export type IncomeResponse = {
    id: number,
    description: string | null,
    amount: string,
    date: string,
    incomeType: IncomeType,
    establishment: {
        id: number,
        name: string
    } | null,
}

export async function getIncomes() {
    const { data } = await api.get<IncomeResponse[]>("/incomes")
    return data
}

export type IncomeRequest = {
    description?: string | null,
    amount: number,
    date: string,
    incomeType: IncomeType,
    establishmentId?: number | null,
}

export async function createIncome(body: IncomeRequest) {
    await api.post("/incomes", body)
}

export async function updateIncome(id: number, body: IncomeRequest) {
    await api.patch(`/incomes/${id}`, body)
}

export async function deleteIncome(id: number) {
    await api.delete(`/incomes/${id}`)
}
