import { Type } from 'class-transformer';
import {
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  Matches,
} from 'class-validator';
import { EstablishmentPeriodDTO } from '../establishments/dto/establishments.js';
import { BadRequestException } from '@nestjs/common';
export class TableQueryDTO extends EstablishmentPeriodDTO {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(1000000)
  page: number = 1;
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  pageSize: number = 10;
  @IsOptional() @IsString() @MaxLength(150) search?: string;
  @IsOptional()
  @IsIn([
    'recent',
    'oldest',
    'highest',
    'lowest',
    'description',
    'name',
    'name-desc',
    'largest-expense',
    'smallest-expense',
    'largest-income',
    'smallest-income',
  ])
  sort?: string;
  @IsOptional() @Matches(/^(none|[1-9]\d*)$/) establishment?: string;
  @IsOptional()
  @IsIn(['ESSENTIAL', 'NON_ESSENTIAL', 'RESERVE'])
  classification?: 'ESSENTIAL' | 'NON_ESSENTIAL' | 'RESERVE';
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(2147483647) expenseType?: number;
  @IsOptional() @IsIn(['SALARY', 'EXTRA_INCOME', 'OTHER']) incomeType?:
    'SALARY' | 'EXTRA_INCOME' | 'OTHER';
}
export function movementWhere(userId: number, q: TableQueryDTO) {
  if (q.from && q.to && q.from > q.to)
    throw new BadRequestException('Período inválido.');
  if (q.establishment && Number(q.establishment) > 2147483647)
    throw new BadRequestException('Estabelecimento inválido.');
  return {
    userId,
    date: {
      gte: q.from ? new Date(q.from) : undefined,
      lte: q.to ? new Date(q.to) : undefined,
    },
    establishmentId:
      q.establishment === 'none'
        ? null
        : q.establishment
          ? Number(q.establishment)
          : undefined,
  };
}
export function movementOrder(sort?: string) {
  switch (sort) {
    case 'oldest':
      return [{ date: 'asc' as const }, { id: 'asc' as const }];
    case 'highest':
      return [{ amount: 'desc' as const }, { id: 'desc' as const }];
    case 'lowest':
      return [{ amount: 'asc' as const }, { id: 'desc' as const }];
    case 'description':
      return [{ description: 'asc' as const }, { id: 'desc' as const }];
    default:
      return [{ date: 'desc' as const }, { id: 'desc' as const }];
  }
}
export function pageInfo(total: number, q: TableQueryDTO) {
  const pages = Math.max(1, Math.ceil(total / q.pageSize));
  return { total, pages, page: Math.min(q.page, pages), pageSize: q.pageSize };
}
