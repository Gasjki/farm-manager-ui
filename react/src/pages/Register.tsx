import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, User, Mail, Lock, Globe, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import heroFarm from "@/assets/hero-farm.jpg";

const COUNTRIES = [
  "Argentina", "Australia", "Brazil", "Canada", "China", "Denmark",
  "France", "Germany", "India", "Italy", "Japan", "Mexico",
  "Netherlands", "New Zealand", "Norway", "Poland", "Portugal",
  "South Africa", "Spain", "Sweden", "United Kingdom", "United States",
  "Other",
];

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirm: "",
    country: "",
  });

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire up registration logic
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* ── Left panel – decorative ──────────────────────────── */}
      <aside
        className="hidden md:flex md:w-[46%] lg:w-[52%] flex-col justify-between p-10 xl:p-14 relative overflow-hidden"
        style={{ background: "var(--gradient-cta)" }}
      >
        {/* Background farm image */}
        <img
          src={heroFarm}
          alt="Farm landscape"
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
        />

        {/* Decorative circles */}
        <div
          className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full opacity-10"
          style={{ background: "hsl(var(--gold))" }}
        />
        <div
          className="absolute top-20 -right-16 w-64 h-64 rounded-full opacity-10"
          style={{ background: "hsl(var(--gold-light))" }}
        />

        <div className="relative z-10">
          <a href="/" className="flex items-center gap-3 mb-16">
            <span className="text-4xl">🌾</span>
            <span
              className="text-2xl font-black tracking-tight"
              style={{ color: "hsl(var(--cream))", fontFamily: "'Playfair Display', serif" }}
            >
              Farm Manager
            </span>
          </a>

          <h1
            className="text-4xl xl:text-5xl font-black leading-tight mb-5"
            style={{ color: "hsl(var(--cream))", fontFamily: "'Playfair Display', serif" }}
          >
            Start your farming adventure
          </h1>
          <p className="text-base leading-relaxed" style={{ color: "hsl(var(--cream) / 0.75)" }}>
            Join thousands of farmers already building their dream empire — season by season.
          </p>
        </div>

        {/* Testimonial blurb */}
        <div
          className="relative z-10 rounded-2xl p-6"
          style={{ background: "hsl(var(--cream) / 0.08)", border: "1px solid hsl(var(--cream) / 0.15)" }}
        >
          <p className="text-sm leading-relaxed italic mb-4" style={{ color: "hsl(var(--cream) / 0.85)" }}>
            "Farm Manager gave me something to look forward to every day. Building my farm season by season is genuinely addicting!"
          </p>
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
              style={{ background: "hsl(var(--gold))", color: "hsl(var(--brown-dark))" }}
            >
              L
            </div>
            <div>
              <p className="text-sm font-semibold" style={{ color: "hsl(var(--cream))" }}>Laura M.</p>
              <p className="text-xs" style={{ color: "hsl(var(--cream) / 0.55)" }}>Farmer since Spring 2024</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Right panel – form ───────────────────────────────── */}
      <main
        className="flex-1 flex flex-col justify-center px-5 py-10 sm:px-10 lg:px-16 xl:px-24"
        style={{ background: "hsl(var(--background))" }}
      >
        {/* Mobile logo */}
        <a href="/" className="flex items-center gap-2 mb-8 md:hidden">
          <span className="text-2xl">🌾</span>
          <span
            className="text-xl font-black"
            style={{ color: "hsl(var(--green-deep))", fontFamily: "'Playfair Display', serif" }}
          >
            Farm Manager
          </span>
        </a>

        <div className="w-full max-w-md mx-auto">
          <h2
            className="text-3xl font-black mb-1"
            style={{ color: "hsl(var(--foreground))", fontFamily: "'Playfair Display', serif" }}
          >
            Create account
          </h2>
          <p className="text-sm mb-8" style={{ color: "hsl(var(--muted-foreground))" }}>
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold hover:underline"
              style={{ color: "hsl(var(--primary))" }}
            >
              Sign in
            </Link>
          </p>

          {/* Google button */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 h-11 rounded-xl border font-semibold text-sm transition-all hover:shadow-md active:scale-[0.98]"
            style={{
              borderColor: "hsl(var(--border))",
              background: "hsl(var(--card))",
              color: "hsl(var(--foreground))",
            }}
          >
            {/* Google "G" SVG */}
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4"/>
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
              <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 6.29C4.672 4.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px" style={{ background: "hsl(var(--border))" }} />
            <span className="text-xs font-medium" style={{ color: "hsl(var(--muted-foreground))" }}>or register with email</span>
            <div className="flex-1 h-px" style={{ background: "hsl(var(--border))" }} />
          </div>

          {/* Registration form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Username */}
            <div className="space-y-1.5">
              <Label htmlFor="username" style={{ color: "hsl(var(--foreground))" }}>Username</Label>
              <div className="relative">
                <User
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                />
                <Input
                  id="username"
                  type="text"
                  placeholder="farmer_joe"
                  value={form.username}
                  onChange={set("username")}
                  required
                  className="pl-9"
                  style={{
                    borderColor: "hsl(var(--border))",
                    background: "hsl(var(--card))",
                  }}
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <Label htmlFor="email" style={{ color: "hsl(var(--foreground))" }}>Email address</Label>
              <div className="relative">
                <Mail
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                />
                <Input
                  id="email"
                  type="email"
                  placeholder="joe@farm.com"
                  value={form.email}
                  onChange={set("email")}
                  required
                  className="pl-9"
                  style={{
                    borderColor: "hsl(var(--border))",
                    background: "hsl(var(--card))",
                  }}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <Label htmlFor="password" style={{ color: "hsl(var(--foreground))" }}>Password</Label>
              <div className="relative">
                <Lock
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Min. 8 characters"
                  value={form.password}
                  onChange={set("password")}
                  required
                  className="pl-9 pr-10"
                  style={{
                    borderColor: "hsl(var(--border))",
                    background: "hsl(var(--card))",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Confirm password */}
            <div className="space-y-1.5">
              <Label htmlFor="confirm" style={{ color: "hsl(var(--foreground))" }}>Confirm password</Label>
              <div className="relative">
                <Lock
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                />
                <Input
                  id="confirm"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Repeat your password"
                  value={form.confirm}
                  onChange={set("confirm")}
                  required
                  className="pl-9 pr-10"
                  style={{
                    borderColor: "hsl(var(--border))",
                    background: "hsl(var(--card))",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Country */}
            <div className="space-y-1.5">
              <Label htmlFor="country" style={{ color: "hsl(var(--foreground))" }}>Country</Label>
              <div className="relative">
                <Globe
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none z-10"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                />
                <select
                  id="country"
                  value={form.country}
                  onChange={set("country")}
                  required
                  className="w-full h-10 pl-9 pr-9 rounded-md text-sm appearance-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-colors"
                  style={{
                    border: "1px solid hsl(var(--border))",
                    background: "hsl(var(--card))",
                    color: form.country ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))",
                  }}
                >
                  <option value="" disabled>Select your country</option>
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c} style={{ color: "hsl(var(--foreground))" }}>{c}</option>
                  ))}
                </select>
                <ChevronDown
                  size={15}
                  className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                />
              </div>
            </div>

            {/* Terms */}
            <label className="flex items-start gap-2.5 cursor-pointer mt-1">
              <input
                type="checkbox"
                required
                className="mt-0.5 accent-primary w-4 h-4 shrink-0"
              />
              <span className="text-xs leading-relaxed" style={{ color: "hsl(var(--muted-foreground))" }}>
                I agree to the{" "}
                <a href="#" className="font-semibold hover:underline" style={{ color: "hsl(var(--primary))" }}>Terms of Service</a>
                {" "}and{" "}
                <a href="#" className="font-semibold hover:underline" style={{ color: "hsl(var(--primary))" }}>Privacy Policy</a>
              </span>
            </label>

            {/* Submit */}
            <Button
              type="submit"
              className="w-full h-11 text-base font-bold rounded-xl mt-2"
              style={{
                background: "var(--gradient-cta)",
                color: "hsl(var(--cream))",
                boxShadow: "var(--shadow-btn)",
              }}
            >
              Create my farm account
            </Button>
          </form>
        </div>
      </main>
    </div>
  );
}
