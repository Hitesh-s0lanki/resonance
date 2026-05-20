import { Suspense } from "react";
import { History, SlidersHorizontal } from "lucide-react";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { SettingsPanelHistory } from "./settings-panel-history";
import { SettingsPanelSettings } from "./settings-panel-settings";

export function SettingsPanel() {
  return (
    <div className="hidden w-[400px] min-h-0 flex-col border-l bg-muted/20 lg:flex">
      <Tabs
        defaultValue="settings"
        className="flex h-full min-h-0 flex-col gap-y-0"
      >
        <TabsList className="h-11 w-full shrink-0 rounded-none border-b bg-transparent p-0">
          <TabsTrigger
            value="settings"
            className="flex-1 h-full gap-1.5 rounded-none border-b-2 border-transparent bg-transparent text-xs font-medium text-muted-foreground shadow-none transition-colors data-[state=active]:border-foreground data-[state=active]:text-foreground data-[state=active]:bg-transparent"
          >
            <SlidersHorizontal className="size-3.5" />
            Settings
          </TabsTrigger>
          <TabsTrigger
            value="history"
            className="flex-1 h-full gap-1.5 rounded-none border-b-2 border-transparent bg-transparent text-xs font-medium text-muted-foreground shadow-none transition-colors data-[state=active]:border-foreground data-[state=active]:text-foreground data-[state=active]:bg-transparent"
          >
            <History className="size-3.5" />
            History
          </TabsTrigger>
        </TabsList>

        <TabsContent
          value="settings"
          className="mt-0 flex min-h-0 flex-1 flex-col overflow-y-auto"
        >
          <SettingsPanelSettings />
        </TabsContent>

        <TabsContent
          value="history"
          className="mt-0 flex min-h-0 flex-1 flex-col overflow-y-auto"
        >
          <Suspense>
            <SettingsPanelHistory />
          </Suspense>
        </TabsContent>
      </Tabs>
    </div>
  );
}
