"use client";

import { useCallback } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { useCheckout } from "@/features/billing/hooks/use-checkout";
import { useTRPC } from "@/trpc/client";

function formatCurrency(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

function UpgradeCard() {
  const { checkout, isPending: isCheckoutPending } = useCheckout();

  return (
    <div className="flex flex-col gap-3">
      <div>
        <p className="text-sm font-semibold tracking-tight text-sidebar-foreground">
          Pay as you go
        </p>
        <p className="text-xs text-sidebar-foreground/60 mt-1">
          Generate speech starting at $0.30 per 1,000 characters
        </p>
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
        <UpgradeCard />
      )}
    </div>
  );
}
