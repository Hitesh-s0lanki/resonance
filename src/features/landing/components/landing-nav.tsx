"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "How it Works", href: "/#how-it-works" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/#about" },
];

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md border-b border-black/5 shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 shrink-0"
            >
              <Image
                src="/logo.svg"
                alt="Resonance"
                width={32}
                height={32}
                className="rounded-lg"
              />
              <span
                className={`font-bold text-lg tracking-tight transition-colors duration-300 ${
                  scrolled ? "text-zinc-900" : "text-white"
                }`}
              >
                Resonance
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                    scrolled
                      ? "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
                      : "text-white/70 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                asChild
                className={`font-medium ${
                  scrolled
                    ? "text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                <Link href="/sign-in">Sign in</Link>
              </Button>
              <Button
                size="sm"
                asChild
                className="font-semibold text-white shadow-lg"
                style={{
                  background:
                    "linear-gradient(135deg, #1057FF 0%, #08BCEB 50%, #BA2DF4 100%)",
                }}
              >
                <Link href="/sign-up">Get Started Free</Link>
              </Button>
            </div>

            {/* Mobile hamburger */}
            <button
              className={`md:hidden p-2 rounded-lg transition-colors ${
                scrolled
                  ? "text-zinc-700 hover:bg-zinc-100"
                  : "text-white hover:bg-white/10"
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
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-black/5">
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 text-sm font-medium text-zinc-700 rounded-lg hover:bg-zinc-100 hover:text-zinc-900 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 pb-1 flex flex-col gap-2">
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link href="/sign-in">Sign in</Link>
                </Button>
                <Button
                  size="sm"
                  asChild
                  className="w-full font-semibold text-white"
                  style={{
                    background:
                      "linear-gradient(135deg, #1057FF 0%, #08BCEB 50%, #BA2DF4 100%)",
                  }}
                >
                  <Link href="/sign-up">Get Started Free</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
