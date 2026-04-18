import HeroSection from "@/components/sections/hero-section";
import TrustMarquee from "@/components/sections/trust-marquee";
import StatsSection from "@/components/sections/stats-section";
import ServicesPreview from "@/components/sections/services-preview";
import GalleryPreview from "@/components/sections/gallery-preview";
import TestimonialPreview from "@/components/sections/testimonial-preview";
import CTASection from "@/components/sections/cta-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustMarquee />
      <StatsSection />
      <ServicesPreview />
      <GalleryPreview />
      <TestimonialPreview />
      <CTASection />
    </>
  );
}
