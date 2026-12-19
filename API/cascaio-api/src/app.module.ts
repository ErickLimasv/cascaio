import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module.js';
import { IncomesModule } from './incomes/incomes.module.js';
import { ExpensesModule } from './expenses/expenses.module.js';
import { EstablishmentsModule } from './establishments/establishments.module.js';
import { PrismaService } from './prisma/prisma.service.js';
import { TesteModule } from './teste/teste.module.js';

@Module({
  imports: [ConfigModule.forRoot(), AuthModule, IncomesModule, ExpensesModule, EstablishmentsModule, TesteModule],
  controllers: [],
  providers: [PrismaService],
})
export class AppModule {}
