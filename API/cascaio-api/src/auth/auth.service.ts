import { UnauthorizedException, Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { SignInDTO, SignUpDTO } from './dto/auth.js';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private prismaService: PrismaService, private jwtService: JwtService) {}

    async signUp(data: SignUpDTO) {
        const emailAlreadyExists = await this.prismaService.usuario.findUnique({
            where: { email: data.email },
            select: {email: true}
        });

        if (emailAlreadyExists) {
            throw new ConflictException("O Email digitado já está cadastrado.");
        }

        data.senha = await bcrypt.hash(data.senha, 10);

        await this.prismaService.usuario.create({
            data: data
        });
    }

    async signIn(data: SignInDTO) {
        const user = await this.prismaService.usuario.findUnique({
            where: { email: data.email },
            select: { 
                id: true, 
                nome: true,
                email: true, 
                senha: true,
                papel: true
            }
        });

        if (!user) {
            throw new UnauthorizedException("Email ou senha inválidos.");
        }
        
        const passwordsMatch = await bcrypt.compare(data.senha, user.senha);

        if (!passwordsMatch) {
            throw new UnauthorizedException("Email ou senha inválidos.");
        }

        const acessToken = await this.jwtService.signAsync({
            id: user.id,
            nome: user.nome,
            email: user.email,
            papel: user.papel
        })

        return { acessToken };
    }

    async getUserByEmail(email: string) {
        const user = await this.prismaService.usuario.findUnique({
            where: { email: email },
            select: {
                id: true,
                nome: true,
                email: true,
            }
        });
        
        return user;
    }

    async deleteUser(id: number) {
        const user = await this.prismaService.usuario.findUnique({
            where: { id: id },
            select: { id: true }
        });

        if (!user) {
            throw new NotFoundException("Usuário não encontrado.");
        }

        await this.prismaService.usuario.delete({
            where: { id: id }
        });
    }
}
