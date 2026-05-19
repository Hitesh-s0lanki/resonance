import { History } from "lucide-react";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export function SettingsPanelHistory() {
  return (
    <div className="flex flex-1 flex-col p-4">
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <History />
          </EmptyMedia>
          <EmptyTitle>No history yet</EmptyTitle>
          <EmptyDescription>
            Your generated audio will appear here after your first generation.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  );
}
