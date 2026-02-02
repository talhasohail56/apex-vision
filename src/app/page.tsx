import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import ServicesOverview from "@/components/ServicesOverview";
import HowWeWork from "@/components/HowWeWork";
import CaseStudies from "@/components/CaseStudies";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SocialProof />
      <ServicesOverview />
      <HowWeWork />
      <CaseStudies />
      <FAQ />
      <FinalCTA />
    </>
  );
}
