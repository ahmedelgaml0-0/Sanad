import { LandingNavbar } from "./_components/LandingNavbar";
import { Hero } from "./_components/Hero";
import { HowItWorks } from "./_components/HowItWorks";
import { FromCircles } from "./_components/FromCircles";
import { Conversations } from "./_components/Conversations";
import { Communities } from "./_components/Communities";
import { SafetyBand } from "./_components/SafetyBand";
import { ClosingCta } from "./_components/ClosingCta";
import { LandingFooter } from "./_components/LandingFooter";

export default function LandingPage() {
  return (
    <>
      <LandingNavbar />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        {/* Circles come early: their open guides are the main way in for a first-time visitor. */}
        <Communities />
        <FromCircles />
        <Conversations />
        <SafetyBand />
        <ClosingCta />
      </main>
      <LandingFooter />
    </>
  );
}
