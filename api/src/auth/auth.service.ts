import type { User } from '@prisma/client';
import { UnauthorizedException, Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { SignInDTO, SignUpDTO } from './dto/auth.js';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private prismaService: PrismaService, private jwtService: JwtService) {}

    async signUp(data: SignUpDTO) {
        await this.EmailAlreadyExists(data.email);

        data.password = await bcrypt.hash(data.password, 10);

        const user = await this.prismaService.user.create({data});

        return this.startSession(user);
    }

    async signIn(data: SignInDTO) {
        const user = await this.prismaService.user.findUnique({
            where: { email: data.email },
            select: { 
                id: true, 
                name: true,
                email: true, 
                password: true,
                role: true
            }
        });

        if (!user) throw new UnauthorizedException("Email ou senha inválidos.")
        
        const passwordsMatch = await bcrypt.compare(data.password, user.password);

        if (!passwordsMatch) throw new UnauthorizedException("Email ou senha inválidos.")

        return this.startSession(user);
    }

    private async startSession(user: Pick<User, 'id' | 'name' | 'email' | 'role'>) {
        const { id, name, email, role } = user;
        const acessToken = await this.jwtService.signAsync({ id, name, email, role });

        await this.prismaService.userAccess.create({
            data: { userId: id },
        });

        return { acessToken };
    }

    async getProfile(id: number) {
        const user = await this.prismaService.user.findUnique({
            where: { id },
            select: { name: true, email: true, netSalary: true },
        });
        if (!user) throw new UnauthorizedException("Usuário não encontrado.");
        return user;
    }

    async updateName(id: number, name: string) {
        await this.getProfile(id);
        return this.prismaService.user.update({
            where: { id },
            data: { name },
            select: { name: true, email: true, netSalary: true },
        });
    }

    async updateSalary(id: number, netSalary: number) {
        return this.prismaService.user.update({
            where: { id },
            data: { netSalary },
            select: { name: true, email: true, netSalary: true },
        });
    }

    async delete(id: number) {
        const user = await this.prismaService.user.findUnique({
            where: { id: id },
            select: { id: true }
        });

        if (!user) throw new NotFoundException("Usuário não encontrado.")

        await this.prismaService.user.delete({
            where: { id: id }
        });
    }

    private async EmailAlreadyExists(email: string) {
        const emailAlreadyExists = await this.prismaService.user.findUnique({
            where: { email },
            select: { email: true }
        });

        if (emailAlreadyExists) throw new ConflictException("O Email digitado já está cadastrado.")
    }
}
