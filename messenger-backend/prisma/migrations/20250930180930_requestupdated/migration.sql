/*
  Warnings:

  - You are about to drop the column `fromId` on the `Request` table. All the data in the column will be lost.
  - Added the required column `requestfromId` to the `Request` table without a default value. This is not possible if the table is not empty.
  - Added the required column `requesttoId` to the `Request` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."Request" DROP CONSTRAINT "Request_fromId_fkey";

-- AlterTable
ALTER TABLE "public"."Request" DROP COLUMN "fromId",
ADD COLUMN     "requestfromId" INTEGER NOT NULL,
ADD COLUMN     "requesttoId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."Request" ADD CONSTRAINT "Request_requestfromId_fkey" FOREIGN KEY ("requestfromId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Request" ADD CONSTRAINT "Request_requesttoId_fkey" FOREIGN KEY ("requesttoId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
