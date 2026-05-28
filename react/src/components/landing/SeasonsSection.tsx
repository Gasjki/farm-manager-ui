const seasons = [
  {
    name: "Spring",
    emoji: "🌸",
    bg: "hsl(130 50% 35%)",
    description: "Plant seeds, fertilize soil, and prepare your farm for the growing season.",
    crops: ["Wheat", "Lettuce", "Peas", "Radish"],
  },
  {
    name: "Summer",
    emoji: "☀️",
    bg: "hsl(38 88% 44%)",
    description: "Intensive harvesting, irrigation management, and market trading at peak prices.",
    crops: ["Corn", "Tomatoes", "Sunflowers", "Melon"],
  },
  {
    name: "Autumn",
    emoji: "🍂",
    bg: "hsl(25 70% 38%)",
    description: "Reap your rewards, preserve harvests, and stockpile for the cold months ahead.",
    crops: ["Pumpkin", "Apples", "Grapes", "Beets"],
  },
  {
    name: "Winter",
    emoji: "❄️",
    bg: "hsl(210 30% 35%)",
    description: "Plan next year's strategy, upgrade facilities, and keep livestock warm.",
    crops: ["Mushrooms", "Truffles", "Herbs", "Storage"],
  },
];

export default function SeasonsSection() {
  return (
    <section className="py-20 px-5" style={{ background: "hsl(var(--brown-dark))" }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span
            className="text-sm font-bold tracking-widest uppercase mb-3 block"
            style={{ color: "hsl(var(--gold))" }}
          >
            The cycle of the land
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black mb-4"
            style={{ color: "hsl(var(--cream))" }}
          >
            Four Seasons, Endless Strategy
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {seasons.map(({ name, emoji, bg, description, crops }) => (
            <div
              key={name}
              className="rounded-2xl overflow-hidden flex flex-col"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              {/* Header */}
              <div
                className="flex items-center gap-3 px-5 py-4"
                style={{ background: bg }}
              >
                <span className="text-3xl animate-sway inline-block">{emoji}</span>
                <h3
                  className="text-xl font-black"
                  style={{ color: "hsl(var(--cream))" }}
                >
                  {name}
                </h3>
              </div>

              {/* Body */}
              <div
                className="flex-1 p-5 flex flex-col gap-3"
                style={{ background: "hsl(var(--brown-mid) / 0.6)", backdropFilter: "blur(4px)" }}
              >
                <p className="text-sm leading-relaxed" style={{ color: "hsl(var(--cream) / 0.8)" }}>
                  {description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto pt-2">
                  {crops.map((crop) => (
                    <span
                      key={crop}
                      className="text-xs px-2 py-0.5 rounded-full font-semibold"
                      style={{
                        background: "hsl(var(--gold) / 0.2)",
                        color: "hsl(var(--gold-light))",
                        border: "1px solid hsl(var(--gold) / 0.35)",
                      }}
                    >
                      {crop}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
