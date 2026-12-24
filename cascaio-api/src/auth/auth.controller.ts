import { Controller, Post, Body, Get, HttpStatus, HttpCode, UseGuards, Req, Delete, Param, Patch } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { SignInDTO, SignUpDTO, AuthenticatedRequest } from './dto/auth.js';
import { AuthGuard } from './auth.guard.js';
import { AdminGuard } from './admin.guard.js';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}

    @UseGuards(AuthGuard)
    @Get("")
    async get(@Req() request: AuthenticatedRequest) {
        return request['user'];
    }

    @Post("signup")
    async signUp(@Body() body: SignUpDTO) {
        await this.authService.signUp(body);
    }

    @Post("signin")
    @HttpCode(HttpStatus.OK)
    async signIn(@Body() body: SignInDTO) {
        return await this.authService.signIn(body);
    }

    @UseGuards(AuthGuard)
    @Patch(":id")
    @HttpCode(HttpStatus.OK)
    async update(
        @Param('id') id: number,
        @Body() body: SignUpDTO

    ) {
        return;
    }

    @UseGuards(AuthGuard, AdminGuard)
    @Delete(":id")
     @HttpCode(HttpStatus.OK)
    async delete(@Param('id') id: number) {
        await this.authService.delete(id);
    }
}
