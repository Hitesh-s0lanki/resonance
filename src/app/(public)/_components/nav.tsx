"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, LayoutDashboard } from "lucide-react";
import { useAuth } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { BRAND_GRADIENT } from "./constants";

const navLinks = [
  { label: "Features",     href: "/#features"     },
  { label: "How it Works", href: "/#how-it-works"  },
  { label: "Pricing",      href: "/#pricing"       },
  { label: "About",        href: "/#about"         },
];

export function LandingNav() {
  const { isSignedIn, isLoaded } = useAuth();
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const ghostClass = scrolled
    ? "text-muted-foreground hover:text-foreground hover:bg-accent"
    : "text-background/80 hover:text-background hover:bg-background/10";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <Image src="/logo.svg" alt="Resonance" width={32} height={32} className="rounded-lg" />
            <span
              className={`font-bold text-lg tracking-tight transition-colors duration-300 ${
                scrolled ? "text-foreground" : "text-background"
              }`}
            >
              Resonance
            </span>
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                  scrolled
                    ? "text-muted-foreground hover:text-foreground hover:bg-accent"
                    : "text-background/70 hover:text-background hover:bg-background/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          {isLoaded && (
            <div className="hidden md:flex items-center gap-3">
              {isSignedIn ? (
                <Button
                  size="sm"
                  asChild
                  className="font-semibold text-white border-0 hover:opacity-90 transition-opacity"
                  style={{ background: BRAND_GRADIENT }}
                >
                  <Link href="/app">
                    <LayoutDashboard className="size-4" />
                    Go to Dashboard
                  </Link>
                </Button>
              ) : (
                <>
                  <Button variant="ghost" size="sm" asChild className={`font-medium ${ghostClass}`}>
                    <Link href="/sign-in">Sign in</Link>
                  </Button>
                  <Button
                    size="sm"
                    asChild
                    className="font-semibold text-white border-0 hover:opacity-90 transition-opacity"
                    style={{ background: BRAND_GRADIENT }}
                  >
                    <Link href="/sign-up">Get Started Free</Link>
                  </Button>
                </>
              )}
            </div>
          )}

          {/* Mobile hamburger */}
          <button
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled ? "text-foreground hover:bg-accent" : "text-background hover:bg-background/10"
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-border">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2.5 text-sm font-medium text-muted-foreground rounded-lg hover:bg-accent hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}

            {isLoaded && (
              <div className="pt-3 pb-1 flex flex-col gap-2">
                {isSignedIn ? (
                  <Button
                    size="sm"
                    asChild
                    className="w-full font-semibold text-white border-0 hover:opacity-90"
                    style={{ background: BRAND_GRADIENT }}
                  >
                    <Link href="/app" onClick={() => setMobileOpen(false)}>
                      <LayoutDashboard className="size-4" />
                      Go to Dashboard
                    </Link>
                  </Button>
                ) : (
                  <>
                    <Button variant="outline" size="sm" asChild className="w-full">
                      <Link href="/sign-in" onClick={() => setMobileOpen(false)}>Sign in</Link>
                    </Button>
                    <Button
                      size="sm"
                      asChild
                      className="w-full font-semibold text-white border-0 hover:opacity-90"
                      style={{ background: BRAND_GRADIENT }}
                    >
                      <Link href="/sign-up" onClick={() => setMobileOpen(false)}>Get Started Free</Link>
                    </Button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
