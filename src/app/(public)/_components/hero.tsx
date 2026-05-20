import Link from "next/link";
import { Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BRAND_GRADIENT, BRAND_GRADIENT_SOFT } from "./constants";

/* Fewer bars on mobile — show all on md+ */
const BARS = [
  { h: "h-6",  delay: "0ms",   dur: "1.1s",  mobileHidden: false },
  { h: "h-10", delay: "120ms", dur: "1.3s",  mobileHidden: true  },
  { h: "h-16", delay: "60ms",  dur: "0.9s",  mobileHidden: false },
  { h: "h-20", delay: "180ms", dur: "1.2s",  mobileHidden: false },
  { h: "h-24", delay: "30ms",  dur: "1.0s",  mobileHidden: true  },
  { h: "h-28", delay: "240ms", dur: "1.4s",  mobileHidden: false },
  { h: "h-20", delay: "90ms",  dur: "1.1s",  mobileHidden: false },
  { h: "h-14", delay: "150ms", dur: "0.95s", mobileHidden: false },
  { h: "h-8",  delay: "210ms", dur: "1.3s",  mobileHidden: true  },
  { h: "h-5",  delay: "270ms", dur: "1.15s", mobileHidden: false },
  { h: "h-12", delay: "45ms",  dur: "1.2s",  mobileHidden: true  },
  { h: "h-16", delay: "135ms", dur: "1.05s", mobileHidden: false },
  { h: "h-24", delay: "75ms",  dur: "0.85s", mobileHidden: false },
  { h: "h-16", delay: "195ms", dur: "1.35s", mobileHidden: true  },
  { h: "h-8",  delay: "255ms", dur: "1.0s",  mobileHidden: false },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-foreground">
      {/* Glow blobs */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] md:w-[700px] md:h-[500px] rounded-full blur-[100px] md:blur-[120px] pointer-events-none animate-glow"
        style={{ background: "radial-gradient(ellipse, #b146ff18 0%, #ffa85210 50%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-1/4 left-1/4 w-[200px] h-[200px] md:w-[400px] md:h-[400px] rounded-full blur-[80px] md:blur-[100px] pointer-events-none animate-glow"
        style={{ background: "radial-gradient(ellipse, #7552ff15 0%, transparent 70%)", animationDelay: "1.5s" }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(0 0% 100%) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100%) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-5xl mx-auto pt-28 sm:pt-32 pb-12 sm:pb-16">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full text-xs font-semibold mb-6 sm:mb-8 border"
          style={{ background: BRAND_GRADIENT_SOFT, borderColor: "#b146ff40", color: "#d18aff" }}
        >
          <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          AI-Powered Voice Generation
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-background tracking-tight leading-[1.08] mb-5 sm:mb-6">
          Transform Text Into{" "}
          <span
            className="animate-gradient-text"
            style={{
              background: BRAND_GRADIENT,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Lifelike Speech
          </span>
        </h1>

        {/* Sub */}
        <p className="text-base sm:text-lg md:text-xl text-background/60 max-w-xl sm:max-w-2xl leading-relaxed mb-8 sm:mb-10">
          Resonance turns any text into natural, expressive audio using advanced AI — and clones
          voices with just a short sample. The fastest way to bring your words to life.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-10 sm:mb-16 w-full sm:w-auto">
          <Button
            size="lg"
            asChild
            className="w-full sm:w-auto font-bold text-white text-base h-12 px-8 shadow-xl border-0 hover:opacity-90 transition-opacity"
            style={{ background: BRAND_GRADIENT }}
          >
            <Link href="/sign-up">
              Start for free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="w-full sm:w-auto font-semibold text-base h-12 px-8 border-background/20 text-background bg-background/5 hover:bg-background/10 hover:border-background/30 hover:text-background transition-all"
          >
            <Link href="/#how-it-works">See how it works</Link>
          </Button>
        </div>

        {/* Waveform */}
        <div className="flex items-end justify-center gap-1 sm:gap-1.5 h-20 sm:h-28">
          {BARS.map((bar, i) => (
            <div
              key={i}
              className={`w-1.5 sm:w-2 rounded-full animate-wave-bar ${bar.h} ${bar.mobileHidden ? "hidden sm:block" : ""}`}
              style={{ background: BRAND_GRADIENT, animationDelay: bar.delay, animationDuration: bar.dur }}
            />
          ))}
        </div>
        <p className="text-xs text-background/30 mt-2 sm:mt-3 tracking-widest uppercase font-medium">
          Real-time voice synthesis
        </p>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, var(--color-foreground))" }}
      />
    </section>
  );
}
