import { api } from './api'

export type SignInRequest = {
    email: string,
    password: string
}

export type SignUpRequest = {
    name: string
    email: string,
    password: string
}

export type User = {
    netSalary: string | null,
    name: string,
    email: string
}

export async function signIn(body: SignInRequest) {
    const { data } = await api.post("/auth/signin", body)
    return data
}

export async function signUp(body: SignUpRequest) {
    const { data } = await api.post("/auth/signup", body)
    return data
}

export async function getUser() {
    const { data } = await api.get<User>("/auth", { timeout: 30_000 })
    return data
}

export async function updateName(name: string) {
    const { data } = await api.patch<User>("/auth/name", { name });
    return data;
}

export async function logout() {
    const { data } = await api.post<User>("/auth/logout")
    return data
}

export async function updateSalary(netSalary: number) {
    const { data } = await api.patch<User>("/auth/salary", { netSalary });
    return data;
}
