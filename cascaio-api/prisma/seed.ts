import { PapelUsuario, PrismaClient } from "@prisma/client";
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const tiposGasto = [
    "Alimentação",
	"Transporte",
	"Moradia",
	"Saúde",
	"Lazer",
	"Educação",
    "Casa e Utilidades",
    "Eletrônicos / Tecnologia",
	"Assinaturas",
	"Vestuário",
    "Reserva",
	"Outros",
]

async function main() {
    await addTiposGastos();
    await addAdmin();

    console.log("Seed finalizado com sucesso!");
}

async function addAdmin() {
    const email = process.env.ADMIN_EMAIL;
    const senha = process.env.ADMIN_SENHA;

    if (!email || !senha) return;

    const senhaHash = await bcrypt.hash(senha, 10);

    await prisma.usuario.upsert({
        where: {email: email.trim().toLowerCase()},
        update: {},
        create: {
            nome: "CASCAIO",
            email: email.trim().toLowerCase(),
            senha: senhaHash,
            papel: PapelUsuario.ADMIN
        }
    })
}

async function addTiposGastos() {
    for (const nome of tiposGasto) {
        await prisma.tipoGasto.upsert({
            where: {nome},
            update: {},
            create: {nome}
        })
    }
}

main()
    .catch((e) => {
        console.error(e);
    })
    .finally(async () => {
        await prisma.$disconnect();
    })