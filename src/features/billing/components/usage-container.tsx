"use client";

import { useCallback } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { useCheckout } from "@/features/billing/hooks/use-checkout";
import { FREE_GENERATIONS_LIMIT, FREE_VOICES_LIMIT } from "@/lib/free-tier";
import { useTRPC } from "@/trpc/client";

function formatCurrency(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

function FreeTierBar({ used, limit, label }: { used: number; limit: number; label: string }) {
  const pct = limit === 0 ? 100 : Math.min((used / limit) * 100, 100);
  const exhausted = used >= limit;
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between items-center">
        <span className="text-xs text-sidebar-foreground/70">{label}</span>
        <span className={`text-xs font-medium ${exhausted ? "text-red-400" : "text-sidebar-foreground/70"}`}>
          {used}/{limit}
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-sidebar-border overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${exhausted ? "bg-red-400" : "bg-gradient-to-r from-[#1057FF] to-[#8238F5]"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function UpgradeCard({
  freeGenerationsUsed,
  freeGenerationsLimit,
  freeVoicesUsed,
  freeVoicesLimit,
}: {
  freeGenerationsUsed: number;
  freeGenerationsLimit: number;
  freeVoicesUsed: number;
  freeVoicesLimit: number;
}) {
  const { checkout, isPending: isCheckoutPending } = useCheckout();

  return (
    <div className="flex flex-col gap-3">
      <div>
        <p className="text-sm font-semibold tracking-tight text-sidebar-foreground">
          Free plan
        </p>
        <p className="text-xs text-sidebar-foreground/60 mt-0.5">
          Upgrade for unlimited generations
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <FreeTierBar used={freeGenerationsUsed} limit={freeGenerationsLimit} label="Voice generations" />
        <FreeTierBar used={freeVoicesUsed} limit={freeVoicesLimit} label="Custom voices" />
      </div>
      <Button
        className="w-full text-xs text-white border-0 hover:opacity-90 transition-opacity"
        style={{ background: "linear-gradient(91deg, #1057FF 0%, #8238F5 50%, #BA2DF4 100%)" }}
        size="sm"
        disabled={isCheckoutPending}
        onClick={checkout}
      >
        {isCheckoutPending ? (
          <>
            <Spinner className="size-3" />
            Redirecting...
          </>
        ) : (
          "Upgrade"
        )}
      </Button>
    </div>
  );
}

function UsageCard({ estimatedCostCents }: { estimatedCostCents: number }) {
  const trpc = useTRPC();
  const portalMutation = useMutation(
    trpc.billing.createPortalSession.mutationOptions({}),
  );

  const openPortal = useCallback(() => {
    portalMutation.mutate(undefined, {
      onSuccess: (data) => {
        window.open(data.portalUrl, "_blank");
      },
    });
  }, [portalMutation]);

  return (
    <div className="flex flex-col gap-3">
      <div>
        <p className="text-sm font-semibold tracking-tight text-sidebar-foreground">
          Current usage
        </p>
        <p className="text-xl font-bold tracking-tight text-sidebar-foreground mt-1">
          {formatCurrency(estimatedCostCents)}
        </p>
        <p className="text-xs text-sidebar-foreground/60 mt-0.5">
          Estimated this period
        </p>
      </div>
      <Button
        className="w-full text-xs text-sidebar-foreground border-sidebar-border bg-transparent hover:bg-sidebar-accent/80 transition-colors"
        size="sm"
        disabled={portalMutation.isPending}
        onClick={openPortal}
      >
        {portalMutation.isPending ? (
          <>
            <Spinner className="size-3" />
            Redirecting...
          </>
        ) : (
          "Manage Subscription"
        )}
      </Button>
    </div>
  );
}

export function UsageContainer() {
  const trpc = useTRPC();
  const { data, isLoading } = useQuery(trpc.billing.getStatus.queryOptions());

  if (isLoading) {
    return (
      <div className="group-data-[collapsible=icon]:hidden bg-sidebar-accent border border-sidebar-border rounded-lg p-3 space-y-3">
        <Skeleton className="h-4 w-24 bg-sidebar-border" />
        <Skeleton className="h-8 w-full bg-sidebar-border" />
      </div>
    );
  }

  return (
    <div className="group-data-[collapsible=icon]:hidden bg-sidebar-accent border border-sidebar-border rounded-lg p-3">
      {data?.hasActiveSubscription ? (
        <UsageCard estimatedCostCents={data.estimatedCostCents} />
      ) : (
        <UpgradeCard
          freeGenerationsUsed={data?.freeGenerationsUsed ?? 0}
          freeGenerationsLimit={data?.freeGenerationsLimit ?? FREE_GENERATIONS_LIMIT}
          freeVoicesUsed={data?.freeVoicesUsed ?? 0}
          freeVoicesLimit={data?.freeVoicesLimit ?? FREE_VOICES_LIMIT}
        />
      )}
    </div>
  );
}
