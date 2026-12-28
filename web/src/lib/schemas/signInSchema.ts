import z from "zod";

export const signInSchema = z.object({
    email: z.email("Digite um email válido"),
    password: z
        .string("Digite uma senha válida.")
        .trim()
        .min(1, "A senha é um campo obrigatório.")
        .min(8, "A senha deve ter pelo menos 8 caracteres.")
})

export type SignInSchema = z.infer<typeof signInSchema>;