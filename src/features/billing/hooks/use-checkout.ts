import { useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useTRPC } from "@/trpc/client";

export function useCheckout() {
  const trpc = useTRPC();
  const mutation = useMutation(trpc.billing.createCheckout.mutationOptions({}));

  const checkout = useCallback(() => {
    mutation.mutate(undefined, {
      onSuccess: (data) => {
        window.location.href = data.checkoutUrl;
      },
      onError: () => {
        toast.error("Failed to start checkout. Please try again.");
      },
    });
  }, [mutation]);

  return { checkout, isPending: mutation.isPending };
}
