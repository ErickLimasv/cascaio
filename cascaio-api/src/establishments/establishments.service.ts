import { ConflictException, ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { EstablishmentDTO } from './dto/establishments.js';

@Injectable()
export class EstablishmentsService {
    constructor(private prismaService: PrismaService) {}

    async get(userId: number) {
        const establishments = await this.prismaService.establishment.findMany({
            where: {
                userId
            },
            select: {
                id: true,
                name: true
            },
            orderBy: [
                {name: 'asc'},
                {createdAt: 'desc'}
            ]
        })

        return establishments;
    }

    async create(userId: number, data: EstablishmentDTO) {
        await this.establishmentAlredyExists(userId, data.name, "Esse estabelecimento já está cadastrado.")

        await this.prismaService.establishment.create({
            data: {
                ...data,
                userId,
            }
        })
    }

    async update(id: number, userId: number, data: EstablishmentDTO) {
        await this.establishmentAlredyExists(userId, data.name, "Esse estabelecimento já está cadastrado.")
        await this.establishmentOwner(id, userId, "Você não tem permissão para editar esse registro.")

        await this.prismaService.establishment.update({
            where: {
                id,
                userId
            },
            data
        })
    }

    async delete(id: number, userId: number) {
        await this.establishmentOwner(id, userId, "Você não tem permissão para excluir esse registro.")

        await this.prismaService.establishment.delete({
            where: {
                id,
                userId
            }
        })
    }

    private async establishmentAlredyExists(userId: number, name: string, message: string) {
        const establishmentAlredyExists = await this.prismaService.establishment.findUnique({
            where: {
                userId_name: {
                    userId,
                    name
                }
            },
            select: {id: true, userId: true, name: true}
        })

        if (establishmentAlredyExists) throw new ConflictException(message)
    }

    private async establishmentOwner(id: number, userId: number, message: string) {
        const establishmentOwner = await this.prismaService.establishment.findUnique({
            where: {
                userId,
                id
            },
            select: {id: true}
        })

        if (!establishmentOwner) throw new ForbiddenException(message)
    }
}
