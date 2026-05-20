export function VoicePreviewPlaceholder() {
  const bars = [
    { h: "20%",  delay: "0ms",   dur: "1.0s" },
    { h: "55%",  delay: "120ms", dur: "1.3s" },
    { h: "90%",  delay: "60ms",  dur: "0.9s" },
    { h: "100%", delay: "180ms", dur: "1.2s" },
    { h: "75%",  delay: "30ms",  dur: "1.1s" },
    { h: "100%", delay: "240ms", dur: "1.4s" },
    { h: "85%",  delay: "90ms",  dur: "1.0s" },
    { h: "60%",  delay: "150ms", dur: "0.95s"},
    { h: "35%",  delay: "210ms", dur: "1.3s" },
    { h: "18%",  delay: "270ms", dur: "1.15s"},
  ];

  return (
    <div className="hidden flex-1 lg:flex h-full flex-col items-center justify-center gap-8 border-t bg-gradient-to-b from-background to-muted/20">
      <div className="flex flex-col items-center gap-5">
        {/* Animated waveform */}
        <div className="flex h-16 items-end gap-1">
          {bars.map((bar, i) => (
            <span
              key={i}
              className="w-1.5 rounded-full opacity-70"
              style={{
                height: bar.h,
                background: "linear-gradient(to top, #222 0%, #8238F5 60%, #BA2DF4 100%)",
                animation: `wave-bounce ${bar.dur} ease-in-out ${bar.delay} infinite`,
              }}
            />
          ))}
        </div>

        {/* Text */}
        <div className="text-center space-y-2">
          <p className="font-display text-lg font-semibold tracking-tight text-foreground">
            Preview will appear here
          </p>
          <p className="max-w-56 text-center text-sm text-muted-foreground leading-relaxed">
            Hit generate and your audio waveform will load right here.
          </p>
        </div>
      </div>
    </div>
  );
}
