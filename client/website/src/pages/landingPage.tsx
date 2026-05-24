import { Navbar } from "@/components/navbars";
import { HeroSection } from "@/components/hero-sections";
import { ContentSection } from "@/components/content-section";
import { FeaturesSection } from "@/components/features-section";
import { StatsSection } from "@/components/stats-section";
import { TestimonialsSection } from "@/components/testimonals-section";
import { CallToActionSection } from "@/components/call-to-action";
import { FAQsSections } from "@/components/faqs-sections";
import { FooterSection } from "@/components/footer";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <ContentSection />
      <FeaturesSection />
      <StatsSection />
      <TestimonialsSection />
      <CallToActionSection />
      <FAQsSections />
      <FooterSection />
    </>
  );
}
