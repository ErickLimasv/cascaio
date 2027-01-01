import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { IncomesService } from './incomes.service.js';
import { AuthenticatedRequest } from '../auth/dto/auth.js';
import { IncomesDTO, UpdateIncomeDTO } from './dto/incomes.js';
import { AuthGuard } from '../auth/auth.guard.js';

@UseGuards(AuthGuard)
@Controller('incomes')
export class IncomesController {
    constructor(private incomesService: IncomesService) { }

    @Get()
    async get(@Req() req: AuthenticatedRequest) {
        const userId = await <number>req.user.id;
        return await this.incomesService.get(userId)
    }

    @Post()
    async create(
        @Req() req: AuthenticatedRequest,
        @Body() body: IncomesDTO
    ) {
        const userId = await <number>req.user.id;
        await this.incomesService.create(userId, body)
    }

    @Patch(":id")
    @HttpCode(HttpStatus.OK)
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Req() req: AuthenticatedRequest,
        @Body() body: UpdateIncomeDTO
    ) {
        const userId = await <number>req.user.id;
        await this.incomesService.update(id, userId, body)
    }

    @Delete(":id")
    @HttpCode(HttpStatus.OK)
    async delete(
        @Param('id', ParseIntPipe) id: number,
        @Req() req: AuthenticatedRequest
    ) {
        const userId = await <number>req.user.id;
        await this.incomesService.delete(id, userId)
    }
}
