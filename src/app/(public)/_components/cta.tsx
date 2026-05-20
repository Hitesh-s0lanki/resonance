import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BRAND_GRADIENT } from "./constants";

export function CTASection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl px-6 sm:px-8 py-14 sm:py-16 md:py-20 text-center bg-foreground">
          {/* Top glow */}
          <div
            className="absolute inset-0 pointer-events-none animate-glow"
            style={{ background: "radial-gradient(ellipse at 50% 0%, #b146ff20 0%, transparent 60%)" }}
          />
          {/* Bottom line */}
          <div
            className="absolute bottom-0 left-0 right-0 h-px pointer-events-none"
            style={{ background: BRAND_GRADIENT, opacity: 0.5 }}
          />

          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-background tracking-tight mb-4 sm:mb-5">
              Start creating voices{" "}
              <span
                style={{
                  background: BRAND_GRADIENT,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                today
              </span>
            </h2>
            <p className="text-base sm:text-lg text-background/60 max-w-xl mx-auto mb-8 sm:mb-10 leading-relaxed">
              Join thousands of creators turning text into natural speech.
              Free to start, no credit card required.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Button
                size="lg"
                asChild
                className="w-full sm:w-auto font-bold text-white h-12 px-8 sm:px-10 shadow-xl text-base border-0 hover:opacity-90 transition-opacity"
                style={{ background: BRAND_GRADIENT }}
              >
                <Link href="/sign-up">
                  Create free account
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="w-full sm:w-auto font-semibold h-12 px-8 text-base border-background/20 text-background bg-background/5 hover:bg-background/10 hover:text-background hover:border-background/30 transition-all"
              >
                <Link href="mailto:hiteshsolanki4623@gmail.com">Contact us</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
