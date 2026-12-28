import { api } from './api'

export type EstablishmentResponse = {
    id: number,
    name: string,
    totalExpenses: number,
    totalIncomes: number
}

export async function getEstablishments() {
    const { data } = await api.get<EstablishmentResponse[]>("/establishments")
    return data
}