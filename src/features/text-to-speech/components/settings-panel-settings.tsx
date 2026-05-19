"use client";

import { useStore } from "@tanstack/react-form";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useTypedAppFormContext } from "@/hooks/use-app-form";
import { sliders } from "@/features/text-to-speech/data/sliders";
import { ttsFormOptions } from "./text-to-speech-form";
import { VoiceSelector } from "./voice-selector";

export function SettingsPanelSettings() {
  const form = useTypedAppFormContext(ttsFormOptions);
  const isSubmitting = useStore(form.store, (s) => s.isSubmitting);

  return (
    <div className="space-y-0 p-4">
      <div className="border-b border-dashed pb-4">
        <VoiceSelector />
      </div>

      <div className="space-y-6 pt-4">
        <Label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Voice Adjustments
        </Label>

        {sliders.map((slider) => (
          <div key={slider.id} className="space-y-2">
            <Label className="text-sm font-medium">{slider.label}</Label>
            <form.Field name={slider.id}>
              {(field) => (
                <Slider
                  min={slider.min}
                  max={slider.max}
                  step={slider.step}
                  value={[field.state.value as number]}
                  onValueChange={([val]) => field.handleChange(val)}
                  disabled={isSubmitting}
                  className="[&_[data-slot=slider-thumb]]:size-4 [&_[data-slot=slider-track]]:h-1.5"
                />
              )}
            </form.Field>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{slider.leftLabel}</span>
              <span>{slider.rightLabel}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
