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
        const userId = <number>req.user.id;
        return await this.expensesService.get(userId);
    }

    @Get("/types")
    async getTypes() {
        return await this.expensesService.getTypes();
    }

    @Post()
    async create(@Req() req: AuthenticatedRequest, @Body() body: ExpensesDTO) {
        const userId = <number>req.user.id;
        await this.expensesService.create(userId, body);
    }

    @Patch(':id')
    @HttpCode(HttpStatus.OK)
    async update(
        @Param('id') id: number,
        @Req() req: AuthenticatedRequest,
        @Body() body: UpdateExpenseInput,
    ) {
        const userId = <number>req.user.id;
        await this.expensesService.update(id, userId, body);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.OK)
    async delete(@Param('id') id: number, @Req() req: AuthenticatedRequest) {
        const userId = <number>req.user.id;
        await this.expensesService.delete(id, userId);
    }
}
