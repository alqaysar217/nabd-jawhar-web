import { HeroSection } from "@/components/marketing/hero-section";
import { ServicesSection } from "@/components/marketing/services-section";
import { FeaturedNursesSection } from "@/components/marketing/featured-nurses-section";
import { TestimonialsSection } from "@/components/marketing/testimonials-section";
import { AboutSnippetSection } from "@/components/marketing/about-snippet-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <FeaturedNursesSection />
      <TestimonialsSection />
      <AboutSnippetSection />
    </>
  );
}
