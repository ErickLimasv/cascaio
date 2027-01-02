import { Prisma } from '@prisma/client';
import {
  TableQueryDTO,
  movementWhere,
  movementOrder,
  pageInfo,
} from '../common/table-query.js';
import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { ExpensesDTO, UpdateExpenseDTO } from './dto/expenses.js';

@Injectable()
export class ExpensesService {
  constructor(private prismaService: PrismaService) {}

  async getPage(userId: number, q: TableQueryDTO) {
    const search = q.search?.trim();
    const numeric =
      search && /^\d+([.,]\d+)?$/.test(search)
        ? Number(search.replace(',', '.'))
        : undefined;
    const normalize = (v: string) =>
      v.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR');
    const labels = {
      ESSENTIAL: 'Essencial',
      NON_ESSENTIAL: 'Não essencial',
      RESERVE: 'Reserva',
    } as const;
    const matchingTypes = (
      Object.keys(labels) as (keyof typeof labels)[]
    ).filter(
      (key) => search && normalize(labels[key]).includes(normalize(search)),
    );
    const where: Prisma.ExpenseWhereInput = {
      ...movementWhere(userId, q),
      classification: q.classification,
      expenseTypeId: q.expenseType,
      ...(search
        ? {
            OR: [
              ...matchingTypes.map((value) => ({ classification: value })),
              { description: { contains: search, mode: 'insensitive' } },
              {
                establishment: {
                  name: { contains: search, mode: 'insensitive' },
                },
              },
              {
                expenseType: {
                  name: { contains: search, mode: 'insensitive' },
                },
              },
              ...(numeric !== undefined
                ? [{ amount: { equals: numeric } }]
                : []),
              ...(/^\d{4}-\d{2}-\d{2}$/.test(search) &&
              !Number.isNaN(Date.parse(search))
                ? [{ date: new Date(search) }]
                : []),
            ],
          }
        : {}),
    };
    const pagination = pageInfo(
      await this.prismaService.expense.count({ where }),
      q,
    );
    const [items, establishments] = await Promise.all([
      this.prismaService.expense.findMany({
        where,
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
        orderBy: movementOrder(q.sort),
        skip: (pagination.page - 1) * pagination.pageSize,
        take: pagination.pageSize,
      }),
      this.prismaService.establishment.findMany({
        where: { userId, expenses: { some: { userId } } },
        select: { id: true, name: true },
        orderBy: [{ name: 'asc' }, { id: 'asc' }],
      }),
    ]);
    return { items, ...pagination, establishments };
  }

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
      orderBy: [{ date: 'desc' }, { createdAt: 'desc' }],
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
    if (data.establishmentId)
      await this.establishmentExists(data.establishmentId, userId);

    await this.prismaService.expense.create({
      data: {
        description: data.description,
        amount: data.amount,
        establishmentId: data.establishmentId,
        classification: data.classification,
        installmentCount: data.installmentCount,
        expenseTypeId: data.expenseTypeId,
        date: new Date(data.date + 'T00:00:00.000Z'),
        userId,
      },
    });
  }

  async update(id: number, userId: number, data: UpdateExpenseDTO) {
    await this.expenseOwner(
      id,
      userId,
      'Você não tem permissão para editar esse registro.',
    );

    if (data.expenseTypeId) await this.expenseTypeExists(data.expenseTypeId);
    if (data.establishmentId)
      await this.establishmentExists(data.establishmentId, userId);

    await this.prismaService.expense.update({
      where: { id, userId },
      data: {
        description: data.description,
        amount: data.amount,
        establishmentId: data.establishmentId,
        classification: data.classification,
        installmentCount: data.installmentCount,
        expenseTypeId: data.expenseTypeId,
        date: data.date ? new Date(data.date + 'T00:00:00.000Z') : undefined,
        userId,
      },
    });
  }

  async delete(id: number, userId: number) {
    await this.expenseOwner(
      id,
      userId,
      'Você não tem permissão para excluir esse registro.',
    );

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
