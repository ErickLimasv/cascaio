import { ConflictException, ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { EstablishmentDTO } from './dto/establishments.js';

@Injectable()
export class EstablishmentsService {
    constructor(private prismaService: PrismaService) {}

    async create(idUsuario: number, data: EstablishmentDTO) {
        await this.establishmentAlredyExists(idUsuario, data.nome, "Esse estabelecimento já está cadastrado.")

        await this.prismaService.estabelecimento.create({
            data: {
                ...data,
                idUsuario,
            }
        })
    }

    async get(idUsuario: number) {
        const establishments = await this.prismaService.estabelecimento.findMany({
            where: {
                idUsuario
            },
            select: {
                id: true,
                nome: true
            }
        })

        return establishments;
    }

    async update(id: number, idUsuario: number, data: EstablishmentDTO) {
        await this.establishmentAlredyExists(idUsuario, data.nome, "Esse estabelecimento já está cadastrado.")
        await this.establishmentOwner(id, idUsuario, "Você não tem permissão para editar esse registro.")

        await this.prismaService.estabelecimento.update({
            where: {
                id,
                idUsuario
            },
            data
        })
    }

    async delete(id: number, idUsuario: number) {
        await this.establishmentOwner(id, idUsuario, "Você não tem permissão para excluir esse registro.")

        await this.prismaService.estabelecimento.delete({
            where: {
                id,
                idUsuario
            }
        })
    }

    private async establishmentAlredyExists(idUsuario: number, nome: string, mensagem: string) {
        const establishmentAlredyExists = await this.prismaService.estabelecimento.findUnique({
            where: {
                idUsuario_nome: {
                    idUsuario: idUsuario,
                    nome: nome
                }
            },
            select: {id: true, idUsuario: true, nome: true}
        })

        if (establishmentAlredyExists) {
            throw new ConflictException(mensagem)
        }
    }

    private async establishmentOwner(id: number, idUsuario: number, mensagem: string) {
        const establishmentOwner = await this.prismaService.estabelecimento.findUnique({
            where: {
                idUsuario,
                id
            },
            select: {id: true}
        })

        if (!establishmentOwner) {
            throw new ForbiddenException(mensagem)
        }
    }
}
