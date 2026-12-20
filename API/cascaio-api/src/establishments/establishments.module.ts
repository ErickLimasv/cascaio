import { Module } from '@nestjs/common';
import { EstablishmentsController } from './establishments.controller.js';
import { EstablishmentsService } from './establishments.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Module({
  controllers: [EstablishmentsController],
  providers: [EstablishmentsService, PrismaService]
})
export class EstablishmentsModule {}
