import z from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const uomsRouter = createTRPCRouter({
    // List all unit of measurement with their containers
    list: publicProcedure.query(async ({ ctx }) => {
        return ctx.db.uoM.findMany({
            include: {
                containers: true,
            },
            orderBy: { category: "asc" },
        });
    }),

    getById: publicProcedure
            .input(
            z.object({
                id: z.string().optional(),
            })
            )
            .query(async ({ ctx, input }) => {
            if (!input.id) {
                throw new Error("Id must be provided");
            }
    
            return ctx.db.uoM.findFirst({
                where: {
                    id: input.id
                },
            });
        }), 
});
