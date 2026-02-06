-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Chemical" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "casNumber" TEXT,
    "category" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Chemical" ("casNumber", "category", "createdAt", "id", "name", "updatedAt") SELECT "casNumber", "category", "createdAt", "id", "name", "updatedAt" FROM "Chemical";
DROP TABLE "Chemical";
ALTER TABLE "new_Chemical" RENAME TO "Chemical";
CREATE UNIQUE INDEX "Chemical_name_key" ON "Chemical"("name");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
