import { BusinessSection } from "@/components/sections/business-section";
import { ContactSection } from "@/components/sections/contact-section";
import { DivisionsSection } from "@/components/sections/divisions-section";
import { HeroSection } from "@/components/sections/hero-section";
import { LifeSection } from "@/components/sections/life-section";
import { PhilosophySection } from "@/components/sections/philosophy-section";
import { ProductsSection } from "@/components/sections/products-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <DivisionsSection />
      <LifeSection />
      <BusinessSection />
      <PhilosophySection />
      <ProductsSection />
      <ContactSection />
    </>
  );
}
