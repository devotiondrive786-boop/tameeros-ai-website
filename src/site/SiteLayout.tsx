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

const NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "Capabilities", path: "/services" },
  { label: "Projects", path: "/projects" },
  { label: "Insights", path: "/insights" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export default function SiteLayout({ content, currentPath, onNavigate, children }: SiteLayoutProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resolvedDark, setResolvedDark] = useState(false);

  // Sync color-scheme meta & localStorage per modern-web-guidance dark-mode-toggle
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const handleToggleTheme = () => {
    const osDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const target = resolvedDark ? "light" : "dark";
    const meta = document.querySelector('meta[name="color-scheme"]');

    // Two-state toggle per modern-web-guidance: if target matches OS, clear stored override to follow system
    const matchesOS = (target === "dark") === osDark;
    try {
      if (matchesOS) {
        localStorage.removeItem("color-scheme");
      } else {
        localStorage.setItem("color-scheme", target);
      }
    } catch {}

    if (meta) {
      meta.setAttribute("content", matchesOS ? "light dark" : target);
    }
    setResolvedDark(target === "dark");
  };

  const handleNavClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  // Build dynamic WhatsApp URL with current page context
  const pageTitle = NAV_ITEMS.find((i) => i.path === currentPath)?.label || "TameerOS Website";
  const cleanWaNum = content.contact.whatsappNumber.replace(/[^0-9]/g, "");
  const waText = encodeURIComponent(`${content.contact.whatsappMessage} (Viewing: ${pageTitle})`);
  const waHref = `https://wa.me/${cleanWaNum}?text=${waText}`;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "var(--bg)", color: "var(--text-primary)" }}>
      {/* HEADER — Condensed liquid glass on scroll, max 6 top-level links */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? "py-2.5" : "py-4"
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between gap-4 rounded-2xl px-4 sm:px-5 transition-all duration-300 ${
              scrolled ? "liquid-glass py-2" : "py-2.5"
            }`}
            style={
              !scrolled
                ? {
                    backgroundColor: "var(--glass-bg)",
                    border: "1px solid var(--border)",
                  }
                : undefined
            }
          >
            {/* Brand Logo (Flat SVG, linked to home) */}
            <a
              href="/"
              onClick={(e) => handleNavClick(e, "/")}
              className="flex items-center gap-3 shrink-0 touch-target pr-2"
              aria-label={`${content.brand.companyName} — Return to homepage`}
            >
              {content.brand.customLogoMarkDataUrl ? (
                <img
                  src={content.brand.customLogoMarkDataUrl}
                  alt={`${content.brand.companyName} logo`}
                  width={scrolled ? 30 : 34}
                  height={scrolled ? 30 : 34}
                  className="rounded-lg object-contain transition-all"
                />
              ) : (
                <Logo
                  size={scrolled ? 30 : 34}
                  color1={content.brand.logoColors.c1}
                  color2={content.brand.logoColors.c2}
                  color3={content.brand.logoColors.c3}
                  color4={content.brand.logoColors.c4}
                  color5={content.brand.logoColors.c5}
                  color6={content.brand.logoColors.c6}
                />
              )}
              <div className="flex flex-col leading-none">
                <span className="font-bold tracking-tight text-base sm:text-lg" style={{ color: "var(--text-primary)" }}>
                  {content.brand.companyName}
                </span>
                <span className="text-[10px] tracking-[0.12em] uppercase mt-0.5 hidden sm:block" style={{ color: "var(--text-muted)" }}>
                  Construction Intelligence
                </span>
              </div>
            </a>

            {/* Desktop Navigation (6 items max) */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const active = currentPath === item.path;
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => handleNavClick(e, item.path)}
                    aria-current={active ? "page" : undefined}
                    className="px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors touch-target inline-flex items-center"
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

            {/* Right Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleTheme}
                aria-label={resolvedDark ? "Switch to light theme" : "Switch to dark theme"}
                className="touch-target inline-flex items-center justify-center rounded-xl transition-colors cursor-pointer"
                style={{
                  border: "1px solid var(--border)",
                  color: "var(--text-primary)",
                  backgroundColor: "var(--surface-raised)",
                }}
              >
                {resolvedDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <a
                href="/app"
                onClick={(e) => handleNavClick(e, "/app")}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold transition-all touch-target"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-contrast)",
                }}
              >
                <span>Open Platform</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                className="lg:hidden touch-target inline-flex items-center justify-center rounded-xl cursor-pointer"
                style={{
                  border: "1px solid var(--border)",
                  color: "var(--text-primary)",
                  backgroundColor: "var(--surface-raised)",
                }}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer with Logo at top */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden fixed inset-x-4 top-20 rounded-2xl p-5 liquid-glass shadow-2xl z-50"
          >
            <div className="flex items-center justify-between pb-4 mb-4" style={{ borderBottom: "1px solid var(--border)" }}>
              <div className="flex items-center gap-2.5">
                <Logo
                  size={28}
                  color1={content.brand.logoColors.c1}
                  color2={content.brand.logoColors.c2}
                  color3={content.brand.logoColors.c3}
                  color4={content.brand.logoColors.c4}
                  color5={content.brand.logoColors.c5}
                  color6={content.brand.logoColors.c6}
                />
                <span className="font-bold text-sm">{content.brand.companyName}</span>
              </div>
              <span className="type-label" style={{ color: "var(--text-muted)" }}>Menu</span>
            </div>
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = currentPath === item.path;
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => handleNavClick(e, item.path)}
                    aria-current={active ? "page" : undefined}
                    className="px-3.5 py-3 rounded-xl text-base font-medium touch-target flex items-center justify-between"
                    style={{
                      color: active ? "var(--accent)" : "var(--text-primary)",
                      backgroundColor: active ? "color-mix(in srgb, var(--accent) 10%, transparent)" : "transparent",
                    }}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50" />
                  </a>
                );
              })}
              <div className="pt-3 mt-2 grid grid-cols-2 gap-2" style={{ borderTop: "1px solid var(--border)" }}>
                <a
                  href="/app"
                  onClick={(e) => handleNavClick(e, "/app")}
                  className="touch-target flex items-center justify-center rounded-xl text-sm font-bold px-3 py-3"
                  style={{ backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }}
                >
                  Open Platform
                </a>
                <a
                  href="/admin"
                  onClick={(e) => handleNavClick(e, "/admin")}
                  className="touch-target flex items-center justify-center rounded-xl text-sm font-medium px-3 py-3"
                  style={{ border: "1px solid var(--border)", color: "var(--text-primary)" }}
                >
                  Admin CMS
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* MAIN CONTENT */}
      <main id="main-content" className="flex-1 pt-20">
        {children}
      </main>

      {/* FOOTER — Logo on every page, NAP consistency, navigation, legal, Admin CMS */}
      <footer
        className="mt-auto"
        style={{
          backgroundColor: "var(--surface)",
          borderTop: "1px solid var(--border)",
        }}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12" style={{ borderBottom: "1px solid var(--border)" }}>
            <div className="md:col-span-5 space-y-4">
              <a
                href="/"
                onClick={(e) => handleNavClick(e, "/")}
                className="inline-flex items-center gap-3"
                aria-label={`${content.brand.companyName} logo`}
              >
                <Logo
                  size={36}
                  color1={content.brand.logoColors.c1}
                  color2={content.brand.logoColors.c2}
                  color3={content.brand.logoColors.c3}
                  color4={content.brand.logoColors.c4}
                  color5={content.brand.logoColors.c5}
                  color6={content.brand.logoColors.c6}
                />
                <div>
                  <div className="font-bold text-lg tracking-tight">{content.brand.companyName}</div>
                  <div className="text-xs" style={{ color: "var(--text-muted)" }}>{content.brand.tagline}</div>
                </div>
              </a>
              <p className="text-sm max-w-md leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                Smart Construction Intelligence and automated Profit First financial management engineered for real estate developers, builders, and civil contractors across Pakistan.
              </p>
              <div className="text-xs space-y-1.5 pt-2" style={{ color: "var(--text-muted)" }}>
                <p><strong>Address:</strong> {content.contact.address}</p>
                <p><strong>Phone / WhatsApp:</strong> <a href={`tel:${content.contact.phoneDisplay.replace(/\s+/g, "")}`} className="hover:underline">{content.contact.phoneDisplay}</a></p>
                <p><strong>Email:</strong> <a href={`mailto:${content.contact.email}`} className="hover:underline">{content.contact.email}</a></p>
              </div>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h2 className="type-label" style={{ color: "var(--text-muted)" }}>Platform</h2>
              <ul className="space-y-2 text-sm">
                {[
                  { l: "Capabilities", p: "/services" },
                  { l: "Reference Projects", p: "/projects" },
                  { l: "Launch SaaS App", p: "/app" },
                  { l: "FAQs", p: "/faqs" },
                ].map((link) => (
                  <li key={link.p}>
                    <a
                      href={link.p}
                      onClick={(e) => handleNavClick(e, link.p)}
                      className="hover:underline inline-block py-1"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {link.l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h2 className="type-label" style={{ color: "var(--text-muted)" }}>Company</h2>
              <ul className="space-y-2 text-sm">
                {[
                  { l: "About TameerOS", p: "/about" },
                  { l: "Insights & Blog", p: "/insights" },
                  { l: "Contact & Demo", p: "/contact" },
                  { l: "Admin CMS", p: "/admin" },
                ].map((link) => (
                  <li key={link.p}>
                    <a
                      href={link.p}
                      onClick={(e) => handleNavClick(e, link.p)}
                      className="hover:underline inline-block py-1"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {link.l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h2 className="type-label" style={{ color: "var(--text-muted)" }}>Legal &amp; Compliance</h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="/privacy" onClick={(e) => handleNavClick(e, "/privacy")} className="hover:underline inline-block py-1" style={{ color: "var(--text-secondary)" }}>
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/terms" onClick={(e) => handleNavClick(e, "/terms")} className="hover:underline inline-block py-1" style={{ color: "var(--text-secondary)" }}>
                    Terms &amp; Conditions
                  </a>
                </li>
                <li className="pt-2">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold touch-target"
                    style={{
                      backgroundColor: "var(--surface-raised)",
                      border: "1px solid var(--border)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <MessageCircle className="w-4 h-4" style={{ color: "var(--success)" }} />
                    <span>WhatsApp Desk: {content.contact.phoneDisplay}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs" style={{ color: "var(--text-muted)" }}>
            <p>© {new Date().getFullYear()} {content.brand.companyName}. All rights reserved. {content.contact.registrationNumber}</p>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" style={{ color: "var(--success)" }} />
                WCAG 2.2 AA · Helvetica System
              </span>
              <a href="/sitemap.xml" className="hover:underline">Sitemap</a>
              <a href="/llms.txt" className="hover:underline">llms.txt</a>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP CONTACT BUTTON (Respects safe areas & reduced motion) */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full font-bold text-sm shadow-xl transition-transform hover:scale-105 touch-target"
        style={{
          right: "max(1rem, env(safe-area-inset-right))",
          bottom: "max(1.25rem, env(safe-area-inset-bottom))",
          backgroundColor: "#14532D",
          color: "#FAF9F6",
          border: "1px solid rgba(255,255,255,0.22)",
        }}
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
