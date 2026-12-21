import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import type { Request } from 'express';
import { AuthenticatedRequest } from "./dto/auth.js";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private jwtService: JwtService) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();

        const token = this.extractToken(request);

        if (!token) {
            throw new UnauthorizedException("Token de autenticação não encontrado.");
        }

        try {
            const payload = await this.jwtService.verifyAsync<AuthenticatedRequest>(token, {
               secret: process.env.JWT_SECRET 
            });

            request.user = payload;
            return true;
        } catch {
            throw new UnauthorizedException("Token de autenticação inválido.");
        }
    }

    private extractToken(request: Request): string | undefined {
        const [type, token] = request.headers["authorization"]?.split(" ") ?? [];
        return type === "Bearer" ? token : undefined;
    }
}