import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createTRPCRouter, orgProcedure } from "../init";
import { prisma } from "@/lib/db";
import { deleteAudio } from "@/lib/r2";

export const voicesRouter = createTRPCRouter({
  getAll: orgProcedure
    .input(z.object({ query: z.string().optional() }))
    .query(async ({ ctx, input }) => {
      const searchWhere = input.query
        ? {
            OR: [
              { name: { contains: input.query, mode: "insensitive" as const } },
              {
                description: {
                  contains: input.query,
                  mode: "insensitive" as const,
                },
              },
            ],
          }
        : {};

      const [custom, system] = await Promise.all([
        prisma.voice.findMany({
          where: { ...searchWhere, orgId: ctx.orgId, variant: "CUSTOM" },
          orderBy: { createdAt: "desc" },
        }),
        prisma.voice.findMany({
          where: { ...searchWhere, variant: "SYSTEM" },
          orderBy: { name: "asc" },
        }),
      ]);

      return { custom, system };
    }),

  delete: orgProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const voice = await prisma.voice.findFirst({
        where: { id: input.id, orgId: ctx.orgId, variant: "CUSTOM" },
      });

      if (!voice) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Voice not found" });
      }

      await prisma.voice.delete({ where: { id: input.id } });

      if (voice.r2ObjectKey) {
        try {
          await deleteAudio(voice.r2ObjectKey);
        } catch {
          // best-effort cleanup; use background jobs in production
        }
      }
    }),
});
