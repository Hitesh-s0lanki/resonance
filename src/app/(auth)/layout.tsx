import Image from "next/image";
import Link from "next/link";

function AuthBrand() {
  return (
    <div className="relative hidden lg:flex flex-col justify-between h-full overflow-hidden bg-[hsl(222,47%,6%)] p-10">
      {/* Background glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 20%, #1057FF18 0%, #08BCEB0A 50%, transparent 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-[500px] h-[400px]"
        style={{
          background:
            "radial-gradient(ellipse at bottom right, #BA2DF415 0%, transparent 70%)",
        }}
      />

      {/* Logo */}
      <Link href="/" className="relative flex items-center gap-2.5">
        <Image src="/logo.svg" alt="Resonance" width={36} height={36} className="rounded-xl" />
        <span className="font-bold text-xl tracking-tight text-white">Resonance</span>
      </Link>

      {/* Centre illustration */}
      <div className="relative flex flex-col items-center gap-8 text-center">
        {/* Animated waveform bars */}
        <div className="flex items-end gap-1.5 h-24">
          {[
            { h: "h-6",  delay: "0ms",   dur: "1.1s" },
            { h: "h-12", delay: "120ms", dur: "1.3s" },
            { h: "h-20", delay: "60ms",  dur: "0.9s" },
            { h: "h-24", delay: "180ms", dur: "1.2s" },
            { h: "h-16", delay: "30ms",  dur: "1.0s" },
            { h: "h-20", delay: "240ms", dur: "1.4s" },
            { h: "h-24", delay: "90ms",  dur: "1.1s" },
            { h: "h-16", delay: "150ms", dur: "0.95s"},
            { h: "h-12", delay: "210ms", dur: "1.3s" },
            { h: "h-8",  delay: "270ms", dur: "1.15s"},
          ].map((bar, i) => (
            <span
              key={i}
              className={`w-2 rounded-full ${bar.h}`}
              style={{
                background: "linear-gradient(to top, #1057FF, #08BCEB, #BA2DF4)",
                animation: `wave-bounce ${bar.dur} ease-in-out ${bar.delay} infinite`,
              }}
            />
          ))}
        </div>

        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white leading-tight">
            Your voice,<br />
            <span
              style={{
                background: "linear-gradient(91deg, #1057FF, #08BCEB, #BA2DF4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              amplified by AI
            </span>
          </h2>
          <p className="mt-3 text-sm text-white/50 max-w-xs mx-auto leading-relaxed">
            Generate lifelike speech, clone voices, and manage your audio library — all in one place.
          </p>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-2 max-w-sm">
          {["Text to Speech", "Voice Cloning", "Audio History", "Team Voices"].map((f) => (
            <span
              key={f}
              className="px-3 py-1 rounded-full text-xs font-medium text-white/70 border border-white/10 bg-white/5"
            >
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* Quote */}
      <div className="relative space-y-3">
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-4 h-4 fill-[#1057FF]" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <p className="text-sm text-white/60 italic leading-relaxed">
          &ldquo;Resonance cut our voiceover production time from days to minutes. The voice quality is indistinguishable from our studio recordings.&rdquo;
        </p>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#1057FF] to-[#BA2DF4]" />
          <div>
            <p className="text-xs font-semibold text-white/80">Sarah Chen</p>
            <p className="text-xs text-white/40">Head of Content, Veritas Media</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <AuthBrand />

      {/* Right — auth form */}
      <div className="flex flex-col items-center justify-center px-6 py-12 bg-background">
        {/* Mobile-only logo */}
        <Link href="/" className="lg:hidden flex items-center gap-2 mb-10">
          <Image src="/logo.svg" alt="Resonance" width={28} height={28} className="rounded-lg" />
          <span className="font-bold text-lg tracking-tight text-foreground">Resonance</span>
        </Link>

        {children}

        <p className="mt-8 text-xs text-muted-foreground text-center">
          By continuing you agree to our{" "}
          <Link href="/#about" className="underline underline-offset-2 hover:text-foreground transition-colors">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/#about" className="underline underline-offset-2 hover:text-foreground transition-colors">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
