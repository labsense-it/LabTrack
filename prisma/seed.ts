import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create test employee
    const employee = await prisma.employee.create({
        data: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@lab.com',
        position: 'Lab Technician',
        },
    })

  // Create test chemicals
    const ethanol = await prisma.chemical.create({
        data: {
        name: 'Ethanol',
        casNumber: '64-17-5',
        category: 'Solvent',
        hazardClass: 'GHS02',
        },
    })

    const acetone = await prisma.chemical.create({
        data: {
        name: 'Acetone',
        casNumber: '67-64-1',
        category: 'Solvent',
        },
    })

  // Create test container
    await prisma.container.create({
        data: {
        barcode: 'ETH-001-2026',
        chemicalId: ethanol.id,
        lotNumber: 'LOT12345',
        supplier: 'Sigma-Aldrich',
        initialAmount: 1000,
        currentAmount: 1000,
        unit: 'mL',
        expiryDate: new Date('2027-12-31'),
        location: 'Cabinet A-1',
        },
    })

    console.log('Seed data created')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
