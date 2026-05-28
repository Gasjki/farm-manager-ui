const stats = [
  { value: "60+", label: "Unique Crops" },
  { value: "4", label: "Seasons" },
  { value: "200+", label: "Upgrades" },
  { value: "∞", label: "Strategies" },
];

export default function StatsSection() {
  return (
    <section
      className="py-16 px-5"
      style={{ background: "hsl(var(--green-deep))" }}
    >
      <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        {stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col items-center gap-1">
            <span
              className="text-4xl sm:text-5xl font-black"
              style={{ color: "hsl(var(--gold))" }}
            >
              {value}
            </span>
            <span
              className="text-sm font-semibold tracking-wide uppercase"
              style={{ color: "hsl(var(--cream) / 0.7)" }}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
