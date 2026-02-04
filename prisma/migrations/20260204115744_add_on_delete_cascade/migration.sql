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
    "status" TEXT NOT NULL DEFAULT 'IN_USE',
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
CREATE TABLE "new_Project" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "description" TEXT,
    "startDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endDate" DATETIME,
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "employeeId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Project_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Project" ("code", "createdAt", "description", "employeeId", "endDate", "id", "name", "startDate", "status", "updatedAt") SELECT "code", "createdAt", "description", "employeeId", "endDate", "id", "name", "startDate", "status", "updatedAt" FROM "Project";
DROP TABLE "Project";
ALTER TABLE "new_Project" RENAME TO "Project";
CREATE UNIQUE INDEX "Project_code_key" ON "Project"("code");
CREATE TABLE "new_UsageLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "containerId" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "employeeId" TEXT NOT NULL,
    "amountUsed" REAL NOT NULL,
    "usageDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "UsageLog_containerId_fkey" FOREIGN KEY ("containerId") REFERENCES "Container" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "UsageLog_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "UsageLog_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_UsageLog" ("amountUsed", "containerId", "createdAt", "employeeId", "id", "notes", "projectId", "usageDate") SELECT "amountUsed", "containerId", "createdAt", "employeeId", "id", "notes", "projectId", "usageDate" FROM "UsageLog";
DROP TABLE "UsageLog";
ALTER TABLE "new_UsageLog" RENAME TO "UsageLog";
CREATE INDEX "UsageLog_containerId_idx" ON "UsageLog"("containerId");
CREATE INDEX "UsageLog_projectId_idx" ON "UsageLog"("projectId");
CREATE INDEX "UsageLog_employeeId_idx" ON "UsageLog"("employeeId");
CREATE INDEX "UsageLog_usageDate_idx" ON "UsageLog"("usageDate");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
