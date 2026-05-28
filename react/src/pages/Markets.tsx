import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  DollarSign, ChevronDown, Settings, User, LogOut, HelpCircle,
  Clock, Wheat, Store, Flame, MapPin, ArrowRight, Sparkles,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

/* ── Nav (shared) ─────────────────────────────────── */

const navItems = [
  { label: "Dashboard", href: "/dashboard" },
  {
    label: "Showroom",
    children: [
      { label: "Tractors", href: "#" },
      { label: "Harvesters", href: "#" },
      { label: "Attachments", href: "#" },
      { label: "Trailers", href: "#" },
    ],
  },
  {
    label: "Market",
    children: [
      { label: "Buy Seeds", href: "#" },
      { label: "Sell Crops", href: "/markets" },
      { label: "Auction House", href: "#" },
    ],
  },
  { label: "Contracts", href: "#" },
  { label: "Fields", href: "#" },
  {
    label: "Leaderboard",
    children: [
      { label: "Users", href: "#" },
      { label: "Partnerships", href: "#" },
    ],
  },
];

/* ── Mock data ────────────────────────────────────── */

interface CerealPrice {
  cereal: string;
  price: number; // per ton
  promotion?: { multiplier: number; endsIn: string };
}

interface Market {
  id: string;
  name: string;
  icon: string;
  description: string;
  travelTime: string; // e.g. "12 min"
  distance: string;
  cereals: CerealPrice[];
}

const markets: Market[] = [
  {
    id: "m1",
    name: "Green Valley Mill",
    icon: "🏭",
    description: "A local mill specializing in wheat and barley. Fair prices and quick unloading.",
    travelTime: "8 min",
    distance: "3.2 km",
    cereals: [
      { cereal: "Wheat", price: 220 },
      { cereal: "Barley", price: 185 },
      { cereal: "Oats", price: 195, promotion: { multiplier: 1.3, endsIn: "2h 15m" } },
    ],
  },
  {
    id: "m2",
    name: "Riverside Granary",
    icon: "🏗️",
    description: "Large-capacity granary by the river. Accepts a wide variety of grains at competitive rates.",
    travelTime: "18 min",
    distance: "7.8 km",
    cereals: [
      { cereal: "Wheat", price: 245, promotion: { multiplier: 1.2, endsIn: "45m" } },
      { cereal: "Barley", price: 178 },
      { cereal: "Corn", price: 210 },
      { cereal: "Canola", price: 310 },
    ],
  },
  {
    id: "m3",
    name: "Hilltop Co-op",
    icon: "🤝",
    description: "Farmer-owned cooperative offering premium prices for organic and specialty crops.",
    travelTime: "25 min",
    distance: "12.4 km",
    cereals: [
      { cereal: "Wheat", price: 260 },
      { cereal: "Soybeans", price: 340, promotion: { multiplier: 1.5, endsIn: "5h 30m" } },
      { cereal: "Canola", price: 325 },
    ],
  },
  {
    id: "m4",
    name: "Port Harbour Exchange",
    icon: "⚓",
    description: "Export terminal at the harbour. Best prices available but longest travel time.",
    travelTime: "42 min",
    distance: "24.1 km",
    cereals: [
      { cereal: "Wheat", price: 290 },
      { cereal: "Barley", price: 225 },
      { cereal: "Corn", price: 255 },
      { cereal: "Soybeans", price: 365 },
      { cereal: "Canola", price: 350 },
      { cereal: "Oats", price: 230 },
    ],
  },
  {
    id: "m5",
    name: "Sunflower Depot",
    icon: "🌻",
    description: "Small depot focused on specialty crops. Limited capacity but pays well.",
    travelTime: "14 min",
    distance: "5.6 km",
    cereals: [
      { cereal: "Canola", price: 335, promotion: { multiplier: 1.4, endsIn: "1h 10m" } },
      { cereal: "Soybeans", price: 320 },
    ],
  },
  {
    id: "m6",
    name: "Old Town Bakery Supply",
    icon: "🍞",
    description: "Artisan bakery supplier. Only accepts wheat and oats but at top-tier prices.",
    travelTime: "22 min",
    distance: "9.3 km",
    cereals: [
      { cereal: "Wheat", price: 275 },
      { cereal: "Oats", price: 240 },
    ],
  },
];

const cerealEmoji: Record<string, string> = {
  Wheat: "🌾",
  Barley: "🌿",
  Corn: "🌽",
  Canola: "🌼",
  Soybeans: "🫘",
  Oats: "🥣",
};

/* ── Component ────────────────────────────────────── */

