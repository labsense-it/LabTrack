import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const projectRouter = createTRPCRouter({
    list: publicProcedure.query(async ({ ctx }) => {
        return ctx.db.project.findMany({
            where: { status: "ACTIVE" },
            orderBy: { name: "asc" },
        });
    }),

    // Get project by ID
    getById: publicProcedure.input(z.object({ id: z.string() })).query(async ({ ctx, input }) => {
        return ctx.db.project.findUnique({
            where: { id: input.id },
            include: {
                employee: {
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
            name: z.string().min(1),
            code: z.string().min(1),
            description: z.string().optional(),
            startDate: z.date().optional(),
            endDate: z.date().optional(),
            employeeId: z.string().optional()
        })
        )
        .mutation(async ({ ctx, input }) => {

        const {employeeId, ...data} = input; 
        return ctx.db.project.create({
            data: {
                ...data,
                status: "ACTIVE",
                employee: {
                        connect: { id: employeeId }
                    }
            },
            include: {
                employee: true,
            },
        });
    }),

    update: publicProcedure.input(
        z.object({
            id: z.string(),
            name: z.string().min(1),
            code: z.string().min(1),
            description: z.string().optional(),
            startDate: z.date().optional(),
            endDate: z.date().optional(),
            employeeId: z.string().optional()
        })).mutation(async ({ ctx, input }) => {
            const { id, ...data } = input;
            return ctx.db.project.update({
                where: { id },
                data,
            });
        }),

    delete: publicProcedure
        .input(z.object({ id: z.string() }))
        .mutation(async ({ ctx, input }) => {
            return ctx.db.project.delete({
                where: { id: input.id },
            });
        }),
});
