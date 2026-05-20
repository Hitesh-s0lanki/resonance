import { BRAND_GRADIENT } from "./constants";

const STATS = [
  { value: "10K+",  label: "Voices created"     },
  { value: "50+",   label: "Supported languages" },
  { value: "99.9%", label: "API uptime"          },
  { value: "< 2s",  label: "Generation time"     },
];

export function StatsSection() {
  return (
    <section className="bg-foreground border-b border-background/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-1"
                style={{
                  background: BRAND_GRADIENT,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {s.value}
              </div>
              <div className="text-xs sm:text-sm text-background/50 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
