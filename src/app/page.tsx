import { AboutSnapshot, CertificationSection, FinalCta, Hero, ProcessSection, ServicesSection, StatsSection, TestimonialsSection, TrustStrip } from "@/components/sections/HomeSections";

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <TrustStrip />
      <AboutSnapshot />
      <ServicesSection />
      <StatsSection />
      <ProcessSection />
      <CertificationSection />
      <TestimonialsSection />
      <FinalCta />
    </div>
  );
}
