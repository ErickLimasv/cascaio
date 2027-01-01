import { api } from './api'

export type EstablishmentInfoResponse = {
    id: number,
    name: string,
    totalExpenses: number,
    totalIncomes: number
}

export type EstablishmentResponse = {
    id: number,
    name: string
}

export type EstablishmentRequest = {
    name: string
}

export async function getEstablishments() {
    const { data } = await api.get<EstablishmentResponse[]>("/establishments")
    return data
}

export async function getEstablishmentById(id: number) {
    const { data } = await api.get<EstablishmentResponse>(`/establishments/${id}`)
    return data
}

export async function getEstablishmentsInfo(from: string, to: string) {
    const { data } = await api.get<EstablishmentInfoResponse[]>("/establishments/info", {
        params: { from: from || undefined, to: to || undefined },
    })
    return data
}

export async function createEstablishment(body: EstablishmentRequest) {
    const { data } = await api.post("/establishments", body)
    return data
}

export async function updateEstablishment(id: number, body: EstablishmentRequest) {
    const { data } = await api.patch(`/establishments/${id}`, body)
    return data
}

export async function deleteEstablishment(id: number) {
    const { data } = await api.delete(`/establishments/${id}`)
    return data
}