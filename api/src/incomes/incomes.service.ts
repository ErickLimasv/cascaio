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
import { IncomesDTO, UpdateIncomeDTO } from './dto/incomes.js';

@Injectable()
export class IncomesService {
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
      SALARY: 'Salário',
      EXTRA_INCOME: 'Renda extra',
      OTHER: 'Outros',
    } as const;
    const matchingTypes = (
      Object.keys(labels) as (keyof typeof labels)[]
    ).filter(
      (key) => search && normalize(labels[key]).includes(normalize(search)),
    );
    const where: Prisma.IncomeWhereInput = {
      ...movementWhere(userId, q),
      incomeType: q.incomeType,
      ...(search
        ? {
            OR: [
              ...matchingTypes.map((value) => ({ incomeType: value })),
              { description: { contains: search, mode: 'insensitive' } },
              {
                establishment: {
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
      await this.prismaService.income.count({ where }),
      q,
    );
    const [items, establishments] = await Promise.all([
      this.prismaService.income.findMany({
        where,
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
        orderBy: movementOrder(q.sort),
        skip: (pagination.page - 1) * pagination.pageSize,
        take: pagination.pageSize,
      }),
      this.prismaService.establishment.findMany({
        where: { userId, incomes: { some: { userId } } },
        select: { id: true, name: true },
        orderBy: [{ name: 'asc' }, { id: 'asc' }],
      }),
    ]);
    return { items, ...pagination, establishments };
  }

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
      orderBy: [{ date: 'desc' }, { createdAt: 'desc' }],
    });
  }

  async create(userId: number, data: IncomesDTO) {
    if (data.establishmentId)
      await this.establishmentExists(data.establishmentId, userId);

    await this.prismaService.income.create({
      data: {
        description: data.description,
        amount: data.amount,
        establishmentId: data.establishmentId,
        incomeType: data.incomeType,
        date: new Date(data.date + 'T00:00:00.000Z'),
        userId,
      },
    });
  }

  async update(id: number, userId: number, data: UpdateIncomeDTO) {
    await this.incomeOwner(
      id,
      userId,
      'Você não tem permissão para editar esse registro.',
    );

    if (data.establishmentId)
      await this.establishmentExists(data.establishmentId, userId);

    await this.prismaService.income.update({
      where: { id, userId },
      data: {
        description: data.description,
        amount: data.amount,
        establishmentId: data.establishmentId,
        incomeType: data.incomeType,
        date: data.date ? new Date(data.date + 'T00:00:00.000Z') : undefined,
        userId,
      },
    });
  }

  async delete(id: number, userId: number) {
    await this.incomeOwner(
      id,
      userId,
      'Você não tem permissão para excluir esse registro.',
    );

    await this.prismaService.income.delete({
      where: {
        id,
        userId,
      },
    });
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
        userId,
      },
      select: {
        id: true,
      },
    });

    if (!incomeOwner) throw new ForbiddenException(message);
  }
}
