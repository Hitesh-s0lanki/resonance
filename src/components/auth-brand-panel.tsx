import Image from "next/image";
import Link from "next/link";

const BRAND_GRADIENT = "linear-gradient(91deg, #ffa852 0%, #b146ff 60%, #7552ff 100%)";

const BARS = [
  { h: "h-6",  delay: "0ms",   dur: "1.1s"  },
  { h: "h-12", delay: "120ms", dur: "1.3s"  },
  { h: "h-20", delay: "60ms",  dur: "0.9s"  },
  { h: "h-24", delay: "180ms", dur: "1.2s"  },
  { h: "h-16", delay: "30ms",  dur: "1.0s"  },
  { h: "h-20", delay: "240ms", dur: "1.4s"  },
  { h: "h-24", delay: "90ms",  dur: "1.1s"  },
  { h: "h-16", delay: "150ms", dur: "0.95s" },
  { h: "h-12", delay: "210ms", dur: "1.3s"  },
  { h: "h-8",  delay: "270ms", dur: "1.15s" },
];

const FEATURES = ["Text to Speech", "Voice Cloning", "Audio History", "Team Voices"];

export function AuthBrandPanel() {
  return (
    <div className="relative hidden lg:flex flex-col justify-between h-full overflow-hidden bg-foreground p-10">
      {/* Glow blobs */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 20%, #b146ff18 0%, #ffa85210 50%, transparent 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-[500px] h-[400px]"
        style={{
          background: "radial-gradient(ellipse at bottom right, #7552ff15 0%, transparent 70%)",
        }}
      />

      {/* Logo */}
      <Link href="/" className="relative flex items-center gap-2.5">
        <Image src="/logo.svg" alt="Resonance" width={36} height={36} className="rounded-xl" />
        <span className="font-bold text-xl tracking-tight text-background">Resonance</span>
      </Link>

      {/* Centre */}
      <div className="relative flex flex-col items-center gap-8 text-center">
        {/* Animated waveform */}
        <div className="flex items-end gap-1.5 h-24">
          {BARS.map((bar, i) => (
            <span
              key={i}
              className={`w-2 rounded-full animate-wave-bar ${bar.h}`}
              style={{
                background: BRAND_GRADIENT,
                animationDelay: bar.delay,
                animationDuration: bar.dur,
              }}
            />
          ))}
        </div>

        <div>
          <h2 className="font-sans text-3xl font-bold tracking-tight text-background leading-tight">
            Your voice,<br />
            <span
              style={{
                background: BRAND_GRADIENT,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              amplified by AI
            </span>
          </h2>
          <p className="mt-3 text-sm text-background/50 max-w-xs mx-auto leading-relaxed">
            Generate lifelike speech, clone voices, and manage your audio library — all in one place.
          </p>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-2 max-w-sm">
          {FEATURES.map((f) => (
            <span
              key={f}
              className="px-3 py-1 rounded-full text-xs font-medium text-background/70 border border-background/10 bg-background/5"
            >
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* Testimonial */}
      <div className="relative space-y-3">
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-4 h-4" viewBox="0 0 20 20" style={{ fill: "#ffa852" }}>
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <p className="text-sm text-background/60 italic leading-relaxed">
          &ldquo;Resonance cut our voiceover production time from days to minutes. The voice
          quality is indistinguishable from our studio recordings.&rdquo;
        </p>
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-full"
            style={{ background: BRAND_GRADIENT }}
          />
          <div>
            <p className="text-xs font-semibold text-background/80">Sarah Chen</p>
            <p className="text-xs text-background/40">Head of Content, Veritas Media</p>
          </div>
        </div>
      </div>
    </div>
  );
}
