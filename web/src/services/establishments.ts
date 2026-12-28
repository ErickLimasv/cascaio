import { api } from './api'

export type EstablishmentResponse = {
    id: number,
    name: string,
    totalExpenses: number,
    totalIncomes: number
}

export type EstablishmentRequest = {
    name: string
}

export async function getEstablishments() {
    const { data } = await api.get<EstablishmentResponse[]>("/establishments")
    return data
}

export async function createEstablishment(body: EstablishmentRequest) {
    const { data } = await api.post("/establishments", body)
    return data
}

export async function deleteEstablishment(id: number) {
    const { data } = await api.delete(`/establishments/${id}`)
    return data
}