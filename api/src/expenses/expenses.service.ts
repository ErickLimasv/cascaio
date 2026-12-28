import {
    ForbiddenException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { ExpensesDTO } from './dto/expenses.js';

type UpdateExpenseInput = Partial<ExpensesDTO>;

@Injectable()
export class ExpensesService {
    constructor(private prismaService: PrismaService) { }

    async get(userId: number) {
        const expenses = await this.prismaService.expense.findMany({
            where: { userId },
            select: {
                id: true,
                description: true,
                amount: true,
                date: true,
                classification: true,
                installmentCount: true,
                expenseType: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
                establishment: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
            orderBy: [
                {date: 'desc'},
                {createdAt: 'desc'}
            ],
        });

        return expenses;
    }

    async getTypes() {
        const expenseTypes = await this.prismaService.expenseType.findMany({
            select: {
                id: true,
                name: true,
            },
        });

        return expenseTypes;
    }

    async create(userId: number, data: ExpensesDTO) {
        await this.expenseTypeExists(data.expenseTypeId);
        if (data.establishmentId) await this.establishmentExists(data.establishmentId, userId);

        await this.prismaService.expense.create({
            data: {
                ...data,
                date: new Date(data.date+"T00:00:00.000Z"),
                userId,
            },
        });
    }

    async update(id: number, userId: number, data: UpdateExpenseInput) {
        await this.expenseOwner(id, userId, "Você não tem permissão para editar esse registro.");

        if (data.expenseTypeId) await this.expenseTypeExists(data.expenseTypeId);
        if (data.establishmentId) await this.establishmentExists(data.establishmentId, userId);

        await this.prismaService.expense.update({
            where: { id },
            data: {
                ...data,
                date: data.date ? new Date(data.date+"T00:00:00.000Z") : undefined,
                userId,
            },
        });
    }

    async delete(id: number, userId: number) {
        await this.expenseOwner(id, userId, "Você não tem permissão para excluir esse registro.");

        await this.prismaService.expense.delete({
            where: {
                id,
                userId,
            },
        });
    }

    private async expenseOwner(id: number, userId: number, message: string) {
        const expenseOwner = await this.prismaService.expense.findUnique({
            where: {
                id,
                userId,
            },
            select: { id: true },
        });

        if (!expenseOwner) throw new ForbiddenException(message);
    }

    private async establishmentExists(id: number, userId: number) {
        const establishmentExists =
            await this.prismaService.establishment.findUnique({
                where: {
                    id,
                    userId,
                },
                select: { id: true },
            });

        if (!establishmentExists)
            throw new NotFoundException('Estabelecimento não encontrado.');
    }

    private async expenseTypeExists(id: number) {
        const expenseTypeExists = await this.prismaService.expenseType.findUnique({
            where: { id },
            select: { id: true },
        });

        if (!expenseTypeExists)
            throw new NotFoundException('Tipo de gasto não encontrado.');
    }
}
