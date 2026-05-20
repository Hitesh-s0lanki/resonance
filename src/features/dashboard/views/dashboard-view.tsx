import { PageHeader } from "@/components/page-header";
import { HeroPattern } from "@/features/dashboard/components/hero-pattern";
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import { TextInputPanel } from "@/features/dashboard/components/text-input-panel";
import { QuickActionsPanel } from "@/features/dashboard/components/quick-actions-panel";

export function DashboardView() {
  return (
    <div className="relative min-h-full">
      <PageHeader title="Dashboard" className="lg:hidden" />
      <HeroPattern />

      <div className="relative mx-auto max-w-5xl space-y-10 px-4 py-6 lg:px-10 lg:py-12">
        {/* Greeting */}
        <DashboardHeader />

        {/* Main TTS input */}
        <TextInputPanel />

        {/* Divider */}
        <div className="flex items-center gap-4">
          <div className="flex-1 border-t border-dashed border-border" />
          <span className="text-xs text-muted-foreground">or get inspired</span>
          <div className="flex-1 border-t border-dashed border-border" />
        </div>

        {/* Quick actions */}
        <QuickActionsPanel />
      </div>
    </div>
  );
}
