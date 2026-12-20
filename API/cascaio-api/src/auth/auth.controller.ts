import { Controller, Post, Body, Get, HttpStatus, HttpCode, UseGuards, Req, Delete, Param } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { SignInDTO, SignUpDTO, AuthenticatedRequest } from './dto/auth.js';
import { AuthGuard } from './auth.guard.js';
import { AdminGuard } from './admin.guard.js';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}

    @UseGuards(AuthGuard)
    @Get("user")
    async getUser(@Req() request: AuthenticatedRequest) {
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

    @UseGuards(AuthGuard, AdminGuard)
    @Delete("user/:id")
    async deleteUser(@Param('id') id: number) {
        await this.authService.deleteUser(id);
    }
}
