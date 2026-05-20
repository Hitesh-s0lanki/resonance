import { AudioLines, Mic2, Code2, Globe, Zap, Shield, CheckCircle2, Star } from "lucide-react";
import { BRAND_GRADIENT, BRAND_GRADIENT_SOFT } from "./constants";

const FEATURES = [
  {
    icon: AudioLines,
    title: "Natural Text-to-Speech",
    description: "Convert any text into expressive, studio-quality audio in seconds. Adjust speed, pitch, and emotion to match your content perfectly.",
    points: ["100+ unique AI voices", "Emotion & tone control", "SSML support", "MP3 / WAV export"],
  },
  {
    icon: Mic2,
    title: "Voice Cloning",
    description: "Clone any voice with just a 10-second sample. Create a perfect digital replica and use it across unlimited content.",
    points: ["10-second cloning", "High-fidelity output", "Custom voice library", "Instant results"],
  },
  {
    icon: Code2,
    title: "Developer API",
    description: "Integrate Resonance into any product with a clean REST API. SDKs for popular languages make integration a breeze.",
    points: ["REST & WebSocket API", "Node.js / Python SDKs", "Webhook support", "99.9% SLA"],
  },
  {
    icon: Globe,
    title: "50+ Languages",
    description: "Generate speech in over 50 languages with native-sounding accents. Reach your global audience without limits.",
    points: ["50+ languages", "Regional accents", "RTL support", "Auto-detection"],
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Sub-2-second generation for most texts. Built on distributed infrastructure that scales with your demand.",
    points: ["< 2s generation", "Streaming output", "Global edge network", "Auto-scaling"],
  },
  {
    icon: Shield,
    title: "Enterprise Ready",
    description: "SOC 2 compliant infrastructure with data residency options, SSO, and dedicated support for teams that need it.",
    points: ["SOC 2 compliance", "SSO / SAML", "Data residency", "Dedicated support"],
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="bg-background py-16 md:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4 border"
            style={{ background: BRAND_GRADIENT_SOFT, borderColor: "#b146ff30", color: "#b146ff" }}
          >
            <Star className="w-3.5 h-3.5" />
            Everything you need
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight mb-4">
            Voice AI built for creators
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From content creators to enterprise teams — Resonance gives you the tools to produce
            broadcast-quality audio at any scale.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="group bg-background border border-border rounded-2xl p-5 sm:p-7 hover:border-primary/30 hover:shadow-lg transition-all duration-300 cursor-default"
              >
                <div
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center mb-4 sm:mb-5 shadow-sm"
                  style={{ background: BRAND_GRADIENT }}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>

                <h3 className="text-base sm:text-lg font-bold text-foreground mb-2">{feat.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 sm:mb-5">
                  {feat.description}
                </p>

                <ul className="space-y-1.5 sm:space-y-2">
                  {feat.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-foreground/80">
                      <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500 shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
