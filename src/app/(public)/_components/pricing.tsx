import Link from "next/link";
import { CheckCircle2, Zap, CreditCard, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BRAND_GRADIENT, BRAND_GRADIENT_SOFT } from "./constants";

const INCLUDED = [
  "All premium AI voices",
  "Voice cloning from 10s sample",
  "REST API access",
  "MP3 + WAV export",
  "Unlimited generations",
  "No monthly minimum",
];

const HOW_IT_WORKS = [
  {
    icon: CreditCard,
    title: "Subscribe once",
    description: "Start a subscription via Polar — no setup fee, cancel anytime.",
  },
  {
    icon: Zap,
    title: "Generate freely",
    description: "Use any voice, clone voices, and hit the API with no character caps.",
  },
  {
    icon: BarChart3,
    title: "Pay for usage",
    description: "At the end of each billing period, you're charged for what you generated.",
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="bg-background py-16 md:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4 border"
            style={{ background: BRAND_GRADIENT_SOFT, borderColor: "#ffa85230", color: "#ffa852" }}
          >
            Simple pricing
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight mb-4">
            Pay only for what you use
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
            One subscription. Metered billing. No tiers, no character caps, no surprises.
          </p>
        </div>

        {/* Main pricing card */}
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl overflow-hidden border border-border shadow-lg">
            <div className="grid md:grid-cols-2">
              {/* Left — rate */}
              <div className="bg-foreground p-6 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-background/40 mb-5 sm:mb-6">
                    Metered billing
                  </p>
                  <div className="mb-2">
                    <span
                      className="text-5xl sm:text-6xl font-extrabold"
                      style={{
                        background: BRAND_GRADIENT,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      $0.30
                    </span>
                  </div>
                  <p className="text-background/60 text-sm sm:text-base font-medium mb-5 sm:mb-6">
                    per 1,000 characters generated
                  </p>
                  <p className="text-background/50 text-sm leading-relaxed">
                    Subscribe once, then generate as much or as little as you need.
                    You&apos;re billed at the end of each period for actual usage — powered by{" "}
                    <span className="text-background/70 font-medium">Polar</span>.
                  </p>
                </div>

                <Button
                  size="lg"
                  asChild
                  className="mt-8 sm:mt-10 w-full font-bold text-white h-12 border-0 hover:opacity-90 transition-opacity"
                  style={{ background: BRAND_GRADIENT }}
                >
                  <Link href="/sign-up">Start generating</Link>
                </Button>
              </div>

              {/* Right — included */}
              <div className="bg-muted/40 border-t border-border md:border-t-0 md:border-l p-6 sm:p-10">
                <p className="text-sm font-semibold text-foreground mb-5 sm:mb-6">
                  Everything included in your subscription
                </p>
                <ul className="space-y-3 sm:space-y-3.5 mb-8 sm:mb-10">
                  {INCLUDED.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-foreground/80">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="pt-5 sm:pt-6 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    Already subscribed?{" "}
                    <Link href="/sign-in" className="text-foreground underline underline-offset-2 hover:no-underline">
                      Sign in to your dashboard
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* How billing works */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-6 sm:mt-8">
            {HOW_IT_WORKS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-background border border-border rounded-xl p-4 sm:p-5 flex sm:flex-col items-start sm:items-center gap-4 sm:gap-0 sm:text-center">
                <div
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center shrink-0 sm:mx-auto sm:mb-3"
                  style={{ background: BRAND_GRADIENT_SOFT }}
                >
                  <Icon className="w-4 h-4 text-foreground/70" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">{title}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
