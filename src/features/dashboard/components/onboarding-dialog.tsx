"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AudioLines,
  Mic2,
  Download,
  CreditCard,
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

/* ── Steps data ──────────────────────────────────────────────── */
const STEPS = [
  {
    icon: AudioLines,
    color: "#b146ff",
    badge: "Step 1 of 4",
    title: "Explore and choose a voice",
    description:
      "Head to the Voices page to browse 100+ professionally trained AI voices. Filter by language, accent, or style. Each voice has a preview so you can hear exactly what it sounds like before generating.",
    tip: "Tap any voice card to preview it instantly — no generation needed.",
    action: { label: "Browse voices", href: "/app/voices" },
  },
  {
    icon: Download,
    color: "#7552ff",
    badge: "Step 2 of 4",
    title: "Generate speech and download",
    description:
      "Type or paste any text into the input, select your voice, and hit Generate. Your audio is ready in seconds. Download as MP3 or WAV, or copy the link to share it directly.",
    tip: "Use the quick-action cards on the dashboard to jump-start common use cases.",
    action: { label: "Start generating", href: "/app/text-to-speech" },
  },
  {
    icon: Mic2,
    color: "#ffa852",
    badge: "Step 3 of 4",
    title: "Clone your own voice",
    description:
      "Click 'Voice cloning' in the sidebar and record a 10-second sample — or upload an existing audio clip. Resonance creates a high-fidelity digital replica you can reuse across all your generations.",
    tip: "Works best with clear audio in a quiet room. Aim for a natural, conversational tone.",
    action: null,
  },
  {
    icon: CreditCard,
    color: "#08BCEB",
    badge: "Step 4 of 4",
    title: "Activate your subscription",
    description:
      "Resonance uses metered billing — you pay only for what you generate. Start a subscription (no setup fee, cancel anytime) and you'll be billed $0.30 per 1,000 characters at the end of each billing period.",
    tip: "No minimum spend. Generate one sentence or a full audiobook — it's entirely up to you.",
    action: null,
  },
] as const;

/* ── Step indicator ──────────────────────────────────────────── */
function StepDots({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className="rounded-full transition-all duration-300"
          style={{
            width: i === current ? 20 : 6,
            height: 6,
            background:
              i === current
                ? "linear-gradient(91deg, #ffa852 0%, #b146ff 60%, #7552ff 100%)"
                : i < current
                ? "#b146ff60"
                : "var(--color-border)",
          }}
        />
      ))}
    </div>
  );
}

/* ── Main component ──────────────────────────────────────────── */
interface OnboardingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OnboardingDialog({ open, onOpenChange }: OnboardingDialogProps) {
  const [step, setStep] = useState(0);
  const current = STEPS[step];
  const Icon = current.icon;
  const isLast = step === STEPS.length - 1;
  const isFirst = step === 0;

  function handleClose() {
    onOpenChange(false);
    // reset after close animation
    setTimeout(() => setStep(0), 300);
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="gap-0 p-0 overflow-hidden sm:max-w-lg">
        <DialogTitle className="sr-only">How to use Resonance</DialogTitle>

        {/* ── Dark header ── */}
        <div className="relative flex flex-col items-center justify-center px-8 py-10 text-center overflow-hidden bg-foreground">
          {/* Subtle radial glow behind icon */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(ellipse at 50% 60%, ${current.color}22 0%, transparent 65%)`,
            }}
          />

          {/* Icon bubble */}
          <div
            className="relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center mb-5 shadow-lg"
            style={{
              background: "linear-gradient(135deg, " + current.color + "33, " + current.color + "11)",
              border: "1px solid " + current.color + "40",
            }}
          >
            <Icon className="w-7 h-7" style={{ color: current.color }} />
          </div>

          {/* Badge */}
          <span
            className="relative z-10 text-xs font-semibold uppercase tracking-widest mb-3"
            style={{ color: current.color }}
          >
            {current.badge}
          </span>

          {/* Title */}
          <h2 className="relative z-10 font-sans text-xl font-bold text-background tracking-tight leading-snug">
            {current.title}
          </h2>
        </div>

        {/* ── Body ── */}
        <div className="px-6 sm:px-8 pt-6 pb-7 flex flex-col gap-5">
          {/* Description */}
          <p className="text-sm text-muted-foreground leading-relaxed">
            {current.description}
          </p>

          {/* Tip callout */}
          <div className="flex gap-3 rounded-xl bg-muted/60 border border-border px-4 py-3">
            <Sparkles
              className="w-3.5 h-3.5 mt-0.5 shrink-0"
              style={{ color: current.color }}
            />
            <p className="text-xs text-muted-foreground leading-relaxed">
              {current.tip}
            </p>
          </div>

          {/* Optional step-specific CTA */}
          {current.action && (
            <Button
              variant="outline"
              size="sm"
              asChild
              className="self-start gap-1.5 text-xs"
              onClick={handleClose}
            >
              <Link href={current.action.href}>
                {current.action.label}
                <ArrowRight className="w-3 h-3" />
              </Link>
            </Button>
          )}

          {/* ── Footer: dots + nav ── */}
          <div className="flex items-center justify-between pt-1">
            <StepDots current={step} total={STEPS.length} />

            <div className="flex items-center gap-2">
              {!isFirst && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-9 px-3 gap-1 text-muted-foreground"
                  onClick={() => setStep((s) => s - 1)}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back
                </Button>
              )}

              {isLast ? (
                <Button
                  size="sm"
                  className="h-9 px-5 font-semibold text-white border-0 hover:opacity-90 transition-opacity"
                  style={{
                    background:
                      "linear-gradient(91deg, #ffa852 0%, #b146ff 60%, #7552ff 100%)",
                  }}
                  onClick={handleClose}
                >
                  Let&apos;s go!
                </Button>
              ) : (
                <Button
                  size="sm"
                  className="h-9 px-5 font-semibold text-white border-0 hover:opacity-90 transition-opacity"
                  style={{
                    background:
                      "linear-gradient(91deg, #ffa852 0%, #b146ff 60%, #7552ff 100%)",
                  }}
                  onClick={() => setStep((s) => s + 1)}
                >
                  Next
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
