import { Navbar, Footer } from "@/components/layout";
import {
  HeroSection,
  ProductPreview,
  FeaturesSection,
  ProctoringSection,
  HowItWorks,
  MetricsSection,
  FinalCTA,
} from "@/components/landing";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProductPreview />
        <FeaturesSection />
        <ProctoringSection />
        <HowItWorks />
        <MetricsSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
