import { chemicalRouter } from "./routers/chemical";
import { containerRouter } from "./routers/container";
import { employeeRouter } from "./routers/employee";
import { projectRouter } from "./routers/project";
import { analyticsRouter } from "./routers/analytics";
import { uomsRouter } from "./routers/uom";
import { usageLogRouter } from "./routers/usage";

import { createCallerFactory, createTRPCRouter } from "~/server/api/trpc";

/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const appRouter = createTRPCRouter({
  chemical: chemicalRouter,
  container: containerRouter,
  project: projectRouter,
  employee: employeeRouter,
  analytics: analyticsRouter,
  uoM: uomsRouter,
  usageLog: usageLogRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;

/**
 * Create a server-side caller for the tRPC API.
 * @example
 * const trpc = createCaller(createContext);
 * const res = await trpc.post.all();
 *       ^? Post[]
 */
export const createCaller = createCallerFactory(appRouter);
