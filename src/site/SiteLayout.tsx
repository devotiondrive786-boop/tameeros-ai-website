import React, { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight, MessageCircle, ShieldCheck } from "lucide-react";
import Logo from "../components/Logo";
import type { SiteContent } from "./cmsData";

interface SiteLayoutProps {
  content: SiteContent;
  currentPath: string;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

const LEFT_NAV = [
  { label: "Home", path: "/" },
  { label: "Capabilities", path: "/services" },
  { label: "Projects", path: "/projects" },
];

const RIGHT_NAV = [
  { label: "Insights", path: "/insights" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const ALL_NAV = [...LEFT_NAV, ...RIGHT_NAV];

export default function SiteLayout({ content, currentPath, onNavigate, children }: SiteLayoutProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resolvedDark, setResolvedDark] = useState(false);
  const [waWiggle, setWaWiggle] = useState(false);

  useEffect(() => {
    const computeDark = () => {
      const meta = document.querySelector('meta[name="color-scheme"]')?.getAttribute("content");
      if (meta === "dark") return true;
      if (meta === "light") return false;
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    };
    setResolvedDark(computeDark());
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onMq = () => setResolvedDark(computeDark());
    const onStorage = (e: StorageEvent) => {
      if (e.key === "color-scheme") {
        const meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) meta.setAttribute("content", e.newValue || "light dark");
        setResolvedDark(computeDark());
      }
    };
    mq.addEventListener("change", onMq);
    window.addEventListener("storage", onStorage);
    return () => {
      mq.removeEventListener("change", onMq);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  // Principle 10: Single gentle WhatsApp wiggle after 10s, max once per session
  useEffect(() => {
    try {
      if (sessionStorage.getItem("tameeros_wa_wiggled")) return;
    } catch {}
    const timer = window.setTimeout(() => {
      setWaWiggle(true);
      try {
        sessionStorage.setItem("tameeros_wa_wiggled", "1");
      } catch {}
      window.setTimeout(() => setWaWiggle(false), 650);
    }, 10000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [currentPath]);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const handleToggleTheme = () => {
    const osDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const target = resolvedDark ? "light" : "dark";
    const meta = document.querySelector('meta[name="color-scheme"]');
    const matchesOS = (target === "dark") === osDark;
    try {
      if (matchesOS) localStorage.removeItem("color-scheme");
      else localStorage.setItem("color-scheme", target);
    } catch {}
    if (meta) meta.setAttribute("content", matchesOS ? "light dark" : target);
    setResolvedDark(target === "dark");
  };

  const handleNavClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const pageTitle = ALL_NAV.find((i) => i.path === currentPath)?.label || "TameerOS Website";
  const cleanWaNum = content.contact.whatsappNumber.replace(/[^0-9]/g, "");
  const waText = encodeURIComponent(`${content.contact.whatsappMessage} (Viewing: ${pageTitle})`);
  const waHref = `https://wa.me/${cleanWaNum}?text=${waText}`;
  const showProgress = content.logoAnimation?.effects?.scrollProgress !== false;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "var(--bg)", color: "var(--text-primary)" }}>
      {/* Selected Premium Effect (Phase 6.1): Thin Brass Scroll Progress Indicator */}
      {showProgress && (
        <div
          aria-hidden="true"
          className="scroll-progress-bar"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      )}

      {/* DNA D2: SPLIT NAVIGATION AROUND CENTERED LOGO (Hick's Law: 3 Left + 3 Right = 6 items) */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? "py-2 liquid-glass" : "py-3.5"
        }`}
        style={
          !scrolled
            ? { backgroundColor: "var(--glass-bg)", borderBottom: "1px solid var(--border)" }
            : undefined
        }
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-12 items-center gap-3">
          {/* Left 4 Cols: 3 Primary Links (Desktop) */}
          <nav aria-label="Primary navigation left" className="hidden lg:flex col-span-4 items-center gap-1">
            {LEFT_NAV.map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.path)}
                  aria-current={active ? "page" : undefined}
                  className="px-3.5 py-2.5 text-sm font-bold transition-colors touch-target inline-flex items-center rounded-lg"
                  style={{
                    color: active ? "var(--accent)" : "var(--text-secondary)",
                    backgroundColor: active ? "color-mix(in srgb, var(--accent) 10%, transparent)" : "transparent",
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Center 4 Cols (Left on mobile): Flat SVG Brand Logo */}
          <div className="col-span-8 lg:col-span-4 flex lg:justify-center">
            <a
              href="/"
              onClick={(e) => handleNavClick(e, "/")}
              className="inline-flex items-center gap-2.5 touch-target"
              aria-label={`${content.brand.companyName} — Return to homepage`}
            >
              {content.brand.customLogoMarkDataUrl ? (
                <img
                  src={content.brand.customLogoMarkDataUrl}
                  alt={`${content.brand.companyName} logo`}
                  width={scrolled ? 28 : 32}
                  height={scrolled ? 28 : 32}
                  className="rounded-md object-contain"
                />
              ) : (
                <Logo
                  size={scrolled ? 28 : 32}
                  color1={content.brand.logoColors.c1}
                  color2={content.brand.logoColors.c2}
                  color3={content.brand.logoColors.c3}
                  color4={content.brand.logoColors.c4}
                  color5={content.brand.logoColors.c5}
                  color6={content.brand.logoColors.c6}
                />
              )}
              <span className="font-extrabold tracking-tight text-base sm:text-lg" style={{ color: "var(--text-primary)" }}>
                {content.brand.companyName}
              </span>
            </a>
          </div>

          {/* Right 4 Cols: 3 Primary Links + Theme + Launch CTA */}
          <div className="col-span-4 flex items-center justify-end gap-1.5">
            <nav aria-label="Primary navigation right" className="hidden lg:flex items-center gap-0.5 mr-1">
              {RIGHT_NAV.map((item) => {
                const active = currentPath === item.path;
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => handleNavClick(e, item.path)}
                    aria-current={active ? "page" : undefined}
                    className="px-3 py-2.5 text-sm font-bold transition-colors touch-target inline-flex items-center rounded-lg"
                    style={{
                      color: active ? "var(--accent)" : "var(--text-secondary)",
                      backgroundColor: active ? "color-mix(in srgb, var(--accent) 10%, transparent)" : "transparent",
                    }}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={resolvedDark ? "Switch to light theme" : "Switch to dark theme"}
              className="btn-motion touch-target inline-flex items-center justify-center rounded-lg cursor-pointer"
              style={{ border: "1px solid var(--border)", color: "var(--text-primary)", backgroundColor: "var(--surface-raised)" }}
            >
              {resolvedDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href="/app"
              onClick={(e) => handleNavClick(e, "/app")}
              className="btn-motion hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider touch-target"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }}
            >
              <span>Platform</span>
              <span className="btn-arrow"><ArrowUpRight className="w-3.5 h-3.5" /></span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="btn-motion lg:hidden touch-target inline-flex items-center justify-center rounded-lg cursor-pointer"
              style={{ border: "1px solid var(--border)", color: "var(--text-primary)", backgroundColor: "var(--surface-raised)" }}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer (Staging dimmed backdrop + Follow-Through link stagger) */}
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)}>
            <div
              id="mobile-nav-drawer"
              className="modal-enter fixed inset-x-4 top-20 p-5 liquid-glass"
              style={{ borderRadius: "var(--radius-lg)", boxShadow: "var(--elev-4)" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-4 mb-3" style={{ borderBottom: "1px solid var(--border)" }}>
                <div className="flex items-center gap-2.5">
                  <Logo
                    size={26}
                    color1={content.brand.logoColors.c1}
                    color2={content.brand.logoColors.c2}
                    color3={content.brand.logoColors.c3}
                    color4={content.brand.logoColors.c4}
                    color5={content.brand.logoColors.c5}
                    color6={content.brand.logoColors.c6}
                  />
                  <span className="font-bold text-sm">{content.brand.companyName}</span>
                </div>
                <span className="type-label" style={{ color: "var(--text-muted)" }}>Navigation</span>
              </div>
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {ALL_NAV.map((item, idx) => {
                  const active = currentPath === item.path;
                  return (
                    <a
                      key={item.path}
                      href={item.path}
                      onClick={(e) => handleNavClick(e, item.path)}
                      aria-current={active ? "page" : undefined}
                      style={{
                        animationDelay: `${idx * 45}ms`,
                        color: active ? "var(--accent)" : "var(--text-primary)",
                        borderBottom: "1px solid var(--border)",
                      }}
                      className="drawer-item-stagger px-2 py-3 text-base font-bold touch-target flex items-center justify-between"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-50" />
                    </a>
                  );
                })}
                <div className="pt-4 grid grid-cols-2 gap-2.5">
                  <a
                    href="/app"
                    onClick={(e) => handleNavClick(e, "/app")}
                    className="btn-motion touch-target flex items-center justify-center text-xs font-bold uppercase tracking-wider px-4 py-3"
                    style={{ backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }}
                  >
                    Open Platform
                  </a>
                  <a
                    href="/admin"
                    onClick={(e) => handleNavClick(e, "/admin")}
                    className="btn-motion btn-outline-sweep touch-target flex items-center justify-center text-xs font-bold uppercase tracking-wider px-4 py-3"
                  >
                    Admin CMS
                  </a>
                </div>
              </nav>
            </div>
          </div>
        )}
      </header>

      {/* MAIN CONTENT */}
      <main id="main-content" className="flex-1 pt-20">
        {children}
      </main>

      {/* DNA O2: LARGE OVERSIZED-HELVETICA SIGN-OFF FOOTER */}
      <footer
        className="mt-auto grain-overlay"
        style={{
          backgroundColor: "#121318",
          color: "#F5F2EC",
          borderTop: "1px solid rgba(226, 176, 85, 0.25)",
        }}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 space-y-12">
          {/* Oversized Helvetica Sign-Off */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10" style={{ borderBottom: "1px solid rgba(245,242,236,0.14)" }}>
            <div className="space-y-3">
              <a
                href="/"
                onClick={(e) => handleNavClick(e, "/")}
                className="inline-flex items-center gap-3"
                aria-label={`${content.brand.companyName} logo`}
              >
                <Logo
                  size={40}
                  color1={content.brand.logoColors.c1}
                  color2={content.brand.logoColors.c2}
                  color3={content.brand.logoColors.c3}
                  color4={content.brand.logoColors.c4}
                  color5={content.brand.logoColors.c5}
                  color6={content.brand.logoColors.c6}
                />
                <span className="type-label text-[#E2B055]">{content.brand.tagline}</span>
              </a>
              <div className="font-black tracking-tighter leading-none text-[#F5F2EC]" style={{ fontSize: "clamp(2.5rem, 8vw, 6.25rem)" }}>
                {content.brand.shortName}™
              </div>
            </div>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-motion touch-target inline-flex items-center gap-2.5 px-6 py-4 text-sm font-bold shrink-0"
              style={{ backgroundColor: "#E2B055", color: "#121318" }}
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Advisory: {content.contact.phoneDisplay}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8" style={{ borderBottom: "1px solid rgba(245,242,236,0.12)" }}>
            <div className="md:col-span-5 text-sm text-[#B8B9C2] space-y-2">
              <p className="max-w-md leading-relaxed">
                Smart Construction Intelligence and automated Profit First financial management for Pakistan&apos;s real estate developers and civil contractors.
              </p>
              <p className="text-xs text-[#8A8C98] pt-2"><strong>Address:</strong> {content.contact.address}</p>
              <p className="text-xs text-[#8A8C98]"><strong>Email:</strong> <a href={`mailto:${content.contact.email}`} className="hover:underline text-[#F5F2EC]">{content.contact.email}</a></p>
            </div>

            <div className="md:col-span-2 space-y-2.5 text-sm">
              <h2 className="type-label text-[#E2B055]">Platform</h2>
              <ul className="space-y-1.5 text-[#B8B9C2]">
                {[
                  { l: "Capabilities", p: "/services" },
                  { l: "Projects", p: "/projects" },
                  { l: "Launch App", p: "/app" },
                  { l: "FAQs", p: "/faqs" },
                ].map((link) => (
                  <li key={link.p}>
                    <a href={link.p} onClick={(e) => handleNavClick(e, link.p)} className="link-editorial py-1 hover:text-white">
                      {link.l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2 space-y-2.5 text-sm">
              <h2 className="type-label text-[#E2B055]">Company</h2>
              <ul className="space-y-1.5 text-[#B8B9C2]">
                {[
                  { l: "About", p: "/about" },
                  { l: "Insights", p: "/insights" },
                  { l: "Contact", p: "/contact" },
                  { l: "Admin CMS", p: "/admin" },
                ].map((link) => (
                  <li key={link.p}>
                    <a href={link.p} onClick={(e) => handleNavClick(e, link.p)} className="link-editorial py-1 hover:text-white">
                      {link.l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <h2 className="type-label text-[#E2B055]">Legal</h2>
              <ul className="space-y-1.5 text-[#B8B9C2]">
                <li><a href="/privacy" onClick={(e) => handleNavClick(e, "/privacy")} className="link-editorial py-1 hover:text-white">Privacy Policy</a></li>
                <li><a href="/terms" onClick={(e) => handleNavClick(e, "/terms")} className="link-editorial py-1 hover:text-white">Terms &amp; Conditions</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8A8C98]">
            <p>© {new Date().getFullYear()} {content.brand.companyName}. {content.contact.registrationNumber}</p>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5 text-[#E2B055]">
                <ShieldCheck className="w-3.5 h-3.5" />
                DNA-TOS-V5 · Zero WebGL · Helvetica
              </span>
              <a href="/sitemap.xml" className="hover:underline">Sitemap</a>
              <a href="/llms.txt" className="hover:underline">llms.txt</a>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP CONTACT BUTTON (UX Law 1 Frequency of Use + UX Law 7 Fitts's Law) */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className={`btn-motion arc-float-enter fixed z-40 inline-flex items-center gap-2.5 px-4 py-3 font-bold text-sm touch-target ${
          waWiggle ? "wa-wiggle-once" : ""
        }`}
        style={{
          right: "max(1rem, env(safe-area-inset-right))",
          bottom: "max(1.25rem, env(safe-area-inset-bottom))",
          backgroundColor: "#14532D",
          color: "#FAF8F4",
          border: "1px solid rgba(255,255,255,0.22)",
          boxShadow: "var(--elev-3)",
        }}
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
