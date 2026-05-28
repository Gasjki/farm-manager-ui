export default function FooterSection() {
  return (
    <footer
      className="py-10 px-5 text-center"
      style={{ background: "hsl(var(--brown-dark))" }}
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xl">🌾</span>
          <span
            className="font-black text-lg"
            style={{ color: "hsl(var(--cream))", fontFamily: "'Playfair Display', serif" }}
          >
            Farm Manager
          </span>
        </div>

        <p className="text-sm" style={{ color: "hsl(var(--cream) / 0.45)" }}>
          © {new Date().getFullYear()} Farm Manager. All rights reserved.
        </p>

        <div className="flex gap-5">
          {["Privacy", "Terms", "Contact"].map((l) => (
            <a
              key={l}
              href="#"
              className="text-sm hover:opacity-100 opacity-50 transition-opacity"
              style={{ color: "hsl(var(--cream))" }}
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
