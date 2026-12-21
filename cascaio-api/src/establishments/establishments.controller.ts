import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { EstablishmentsService } from './establishments.service.js';
import { EstablishmentDTO } from './dto/establishments.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { AuthenticatedRequest } from '../auth/dto/auth.js';

@Controller('establishments')
export class EstablishmentsController {
    constructor(private readonly establishmentsService: EstablishmentsService) {}

    @UseGuards(AuthGuard)
    @Get()
    async get(
        @Req() req: AuthenticatedRequest
    ) {
        const idUsuario = <number>req.user.id;
        return await this.establishmentsService.get(idUsuario);
    }

    @UseGuards(AuthGuard)
    @Post()
    async create(
        @Req() req: AuthenticatedRequest,
        @Body() body: EstablishmentDTO
    ) {
        const idUsuario = <number>req.user.id;
        await this.establishmentsService.create(idUsuario, body);
    }

    @UseGuards(AuthGuard)
    @Patch(":id")
    async update(
        @Param('id') id: number,
        @Req() req: AuthenticatedRequest,
        @Body() body: EstablishmentDTO
    ) {
        const idUsuario = <number>req.user.id;
        await this.establishmentsService.update(id, idUsuario, body);
    }

    @UseGuards(AuthGuard)
    @Delete(":id")
    async delete(
        @Param('id') id: number,
        @Req() req: AuthenticatedRequest
    ) {
        const idUsuario = <number>req.user.id;
        await this.establishmentsService.delete(id, idUsuario);
    }
}

