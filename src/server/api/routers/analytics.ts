import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const analyticsRouter = createTRPCRouter({
    // In your analytics router
chemicalUsageByProject: publicProcedure
    .input(z.object({
        startDate: z.date().optional(),
        endDate: z.date().optional(),
        projectId: z.string().optional(),
        chemicalId: z.string().optional(),
    }))
    .query(async ({ ctx, input }) => {
        const { startDate, endDate, projectId, chemicalId } = input;

        const usages = await ctx.db.usageLog.findMany({
            where: {
                ...(startDate && { createdAt: { gte: startDate } }),
                ...(endDate && { createdAt: { lte: endDate } }),
                ...(projectId && { projectId }),
                ...(chemicalId && { chemicalId }),
            },
            include: {
                project: true,
                container: {
                    include: {
                        chemical: true,
                        uom: true,
                    },
                },
            },
        });

        // Group by project
        const projectMap = new Map();

        usages.forEach((usage) => {
            const projectId = usage.project.id;
            const chemicalId = usage.container.chemical.id;

            if (!projectMap.has(projectId)) {
                projectMap.set(projectId, {
                    project: usage.project,
                    chemicals: {},
                    totalUsage: 0,
                    totalExpense: 0, // Add total expense for project
                });
            }

            const projectData = projectMap.get(projectId);
            
            if (!projectData.chemicals[chemicalId]) {
                projectData.chemicals[chemicalId] = {
                    chemical: usage.container.chemical,
                    totalAmount: 0,
                    usageCount: 0,
                    unit: usage.container.uom.symbol,
                    totalExpense: 0, // Add expense tracking per chemical
                };
            }

            const chemData = projectData.chemicals[chemicalId];
            chemData.totalAmount += usage.amountUsed;
            chemData.usageCount += 1;
            
            // Calculate expense: (amount used / container initial amount) * unit price
            const usageCost = usage.container.unitPrice && (usage.amountUsed / usage.container.initialAmount) * usage.container.unitPrice;
            chemData.totalExpense += usageCost;
            projectData.totalExpense += usageCost;
            projectData.totalUsage += 1;
        });

        return Array.from(projectMap.values());
    }),


    /*
    topChemicals: publicProcedure
        .input(
            z.object({
                startDate: z.date(),
                endDate: z.date(),
                limit: z.number().default(10),
            })
        )
        .query(async ({ ctx, input }) => {
            const usageLogs = await ctx.db.usageLog.findMany({
                where: {
                    usageDate: {
                        gte: input.startDate,
                        lte: input.endDate,
                    },
                },
                include: {
                    container: {
                        include: {
                            chemical: true,
                        },
                    },
                },
            });

            // Group by chemical
            const chemicalUsage = usageLogs.reduce((acc, log) => {
                const chemicalId = log.container.chemical.id;

                if (!acc[chemicalId]) {
                    acc[chemicalId] = {
                        chemical: log.container.chemical,
                        totalAmount: 0,
                        unit: log.container.unit,
                        usageCount: 0,
                    };
                }

                acc[chemicalId].totalAmount += log.amountUsed;
                acc[chemicalId].usageCount += 1;

                return acc;
            }, {} as Record<string, any>);

            return Object.values(chemicalUsage)
                .sort((a, b) => b.totalAmount - a.totalAmount)
                .slice(0, input.limit);
    }),
    */
});
