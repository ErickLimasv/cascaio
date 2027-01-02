import { PrismaService } from "../prisma/prisma.service.js";
import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";

@Injectable()
export class AdminGuard implements CanActivate {
    constructor(private readonly prisma: PrismaService) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();

        const id = request.user?.id;
        if (!id) throw new ForbiddenException("Acesso restrito.");
        const user = await this.prisma.user.findUnique({ where: { id }, select: { role: true } });
        if (user?.role !== 'ADMIN') throw new ForbiddenException("Acesso restrito.")

        return true
    }
}