export default function Markets() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openNav, setOpenNav] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenNav(null);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* ── Navbar ── */}
      <header className="border-b border-border sticky top-0 z-30" style={{ background: "hsl(var(--green-deep))" }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between px-5 py-3">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-xl font-black">🌾</span>
            <span className="text-lg font-bold" style={{ color: "hsl(var(--cream))", fontFamily: "'Playfair Display', serif" }}>
              Farm Manager
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" ref={navRef}>
            {navItems.map((item) =>
              "children" in item && item.children ? (
                <div key={item.label} className="relative">
                  <button
                    onClick={() => setOpenNav(openNav === item.label ? null : item.label)}
                    className="flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-[hsl(var(--cream)/0.1)]"
                    style={{ color: "hsl(var(--cream)/0.85)" }}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                  {openNav === item.label && (
                    <div className="absolute left-0 mt-1 w-44 rounded-lg shadow-lg border border-border bg-card z-50 py-1">
                      {item.children.map((child) => (
                        <Link key={child.label} to={child.href} onClick={() => setOpenNav(null)}
                          className="block px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors">
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={item.label} to={item.href}
                  className="px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-[hsl(var(--cream)/0.1)]"
                  style={{ color: "hsl(var(--cream)/0.85)" }}>
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-lg px-4 py-2 font-bold text-lg"
              style={{ background: "hsl(var(--gold) / 0.15)", color: "hsl(var(--gold))", border: "1px solid hsl(var(--gold) / 0.3)" }}>
              <DollarSign className="h-5 w-5" /><span>124,500</span>
            </div>
            <div className="relative" ref={menuRef}>
              <button onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-[hsl(var(--cream)/0.1)] transition-colors">
                <Avatar className="h-8 w-8 border-2 border-[hsl(var(--cream)/0.3)]">
                  <AvatarFallback className="bg-secondary text-secondary-foreground text-sm font-bold">FM</AvatarFallback>
                </Avatar>
                <span className="text-sm font-semibold hidden sm:inline" style={{ color: "hsl(var(--cream))" }}>Farmer</span>
                <ChevronDown className="h-4 w-4" style={{ color: "hsl(var(--cream)/0.7)" }} />
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-lg shadow-lg border border-border bg-card z-50 py-1">
                  {[{ icon: User, label: "My Account" }, { icon: Settings, label: "Settings" }, { icon: HelpCircle, label: "Help & Support" }].map(({ icon: Icon, label }) => (
                    <button key={label} onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors">
                      <Icon className="h-4 w-4 text-muted-foreground" />{label}
                    </button>
                  ))}
                  <div className="border-t border-border my-1" />
                  <button onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm font-medium text-destructive hover:bg-muted transition-colors">
                    <LogOut className="h-4 w-4" />Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ── Page Content ── */}
      <main className="max-w-7xl mx-auto px-5 py-8 space-y-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black" style={{ color: "hsl(var(--green-deep))" }}>
            Markets
          </h1>
          <p className="text-muted-foreground mt-1">Sell your crops at different markets. Prices and travel times vary — plan wisely!</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {markets.map((m) => {
            const hasPromo = m.cereals.some((c) => c.promotion);
            return (
              <Card key={m.id} className="border border-border bg-card shadow-[var(--shadow-card)] hover:shadow-lg transition-shadow overflow-hidden flex flex-col">
                {/* Icon header */}
                <div className="relative flex items-center justify-center py-6" style={{ background: "var(--gradient-cta)" }}>
                  <span className="text-5xl">{m.icon}</span>
                  {hasPromo && (
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-[hsl(var(--gold))] text-[hsl(var(--brown-dark))] font-bold gap-1 animate-pulse">
                        <Flame className="h-3 w-3" /> Promo
                      </Badge>
                    </div>
                  )}
                </div>

                <CardContent className="p-5 flex flex-col flex-1 gap-4">
                  {/* Name & meta */}
                  <div>
                    <h2 className="text-lg font-black" style={{ color: "hsl(var(--foreground))" }}>{m.name}</h2>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{m.description}</p>
                  </div>

                  {/* Travel info */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 text-sm">
                      <Clock className="h-4 w-4" style={{ color: "hsl(var(--brown-light))" }} />
                      <span className="font-bold" style={{ color: "hsl(var(--foreground))" }}>{m.travelTime}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm">
                      <MapPin className="h-4 w-4" style={{ color: "hsl(var(--green-light))" }} />
                      <span className="text-muted-foreground">{m.distance}</span>
                    </div>
                  </div>

                  {/* Cereal prices */}
                  <div className="flex-1">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Accepted Cereals</p>
                    <div className="space-y-1.5">
                      {m.cereals.map((c) => (
                        <div key={c.cereal} className="flex items-center justify-between rounded-md px-3 py-2 bg-background border border-border">
                          <div className="flex items-center gap-2">
                            <span className="text-base">{cerealEmoji[c.cereal] || "🌿"}</span>
                            <span className="text-sm font-medium" style={{ color: "hsl(var(--foreground))" }}>{c.cereal}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            {c.promotion ? (
                              <>
                                <span className="text-xs line-through text-muted-foreground">${c.price}</span>
                                <span className="text-sm font-black" style={{ color: "hsl(var(--gold))" }}>
                                  ${Math.round(c.price * c.promotion.multiplier)}
                                </span>
                                <Badge className="text-[10px] bg-[hsl(var(--gold)/0.15)] text-[hsl(var(--gold))] border border-[hsl(var(--gold)/0.3)] gap-0.5 px-1.5">
                                  <Sparkles className="h-2.5 w-2.5" />
                                  {c.promotion.endsIn}
                                </Badge>
                              </>
                            ) : (
                              <span className="text-sm font-bold" style={{ color: "hsl(var(--foreground))" }}>${c.price}</span>
                            )}
                            <span className="text-xs text-muted-foreground">/t</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action */}
                  <Button variant="default" className="w-full gap-2 mt-auto">
                    <Store className="h-4 w-4" /> Sell Here <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}
