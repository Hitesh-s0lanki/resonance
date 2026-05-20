"use client";

import { useStore } from "@tanstack/react-form";
import { Slider } from "@/components/ui/slider";
import { useTypedAppFormContext } from "@/hooks/use-app-form";
import { sliders } from "@/features/text-to-speech/data/sliders";
import { ttsFormOptions } from "./text-to-speech-form";
import { VoiceSelector } from "./voice-selector";

export function SettingsPanelSettings() {
  const form = useTypedAppFormContext(ttsFormOptions);
  const isSubmitting = useStore(form.store, (s) => s.isSubmitting);
  const values = useStore(form.store, (s) => s.values);

  return (
    <div className="p-4 space-y-5">
      {/* Voice picker */}
      <div className="pb-4 border-b border-dashed">
        <VoiceSelector />
      </div>

      {/* Sliders */}
      <div className="space-y-1">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/70">
          Voice adjustments
        </p>
      </div>

      <div className="space-y-5">
        {sliders.map((slider) => (
          <form.Field key={slider.id} name={slider.id}>
            {(field) => (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-foreground">
                    {slider.label}
                  </span>
                  <span className="tabular-nums text-xs font-semibold text-primary/80">
                    {(field.state.value as number).toFixed(
                      slider.step < 1 ? 2 : 0,
                    )}
                  </span>
                </div>
                <Slider
                  min={slider.min}
                  max={slider.max}
                  step={slider.step}
                  value={[field.state.value as number]}
                  onValueChange={([val]) => field.handleChange(val)}
                  disabled={isSubmitting}
                  className="[&_[data-slot=slider-thumb]]:size-3.5 [&_[data-slot=slider-track]]:h-1"
                />
                <div className="flex items-center justify-between text-[10px] text-muted-foreground/60">
                  <span>{slider.leftLabel}</span>
                  <span>{slider.rightLabel}</span>
                </div>
              </div>
            )}
          </form.Field>
        ))}
      </div>
    </div>
  );
}
