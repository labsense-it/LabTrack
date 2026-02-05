-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Container" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "barcode" TEXT NOT NULL,
    "chemicalId" TEXT NOT NULL,
    "lotNumber" TEXT NOT NULL,
    "supplier" TEXT NOT NULL,
    "receiveDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiryDate" DATETIME,
    "openingDate" DATETIME,
    "initialAmount" REAL NOT NULL,
    "currentAmount" REAL NOT NULL,
    "unit" TEXT NOT NULL,
    "location" TEXT,
    "status" TEXT NOT NULL DEFAULT 'NOT_OPENED',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Container_chemicalId_fkey" FOREIGN KEY ("chemicalId") REFERENCES "Chemical" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Container" ("barcode", "chemicalId", "createdAt", "currentAmount", "expiryDate", "id", "initialAmount", "location", "lotNumber", "openingDate", "receiveDate", "status", "supplier", "unit", "updatedAt") SELECT "barcode", "chemicalId", "createdAt", "currentAmount", "expiryDate", "id", "initialAmount", "location", "lotNumber", "openingDate", "receiveDate", "status", "supplier", "unit", "updatedAt" FROM "Container";
DROP TABLE "Container";
ALTER TABLE "new_Container" RENAME TO "Container";
CREATE UNIQUE INDEX "Container_barcode_key" ON "Container"("barcode");
CREATE INDEX "Container_chemicalId_idx" ON "Container"("chemicalId");
CREATE INDEX "Container_status_idx" ON "Container"("status");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
