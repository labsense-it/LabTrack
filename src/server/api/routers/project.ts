import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { getProjectStatus } from "~/server/helper/status";

export const projectRouter = createTRPCRouter({
    list: publicProcedure.query(async ({ ctx }) => {

        const projects = await ctx.db.project.findMany({
            orderBy: { name: "asc" },
        });

        return projects.map(project => ({
            ...project,
            status: getProjectStatus(project)
        }))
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
            
            return ctx.db.project.update({
                where: { id },
                data: {
                    ...data,
                    startDate: input.startDate ? new Date(input.startDate) : null,
                    endDate: input.endDate ? new Date(input.endDate) : null,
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
