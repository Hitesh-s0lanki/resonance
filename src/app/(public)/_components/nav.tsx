"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, LayoutDashboard } from "lucide-react";
import { useAuth } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { BRAND_GRADIENT } from "./constants";

const NAV_LINKS = [
  { label: "Features",     href: "/#features"     },
  { label: "How it Works", href: "/#how-it-works"  },
  { label: "Pricing",      href: "/#pricing"       },
  { label: "About",        href: "/#about"         },
];

export function LandingNav() {
  const { isSignedIn, isLoaded } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  /* close drawer on outside click */
  useEffect(() => {
    function onOutside(e: MouseEvent) {
      if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    }
    if (mobileOpen) document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [mobileOpen]);

  return (
    /* Outer wrapper — centers the pill */
    <div className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <div ref={drawerRef} className="w-full max-w-3xl pointer-events-auto">

        {/* ── Pill ── */}
        <nav
          className="flex items-center justify-between gap-4 rounded-2xl border border-black/8 bg-white/95 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.10)] px-3 py-2"
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="/logo.svg"
              alt="Resonance"
              width={28}
              height={28}
              className="rounded-lg"
            />
            <span className="font-bold text-[15px] tracking-tight text-foreground">
              Resonance
            </span>
          </Link>

          {/* Centre links — desktop only */}
          <div className="hidden md:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3.5 py-1.5 text-sm font-medium text-muted-foreground rounded-lg hover:text-foreground hover:bg-accent transition-colors duration-150"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right — CTA (desktop) + hamburger (mobile) */}
          <div className="flex items-center gap-2">
            {/* Desktop CTA */}
            {isLoaded && (
              <div className="hidden md:flex items-center gap-2">
                {isSignedIn ? (
                  <Button
                    size="sm"
                    asChild
                    className="font-semibold text-white border-0 rounded-xl h-8 px-4 text-xs hover:opacity-90 transition-opacity"
                    style={{ background: BRAND_GRADIENT }}
                  >
                    <Link href="/app">
                      <LayoutDashboard className="size-3.5" />
                      Dashboard
                    </Link>
                  </Button>
                ) : (
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      asChild
                      className="h-8 px-3.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-xl"
                    >
                      <Link href="/sign-in">Sign in</Link>
                    </Button>
                    <Button
                      size="sm"
                      asChild
                      className="h-8 px-4 text-xs font-semibold text-white border-0 rounded-xl hover:opacity-90 transition-opacity"
                      style={{ background: BRAND_GRADIENT }}
                    >
                      <Link href="/sign-up">Get started free</Link>
                    </Button>
                  </>
                )}
              </div>
            )}

            {/* Mobile hamburger */}
            <button
              className="md:hidden w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* ── Mobile drawer — drops below the pill ── */}
        {mobileOpen && (
          <div className="md:hidden mt-2 rounded-2xl border border-black/8 bg-white/95 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.10)] overflow-hidden">
            <div className="px-3 py-3 flex flex-col gap-0.5">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 text-sm font-medium text-muted-foreground rounded-xl hover:bg-accent hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {isLoaded && (
              <div className="px-3 pb-3 pt-1 border-t border-border flex flex-col gap-2">
                {isSignedIn ? (
                  <Button
                    size="sm"
                    asChild
                    className="w-full font-semibold text-white border-0 rounded-xl hover:opacity-90"
                    style={{ background: BRAND_GRADIENT }}
                  >
                    <Link href="/app" onClick={() => setMobileOpen(false)}>
                      <LayoutDashboard className="size-4" />
                      Go to Dashboard
                    </Link>
                  </Button>
                ) : (
                  <>
                    <Button variant="outline" size="sm" asChild className="w-full rounded-xl">
                      <Link href="/sign-in" onClick={() => setMobileOpen(false)}>Sign in</Link>
                    </Button>
                    <Button
                      size="sm"
                      asChild
                      className="w-full font-semibold text-white border-0 rounded-xl hover:opacity-90"
                      style={{ background: BRAND_GRADIENT }}
                    >
                      <Link href="/sign-up" onClick={() => setMobileOpen(false)}>
                        Get started free
                      </Link>
                    </Button>
                  </>
                )}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
