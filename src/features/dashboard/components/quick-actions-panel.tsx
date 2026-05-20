import Link from "next/link";
import { AudioLines, ArrowRight } from "lucide-react";

import { quickActions } from "@/features/dashboard/data/quick-actions";
import { QuickActionCard } from "@/features/dashboard/components/quick-action-card";

export function QuickActionsPanel() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
            <AudioLines className="size-4 text-primary" />
            Quick actions
          </h2>
          <p className="text-xs text-muted-foreground">
            Jump straight into a generation with a ready-made prompt
          </p>
        </div>
        <Link
          href="/app/text-to-speech"
          className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:text-primary/80 transition-colors group"
        >
          Open studio
          <ArrowRight className="size-3 transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {quickActions.map((action) => (
          <QuickActionCard
            key={action.title}
            title={action.title}
            description={action.description}
            gradient={action.gradient}
            href={action.href}
          />
        ))}
      </div>
    </div>
  );
}
