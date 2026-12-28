import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { IncomesDTO } from './dto/incomes.js';

type UpdateIncomeInput = Partial<IncomesDTO>;

@Injectable()
export class IncomesService {
    constructor(private prismaService: PrismaService) { }

    async get(userId: number) {
        return await this.prismaService.income.findMany({
            where: { userId },
            select: {
                id: true,
                description: true,
                amount: true,
                date: true,
                incomeType: true,
                establishment: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
            orderBy: [
                { date: 'desc' },
                { createdAt: 'desc' }
            ]
        })
    }

    async create(userId: number, data: IncomesDTO) {
        if (data.establishmentId) await this.establishmentExists(data.establishmentId, userId);

        await this.prismaService.income.create({
            data: {
                ...data,
                date: new Date(data.date + "T00:00:00.000Z"),
                userId,
            },
        });
    }

    async update(id: number, userId: number, data: UpdateIncomeInput) {
        await this.incomeOwner(id, userId, "Você não tem permissão para editar esse registro.")

        if (data.establishmentId) await this.establishmentExists(data.establishmentId, userId);

        await this.prismaService.income.update({
            where: { id },
            data: {
                ...data,
                date: data.date ? new Date(data.date + "T00:00:00.000Z") : undefined,
                userId,
            },
        });
    }

    async delete(id: number, userId: number) {
        await this.incomeOwner(id, userId, "Você não tem permissão para excluir esse registro.")

        await this.prismaService.income.delete({
            where: {
                id,
                userId
            }
        })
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

    private async incomeOwner(id: number, userId: number, message: string) {
        const incomeOwner = await this.prismaService.income.findFirst({
            where: {
                id,
                userId
            },
            select: {
                id: true
            }
        })

        if (!incomeOwner) throw new ForbiddenException(message);
    }
}
