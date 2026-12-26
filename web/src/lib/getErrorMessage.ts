import { isAxiosError } from "axios"

export default function getErrorMessage(error: Error | null): string[] {
    if (!error) return []

    if (!isAxiosError<{message: string | string[]}>(error) || !error.response) {
        return ["Não foi possível conectar ao servidor."];
    }

    const { message } = error.response.data;

    if (Array.isArray(message)) return message;

    return [message];
}