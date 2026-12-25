import { Module } from '@nestjs/common';
import { ExpensesController } from './expenses.controller.js';
import { ExpensesService } from './expenses.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Module({
  controllers: [ExpensesController],
  providers: [ExpensesService, PrismaService]
})
export class ExpensesModule {}
