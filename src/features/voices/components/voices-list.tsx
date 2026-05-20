import { Mic, AudioLines, Volume2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { VoiceCard } from "./voice-card";
import type { VoiceItem } from "./voice-card";

interface VoicesListProps {
  title: string;
  voices: VoiceItem[];
}

export function VoicesList({ title, voices }: VoicesListProps) {
  if (!voices.length) {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-foreground">{title}</h3>
          <Badge variant="secondary" className="h-4 px-1.5 text-[10px]">0</Badge>
        </div>
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed bg-muted/30 py-10">
          <div className="relative flex h-12 w-28 items-center justify-center">
            <div className="absolute left-0 -rotate-12 rounded-full bg-muted p-3">
              <Volume2 className="size-4 text-muted-foreground" />
            </div>
            <div className="relative z-10 rounded-full bg-foreground p-3">
              <Mic className="size-4 text-background" />
            </div>
            <div className="absolute right-0 rotate-12 rounded-full bg-muted p-3">
              <AudioLines className="size-4 text-muted-foreground" />
            </div>
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-foreground">No voices yet</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {title} will appear here once added
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <Badge variant="secondary" className="h-4 px-1.5 text-[10px] tabular-nums">
          {voices.length}
        </Badge>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
        {voices.map((voice) => (
          <VoiceCard key={voice.id} voice={voice} />
        ))}
      </div>
    </div>
  );
}
