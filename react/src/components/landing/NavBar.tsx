import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { label: "Features", href: "#features" },
  { label: "Seasons", href: "#seasons" },
  { label: "Reviews", href: "#reviews" },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "hsl(var(--green-deep) / 0.95)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 2px 20px hsl(0 0% 0% / 0.2)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        {/* Brand */}
        <a href="/" className="flex items-center gap-2">
          <span className="text-2xl">🌾</span>
          <span
            className="text-xl font-black tracking-tight"
            style={{ color: "hsl(var(--cream))", fontFamily: "'Playfair Display', serif" }}
          >
            Farm Manager
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-sm font-semibold tracking-wide transition-colors hover:opacity-100 opacity-80"
              style={{ color: "hsl(var(--cream))" }}
            >
              {label}
            </a>
          ))}
          <Button variant="navCta" size="sm">
            Play Free
          </Button>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          style={{ color: "hsl(var(--cream))" }}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden flex flex-col gap-4 px-5 pb-6 pt-2"
          style={{ background: "hsl(var(--green-deep) / 0.97)" }}
        >
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="text-base font-semibold py-2 border-b"
              style={{
                color: "hsl(var(--cream))",
                borderColor: "hsl(var(--cream) / 0.1)",
              }}
            >
              {label}
            </a>
          ))}
          <Button variant="navCta" className="w-full mt-2">
            Play Free
          </Button>
        </div>
      )}
    </header>
  );
}
