import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { nanoid } from "nanoid";
import { getContainerStatus } from "~/server/helper/status";

export const containerRouter = createTRPCRouter({
    // Register new container
    register: publicProcedure
        .input(
        z.object({
            chemicalId: z.string(),
            lotNumber: z.string(),
            supplier: z.string(),
            initialAmount: z.number().positive(),
            unit: z.string(),
            expiryDate: z.date().nullable().optional(),
            receiveDate: z.date().nullable().optional(),
            openingDate: z.date().nullable().optional(),
            location: z.string().optional(),
        })
        )
        .mutation(async ({ ctx, input }) => {
        // Generate unique barcode
        const barcode = `BTL-${nanoid(10).toUpperCase()}`;

        return ctx.db.container.create({
            data: {
                ...input,
                barcode,
                currentAmount: input.initialAmount,
            },
            include: {
                chemical: true,
            },
        });
        }),

    // List all containers
    list: publicProcedure.query(async ({ ctx }) => {
        const containers = await ctx.db.container.findMany({
            include: {
                chemical: true,
            },
            orderBy: { receiveDate: "asc" },
        });

        return containers.map(container => ({
            ...container,
            status: getContainerStatus(container)
        }))
    }),

    // Get container by ID or barcode
    getByIdOrBarcode: publicProcedure
        .input(
        z.object({
            id: z.string().optional(),
            barcode: z.string().optional(),
        })
        )
        .query(async ({ ctx, input }) => {
        if (!input.id && !input.barcode) {
            throw new Error("Either id or barcode must be provided");
        }

        return ctx.db.container.findFirst({
            where: {
                OR: [
                    { id: input.id },
                    { barcode: input.barcode },
                ],
            },
            include: {
                chemical: true,
                usageLogs: {
                    include: {
                        project: true,
                        employee: true,
                    },
                    orderBy: { usageDate: "desc" },
                },
            },
        });
    }), 
    
    update: publicProcedure.input(
        z.object({
            id: z.string(),
            lotNumber: z.string(),
            supplier: z.string(),
            initialAmount: z.number().positive(),
            unit: z.string(),
            currentAmount: z.number(),
            expiryDate: z.date().nullable().optional(),
            receiveDate: z.date().nullable().optional(),
            openingDate: z.date().nullable().optional(),
            location: z.string().optional(),
        })).mutation(async ({ ctx, input }) => {
            const { id, ...data } = input;
            return ctx.db.container.update({
                where: { id },
                data: {
                    ...data
                }
            });
        }),

    delete: publicProcedure
        .input(z.object({ id: z.string() }))
        .mutation(async ({ ctx, input }) => {
            return ctx.db.container.delete({
                where: { id: input.id },
            });
        }),

    // Log usage
    logUsage: publicProcedure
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
});
