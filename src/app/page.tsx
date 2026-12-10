import Hero from "@/components/Hero";
import ValueProposition from "@/components/ValueProposition";
import TabbedServices from "@/components/TabbedServices";
import CTABanner from "@/components/CTABanner";
import TrustedEnterprises from "@/components/TrustedEnterprises";
import WhyChooseUs from "@/components/WhyChooseUs";
import AIImpactStats from "@/components/AIImpactStats";
import AwardsRecognition from "@/components/AwardsRecognition";
import EnterpriseSolutions from "@/components/EnterpriseSolutions";
import HomePreview from "@/components/HomePreview";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueProposition />
      <TabbedServices />
      <CTABanner />
      <TrustedEnterprises />
      <WhyChooseUs />
      <AIImpactStats />
      <AwardsRecognition />
      <EnterpriseSolutions />
      <HomePreview />
    </>
  );
}
