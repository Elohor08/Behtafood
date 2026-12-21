import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StepsCarousel } from "@/components/StepsCarousel";
import { JourneySteps } from "@/components/JourneySteps";
import { Covered } from "@/components/Covered";
import { Gallery } from "@/components/Gallery";
import { GrowBusiness } from "@/components/GrowBusiness";
import { Testimonials } from "@/components/Testimonials";
import { Faq } from "@/components/Faq";
import { Promo } from "@/components/Promo";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative bg-cream">
      <Navbar />
      <Hero />
      <StepsCarousel />
      <JourneySteps />
      <Covered />
      <Gallery />
      <GrowBusiness />
      <Testimonials />
      <Faq />
      <Promo />
      <Footer />
    </main>
  );
}
