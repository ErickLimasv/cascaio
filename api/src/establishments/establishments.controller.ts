import { RecordId } from '../common/record-id.js';
import { TableQueryDTO } from '../common/table-query.js';
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { EstablishmentsService } from './establishments.service.js';
import {
  EstablishmentDTO,
  EstablishmentPeriodDTO,
} from './dto/establishments.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { AuthenticatedRequest } from '../auth/dto/auth.js';

@UseGuards(AuthGuard)
@Controller('establishments')
export class EstablishmentsController {
  constructor(private readonly establishmentsService: EstablishmentsService) {}

  @Get('')
  async get(@Req() req: AuthenticatedRequest) {
    const userId = <number>req.user.id;
    return await this.establishmentsService.get(userId);
  }

  @Get('/info')
  async getAllInfo(
    @Query() period: EstablishmentPeriodDTO,
    @Req() req: AuthenticatedRequest,
  ) {
    const userId = <number>req.user.id;
    return await this.establishmentsService.getAllInfo(userId, period);
  }

  @Get('/page')
  getPage(@Req() req: AuthenticatedRequest, @Query() query: TableQueryDTO) {
    return this.establishmentsService.getPage(Number(req.user.id), query);
  }

  @Get(':id')
  async getById(@RecordId() id: number, @Req() req: AuthenticatedRequest) {
    const userId = <number>req.user.id;
    return await this.establishmentsService.getById(userId, id);
  }

  @Post()
  async create(
    @Req() req: AuthenticatedRequest,
    @Body() body: EstablishmentDTO,
  ) {
    const userId = <number>req.user.id;
    await this.establishmentsService.create(userId, body);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  async update(
    @RecordId() id: number,
    @Req() req: AuthenticatedRequest,
    @Body() body: EstablishmentDTO,
  ) {
    const userId = <number>req.user.id;
    await this.establishmentsService.update(id, userId, body);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async delete(@RecordId() id: number, @Req() req: AuthenticatedRequest) {
    const userId = <number>req.user.id;
    await this.establishmentsService.delete(id, userId);
  }
}
