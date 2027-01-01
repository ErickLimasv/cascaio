import z from "zod";
import { profileNameSchema } from "./profileNameSchema";

const MENSAGEM_SENHA_FRACA = "A senha deve conter letras maiúsculas, minúsculas, números e caractere especial.";

export const signUpSchema = z.object({
    name: profileNameSchema,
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
        .regex(/[^A-Za-z0-9]/, MENSAGEM_SENHA_FRACA),
    confirmPassword: z.string().trim().min(1, "Confirme a sua senha.")
}).refine(data => data.password === data.confirmPassword, {
    message: "As senhas não coincidem.",
    path: ["confirmPassword"]
})

export type SignUpSchema = z.infer<typeof signUpSchema>;
