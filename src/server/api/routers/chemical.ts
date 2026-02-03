import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const chemicalRouter = createTRPCRouter({
    // List all chemicals with their containers
    list: publicProcedure.query(async ({ ctx }) => {
        return ctx.db.chemical.findMany({
            include: {
                containers: {
                    where: { status: "IN_USE" },
                },
            },
            orderBy: { name: "asc" },
        });
    }),

    // Get single chemical by ID
    getById: publicProcedure.input(z.object({ id: z.string() })).query(async ({ ctx, input }) => {
        return ctx.db.chemical.findUnique({
            where: { id: input.id },
            include: {
                containers: {
                    include: {
                        usageLogs: {
                            include: {
                                project: true,
                                employee: true,
                                },
                            orderBy: { usageDate: "desc" },
                            take: 10,
                        },
                    },
                },
            },
        });
        }),

    // Create new chemical
    create: publicProcedure.input(
        z.object({
            name: z.string().min(1),
            casNumber: z.string().optional(),
            category: z.string(),
        })
        )
        .mutation(async ({ ctx, input }) => {
        return ctx.db.chemical.create({
            data: input,
        });
        }),

    // Update chemical
    update: publicProcedure.input(
        z.object({
            id: z.string(),
            name: z.string().optional(),
            casNumber: z.string().optional(),
            category: z.string().optional(),
            hazardClass: z.string().optional(),
        })).mutation(async ({ ctx, input }) => {
            const { id, ...data } = input;
            return ctx.db.chemical.update({
                where: { id },
                data,
            });
        }),

    // Delete chemical
    delete: publicProcedure
        .input(z.object({ id: z.string() }))
        .mutation(async ({ ctx, input }) => {
            return ctx.db.chemical.delete({
                where: { id: input.id },
            });
        }),
    });
