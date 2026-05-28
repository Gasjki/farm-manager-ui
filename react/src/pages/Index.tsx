import NavBar from "@/components/landing/NavBar";
import HeroSection from "@/components/landing/HeroSection";
import StatsSection from "@/components/landing/StatsSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import SeasonsSection from "@/components/landing/SeasonsSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import CtaSection from "@/components/landing/CtaSection";
import FooterSection from "@/components/landing/FooterSection";

const Index = () => {
  return (
    <main className="overflow-x-hidden">
      <NavBar />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <section id="seasons">
        <SeasonsSection />
      </section>
      <section id="reviews">
        <TestimonialsSection />
      </section>
      <CtaSection />
      <FooterSection />
    </main>
  );
};

export default Index;
