import { BRAND_GRADIENT, BRAND_GRADIENT_SOFT } from "./constants";

const STACK = [
  {
    category: "Frontend",
    color: "#b146ff",
    items: [
      { name: "Next.js 15",    note: "App Router, SSR"        },
      { name: "React",         note: "UI library"             },
      { name: "TypeScript",    note: "Type safety"            },
      { name: "TailwindCSS",   note: "Utility-first CSS"      },
      { name: "shadcn/ui",     note: "Component library"      },
      { name: "Lucide React",  note: "Icons"                  },
    ],
  },
  {
    category: "Backend",
    color: "#ffa852",
    items: [
      { name: "tRPC",           note: "Type-safe API layer"   },
      { name: "Prisma ORM",     note: "Database client"       },
      { name: "PostgreSQL",     note: "Relational database"   },
      { name: "Zod",            note: "Schema validation"     },
      { name: "TanStack Query", note: "Server-state caching"  },
    ],
  },
  {
    category: "Infrastructure",
    color: "#7552ff",
    items: [
      { name: "Clerk",          note: "Auth & orgs"           },
      { name: "Polar",          note: "Metered billing"       },
      { name: "Cloudflare R2",  note: "Audio storage"         },
      { name: "Sentry",         note: "Error monitoring"      },
    ],
  },
  {
    category: "AI & Audio",
    color: "#b146ff",
    items: [
      { name: "Chatterbox TTS", note: "Voice synthesis engine" },
      { name: "WaveSurfer.js",  note: "Waveform visualizer"    },
      { name: "RecordRTC",      note: "Voice sample capture"   },
    ],
  },
];

export function TechStackSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4 border"
            style={{ background: BRAND_GRADIENT_SOFT, borderColor: "#7552ff30", color: "#7552ff" }}
          >
            Under the hood
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight mb-4">
            Built with modern tools
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
            Resonance is built end-to-end with a production-grade stack — from the UI to the
            infrastructure layer.
          </p>
        </div>

        {/* Stack grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STACK.map(({ category, color, items }) => (
            <div
              key={category}
              className="bg-background border border-border rounded-2xl p-5 sm:p-6 flex flex-col gap-4"
            >
              {/* Category header */}
              <div className="flex items-center gap-2.5 pb-3 sm:pb-4 border-b border-border">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: color }} />
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color }}>
                  {category}
                </span>
              </div>

              {/* Items */}
              <ul className="flex flex-col gap-2.5 sm:gap-3">
                {items.map(({ name, note }) => (
                  <li key={name} className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-foreground leading-none">{name}</span>
                    <span className="text-xs text-muted-foreground">{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom tagline */}
        <p className="text-center text-sm text-muted-foreground mt-8 sm:mt-10">
          Fully open source ·{" "}
          <a
            href="https://github.com/Hitesh-s0lanki/resonance"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline underline-offset-2 hover:no-underline"
            style={{
              background: BRAND_GRADIENT,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            View on GitHub
          </a>
        </p>
      </div>
    </section>
  );
}
