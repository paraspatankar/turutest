import { Navbar, Footer } from "@/components/layout";
import {
  HeroSection,
  FeaturesSection,
  ProctoringSection,
  TrustSection,
  FinalCTA,
} from "@/components/landing";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <ProctoringSection />
        <TrustSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
