import { RecordId } from '../common/record-id.js';
import { TableQueryDTO } from '../common/table-query.js';
import { Query } from '@nestjs/common';
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ExpensesService } from './expenses.service.js';
import { AuthenticatedRequest } from '../auth/dto/auth.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { ExpensesDTO, UpdateExpenseDTO } from './dto/expenses.js';

@UseGuards(AuthGuard)
@Controller('expenses')
export class ExpensesController {
  constructor(private expensesService: ExpensesService) {}

  @Get('page')
  getPage(@Req() req: AuthenticatedRequest, @Query() query: TableQueryDTO) {
    return this.expensesService.getPage(Number(req.user.id), query);
  }

  @Get()
  async get(@Req() req: AuthenticatedRequest) {
    const userId = <number>req.user.id;
    return await this.expensesService.get(userId);
  }

  @Get('/types')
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
    @RecordId() id: number,
    @Req() req: AuthenticatedRequest,
    @Body() body: UpdateExpenseDTO,
  ) {
    const userId = <number>req.user.id;
    await this.expensesService.update(id, userId, body);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async delete(@RecordId() id: number, @Req() req: AuthenticatedRequest) {
    const userId = <number>req.user.id;
    await this.expensesService.delete(id, userId);
  }
}
