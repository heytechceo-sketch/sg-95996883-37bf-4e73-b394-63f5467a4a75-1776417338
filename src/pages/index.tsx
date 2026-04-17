import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <>
      <SEO
        title="EWeb Medical - PACS Solutions for Taiwan Clinics"
        description="Proven PACS deployment experiences across 7+ clinics in Taiwan. From O&G to Veterinary practices - complete medical imaging solutions."
      />
      <Navigation />
      <main>
        <Hero />
      </main>
    </>
  );
}