"use client";

import { useTRPC } from "@/trpc/client";
import { useQuery } from "@tanstack/react-query";

export function HealthCheck() {
  const trpc = useTRPC();
  const { data, error, isLoading } = useQuery(
    trpc.voices.getAll.queryOptions({}),
  );

  if (isLoading) return <p className="text-sm text-muted-foreground">Checking tRPC connection…</p>;
  if (error) return <p className="text-sm text-destructive">Error: {error.message}</p>;

  return (
    <div className="space-y-2 text-sm">
      <p className="font-medium text-green-600">tRPC connection OK</p>
      <p className="text-muted-foreground">
        System voices: {data?.system.length ?? 0} &nbsp;|&nbsp; Custom voices: {data?.custom.length ?? 0}
      </p>
    </div>
  );
}
