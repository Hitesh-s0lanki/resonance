"use client";

import { Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function GenerateButton({
  size,
  disabled,
  isSubmitting,
  onSubmit,
  className,
}: {
  size?: "default" | "sm";
  disabled: boolean;
  isSubmitting: boolean;
  onSubmit: () => void;
  className?: string;
}) {
  return (
    <Button
      size={size}
      className={cn(
        "gap-1.5 font-semibold text-white border-0 transition-opacity hover:opacity-90 disabled:opacity-50",
        className,
      )}
      style={{ background: "linear-gradient(91deg, hsl(222 47% 12%), hsl(268 90% 35%))" }}
      onClick={onSubmit}
      disabled={disabled}
    >
      {isSubmitting ? (
        <>
          <Loader2 className="size-3.5 animate-spin" />
          Generating…
        </>
      ) : (
        <>
          <Sparkles className="size-3.5" />
          Generate speech
        </>
      )}
    </Button>
  );
}
