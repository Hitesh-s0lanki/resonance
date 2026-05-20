import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { QuickAction } from "@/features/dashboard/data/quick-actions";
import { cn } from "@/lib/utils";

type QuickActionCardProps = QuickAction;

export function QuickActionCard({
  title,
  description,
  gradient,
  href,
}: QuickActionCardProps) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col gap-3 overflow-hidden rounded-xl border border-border bg-card p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 cursor-pointer"
    >
      {/* Gradient top accent */}
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r opacity-80 group-hover:opacity-100 transition-opacity",
          gradient,
        )}
      />

      {/* Icon blob */}
      <div
        className={cn(
          "h-8 w-8 rounded-lg bg-gradient-to-br shadow-sm",
          gradient,
        )}
      />

      {/* Text */}
      <div className="space-y-1">
        <h3 className="text-sm font-semibold text-foreground leading-tight">
          {title}
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Arrow */}
      <div className="flex items-center gap-1 text-xs font-medium text-primary mt-auto">
        Try it
        <ArrowUpRight className="size-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </Link>
  );
}
