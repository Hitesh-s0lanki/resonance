import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
      className="group flex gap-4 rounded-2xl border bg-card p-3 transition-all duration-200 hover:border-primary/20 hover:shadow-md hover:shadow-primary/5 cursor-pointer"
    >
      {/* Thumbnail */}
      <div
        className={cn(
          "relative h-28 w-36 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br transition-transform duration-200 group-hover:scale-[1.02]",
          gradient,
        )}
      >
        {/* Decorative blobs */}
        <div className="absolute -bottom-4 -right-4 size-16 rounded-full bg-white/20 blur-sm" />
        <div className="absolute -top-2 -left-2 size-10 rounded-full bg-white/15 blur-xs" />
        <div className="absolute inset-2 rounded-lg ring-1 ring-inset ring-white/25" />
        {/* Centre circle */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="size-10 rounded-full bg-white/25 ring-2 ring-white/30" />
        </div>
      </div>

      {/* Content */}
      <div className="flex min-w-0 flex-col justify-between py-1">
        <div className="space-y-1.5">
          <h3 className="text-sm font-semibold text-foreground leading-tight">
            {title}
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>
        <span className="mt-2 inline-flex w-fit items-center gap-1 text-xs font-medium text-primary transition-gap duration-150 group-hover:gap-1.5">
          Try now
          <ArrowRight className="size-3 transition-transform duration-150 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
