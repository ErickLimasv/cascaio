/*
  Warnings:

  - You are about to drop the column `type` on the `incomes` table. All the data in the column will be lost.
  - Added the required column `income_type` to the `incomes` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "incomes" DROP COLUMN "type",
ADD COLUMN     "income_type" "IncomeType" NOT NULL;
