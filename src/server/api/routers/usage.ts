import z from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const usageLogRouter = createTRPCRouter({

    register: publicProcedure
        .input(
        z.object({
            containerId: z.string(),
            projectId: z.string(),
            employeeId: z.string(),
            usageDate: z.date(),
            amountUsed: z.number().positive(),
            notes: z.string().optional(),
        })
        )
        .mutation(async ({ ctx, input }) => {
        // Get current container
        const container = await ctx.db.container.findUnique({
            where: { id: input.containerId },
        });

        if (!container) throw new Error("Container not found");

        const newAmount = container.currentAmount - input.amountUsed;

        if (newAmount < 0) {
            throw new Error("Insufficient amount in container");
        }

        // Create usage log
        await ctx.db.usageLog.create({
            data: {
                containerId: input.containerId,
                projectId: input.projectId,
                employeeId: input.employeeId,
                usageDate: input.usageDate,
                amountUsed: input.amountUsed,
                notes: input.notes,
            },
        });

        // Update container
        return ctx.db.container.update({
            where: { id: input.containerId },
            data: {
                currentAmount: newAmount,
            },
        });
    }),

    // List all containers
    list: publicProcedure
        .input(
            z.object({
                limit: z.number().optional(),
            }).optional()
        )
        .query(async ({ ctx, input }) => {
            return ctx.db.usageLog.findMany({
                take: input?.limit, 
                include: {
                    container: {
                        include: {
                            chemical: true,
                            uom: true,
                        }
                    },
                    project: true, 
                    employee: true
                },
                orderBy: { usageDate: "desc" },
            });
    }),
});