import { BadRequestException, ConflictException, ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { EstablishmentDTO, EstablishmentPeriodDTO } from './dto/establishments.js';

@Injectable()
export class EstablishmentsService {
    constructor(private prismaService: PrismaService) { }

    async get(userId: number) {
        const establishment = await this.prismaService.establishment.findMany({
            where: {
                userId
            },
            select: { id: true, name: true }
        })
        
        return establishment;
    }

    async getAllInfo(userId: number, { from, to }: EstablishmentPeriodDTO = {}) {
        if (from && to && from > to) {
            throw new BadRequestException("A data inicial deve ser anterior ou igual à data final.");
        }
        const date = {
            gte: from ? new Date(from) : undefined,
            lte: to ? new Date(to) : undefined,
        };

        const [found, expenses, incomes] = await Promise.all([
            this.prismaService.establishment.findMany({
                where: { userId },
                select: { id: true, name: true },
                orderBy: [{ name: "asc" }, { createdAt: "desc" }],
            }),
            this.prismaService.expense.groupBy({
                by: ["establishmentId"],
                where: { userId, date },
                _sum: { amount: true },
            }),
            this.prismaService.income.groupBy({
                by: ["establishmentId"],
                where: { userId, date },
                _sum: { amount: true },
            }),
        ]);

        const expenseById = new Map(
            expenses.map((item) => [item.establishmentId, Number(item._sum.amount ?? 0)]),
        );
        const incomeById = new Map(
            incomes.map((item) => [item.establishmentId, Number(item._sum.amount ?? 0)]),
        );

        const establishments = found.map(({ id, name }) => ({
            id,
            name,
            totalExpenses: expenseById.get(id) ?? 0,
            totalIncomes: incomeById.get(id) ?? 0,
        }));

        return establishments;
    }

    async getById(userId: number, id: number) {
        await this.establishmentOwner(id, userId, "Você não tem permissão para acessar esse registro.")

        const establishment = await this.prismaService.establishment.findUnique({
            where: {
                userId,
                id
            },
            select: { id: true, name: true }
        })
        
        return establishment;
    }

    async create(userId: number, data: EstablishmentDTO) {
        await this.establishmentAlredyExists(userId, data.name, "Esse estabelecimento já está cadastrado.")

        await this.prismaService.establishment.create({
            data: {
                ...data,
                userId,
            }
        })
    }

    async update(id: number, userId: number, data: EstablishmentDTO) {
        await this.establishmentAlredyExists(userId, data.name, "Esse estabelecimento já está cadastrado.", id)
        await this.establishmentOwner(id, userId, "Você não tem permissão para editar esse registro.")

        await this.prismaService.establishment.update({
            where: {
                id,
                userId
            },
            data
        })
    }

    async delete(id: number, userId: number) {
        await this.establishmentOwner(id, userId, "Você não tem permissão para excluir esse registro.")

        await this.prismaService.establishment.delete({
            where: {
                id,
                userId
            }
        })
    }

    private async establishmentAlredyExists(userId: number, name: string, message: string, currentId?: number) {
        const establishmentAlredyExists = await this.prismaService.establishment.findUnique({
            where: {
                userId_name: {
                    userId,
                    name
                }
            },
            select: { id: true, userId: true, name: true }
        })

        if (establishmentAlredyExists && establishmentAlredyExists.id !== currentId) throw new ConflictException(message)
    }

    private async establishmentOwner(id: number, userId: number, message: string) {
        const establishmentOwner = await this.prismaService.establishment.findUnique({
            where: {
                userId,
                id
            },
            select: { id: true }
        })

        if (!establishmentOwner) throw new ForbiddenException(message)
    }
}
