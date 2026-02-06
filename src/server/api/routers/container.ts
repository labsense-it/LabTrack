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
            uomId: z.string(),
            unitPrice: z.number().optional(),
            expiryDate: z.date().nullable().optional(),
            receiveDate: z.date(),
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
    list: publicProcedure
        .input(
            z.object({
                excludeEmpty: z.boolean().optional(),
                excludeExpired: z.boolean().optional(),
            }).optional()
        )
        .query(async ({ ctx, input }) => {
            const where: any = {};

            if (input?.excludeEmpty) {
                where.currentAmount = { gt: 0 };
            }

            if (input?.excludeExpired) {
                where.expiryDate = { gte: new Date() };
            }

            const containers = await ctx.db.container.findMany({
                where,
                include: {
                    chemical: true,
                    uom: true,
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
            chemicalId: z.string(),
            lotNumber: z.string(),
            supplier: z.string(),
            initialAmount: z.number().positive(),
            currentAmount: z.number(),
            unitPrice: z.number().positive().optional(),
            expiryDate: z.date().nullable().optional(),
            receiveDate: z.date(),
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
});
