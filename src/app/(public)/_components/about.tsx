import Link from "next/link";
import { GitBranch, Briefcase, BookOpen } from "lucide-react";
import { BRAND_GRADIENT, BRAND_GRADIENT_SOFT } from "./constants";

const SKILLS = [
  "Next.js", "TypeScript", "Spring Boot", "Node.js",
  "LangChain", "OpenAI", "PostgreSQL", "Docker", "AWS", "TailwindCSS",
];

const SOCIALS = [
  { href: "https://github.com/Hitesh-s0lanki",               icon: GitBranch, label: "GitHub"   },
  { href: "https://linkedin.com/in/hitesh-solanki-a058872a0", icon: Briefcase, label: "LinkedIn" },
  { href: "https://medium.com/@hiteshsolanki4623",            icon: BookOpen,  label: "Medium"   },
];

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 scroll-mt-20 bg-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Label */}
          <div className="text-center mb-8 sm:mb-12">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold border"
              style={{ background: BRAND_GRADIENT_SOFT, borderColor: "#b146ff30", color: "#d18aff" }}
            >
              Meet the builder
            </div>
          </div>

          <div className="rounded-2xl border border-background/10 bg-background/5 p-6 sm:p-8 md:p-12 flex flex-col md:flex-row gap-8 md:gap-10 items-start">
            {/* Avatar + socials */}
            <div className="flex flex-row md:flex-col items-center gap-4 md:items-start">
              <div
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center text-white text-2xl sm:text-3xl font-extrabold shadow-xl shrink-0"
                style={{ background: BRAND_GRADIENT }}
              >
                H
              </div>
              <div className="flex items-center gap-2">
                {SOCIALS.map(({ href, icon: Icon, label }) => (
                  <Link
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="p-2 rounded-lg text-background/40 hover:text-background hover:bg-background/10 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Bio */}
            <div className="flex-1 min-w-0">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-background tracking-tight mb-1">
                Hitesh Solanki
              </h2>
              <p
                className="text-sm font-medium mb-4 sm:mb-5"
                style={{
                  background: BRAND_GRADIENT,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Software Engineer &amp; Builder · Mumbai, India
              </p>
              <p className="text-sm sm:text-base text-background/60 leading-relaxed mb-3 sm:mb-4">
                I&apos;m a full-stack engineer passionate about building meaningful products through
                clarity and strong execution. I currently work at Strique AI where I develop
                e-commerce dashboards with Java, Spring Boot, and Next.js.
              </p>
              <p className="text-sm sm:text-base text-background/60 leading-relaxed mb-6 sm:mb-8">
                Resonance is a personal project born from my interest in AI and voice technology.
                I built it end-to-end to explore what&apos;s possible when you combine modern
                language models with high-quality TTS synthesis — and to give creators a tool
                that just works.
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {SKILLS.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 sm:px-3 py-1 rounded-full text-xs font-semibold border bg-background/5 border-background/15 text-background/50"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
