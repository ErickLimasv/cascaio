import { ValidationPipe, type INestApplication } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import type { Express, NextFunction, Request, Response } from 'express';
import { rateLimit } from 'express-rate-limit';

export function configureHttp(app: INestApplication) {
  app.enableCors({ origin: process.env.CORS_ORIGIN ?? false, credentials: true });
  app.use(cookieParser());
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.removeHeader('X-Powered-By');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    next();
  });
  const server: Express = app.getHttpAdapter().getInstance();
  // Only the Compose deployment has one proxy and no published API port.
  if (process.env.BEHIND_CADDY === 'true') server.set('trust proxy', 1);
  const limits = {
    windowMs: 60_000,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
      statusCode: 429,
      message: 'Muitas tentativas. Aguarde e tente novamente.',
    },
  } as const;
  server.use(rateLimit({ ...limits, limit: 120 }));
  server.post('/auth/signin', rateLimit({
    ...limits, limit: 5, skipSuccessfulRequests: true,
  }));
  server.post('/auth/signup', rateLimit({
    ...limits, limit: 3, windowMs: 3_600_000,
  }));
  server.use(rateLimit({
    ...limits, limit: 30,
    skip: req => ['GET', 'HEAD', 'OPTIONS'].includes(req.method),
  }));
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));
}
