import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const employeeRouter = createTRPCRouter({
    list: publicProcedure.query(async ({ ctx }) => {
        return ctx.db.employee.findMany({
        orderBy: { lastName: "asc" },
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
});
