import { CurrancyCategory, PrismaClient, UoMCategory } from "@prisma/client";
import { symbol } from "zod";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting seed...");

  // 1. Seed Chemicals
  console.log("Seeding chemicals...");
  const ethanol = await prisma.chemical.upsert({
    where: { name: "Ethanol" },
    update: {},
    create: {
      name: "Ethanol",
      casNumber: "64-17-5",
      category: "Solvent",
    },
  });

  const acetone = await prisma.chemical.upsert({
    where: { name: "Acetone" },
    update: {},
    create: {
      name: "Acetone",
      casNumber: "67-64-1",
      category: "Solvent",
    },
  });

  const hcl = await prisma.chemical.upsert({
    where: { name: "Hydrochloric Acid" },
    update: {},
    create: {
      name: "Hydrochloric Acid",
      casNumber: "7647-01-0",
      category: "Reagent",
    },
  });

  const nacl = await prisma.chemical.upsert({
    where: { name: "Sodium Chloride" },
    update: {},
    create: {
      name: "Sodium Chloride",
      casNumber: "7647-14-5",
      category: "Standard",
    },
  });

  // 2. Seed Employees
  console.log("Seeding employees...");
  const employee1 = await prisma.employee.upsert({
    where: { email: "ana.horvat@labsense.hr" },
    update: {},
    create: {
      firstName: "Ana",
      lastName: "Horvat",
      email: "ana.horvat@labsense.hr",
      position: "Senior Chemist",
    },
  });

  const employee2 = await prisma.employee.upsert({
    where: { email: "marko.kovac@labsense.hr" },
    update: {},
    create: {
      firstName: "Marko",
      lastName: "Kovač",
      email: "marko.kovac@labsense.hr",
      position: "Lab Technician",
    },
  });

  const employee3 = await prisma.employee.upsert({
    where: { email: "petra.novak@labsense.hr" },
    update: {},
    create: {
      firstName: "Petra",
      lastName: "Novak",
      email: "petra.novak@labsense.hr",
      position: "QC Manager",
    },
  });

  // 3. Seed Projects
  console.log("Seeding projects...");
  const project1 = await prisma.project.upsert({
    where: { code: "PSS-2026-001" },
    update: {},
    create: {
      name: "Pharmaceutical Stability Study",
      code: "PSS-2026-001",
      description: "Long-term stability testing for Product XYZ",
      employeeId: employee1.id,
      startDate: new Date("2026-01-15"),
    },
  });

  const project2 = await prisma.project.upsert({
    where: { code: "MVP-2026-002" },
    update: {},
    create: {
      name: "Method Validation Protocol",
      code: "MVP-2026-002",
      description: "HPLC method validation for new assay",
      employeeId: employee3.id,
      startDate: new Date("2026-02-01"),
    },
  });

  const project3 = await prisma.project.upsert({
    where: { code: "RMT-2025-045" },
    update: {},
    create: {
      name: "Raw Material Testing",
      code: "RMT-2025-045",
      description: "Incoming QC testing of raw materials",
      employeeId: employee2.id,
      startDate: new Date("2025-11-01"),
      endDate: new Date("2026-01-31"),
    },
  });

  // 4. Seed UoM
  console.log("Seeding units of measurement...")
  const mL = await prisma.uoM.upsert({
    where: { symbol: "mL" },
    update: {},
    create: {
      symbol: "mL",
      category: UoMCategory.VOLUME, 
      baseUnit: "mL",
      conversionToBase: 1
    }
  });

  const L = await prisma.uoM.upsert({
    where: { symbol: "L" },
    update: {},
    create: {
      symbol: "L",
      category: UoMCategory.VOLUME, 
      baseUnit: "mL",
      conversionToBase: 1000
    }
  });

  const uL = await prisma.uoM.upsert({
    where: { symbol: "uL" },
    update: {},
    create: {
      symbol: "uL",
      category: UoMCategory.VOLUME, 
      baseUnit: "mL",
      conversionToBase: 0.001
    }
  });

  const g = await prisma.uoM.upsert({
    where: { symbol: "g" },
    update: {},
    create: {
      symbol: "g",
      category: UoMCategory.MASS, 
      baseUnit: "g",
      conversionToBase: 1
    }
  });

  const kg = await prisma.uoM.upsert({
    where: { symbol: "kg" },
    update: {},
    create: {
      symbol: "kg",
      category: UoMCategory.MASS, 
      baseUnit: "g",
      conversionToBase: 1000
    }
  });

  const mg = await prisma.uoM.upsert({
    where: { symbol: "mg" },
    update: {},
    create: {
      symbol: "mg",
      category: UoMCategory.MASS, 
      baseUnit: "g",
      conversionToBase: 0.001
    }
  });

  // Count units
  const units = await prisma.uoM.upsert({
    where: { symbol: "units" },
    update: {},
    create: {
      symbol: "units",
      category: UoMCategory.COUNT,
      baseUnit: "units",
      conversionToBase: 1,
    },
  });

  // 5. Seed Containers
  console.log("Seeding containers...");
  const container1 = await prisma.container.upsert({
    where: { barcode: "ETH-2026-001" },
    update: {},
    create: {
      barcode: "ETH-2026-001",
      chemicalId: ethanol.id,
      lotNumber: "LOT-ETH-20260115",
      supplier: "Sigma-Aldrich",
      receiveDate: new Date("2026-01-15"),
      expiryDate: new Date("2028-01-15"),
      openingDate: new Date("2026-01-20"),
      initialAmount: 2500,
      currentAmount: 2500,
      uomId: mL.id,
      unitPrice: 10,
      currency: CurrancyCategory.EUR,
      location: "Cabinet A1-Shelf 2",
    },
  });

  const container2 = await prisma.container.upsert({
    where: { barcode: "ACE-2026-001" },
    update: {},
    create: {
      barcode: "ACE-2026-001",
      chemicalId: acetone.id,
      lotNumber: "LOT-ACE-20260110",
      supplier: "Merck",
      receiveDate: new Date("2026-01-10"),
      expiryDate: new Date("2027-01-10"),
      openingDate: new Date("2026-01-15"),
      initialAmount: 1000,
      currentAmount: 450,
      uomId: mL.id,
      unitPrice: 15,
      currency: CurrancyCategory.EUR,
      location: "Cabinet A1-Shelf 3",
    },
  });

  const container3 = await prisma.container.upsert({
    where: { barcode: "HCL-2025-045" },
    update: {},
    create: {
      barcode: "HCL-2025-045",
      chemicalId: hcl.id,
      lotNumber: "LOT-HCL-20251201",
      supplier: "VWR",
      receiveDate: new Date("2025-12-01"),
      expiryDate: new Date("2027-12-01"),
      openingDate: new Date("2025-12-05"),
      initialAmount: 500,
      currentAmount: 0,
      uomId: mL.id,
      unitPrice: 20,
      currency: CurrancyCategory.EUR,
      location: "Acid Cabinet",
    },
  });

  const container4 = await prisma.container.upsert({
    where: { barcode: "NACL-2026-002" },
    update: {},
    create: {
      barcode: "NACL-2026-002",
      chemicalId: nacl.id,
      lotNumber: "LOT-NACL-20260201",
      supplier: "Sigma-Aldrich",
      receiveDate: new Date("2026-02-01"),
      expiryDate: new Date("2029-02-01"),
      initialAmount: 5000,
      currentAmount: 5000,
      uomId: g.id,
      unitPrice: 100,
      currency: CurrancyCategory.EUR,
      location: "Cabinet B2-Shelf 1",
    },
  });

  // 6. Seed Usage Logs (using upsert individually)
  console.log("Seeding usage logs...");
  
  await prisma.usageLog.upsert({
    where: { id: "usage-1" },
    update: {},
    create: {
      id: "usage-1",
      containerId: container1.id,
      projectId: project1.id,
      employeeId: employee1.id,
      amountUsed: 250,
      usageDate: new Date("2026-01-20"),
      notes: "Initial sample preparation for stability study",
    },
  });

  await prisma.usageLog.upsert({
    where: { id: "usage-2" },
    update: {},
    create: {
      id: "usage-2",
      containerId: container1.id,
      projectId: project1.id,
      employeeId: employee2.id,
      amountUsed: 200,
      usageDate: new Date("2026-01-25"),
      notes: "Repeat testing - batch 001",
    },
  });

  await prisma.usageLog.upsert({
    where: { id: "usage-3" },
    update: {},
    create: {
      id: "usage-3",
      containerId: container1.id,
      projectId: project2.id,
      employeeId: employee3.id,
      amountUsed: 200,
      usageDate: new Date("2026-02-02"),
      notes: "Method validation - precision test",
    },
  });

  await prisma.usageLog.upsert({
    where: { id: "usage-4" },
    update: {},
    create: {
      id: "usage-4",
      containerId: container2.id,
      projectId: project2.id,
      employeeId: employee3.id,
      amountUsed: 300,
      usageDate: new Date("2026-02-03"),
      notes: "Cleaning glassware for validation",
    },
  });

  await prisma.usageLog.upsert({
    where: { id: "usage-5" },
    update: {},
    create: {
      id: "usage-5",
      containerId: container2.id,
      projectId: project1.id,
      employeeId: employee1.id,
      amountUsed: 250,
      usageDate: new Date("2026-01-22"),
      notes: "Extraction procedure",
    },
  });

  await prisma.usageLog.upsert({
    where: { id: "usage-6" },
    update: {},
    create: {
      id: "usage-6",
      containerId: container3.id,
      projectId: project3.id,
      employeeId: employee2.id,
      amountUsed: 500,
      usageDate: new Date("2025-12-15"),
      notes: "pH adjustment for raw material testing - depleted container",
    },
  });

  console.log("Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
