import z from "zod";

const MENSAGEM_SENHA_FRACA = "A senha deve conter letras maiúsculas, minúsculas, números e caractere especial.";

export const signUpSchema = z.object({
    name: z
        .string()
        .trim()
        .toLowerCase()
        .min(1, "O nome é um campo obrigatório.")
        .min(3, "O nome tem que ter no mínimo 3 caracteres.")
        .max(150, "O nome tem que ter menos de 150 caracteres."),
    email: z.
        email("Digite um email válido."),
    password: z
        .string("Digite uma senha válida.")
        .trim()
        .min(1, "A senha é um campo obrigatório.")
        .min(8, "A senha deve ter pelo menos 8 caracteres.")
        .regex(/[a-z]/, MENSAGEM_SENHA_FRACA)
        .regex(/[A-Z]/, MENSAGEM_SENHA_FRACA)
        .regex(/[0-9]/, MENSAGEM_SENHA_FRACA)
        .regex(/[^A-Za-z0-9]/, MENSAGEM_SENHA_FRACA)
})

export type SignUpSchema = z.infer<typeof signUpSchema>;