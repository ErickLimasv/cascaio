-- CreateEnum
CREATE TYPE "papelUsuario" AS ENUM ('ADMIN', 'USUARIO');

-- AlterTable
ALTER TABLE "usuarios" ADD COLUMN     "papel" "papelUsuario" NOT NULL DEFAULT 'USUARIO';
