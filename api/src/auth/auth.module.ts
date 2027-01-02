import { ConfigService } from '@nestjs/config';
import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [JwtModule.registerAsync({
    global: true,
    inject: [ConfigService],
    useFactory: (config: ConfigService) => {
      const secret = config.getOrThrow<string>('SECRET_KEY');
      if (!secret.trim()) throw new Error('SECRET_KEY não configurada');
      return { secret, signOptions: { expiresIn: 86400 } };
    },
  })],
  providers: [AuthService, PrismaService],
  controllers: [AuthController]
})
export class AuthModule {}
