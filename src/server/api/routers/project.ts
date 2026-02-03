import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const projectRouter = createTRPCRouter({
    list: publicProcedure.query(async ({ ctx }) => {
        return ctx.db.project.findMany({
            where: { status: "ACTIVE" },
            orderBy: { name: "asc" },
        });
    }),

    create: publicProcedure
        .input(
        z.object({
            name: z.string().min(1),
            code: z.string().min(1),
            description: z.string().optional(),
        })
        )
        .mutation(async ({ ctx, input }) => {
        return ctx.db.project.create({
            data: {
            ...input,
            status: "ACTIVE",
            },
        });
        }),
});
