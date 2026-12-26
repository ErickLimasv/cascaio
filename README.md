# Cascaio

Site de controle financeiro pessoal para a Atividade Extensionista II da UNINTER, organizado em monorepo com `api` (NestJS + Prisma + PostgreSQL) e `web` (React + Vite).

## Estrutura

- `api/` — API NestJS, `schema.prisma` e `docker-compose.yml`
- `web/` — Front-end React + Vite

## Como rodar

1. Configure o seu `.env` em `api/` e `web/` com base no `.env.example`.
2. Suba o banco:
   ```bash
   docker compose up -d
   ```
3. Em `api/`, rode:
   ```bash
   npm install
   npx prisma migrate dev --name init
   npx prisma db seed
   ```
4. Em `web/`, rode:
   ```bash
   npm install
   ```
5. Na pasta raiz, rode:
   ```bash
   npm run api:dev
   ```
   ```bash
   npm run web:dev
   ```
