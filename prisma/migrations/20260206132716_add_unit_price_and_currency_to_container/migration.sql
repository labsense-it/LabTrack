-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Container" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "barcode" TEXT NOT NULL,
    "chemicalId" TEXT NOT NULL,
    "lotNumber" TEXT NOT NULL,
    "supplier" TEXT NOT NULL,
    "receiveDate" DATETIME NOT NULL,
    "expiryDate" DATETIME,
    "openingDate" DATETIME,
    "initialAmount" REAL NOT NULL,
    "currentAmount" REAL NOT NULL,
    "uomId" TEXT NOT NULL,
    "unitPrice" REAL,
    "currency" TEXT NOT NULL DEFAULT 'EUR',
    "location" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Container_chemicalId_fkey" FOREIGN KEY ("chemicalId") REFERENCES "Chemical" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Container_uomId_fkey" FOREIGN KEY ("uomId") REFERENCES "UoM" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Container" ("barcode", "chemicalId", "createdAt", "currentAmount", "expiryDate", "id", "initialAmount", "location", "lotNumber", "openingDate", "receiveDate", "supplier", "uomId", "updatedAt") SELECT "barcode", "chemicalId", "createdAt", "currentAmount", "expiryDate", "id", "initialAmount", "location", "lotNumber", "openingDate", "receiveDate", "supplier", "uomId", "updatedAt" FROM "Container";
DROP TABLE "Container";
ALTER TABLE "new_Container" RENAME TO "Container";
CREATE UNIQUE INDEX "Container_barcode_key" ON "Container"("barcode");
CREATE INDEX "Container_chemicalId_idx" ON "Container"("chemicalId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
