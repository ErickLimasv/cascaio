import { RecordId } from '../common/record-id.js';
import { Controller, Post, Body, Get, HttpStatus, HttpCode, UseGuards, Req, Delete, Patch, Res } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { SignInDTO, SignUpDTO, AuthenticatedRequest, UpdateSalaryDTO, UpdateNameDTO } from './dto/auth.js';
import { AuthGuard } from './auth.guard.js';
import { AdminGuard } from './admin.guard.js';
import type { CookieOptions, Response } from "express";

const cookieOptions: CookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24, // 1 dia
};

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService,) { }

    @UseGuards(AuthGuard)
    @Get("")
    async get(@Req() request: AuthenticatedRequest) {
        return this.authService.getProfile(request.user.id);
    }

    @Post("signup")
    async signUp(
        @Body() body: SignUpDTO,
        @Res({ passthrough: true }) res: Response
    ) {
        const { acessToken } = await this.authService.signUp(body);

        res.cookie("access_token", acessToken, cookieOptions);
    }

    @Post("signin")
    @HttpCode(HttpStatus.OK)
    async signIn(
        @Body() body: SignInDTO,
        @Res({ passthrough: true }) res: Response
    ) {
        const { acessToken } = await this.authService.signIn(body);

        res.cookie("access_token", acessToken, cookieOptions);
    }

    @Post("logout")
    @HttpCode(HttpStatus.OK)
    logout(@Res({ passthrough: true }) res: Response) {
        const { maxAge: _maxAge, ...clearOptions } = cookieOptions;
        res.clearCookie("access_token", clearOptions);
    }

    @UseGuards(AuthGuard)
    @Patch("name")
    async updateName(@Req() request: AuthenticatedRequest, @Body() body: UpdateNameDTO) {
        return this.authService.updateName(request.user.id, body.name);
    }

    @UseGuards(AuthGuard)
    @Patch("salary")
    async updateSalary(@Req() request: AuthenticatedRequest, @Body() body: UpdateSalaryDTO) {
        return this.authService.updateSalary(request.user.id, body.netSalary);
    }

    @UseGuards(AuthGuard, AdminGuard)
    @Delete(":id")
    @HttpCode(HttpStatus.OK)
    async delete(@RecordId() id: number) {
        await this.authService.delete(id);
    }
}
