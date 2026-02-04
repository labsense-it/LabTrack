import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const employeeRouter = createTRPCRouter({
    list: publicProcedure.query(async ({ ctx }) => {
        return ctx.db.employee.findMany({
        orderBy: { lastName: "asc" },
        });
    }),

    // Get emplyee by ID
    getById: publicProcedure.input(z.object({ id: z.string() })).query(async ({ ctx, input }) => {
        return ctx.db.employee.findUnique({
            where: { id: input.id },
            include: {
                projects: {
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

    create: publicProcedure
        .input(
        z.object({
            firstName: z.string().min(1),
            lastName: z.string().min(1),
            email: z.string().email(),
            position: z.string().optional(),
        })
        )
        .mutation(async ({ ctx, input }) => {
        return ctx.db.employee.create({
            data: input,
        });
    }),

    update: publicProcedure.input(
        z.object({
            id: z.string(),
            firstName: z.string().min(1),
            lastName: z.string().min(1),
            email: z.string().email(),
            position: z.string().optional(),
        })).mutation(async ({ ctx, input }) => {
            const { id, ...data } = input;
            return ctx.db.employee.update({
                where: { id },
                data,
            });
        }),

    delete: publicProcedure
        .input(z.object({ id: z.string() }))
        .mutation(async ({ ctx, input }) => {
            return ctx.db.employee.delete({
                where: { id: input.id },
            });
        }),
});
