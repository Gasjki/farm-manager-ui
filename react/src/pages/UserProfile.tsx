import { useState, useRef, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  DollarSign, ChevronDown, Settings, User, LogOut, HelpCircle,
  Star, Tractor, Users, MapPin, Handshake, Shield, Wheat, Award,
  MessageSquare, UserPlus, UserMinus,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

/* ── Nav (shared with Dashboard — could be extracted later) ── */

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

/* ── Mock profile data ────────────────────────────── */

const mockProfile = {
  username: "FarmerJoe",
  avatar: "",
  initials: "FJ",
  bio: "Veteran farmer since Season 1. Specializing in wheat & barley on the rolling hills of Green Valley.",
  level: 42,
  xp: 8_450,
  xpToNext: 10_000,
  money: 124_500,
  joinedDate: "Mar 2024",
  totalHarvest: "12,480 t",
  contractsCompleted: 87,
  rank: 14,
  tools: [
    { name: "John Deere 8R 410", type: "Tractor", tier: "Legendary", icon: "🚜" },
    { name: "Claas Lexion 8900", type: "Harvester", tier: "Epic", icon: "🌾" },
    { name: "Fendt 942 Vario", type: "Tractor", tier: "Rare", icon: "🚜" },
    { name: "Krampe Bandit 750", type: "Trailer", tier: "Uncommon", icon: "🚛" },
    { name: "Lemken Juwel 8", type: "Plow", tier: "Common", icon: "⚙️" },
    { name: "Amazone Condor 15001", type: "Seeder", tier: "Rare", icon: "🌱" },
  ],
  drivers: [
    { name: "Erik Svensson", initials: "ES", skill: 92, status: "working" as const },
    { name: "Marie Dupont", initials: "MD", skill: 88, status: "idle" as const },
    { name: "Jakub Nowak", initials: "JN", skill: 76, status: "working" as const },
    { name: "Anna Müller", initials: "AM", skill: 81, status: "idle" as const },
  ],
  fields: [
    { name: "North Ridge", size: "12 ha", crop: "Wheat", status: "growing" as const },
    { name: "Sunrise Meadow", size: "8 ha", crop: "Barley", status: "ready" as const },
    { name: "Hilltop", size: "10 ha", crop: "Canola", status: "harvested" as const },
    { name: "River Bend", size: "6 ha", crop: "Corn", status: "fallow" as const },
    { name: "South Pasture", size: "7 ha", crop: "Soybeans", status: "growing" as const },
    { name: "Windmill Flat", size: "5 ha", crop: "Oats", status: "growing" as const },
  ],
  partnerships: [
    { name: "Green Valley Co-op", members: 12, role: "Leader" },
    { name: "Harvest Alliance", members: 28, role: "Member" },
  ],
};

const tierColor: Record<string, string> = {
  Legendary: "bg-[hsl(var(--gold))] text-[hsl(var(--brown-dark))]",
  Epic: "bg-[hsl(280,60%,55%)] text-white",
  Rare: "bg-[hsl(210,70%,50%)] text-white",
  Uncommon: "bg-[hsl(var(--green-mid))] text-[hsl(var(--cream))]",
  Common: "bg-muted text-muted-foreground",
};

const fieldStatusColor: Record<string, string> = {
  growing: "bg-[hsl(var(--green-mid))] text-[hsl(var(--cream))]",
  ready: "bg-[hsl(var(--gold))] text-[hsl(var(--brown-dark))]",
  harvested: "bg-muted text-muted-foreground",
  fallow: "bg-secondary text-secondary-foreground",
};

const driverStatusColor: Record<string, string> = {
  working: "bg-[hsl(var(--green-mid))] text-[hsl(var(--cream))]",
  idle: "bg-muted text-muted-foreground",
};

/* ── Component ────────────────────────────────────── */

export default function UserProfile() {
  const { username } = useParams();
  const p = mockProfile; // later: fetch by username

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

  const xpPercent = Math.round((p.xp / p.xpToNext) * 100);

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
                        <a key={child.label} href={child.href} onClick={() => setOpenNav(null)}
                          className="block px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors">
                          {child.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a key={item.label} href={item.href}
                  className="px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-[hsl(var(--cream)/0.1)]"
                  style={{ color: "hsl(var(--cream)/0.85)" }}>
                  {item.label}
                </a>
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

      {/* ── Profile Content ── */}
      <main className="max-w-7xl mx-auto px-5 py-8 space-y-8">
        {/* Hero card */}
        <Card className="border border-border shadow-[var(--shadow-card)] bg-card overflow-hidden">
          {/* Banner */}
          <div className="h-32 sm:h-40" style={{ background: "var(--gradient-cta)" }} />
          <CardContent className="relative px-6 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12 sm:-mt-14">
              <Avatar className="h-24 w-24 sm:h-28 sm:w-28 border-4 border-card shadow-lg">
                <AvatarImage src={p.avatar} />
                <AvatarFallback className="text-3xl font-black bg-secondary text-secondary-foreground">{p.initials}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0 pt-2">
                <div className="flex items-center gap-3 flex-wrap">
                  <h1 className="text-2xl sm:text-3xl font-black" style={{ color: "hsl(var(--green-deep))" }}>{p.username}</h1>
                  <Badge className="bg-[hsl(var(--gold))] text-[hsl(var(--brown-dark))] font-bold">
                    <Star className="h-3 w-3 mr-1" /> Rank #{p.rank}
                  </Badge>
                </div>
                <p className="text-muted-foreground text-sm mt-1 max-w-xl">{p.bio}</p>
                <p className="text-xs text-muted-foreground mt-1">Joined {p.joinedDate}</p>
                <div className="flex items-center gap-2 mt-3 flex-wrap">
                  <Button size="sm" variant="default" className="gap-1.5">
                    <MessageSquare className="h-4 w-4" /> Chat
                  </Button>
                  <Button size="sm" variant="outline" className="gap-1.5 border-[hsl(var(--green-mid))] text-[hsl(var(--green-mid))] hover:bg-[hsl(var(--green-mid)/0.1)]">
                    <UserPlus className="h-4 w-4" /> Add Friend
                  </Button>
                  <Button size="sm" variant="outline" className="gap-1.5 border-destructive text-destructive hover:bg-destructive/10">
                    <UserMinus className="h-4 w-4" /> Add Foe
                  </Button>
                </div>
              </div>
            </div>

            {/* XP & Level */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl font-black text-lg"
                  style={{ background: "hsl(var(--green-mid))", color: "hsl(var(--cream))" }}>
                  {p.level}
                </div>
                <div>
                  <p className="text-sm font-bold" style={{ color: "hsl(var(--foreground))" }}>Level {p.level}</p>
                  <p className="text-xs text-muted-foreground">{p.xp.toLocaleString()} / {p.xpToNext.toLocaleString()} XP</p>
                </div>
              </div>
              <div className="flex-1 max-w-md">
                <Progress value={xpPercent} className="h-3" />
              </div>
            </div>

            {/* Quick stats */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: DollarSign, label: "Money", value: `$${p.money.toLocaleString()}`, color: "var(--gold)" },
                { icon: Wheat, label: "Total Harvest", value: p.totalHarvest, color: "var(--green-light)" },
                { icon: Award, label: "Contracts Done", value: String(p.contractsCompleted), color: "var(--brown-light)" },
                { icon: MapPin, label: "Fields", value: String(p.fields.length), color: "var(--green-mid)" },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-3 rounded-lg border border-border bg-background p-3">
                  <s.icon className="h-5 w-5 shrink-0" style={{ color: `hsl(${s.color})` }} />
                  <div>
                    <p className="text-lg font-black leading-tight" style={{ color: "hsl(var(--foreground))" }}>{s.value}</p>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="tools">
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="tools" className="gap-1.5"><Tractor className="h-4 w-4" /> Tools</TabsTrigger>
            <TabsTrigger value="drivers" className="gap-1.5"><Users className="h-4 w-4" /> Drivers</TabsTrigger>
            <TabsTrigger value="fields" className="gap-1.5"><MapPin className="h-4 w-4" /> Fields</TabsTrigger>
            <TabsTrigger value="partnerships" className="gap-1.5"><Handshake className="h-4 w-4" /> Partnerships</TabsTrigger>
          </TabsList>

          {/* Tools */}
          <TabsContent value="tools">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {p.tools.map((t) => (
                <Card key={t.name} className="border border-border bg-card shadow-[var(--shadow-card)]">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg flex items-center justify-center text-2xl bg-muted">{t.icon}</div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm truncate" style={{ color: "hsl(var(--foreground))" }}>{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.type}</p>
                    </div>
                    <Badge className={tierColor[t.tier] || ""}>{t.tier}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Drivers */}
          <TabsContent value="drivers">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {p.drivers.map((d) => (
                <Card key={d.name} className="border border-border bg-card shadow-[var(--shadow-card)]">
                  <CardContent className="p-4 flex flex-col items-center text-center gap-3">
                    <Avatar className="h-16 w-16 border-2 border-border">
                      <AvatarFallback className="bg-secondary text-secondary-foreground font-bold text-lg">{d.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-bold text-sm" style={{ color: "hsl(var(--foreground))" }}>{d.name}</p>
                      <div className="flex items-center justify-center gap-2 mt-1">
                        <Badge className={driverStatusColor[d.status]}>{d.status}</Badge>
                      </div>
                    </div>
                    <div className="w-full">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Skill</span>
                        <span className="font-bold" style={{ color: "hsl(var(--foreground))" }}>{d.skill}/100</span>
                      </div>
                      <Progress value={d.skill} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Fields */}
          <TabsContent value="fields">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {p.fields.map((f) => (
                <Card key={f.name} className="border border-border bg-card shadow-[var(--shadow-card)]">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg flex items-center justify-center bg-muted">
                          <MapPin className="h-5 w-5" style={{ color: "hsl(var(--green-mid))" }} />
                        </div>
                        <div>
                          <p className="font-bold text-sm" style={{ color: "hsl(var(--foreground))" }}>{f.name}</p>
                          <p className="text-xs text-muted-foreground">{f.size}</p>
                        </div>
                      </div>
                      <Badge className={fieldStatusColor[f.status]}>{f.status}</Badge>
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                      <Wheat className="h-3.5 w-3.5" style={{ color: "hsl(var(--gold))" }} />
                      <span className="font-medium">{f.crop}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Partnerships */}
          <TabsContent value="partnerships">
            <div className="grid gap-3 sm:grid-cols-2">
              {p.partnerships.map((pt) => (
                <Card key={pt.name} className="border border-border bg-card shadow-[var(--shadow-card)]">
                  <CardContent className="p-5 flex items-center gap-4">
                    <div className="h-14 w-14 rounded-xl flex items-center justify-center"
                      style={{ background: "hsl(var(--green-mid))", color: "hsl(var(--cream))" }}>
                      <Shield className="h-7 w-7" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold" style={{ color: "hsl(var(--foreground))" }}>{pt.name}</p>
                      <p className="text-sm text-muted-foreground">{pt.members} members</p>
                    </div>
                    <Badge className={pt.role === "Leader"
                      ? "bg-[hsl(var(--gold))] text-[hsl(var(--brown-dark))]"
                      : "bg-muted text-muted-foreground"}>
                      {pt.role}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
