import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private jwtService: JwtService) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();

        const token = request.cookies?.access_token;

        if (!token) throw new UnauthorizedException("Token de autenticação não encontrado.")

        try {
            const { id } = await this.jwtService.verifyAsync<{ id: number }>(token, {
                algorithms: ['HS256'],
            });
            if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
                throw new UnauthorizedException();
            }
            request.user = { id };
            return true;
        } catch {
            throw new UnauthorizedException("Token de autenticação inválido.");
        }
    }
}
