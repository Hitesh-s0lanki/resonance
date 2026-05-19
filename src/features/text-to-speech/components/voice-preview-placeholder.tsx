import { AudioLines } from "lucide-react";

export function VoicePreviewPlaceholder() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed bg-muted/30 p-10 text-center">
      <div className="flex size-10 items-center justify-center rounded-full bg-muted">
        <AudioLines className="size-5 text-muted-foreground" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium">No audio generated yet</p>
        <p className="text-xs text-muted-foreground">
          Type your text and click Generate speech to create audio
        </p>
      </div>
    </div>
  );
}
