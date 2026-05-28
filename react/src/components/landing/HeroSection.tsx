import heroFarm from "@/assets/hero-farm.jpg";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden">
      {/* Background */}
      <img
        src={heroFarm}
        alt="Lush farm landscape"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-hero)" }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-5 max-w-3xl mx-auto">
        {/* Badge */}
        <span className="inline-block mb-5 px-4 py-1.5 rounded-full text-sm font-semibold tracking-widest uppercase border"
          style={{
            background: "hsl(var(--gold) / 0.18)",
            borderColor: "hsl(var(--gold))",
            color: "hsl(var(--gold-light))",
          }}
        >
          🌾 Now in Early Access
        </span>

        <h1
          className="text-5xl sm:text-6xl md:text-7xl font-black leading-tight mb-6 text-balance"
          style={{ color: "hsl(var(--cream))" }}
        >
          Grow Your&nbsp;Dream&nbsp;Farm
        </h1>

        <p
          className="text-lg sm:text-xl md:text-2xl mb-10 leading-relaxed font-light"
          style={{ color: "hsl(var(--cream) / 0.85)" }}
        >
          Plant crops, raise animals, trade at market, and build the farm empire
          you've always dreamed of — season by season.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="hero" size="hero">
            🌱 Start Farming Free
          </Button>
          <Button variant="heroOutline" size="hero">
            Watch Gameplay ▶
          </Button>
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#features"
        aria-label="Scroll to features"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce"
        style={{ color: "hsl(var(--cream) / 0.7)" }}
      >
        <span className="text-xs tracking-widest uppercase font-semibold">Explore</span>
        <ChevronDown size={22} />
      </a>
    </section>
  );
}
