import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const tiposGasto = [
    "Alimentação",
	"Transporte",
	"Moradia",
	"Saúde",
	"Lazer",
	"Educação",
	"Assinaturas",
	"Vestuário",
    "Reserva",
	"Outros",
]

async function main() {
    for (const nome of tiposGasto) {
        await prisma.tipoGasto.upsert({
            where: {nome},
            update: {},
            create: {nome}
        })
    }

    console.log("Seed finalizado com sucesso!");
}

main()
    .catch((e) => {
        console.error(e);
    })
    .finally(async () => {
        await prisma.$disconnect();
    })