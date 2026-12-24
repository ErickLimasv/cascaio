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

    async get(idUsuario: number) {
        const expenses = await this.prismaService.gasto.findMany({
            where: { idUsuario },
            select: {
                id: true,
                descricao: true,
                valor: true,
                data: true,
                classificacao: true,
                quantidadeParcelas: true,
                tipoGasto: {
                    select: {
                        id: true,
                        nome: true,
                    },
                },
                estabelecimento: {
                    select: {
                        id: true,
                        nome: true,
                    },
                },
            },
            orderBy: [
                {data: 'desc'},
                {id: 'desc'}
            ],
        });

        return expenses;
    }

    async create(idUsuario: number, data: ExpensesDTO) {
        await this.expenseTypeExists(data.idTipoGasto);
        await this.establishmentExists(data.idEstabelecimento, idUsuario);

        await this.prismaService.gasto.create({
            data: {
                ...data,
                data: new Date(data.data+"T00:00:00.000Z"),
                idUsuario,
            },
        });
    }

    async update(id: number, idUsuario: number, data: UpdateExpenseInput) {
        await this.expenseOwner(id, idUsuario, "Você não tem permissão para editar esse registro.");

        if (data.idTipoGasto) await this.expenseTypeExists(data.idTipoGasto);
        if (data.idEstabelecimento) await this.establishmentExists(data.idEstabelecimento, idUsuario);

        await this.prismaService.gasto.update({
            where: { id },
            data: {
                ...data,
                idUsuario,
            },
        });
    }

    async delete(id: number, idUsuario: number) {
        await this.expenseOwner(id, idUsuario, "Você não tem permissão para excluir esse registro.");

        await this.prismaService.gasto.delete({
            where: {
                id,
                idUsuario,
            },
        });
    }

    private async expenseOwner(id: number, idUsuario: number, message: string) {
        const expenseOwner = await this.prismaService.gasto.findUnique({
            where: {
                id,
                idUsuario,
            },
            select: { id: true },
        });

        if (!expenseOwner)
            throw new ForbiddenException(message);
    }

    private async establishmentExists(id: number, idUsuario: number) {
        const establishmentExists =
            await this.prismaService.estabelecimento.findUnique({
                where: {
                    id,
                    idUsuario,
                },
                select: { id: true },
            });

        if (!establishmentExists)
            throw new NotFoundException('Estabelecimento não encontrado.');
    }

    private async expenseTypeExists(id: number) {
        const expenseTypeExists = await this.prismaService.tipoGasto.findUnique({
            where: { id },
            select: { id: true },
        });

        if (!expenseTypeExists)
            throw new NotFoundException('Tipo de gasto não encontrado.');
    }
}
