# Cascaio

Site de controle financeiro pessoal desenvolvido para a Atividade Extensionista II da UNINTER, organizado em monorepo com `api` (NestJS + Prisma + PostgreSQL) e `web` (React + Vite).

## Estrutura

- `api/` — API NestJS, `schema.prisma` e `seed.ts`
- `web/` — Front-end React + Vite
- `docker-compose.yml` — PostgreSQL local na porta `2222`

## Como rodar

1. Suba o banco:
   ```bash
   docker compose up -d
   ```
2. Configure o `.env` em `api/` com a `DATABASE_URL` apontando para `localhost:2222` (sem caracteres especiais sem encoding na senha).
3. Em `api/`, rode:
   ```bash
   npm install
   npx prisma migrate dev --name init
   npx prisma db seed
   npm run start:dev
   ```
4. Em `web/`, rode:
   ```bash
   npm install
   npm run dev
   ```