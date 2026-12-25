import { PrismaClient, UserRole } from "@prisma/client";
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const expensesTypes = [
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
    await addExpensesType();
    await addAdmin();

    console.log("Seed finalizado com sucesso!");
}

async function addAdmin() {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_SENHA;

    if (!email || !password) return;

    const passwordHash = await bcrypt.hash(password, 10);

    await prisma.user.upsert({
        where: {email: email.trim().toLowerCase()},
        update: {},
        create: {
            name: "CASCAIO",
            email: email.trim().toLowerCase(),
            password: passwordHash,
            role: UserRole.ADMIN
        }
    })
}

async function addExpensesType() {
    for (const name of expensesTypes) {
        await prisma.expenseType.upsert({
            where: {name},
            update: {},
            create: {name}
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