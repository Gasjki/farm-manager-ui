const testimonials = [
  {
    name: "Sara M.",
    role: "Casual Gamer",
    avatar: "👩‍🌾",
    text: "I can't stop playing! Managing the crops through seasons is super satisfying. Best farm game I've tried in years.",
  },
  {
    name: "Tom H.",
    role: "Strategy Enthusiast",
    avatar: "🧑‍💼",
    text: "The market system and worker management add so much depth. This is not your average casual farm sim.",
  },
  {
    name: "Lei W.",
    role: "Speedrunner",
    avatar: "🏃",
    text: "Optimizing your harvest cycles is incredibly fun. There's always a new efficiency trick to discover each season.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 px-5" style={{ background: "var(--gradient-section)" }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span
            className="text-sm font-bold tracking-widest uppercase mb-3 block"
            style={{ color: "hsl(var(--green-light))" }}
          >
            Player Reviews
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black"
            style={{ color: "hsl(var(--brown-dark))" }}
          >
            Farmers Love It
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ name, role, avatar, text }) => (
            <div
              key={name}
              className="rounded-2xl p-6 flex flex-col gap-4"
              style={{
                background: "var(--gradient-card)",
                boxShadow: "var(--shadow-card)",
                border: "1px solid hsl(var(--border))",
              }}
            >
              {/* Stars */}
              <div className="flex gap-0.5 text-base" style={{ color: "hsl(var(--gold))" }}>
                {"★★★★★"}
              </div>

              <p
                className="text-sm leading-relaxed flex-1 italic"
                style={{ color: "hsl(var(--foreground) / 0.8)" }}
              >
                "{text}"
              </p>

              <div className="flex items-center gap-3 pt-2 border-t" style={{ borderColor: "hsl(var(--border))" }}>
                <span className="text-2xl">{avatar}</span>
                <div>
                  <p className="font-bold text-sm" style={{ color: "hsl(var(--brown-dark))" }}>{name}</p>
                  <p className="text-xs" style={{ color: "hsl(var(--muted-foreground))" }}>{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
