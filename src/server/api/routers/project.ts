import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const projectRouter = createTRPCRouter({
    list: publicProcedure.query(async ({ ctx }) => {
        return ctx.db.project.findMany({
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

        const {employeeId, startDate, endDate, ...data} = input; 
        return ctx.db.project.create({
            data: {
                ...data,
                status: startDate && new Date(startDate) > new Date() ? "NOT_STARTED" : 
                    endDate && new Date(endDate) < new Date() ? "COMPLETED" : "ACTIVE",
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
            startDate: z.date().nullable().optional(),
            endDate: z.date().nullable().optional(),
            employeeId: z.string().optional()
        })).mutation(async ({ ctx, input }) => {
            const { id, ...data } = input;

            let status = "NOT_STARTED"; 
            
            const now = new Date();
            const start = input.startDate ? new Date(input.startDate) : null;
            const end = input.endDate ? new Date(input.endDate) : null;
            
            if (end && end < now) {
                status = "COMPLETED";
            } else if (start && start <= now) {
                status = "ACTIVE";
            }

            return ctx.db.project.update({
                where: { id },
                data: {
                    ...data,
                    startDate: start,
                    endDate: end,
                    status,
                }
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
