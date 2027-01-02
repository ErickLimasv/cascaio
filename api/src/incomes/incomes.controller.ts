import { TableQueryDTO } from '../common/table-query.js';
import { Query } from '@nestjs/common';
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { IncomesService } from './incomes.service.js';
import { AuthenticatedRequest } from '../auth/dto/auth.js';
import { IncomesDTO, UpdateIncomeDTO } from './dto/incomes.js';
import { AuthGuard } from '../auth/auth.guard.js';

@UseGuards(AuthGuard)
@Controller('incomes')
export class IncomesController {
  constructor(private incomesService: IncomesService) {}

  @Get('page')
  getPage(@Req() req: AuthenticatedRequest, @Query() query: TableQueryDTO) {
    return this.incomesService.getPage(Number(req.user.id), query);
  }

  @Get()
  get(@Req() req: AuthenticatedRequest) {
    const userId = req.user.id;
    return this.incomesService.get(userId);
  }

  @Post()
  async create(@Req() req: AuthenticatedRequest, @Body() body: IncomesDTO) {
    const userId = req.user.id;
    await this.incomesService.create(userId, body);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthenticatedRequest,
    @Body() body: UpdateIncomeDTO,
  ) {
    const userId = req.user.id;
    await this.incomesService.update(id, userId, body);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async delete(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthenticatedRequest,
  ) {
    const userId = req.user.id;
    await this.incomesService.delete(id, userId);
  }
}
