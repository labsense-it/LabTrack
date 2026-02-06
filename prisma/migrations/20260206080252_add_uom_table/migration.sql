/*
  Warnings:

  - You are about to drop the column `unit` on the `Container` table. All the data in the column will be lost.
  - Added the required column `uomId` to the `Container` table without a default value. This is not possible if the table is not empty.

*/
-- CreateTable
CREATE TABLE "UoM" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "symbol" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "baseUnit" TEXT NOT NULL,
    "conversionToBase" REAL NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Container" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "barcode" TEXT NOT NULL,
    "chemicalId" TEXT NOT NULL,
    "lotNumber" TEXT NOT NULL,
    "supplier" TEXT NOT NULL,
    "receiveDate" DATETIME,
    "expiryDate" DATETIME,
    "openingDate" DATETIME,
    "initialAmount" REAL NOT NULL,
    "currentAmount" REAL NOT NULL,
    "uomId" TEXT NOT NULL,
    "location" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Container_chemicalId_fkey" FOREIGN KEY ("chemicalId") REFERENCES "Chemical" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Container_uomId_fkey" FOREIGN KEY ("uomId") REFERENCES "UoM" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Container" ("barcode", "chemicalId", "createdAt", "currentAmount", "expiryDate", "id", "initialAmount", "location", "lotNumber", "openingDate", "receiveDate", "supplier", "updatedAt") SELECT "barcode", "chemicalId", "createdAt", "currentAmount", "expiryDate", "id", "initialAmount", "location", "lotNumber", "openingDate", "receiveDate", "supplier", "updatedAt" FROM "Container";
DROP TABLE "Container";
ALTER TABLE "new_Container" RENAME TO "Container";
CREATE UNIQUE INDEX "Container_barcode_key" ON "Container"("barcode");
CREATE INDEX "Container_chemicalId_idx" ON "Container"("chemicalId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "UoM_symbol_key" ON "UoM"("symbol");
