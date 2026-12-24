import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { EstablishmentsService } from './establishments.service.js';
import { EstablishmentDTO } from './dto/establishments.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { AuthenticatedRequest } from '../auth/dto/auth.js';

@UseGuards(AuthGuard)
@Controller('establishments')
export class EstablishmentsController {
    constructor(private readonly establishmentsService: EstablishmentsService) {}

    @Get()
    async get(
        @Req() req: AuthenticatedRequest
    ) {
        const idUsuario = <number>req.user.id;
        return await this.establishmentsService.get(idUsuario);
    }

    @Post()
    async create(
        @Req() req: AuthenticatedRequest,
        @Body() body: EstablishmentDTO
    ) {
        const idUsuario = <number>req.user.id;
        await this.establishmentsService.create(idUsuario, body);
    }

    @Patch(":id")
    @HttpCode(HttpStatus.OK)
    async update(
        @Param('id') id: number,
        @Req() req: AuthenticatedRequest,
        @Body() body: EstablishmentDTO
    ) {
        const idUsuario = <number>req.user.id;
        await this.establishmentsService.update(id, idUsuario, body);
    }

    @Delete(":id")
     @HttpCode(HttpStatus.OK)
    async delete(
        @Param('id') id: number,
        @Req() req: AuthenticatedRequest
    ) {
        const idUsuario = <number>req.user.id;
        await this.establishmentsService.delete(id, idUsuario);
    }
}

