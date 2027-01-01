import { api } from './api'

export type Classification = "ESSENTIAL" | "NON_ESSENTIAL" | "RESERVE";

export type ExpenseRequest = {
    description?: string,
    amount: number,
    date: string,
    classification: Classification,
    installmentCount?: number,
    establishmentId?: number,
    expenseTypeId: number,
}

export async function createExpense(body: ExpenseRequest) {
    await api.post("/expenses", body)
}

export type UpdateExpenseRequest = Omit<ExpenseRequest, "description" | "installmentCount" | "establishmentId"> & {
    description: string | null,
    installmentCount: number | null,
    establishmentId: number | null,
}

export async function updateExpense(id: number, body: UpdateExpenseRequest) {
    await api.patch(`/expenses/${id}`, body)
}

export type ExpenseResponse = {
    id: number,
    description: string | null,
    amount: string,
    date: string,
    classification: Classification,
    installmentCount: number | null,
    expenseType: {
        id: number,
        name: string
    },
    establishment: {
        id: number,
        name: string
    } | null,
}

export type ExpenseTypeResponse = {
    id: number,
    name: string
}

export async function getExpenses() {
    const { data } = await api.get<ExpenseResponse[]>("/expenses")
    return data
}

export async function getExpensesTypes() {
    const { data } = await api.get<ExpenseTypeResponse[]>("/expenses/types")
    return data
}

export async function deleteExpense(id: number) {
    await api.delete(`/expenses/${id}`)
}
