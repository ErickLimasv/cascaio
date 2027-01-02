import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { AuthenticatedRequest } from "./dto/auth.js";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private jwtService: JwtService) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();

        const token = request.cookies?.access_token;

        if (!token) throw new UnauthorizedException("Token de autenticação não encontrado.")

        try {
            request.user = await this.jwtService.verifyAsync<AuthenticatedRequest>(token, {
               secret: process.env.JWT_SECRET 
            });

            return true;
        } catch {
            throw new UnauthorizedException("Token de autenticação inválido.");
        }
    }
}
