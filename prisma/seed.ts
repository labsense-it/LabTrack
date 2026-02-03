import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    // Create admin employee
    const admin = await prisma.employee.upsert({
        where: { email: 'admin@lab.com' },
        update: {},
        create: {
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@lab.com',
        position: 'Lab Manager',
        },
    })

    // Create additional employees
    const john = await prisma.employee.upsert({
        where: { email: 'john.doe@lab.com' },
        update: {},
        create: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@lab.com',
        position: 'Lab Technician',
        },
    })

    // Create test projects
    const project1 = await prisma.project.upsert({
        where: { code: 'QC-2026-001' },
        update: {},
        create: {
        name: 'Quality Control Analysis',
        code: 'QC-2026-001',
        description: 'Routine QC testing for batch release',
        status: 'ACTIVE',
        },
    })

    const project2 = await prisma.project.upsert({
        where: { code: 'MD-2026-002' },
        update: {},
        create: {
        name: 'Method Development',
        code: 'MD-2026-002',
        description: 'HPLC method development for new product',
        status: 'ACTIVE',
        },
    })

    const project3 = await prisma.project.upsert({
        where: { code: 'ST-2026-003' },
        update: {},
        create: {
        name: 'Stability Testing',
        code: 'ST-2026-003',
        description: 'Long-term stability study',
        status: 'ACTIVE',
        },
    })

    // Assign employees to projects
    await prisma.projectEmployee.upsert({
    where: {
        projectId_employeeId: {
        projectId: project1.id,
        employeeId: admin.id,
        },
    },
    update: {},
    create: {
        projectId: project1.id,
        employeeId: admin.id,
        role: 'Project Lead',
    },
    })

    await prisma.projectEmployee.upsert({
    where: {
        projectId_employeeId: {
        projectId: project2.id,
        employeeId: john.id,
        },
    },
    update: {},
    create: {
        projectId: project2.id,
        employeeId: john.id,
        role: 'Analyst',
    },
    })


    // Create test chemicals
    const ethanol = await prisma.chemical.upsert({
        where: { name: 'Ethanol' },
        update: {},
        create: {
            name: 'Ethanol',
            casNumber: '64-17-5',
            category: 'Solvent',
            hazardClass: 'GHS02',
        },
    })

    const acetone = await prisma.chemical.upsert({
        where: { name: 'Acetone' },
        update: {},
        create: {
            name: 'Acetone',
            casNumber: '67-64-1',
            category: 'Solvent',
        },
    })

    // Create test container
    await prisma.container.upsert({
        where: { barcode: 'ETH-001-2026' },
        update: {},
        create: {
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
