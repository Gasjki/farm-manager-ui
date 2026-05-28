import { Button } from "@/components/ui/button";

export default function CtaSection() {
  return (
    <section
      className="py-24 px-5 text-center relative overflow-hidden"
      style={{ background: "var(--gradient-cta)" }}
    >
      {/* Decorative circles */}
      <div
        className="absolute -top-20 -left-20 w-72 h-72 rounded-full opacity-10"
        style={{ background: "hsl(var(--gold))" }}
      />
      <div
        className="absolute -bottom-24 -right-12 w-96 h-96 rounded-full opacity-10"
        style={{ background: "hsl(var(--green-light))" }}
      />

      <div className="relative z-10 max-w-2xl mx-auto">
        <div className="text-5xl mb-6 animate-float inline-block">🌾</div>
        <h2
          className="text-4xl sm:text-5xl font-black mb-5 text-balance"
          style={{ color: "hsl(var(--cream))" }}
        >
          Your Farm Adventure Starts Today
        </h2>
        <p
          className="text-lg mb-10 leading-relaxed"
          style={{ color: "hsl(var(--cream) / 0.8)" }}
        >
          Join thousands of farmers already building their dream farm.
          Free to start. No credit card required.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="hero" size="hero">
            🌱 Play for Free
          </Button>
          <Button variant="heroOutline" size="hero">
            View Roadmap
          </Button>
        </div>

        <p className="mt-6 text-sm" style={{ color: "hsl(var(--cream) / 0.5)" }}>
          Available on Web · iOS · Android
        </p>
      </div>
    </section>
  );
}
