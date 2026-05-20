import { LandingNav }       from "./_components/nav";
import { HeroSection }       from "./_components/hero";
import { StatsSection }      from "./_components/stats";
import { FeaturesSection }   from "./_components/features";
import { HowItWorksSection } from "./_components/how-it-works";
import { PricingSection }    from "./_components/pricing";
import { AboutSection }      from "./_components/about";
import { TechStackSection }  from "./_components/tech-stack";
import { CTASection }        from "./_components/cta";
import { FooterSection }     from "./_components/footer";

export default function LandingPage() {
  return (
    <>
      <LandingNav />
      <main>
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <HowItWorksSection />
        <PricingSection />
        <AboutSection />
        <TechStackSection />
        <CTASection />
        <FooterSection />
      </main>
    </>
  );
}
