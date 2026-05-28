import { useState, useRef, useEffect } from "react";
import { DollarSign, FileText, Tractor, Wheat, MapPin, ChevronRight, ChevronDown, Settings, User, LogOut, HelpCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

/* ── Mock data ────────────────────────────────────── */

const stats = [
  { label: "Active Contracts", value: "12", icon: FileText, delta: "+3 this week" },
  { label: "Tools", value: "8", icon: Tractor, delta: "2 idle" },
  { label: "Total Harvest", value: "1,240 t", icon: Wheat, delta: "+180 t this season" },
  { label: "Fields Owned", value: "6", icon: MapPin, delta: "48 ha total" },
];

type ContractStatus = "active" | "paused" | "completed";

interface Contract {
  id: string;
  tool: { name: string; image: string };
  driver: { name: string; avatar: string; initials: string };
  attachment: { name: string; image: string; initials: string } | null;
  action: string;
  status: ContractStatus;
  location: string;
}

const contracts: Contract[] = [
  {
    id: "C-001",
    tool: { name: "John Deere 8R", image: "/placeholder.svg" },
    driver: { name: "Erik Svensson", avatar: "", initials: "ES" },
    attachment: { name: "4-Bottom Plow", image: "", initials: "PL" },
    action: "Plowing",
    status: "active",
    location: "Field #3 — North Ridge",
  },
  {
    id: "C-002",
    tool: { name: "Claas Lexion 770", image: "/placeholder.svg" },
    driver: { name: "Marie Dupont", avatar: "", initials: "MD" },
    attachment: { name: "Vario 1230 Header", image: "", initials: "VH" },
    action: "Harvesting Wheat",
    status: "active",
    location: "Field #1 — Sunrise Meadow",
  },
  {
    id: "C-003",
    tool: { name: "Fendt 942 Vario", image: "/placeholder.svg" },
    driver: { name: "Jakub Nowak", avatar: "", initials: "JN" },
    attachment: { name: "Krampe Bandit 750", image: "", initials: "KB" },
    action: "Transporting Grain",
    status: "paused",
    location: "Road to Silo B",
  },
  {
    id: "C-004",
    tool: { name: "Case IH Magnum 380", image: "/placeholder.svg" },
    driver: { name: "Anna Müller", avatar: "", initials: "AM" },
    attachment: null,
    action: "Cultivating",
    status: "completed",
    location: "Field #5 — Hilltop",
  },
];

const statusColor: Record<ContractStatus, string> = {
  active: "bg-[hsl(var(--green-mid))] text-[hsl(var(--cream))]",
  paused: "bg-[hsl(var(--gold))] text-[hsl(var(--brown-dark))]",
  completed: "bg-muted text-muted-foreground",
};

/* ── Component ────────────────────────────────────── */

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
      { label: "Sell Crops", href: "#" },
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

export default function Dashboard() {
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
      {/* Top bar */}
      <header className="border-b border-border sticky top-0 z-30" style={{ background: "hsl(var(--green-deep))" }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between px-5 py-3">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-xl font-black">🌾</span>
            <span className="text-lg font-bold" style={{ color: "hsl(var(--cream))", fontFamily: "'Playfair Display', serif" }}>
              Farm Manager
            </span>
          </Link>

          {/* Nav items */}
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
                    <div className="absolute left-0 mt-1 w-44 rounded-lg shadow-lg border border-border bg-card z-50 py-1 overflow-hidden">
                      {item.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          onClick={() => setOpenNav(null)}
                          className="block px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-[hsl(var(--cream)/0.1)]"
                  style={{ color: "hsl(var(--cream)/0.85)" }}
                >
                  {item.label}
                </a>
              )
            )}
          </nav>

          <div className="flex items-center gap-4">
            {/* Money display */}
            <div
              className="flex items-center gap-2 rounded-lg px-4 py-2 font-bold text-lg"
              style={{
                background: "hsl(var(--gold) / 0.15)",
                color: "hsl(var(--gold))",
                border: "1px solid hsl(var(--gold) / 0.3)",
              }}
            >
              <DollarSign className="h-5 w-5" />
              <span>124,500</span>
            </div>

            {/* User dropdown */}
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-[hsl(var(--cream)/0.1)] transition-colors"
              >
                <Avatar className="h-8 w-8 border-2 border-[hsl(var(--cream)/0.3)]">
                  <AvatarFallback className="bg-secondary text-secondary-foreground text-sm font-bold">FM</AvatarFallback>
                </Avatar>
                <span className="text-sm font-semibold hidden sm:inline" style={{ color: "hsl(var(--cream))" }}>Farmer</span>
                <ChevronDown className="h-4 w-4" style={{ color: "hsl(var(--cream)/0.7)" }} />
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-lg shadow-lg border border-border bg-card z-50 py-1 overflow-hidden">
                  {[
                    { icon: User, label: "My Account" },
                    { icon: Settings, label: "Settings" },
                    { icon: HelpCircle, label: "Help & Support" },
                  ].map(({ icon: Icon, label }) => (
                    <button
                      key={label}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
                    >
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      {label}
                    </button>
                  ))}
                  <div className="border-t border-border my-1" />
                  <button
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm font-medium text-destructive hover:bg-muted transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 py-8 space-y-8">
        {/* Greeting */}
        <div>
          <h1 className="text-3xl sm:text-4xl font-black" style={{ color: "hsl(var(--green-deep))" }}>
            Your Farm
          </h1>
          <p className="text-muted-foreground mt-1">Welcome back, Farmer. Here's your daily overview.</p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(({ label, value, icon: Icon, delta }) => (
            <Card key={label} className="border border-border shadow-[var(--shadow-card)] bg-card">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
                <Icon className="h-5 w-5" style={{ color: "hsl(var(--green-light))" }} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl sm:text-3xl font-black" style={{ color: "hsl(var(--foreground))" }}>
                  {value}
                </div>
                <p className="text-xs text-muted-foreground mt-1">{delta}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Contracts */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold" style={{ color: "hsl(var(--brown-dark))" }}>
              Recent Contracts
            </h2>
            <Button variant="link" className="text-sm gap-1" style={{ color: "hsl(var(--green-mid))" }}>
              View all <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {contracts.map((c) => (
              <Card
                key={c.id}
                className="border border-border shadow-[var(--shadow-card)] hover:shadow-lg transition-shadow bg-card"
              >
                <CardContent className="p-4 flex gap-4">
                  {/* Tool image */}
                  <div
                    className="shrink-0 h-16 w-16 rounded-lg flex items-center justify-center overflow-hidden"
                    style={{ background: "hsl(var(--muted))" }}
                  >
                    <img src={c.tool.image} alt={c.tool.name} className="h-12 w-12 object-contain opacity-60" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-bold text-sm leading-tight" style={{ color: "hsl(var(--foreground))" }}>
                          {c.tool.name}
                        </p>
                        <p className="text-xs text-muted-foreground">{c.action}</p>
                      </div>
                      <Badge className={`shrink-0 text-[10px] ${statusColor[c.status]}`}>
                        {c.status}
                      </Badge>
                    </div>

                    {/* Driver + Attachment */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={c.driver.avatar} />
                          <AvatarFallback className="text-[10px] bg-secondary text-secondary-foreground">
                            {c.driver.initials}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs font-medium truncate">{c.driver.name}</span>
                      </div>

                      {c.attachment && (
                        <>
                          <span className="text-muted-foreground text-xs">+</span>
                          <div className="flex items-center gap-1.5">
                            <Avatar className="h-6 w-6">
                              <AvatarFallback className="text-[10px] bg-accent text-accent-foreground">
                                {c.attachment.initials}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-xs font-medium truncate">{c.attachment.name}</span>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span className="truncate">{c.location}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
