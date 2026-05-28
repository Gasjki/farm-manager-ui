import { Sprout, ShoppingBasket, CloudSun, Tractor, Users, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Sprout,
    emoji: "🌱",
    title: "Plant & Harvest",
    desc: "Over 60 crops spanning all four seasons. Master soil fertility, irrigation, and timing to maximize yields.",
  },
  {
    icon: Tractor,
    emoji: "🚜",
    title: "Manage Equipment",
    desc: "Upgrade your fleet of tractors, harvesters, and tools. Automate tasks as your farm grows.",
  },
  {
    icon: CloudSun,
    emoji: "🌤️",
    title: "Dynamic Weather",
    desc: "Adapt your strategy to rain, drought, frost, and sunshine. Every season brings new challenges.",
  },
  {
    icon: ShoppingBasket,
    emoji: "🧺",
    title: "Market & Trade",
    desc: "Buy low, sell high. Monitor market prices, strike deals with merchants, and export goods.",
  },
  {
    icon: Users,
    emoji: "👨‍🌾",
    title: "Hire Workers",
    desc: "Recruit farmhands, assign tasks, and keep morale high for a productive and happy workforce.",
  },
  {
    icon: BarChart3,
    emoji: "📊",
    title: "Farm Analytics",
    desc: "Track profits, losses, yield efficiency, and growth trends with detailed seasonal reports.",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-20 px-5"
      style={{ background: "var(--gradient-section)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="text-sm font-bold tracking-widest uppercase mb-3 block"
            style={{ color: "hsl(var(--green-light))" }}
          >
            What awaits you
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black mb-4"
            style={{ color: "hsl(var(--brown-dark))" }}
          >
            Everything a Farmer Needs
          </h2>
          <p className="text-base sm:text-lg max-w-xl mx-auto" style={{ color: "hsl(var(--muted-foreground))" }}>
            A deep, satisfying farm management experience packed with features to keep you hooked season after season.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ emoji, title, desc }) => (
            <div
              key={title}
              className="group rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
              style={{
                background: "var(--gradient-card)",
                boxShadow: "var(--shadow-card)",
                border: "1px solid hsl(var(--border))",
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 transition-transform group-hover:scale-110"
                style={{ background: "hsl(var(--accent) / 0.15)" }}
              >
                {emoji}
              </div>
              <h3
                className="text-xl font-bold mb-2"
                style={{ color: "hsl(var(--brown-dark))" }}
              >
                {title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "hsl(var(--muted-foreground))" }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
