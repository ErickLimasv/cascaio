/*
  Warnings:

  - A unique constraint covering the columns `[id_usuario,nome]` on the table `estabelecimentos` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "estabelecimentos_id_usuario_nome_key" ON "estabelecimentos"("id_usuario", "nome");
