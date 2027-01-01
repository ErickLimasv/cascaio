import z from "zod";

export const profileNameSchema = z.string()
    .trim()
    .toLowerCase()
    .min(1, "O nome é um campo obrigatório.")
    .min(3, "O nome deve ter pelo menos 3 caracteres.")
    .max(150, "O nome deve ter no máximo 150 caracteres.");
