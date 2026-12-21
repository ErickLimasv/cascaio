/*
  Warnings:

  - The `papel` column on the `usuarios` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "PapelUsuario" AS ENUM ('ADMIN', 'USUARIO');

-- AlterTable
ALTER TABLE "usuarios" DROP COLUMN "papel",
ADD COLUMN     "papel" "PapelUsuario" NOT NULL DEFAULT 'USUARIO';

-- DropEnum
DROP TYPE "papelUsuario";
