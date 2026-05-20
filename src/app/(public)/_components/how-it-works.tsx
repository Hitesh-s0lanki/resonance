import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BRAND_GRADIENT, BRAND_GRADIENT_SOFT } from "./constants";

const STEPS = [
  {
    num: "01",
    title: "Write your text",
    description: "Paste or type any content — articles, scripts, e-learning material, or product descriptions. Any language, any length.",
  },
  {
    num: "02",
    title: "Pick a voice",
    description: "Browse 100+ AI voices or upload a 10-second clip to clone your own. Fine-tune speed, pitch, and emotion in real time.",
  },
  {
    num: "03",
    title: "Download & use",
    description: "Your audio is ready in under 2 seconds. Export to MP3 or WAV, or stream directly via API into your product.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 scroll-mt-20 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4 border"
            style={{ background: BRAND_GRADIENT_SOFT, borderColor: "#7552ff30", color: "#7552ff" }}
          >
            Simple as 1-2-3
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight mb-4">
            From text to voice in seconds
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
            No technical expertise required. Just write, choose, and download.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 relative">
          {/* Connector line — only desktop */}
          <div className="hidden sm:block absolute top-12 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          {STEPS.map((step) => (
            <div key={step.num} className="relative flex sm:flex-col items-start sm:items-center gap-5 sm:gap-0 sm:text-center">
              {/* Number bubble */}
              <div className="relative inline-flex shrink-0 items-center justify-center w-16 h-16 sm:w-24 sm:h-24 sm:mx-auto sm:mb-6">
                <div
                  className="absolute inset-0 rounded-full opacity-20 blur-md"
                  style={{ background: BRAND_GRADIENT }}
                />
                <div
                  className="relative w-14 h-14 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-white font-extrabold text-lg sm:text-xl shadow-lg"
                  style={{ background: BRAND_GRADIENT }}
                >
                  {step.num}
                </div>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 sm:mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10 sm:mt-14">
          <Button
            size="lg"
            asChild
            className="w-full sm:w-auto font-bold text-white h-12 px-8 shadow-lg border-0 hover:opacity-90 transition-opacity"
            style={{ background: BRAND_GRADIENT }}
          >
            <Link href="/sign-up">
              Try it now — it&apos;s free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
