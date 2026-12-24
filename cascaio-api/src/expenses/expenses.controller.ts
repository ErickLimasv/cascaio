import {
    Body,
    Controller,
    Delete,
    Get,
    HttpCode,
    HttpStatus,
    Param,
    Patch,
    Post,
    Req,
    UseGuards,
} from '@nestjs/common';
import { ExpensesService } from './expenses.service.js';
import { AuthenticatedRequest } from '../auth/dto/auth.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { ExpensesDTO } from './dto/expenses.js';

type UpdateExpenseInput = Partial<ExpensesDTO>;

@UseGuards(AuthGuard)
@Controller('expenses')
export class ExpensesController {
    constructor(private expensesService: ExpensesService) { }

    @Get()
    async get(@Req() req: AuthenticatedRequest) {
        const idUsuario = <number>req.user.id;
        return await this.expensesService.get(idUsuario);
    }

    @Post()
    async create(@Req() req: AuthenticatedRequest, @Body() body: ExpensesDTO) {
        const idUsuario = <number>req.user.id;
        await this.expensesService.create(idUsuario, body);
    }

    @Patch(':id')
    @HttpCode(HttpStatus.OK)
    async update(
        @Param('id') id: number,
        @Req() req: AuthenticatedRequest,
        @Body() body: UpdateExpenseInput,
    ) {
        const idUsuario = <number>req.user.id;
        await this.expensesService.update(id, idUsuario, body);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.OK)
    async delete(@Param('id') id: number, @Req() req: AuthenticatedRequest) {
        const idUsuario = <number>req.user.id;
        await this.expensesService.delete(id, idUsuario);
    }
}
