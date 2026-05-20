import Image from "next/image";
import Link from "next/link";
import { AuthBrandPanel } from "@/components/auth-brand-panel";

export default function SetupLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <AuthBrandPanel />

      {/* Right — setup form */}
      <div className="flex flex-col items-center justify-center px-6 py-12 bg-background">
        {/* Mobile-only logo */}
        <Link href="/" className="lg:hidden flex items-center gap-2 mb-10">
          <Image src="/logo.svg" alt="Resonance" width={28} height={28} className="rounded-lg" />
          <span className="font-bold text-lg tracking-tight text-foreground">Resonance</span>
        </Link>

        {children}
      </div>
    </div>
  );
}
