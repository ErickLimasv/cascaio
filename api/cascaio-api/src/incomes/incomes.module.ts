import { Module } from '@nestjs/common';
import { IncomesController } from './incomes.controller.js';
import { IncomesService } from './incomes.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Module({
  controllers: [IncomesController],
  providers: [IncomesService, PrismaService]
})
export class IncomesModule {}
