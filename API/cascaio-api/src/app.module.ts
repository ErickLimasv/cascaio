import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module.js';
import { IncomesModule } from './incomes/incomes.module.js';
import { ExpensesModule } from './expenses/expenses.module.js';
import { EstablishmentModule } from './establishment/establishment.module.js';
import { PrismaService } from './prisma/prisma.service.js';

@Module({
  imports: [ConfigModule.forRoot(), AuthModule, IncomesModule, ExpensesModule, EstablishmentModule],
  controllers: [],
  providers: [PrismaService],
})
export class AppModule {}
