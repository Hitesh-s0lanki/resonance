import { TRPCError } from "@trpc/server";
import { polar } from "@/lib/polar";
import { env } from "@/lib/env";
import { prisma } from "@/lib/db";
import { createTRPCRouter, orgProcedure } from "../init";

export const billingRouter = createTRPCRouter({
  createCheckout: orgProcedure.mutation(async ({ ctx }) => {
    const result = await polar.checkouts.create({
      products: [env.POLAR_PRODUCT_ID],
      externalCustomerId: ctx.orgId,
      successUrl: env.APP_URL,
    });

    if (!result.url) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to create checkout session",
      });
    }

    return { checkoutUrl: result.url };
  }),

  createPortalSession: orgProcedure.mutation(async ({ ctx }) => {
    const result = await polar.customerSessions.create({
      externalCustomerId: ctx.orgId,
    });

    if (!result.customerPortalUrl) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to create customer portal session",
      });
    }

    return { portalUrl: result.customerPortalUrl };
  }),

  getStatus: orgProcedure.query(async ({ ctx }) => {
    const FREE_GENERATIONS_LIMIT = 2;
    const FREE_VOICES_LIMIT = 1;

    const [customerState, freeGenerationsUsed, freeVoicesUsed] =
      await Promise.all([
        polar.customers
          .getStateExternal({ externalId: ctx.orgId })
          .catch(() => null),
        prisma.generation.count({ where: { orgId: ctx.orgId } }),
        prisma.voice.count({ where: { orgId: ctx.orgId, variant: "CUSTOM" } }),
      ]);

    const hasActiveSubscription =
      (customerState?.activeSubscriptions ?? []).length > 0;

    let estimatedCostCents = 0;
    for (const sub of customerState?.activeSubscriptions ?? []) {
      for (const meter of sub.meters ?? []) {
        estimatedCostCents += meter.amount ?? 0;
      }
    }

    return {
      hasActiveSubscription,
      customerId: customerState?.id ?? null,
      estimatedCostCents,
      freeGenerationsUsed: Math.min(freeGenerationsUsed, FREE_GENERATIONS_LIMIT),
      freeGenerationsLimit: FREE_GENERATIONS_LIMIT,
      freeVoicesUsed: Math.min(freeVoicesUsed, FREE_VOICES_LIMIT),
      freeVoicesLimit: FREE_VOICES_LIMIT,
    };
  }),
});
