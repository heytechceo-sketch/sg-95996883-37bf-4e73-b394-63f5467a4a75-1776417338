import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ClinicsShowcase } from "@/components/ClinicsShowcase";
import { SystemTopology } from "@/components/SystemTopology";
import { ProductsSection } from "@/components/ProductsSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SEO
        title="Heytech Medical - PACS Solutions for Taiwan Clinics"
        description="Proven PACS deployment experiences across 7+ clinics in Taiwan. From O&G to Veterinary practices - complete medical imaging solutions."
      />
      <Navigation />
      <main>
        <Hero />
        <ClinicsShowcase />
        <SystemTopology />
        <ProductsSection />
      </main>
      <Footer />
    </>
  );
}