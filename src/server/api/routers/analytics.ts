import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const analyticsRouter = createTRPCRouter({
    chemicalUsageByProject: publicProcedure
        .input(
            z.object({
                startDate: z.date().optional(),
                endDate: z.date().optional(),
                projectId: z.string().optional(),
                chemicalId: z.string().optional(),
            })
        )
        .query(async ({ ctx, input }) => {

            const usageLogs = await ctx.db.usageLog.findMany({
                where: {
                    usageDate: {
                        gte: input.startDate ?? undefined,
                        lte: input.endDate ?? undefined,
                    },
                    ...(input.projectId && { projectId: input.projectId }),
                    ...(input.chemicalId && {
                        container: {
                            chemicalId: input.chemicalId,
                        },
                    }),
                },
                include: {
                    container: {
                        include: {
                            chemical: true,
                            uom: true,
                        },
                    },
                    project: true,
                    employee: true,
                },
                orderBy: {
                    usageDate: "desc",
                },
            });

            // Group by project and chemical
            const grouped = usageLogs.reduce((acc, log) => {
                const projectKey = log.project.id;
                const chemicalKey = log.container.chemical.id;

                if (!acc[projectKey]) {
                    acc[projectKey] = {
                        project: log.project,
                        chemicals: {},
                        totalUsage: 0,
                    };
                }

                if (!acc[projectKey].chemicals[chemicalKey]) {
                    acc[projectKey].chemicals[chemicalKey] = {
                        chemical: log.container.chemical,
                        totalAmount: 0,
                        unit: log.container.uom.symbol,
                        usageCount: 0,
                    };
                }

                acc[projectKey].chemicals[chemicalKey].totalAmount += log.amountUsed;
                acc[projectKey].chemicals[chemicalKey].usageCount += 1;
                acc[projectKey].totalUsage += 1;

                return acc;
            }, {} as Record<string, any>);

            return Object.values(grouped);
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
