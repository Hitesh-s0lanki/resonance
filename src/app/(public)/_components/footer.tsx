import Image from "next/image";
import Link from "next/link";
import { BRAND_GRADIENT } from "./constants";

const LINKS = {
  Product: [
    { label: "Features",     href: "/#features"     },
    { label: "How it Works", href: "/#how-it-works"  },
    { label: "Pricing",      href: "/#pricing"       },
    { label: "API Docs",     href: "#"               },
  ],
  Company: [
    { label: "About",   href: "/#about"                               },
    { label: "Blog",    href: "https://medium.com/@hiteshsolanki4623"  },
    { label: "GitHub",  href: "https://github.com/Hitesh-s0lanki/resonance" },
  ],
  Support: [
    { label: "Help Center",      href: "mailto:hiteshsolanki4623@gmail.com" },
    { label: "Contact",          href: "mailto:hiteshsolanki4623@gmail.com" },
    { label: "Privacy Policy",   href: "#"                                   },
    { label: "Terms of Service", href: "#"                                   },
  ],
};

const isExternal = (href: string) =>
  href.startsWith("http") || href.startsWith("mailto");

export function FooterSection() {
  return (
    <footer className="bg-foreground border-t border-background/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Brand + links */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
          {/* Brand — spans 2 cols on xs so it sits above the link cols */}
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
              <Image src="/logo.svg" alt="Resonance" width={28} height={28} className="rounded-lg" />
              <span className="text-background font-bold text-base tracking-tight">Resonance</span>
            </Link>
            <p className="text-sm text-background/50 leading-relaxed max-w-xs">
              AI-powered text-to-speech and voice cloning platform for creators and developers.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-background/40 mb-3 sm:mb-4">
                {group}
              </h4>
              <ul className="space-y-2 sm:space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-background/50 hover:text-background transition-colors duration-200"
                      {...(isExternal(link.href)
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 sm:pt-8 border-t border-background/10 gap-3">
          <p className="text-xs text-background/30 text-center sm:text-left">
            © {new Date().getFullYear()} Resonance. Built by{" "}
            <Link
              href="https://github.com/Hitesh-s0lanki"
              className="text-background/50 hover:text-background transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Hitesh Solanki
            </Link>
            .
          </p>
          <div className="flex items-center gap-1.5 text-xs text-background/30">
            <span className="w-2 h-2 rounded-full" style={{ background: BRAND_GRADIENT }} />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
