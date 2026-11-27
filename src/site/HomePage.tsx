import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin, Building2, X, MessageCircle } from "lucide-react";
import WebGLBrandLogo from "./WebGLBrandLogo";
import type { SiteContent, ProjectShowcaseItem } from "./cmsData";

interface HomePageProps {
  content: SiteContent;
  onNavigate: (path: string) => void;
  onSubmitLead: (lead: {
    name: string;
    phone: string;
    email: string;
    interest: string;
    message: string;
    sourcePage: string;
  }) => Promise<boolean>;
}

const ALLOCATION_HEADS = [
  { label: "Materials & Land Recovery", pct: 35, color: "#435973" },
  { label: "Wages & Site Labor", pct: 20, color: "#6783a4" },
  { label: "Tax & FBR Levies (Locked)", pct: 15, color: "#B53E1E" },
  { label: "Equity Profit Lock", pct: 10, color: "#cb8118" },
  { label: "Marketing & Growth", pct: 10, color: "#e26c54" },
  { label: "Agents & Commissions", pct: 10, color: "#f4b251" },
];

export default function HomePage({ content, onNavigate, onSubmitLead }: HomePageProps) {
  const [lightboxProject, setLightboxProject] = useState<ProjectShowcaseItem | null>(null);
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "Live Platform Demo",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (!formState.name.trim() || !formState.phone.trim()) {
      setFormError("Please enter your name and phone or WhatsApp number.");
      return;
    }
    setSubmitting(true);
    const ok = await onSubmitLead({ ...formState, sourcePage: "Homepage Stage 3" });
    setSubmitting(false);
    if (ok) {
      setSubmitted(true);
      setFormState({ name: "", phone: "", email: "", interest: "Live Platform Demo", message: "" });
    } else {
      setFormError("Could not submit inquiry right now. Please try WhatsApp directly.");
    }
  };

  const cleanWaNum = content.contact.whatsappNumber.replace(/[^0-9]/g, "");
  const waHref = `https://wa.me/${cleanWaNum}?text=${encodeURIComponent(content.contact.whatsappMessage)}`;

  return (
    <div>
      {/* =====================================================================
          STAGE 1 — BRAND INTRODUCTION / HERO EXPERIENCE (3D WebGL Logo ONLY here)
          ===================================================================== */}
      {content.stage1.visible && (
        <section
          aria-label="Brand introduction"
          className="relative min-h-[calc(100svh-5rem)] flex items-center overflow-hidden grain-overlay"
        >
          {/* Full-bleed architectural hero photography (LCP priority, no lazy) */}
          <img
            src={content.stage1.heroPhotoUrl}
            alt={content.stage1.heroPhotoAlt}
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover hero-ken-burns"
          />
          {/* Brand-tinted mineral-slate scrim guaranteeing AAA contrast */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(115deg, rgba(14,18,24,0.92) 0%, rgba(19,24,32,0.82) 55%, rgba(19,24,32,0.62) 100%)",
            }}
          />

          {/* Signature 2x2 architectural framing lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 max-w-[1380px] mx-auto border-x border-white/10"
          />

          <div className="relative z-10 max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left 7 Columns — Immediate HTML Typography & CTAs */}
              <div className="lg:col-span-7 space-y-6 text-[#F2EFE9]">
                <div className="reveal-stagger-1 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-medium tracking-[0.12em] uppercase bg-white/10 border border-white/15 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#E87250" }} />
                  <span>{content.stage1.eyebrow}</span>
                </div>

                <h1 className="type-display reveal-stagger-2 text-[#F2EFE9]">
                  {content.stage1.headline}
                </h1>

                <p className="reveal-stagger-3 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl text-[#D0D6DF]">
                  {content.stage1.subheadline}
                </p>

                <div className="reveal-stagger-4 flex flex-wrap items-center gap-3.5 pt-2">
                  <a
                    href={content.stage1.primaryCtaHref}
                    onClick={(e) => handleLink(e, content.stage1.primaryCtaHref)}
                    className="touch-target inline-flex items-center gap-2.5 px-7 py-4 rounded-xl text-sm sm:text-base font-bold transition-transform hover:-translate-y-0.5"
                    style={{ backgroundColor: "var(--accent-hex)", color: "#FAF9F6" }}
                  >
                    <span>{content.stage1.primaryCtaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href={content.stage1.secondaryCtaHref}
                    onClick={(e) => handleLink(e, content.stage1.secondaryCtaHref)}
                    className="touch-target inline-flex items-center gap-2.5 px-7 py-4 rounded-xl text-sm sm:text-base font-medium text-[#F2EFE9] bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-md transition-colors"
                  >
                    <span>{content.stage1.secondaryCtaText}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <p className="reveal-stagger-4 text-xs sm:text-sm text-[#A8B2C0] pt-4 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#f4b251]" />
                  <span>{content.stage1.trustNote}</span>
                </p>
              </div>

              {/* Right 5 Columns — 3D WebGL Brand Logo Centerpiece (ONLY WebGL on site) */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <WebGLBrandLogo
                  enabled={content.logo3d.enabled}
                  material={content.logo3d.material}
                  rotationSpeed={content.logo3d.rotationSpeed}
                  tiltStrength={content.logo3d.tiltStrength}
                  colors={content.brand.logoColors}
                  companyName={content.brand.companyName}
                />
                <div className="mt-4 px-4 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[11px] tracking-[0.1em] uppercase text-[#D0D6DF]">
                  Revenue · Allocate · Control · Profit
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          STAGE 2 — BUSINESS VALUE / PHOTO-LED BENTO GRID (NO WEBGL)
          ===================================================================== */}
      {content.stage2.visible && (
        <section
          aria-labelledby="stage2-heading"
          className="py-20 sm:py-28 arch-grid-bg"
          style={{ backgroundColor: "var(--bg)" }}
        >
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            {/* Section Header — Asymmetric Swiss Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7 space-y-3">
                <p className="type-label" style={{ color: "var(--accent)" }}>
                  {content.stage2.eyebrow}
                </p>
                <h2 id="stage2-heading" className="type-h1">
                  {content.stage2.headline}
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {content.stage2.description}
                </p>
              </div>
            </div>

            {/* Asymmetric Photo-Led Bento Grid (Every capability paired with business photography) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {content.services.map((srv, idx) => {
                const spanClass =
                  srv.size === "large"
                    ? "md:col-span-7"
                    : srv.size === "wide"
                    ? "md:col-span-7"
                    : idx === 1
                    ? "md:col-span-5"
                    : idx === 2
                    ? "md:col-span-5"
                    : "md:col-span-6";

                return (
                  <article
                    key={srv.id}
                    className={`${spanClass} scroll-reveal group rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1`}
                    style={{
                      backgroundColor: "var(--surface-raised)",
                      border: "1px solid var(--border)",
                      boxShadow: "var(--shadow-soft)",
                    }}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden" style={{ backgroundColor: "var(--surface)" }}>
                      <img
                        src={srv.photoUrl}
                        alt={srv.photoAlt}
                        width={960}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background: "linear-gradient(to top, rgba(19,24,32,0.7) 0%, rgba(19,24,32,0.08) 60%)",
                        }}
                      />
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#131820]/80 text-[#F2EFE9] backdrop-blur-sm">
                        {srv.tag}
                      </span>
                    </div>

                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2.5">
                        <h3 className="type-h3">{srv.title}</h3>
                        <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                          {srv.summary}
                        </p>
                      </div>
                      <div className="pt-2">
                        <a
                          href="/services"
                          onClick={(e) => handleLink(e, "/services")}
                          className="inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
                          style={{ color: "var(--accent)" }}
                        >
                          <span>Inspect module details</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Signature Visual Element: 2x2 Profit First Allocation Architecture & 4-Step Workflow */}
            <div
              className="scroll-reveal rounded-3xl p-6 sm:p-10 lg:p-12"
              style={{
                backgroundColor: "var(--surface-raised)",
                border: "1px solid var(--border)",
                boxShadow: "var(--shadow-soft)",
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <p className="type-label" style={{ color: "var(--accent)" }}>
                    DEFAULT LEDGER ARCHITECTURE
                  </p>
                  <h3 className="type-h2">{content.stage2.workflowTitle}</h3>
                  <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    Every rupee collected from property bookings or monthly installments is distributed immediately across six corporate accounts—protecting developer equity and FBR tax compliance before site expenditure begins.
                  </p>

                  {/* Visual Ratio Bar (Tabular Nums) */}
                  <div className="space-y-3 pt-2">
                    <div className="h-3.5 w-full rounded-full overflow-hidden flex" aria-hidden="true">
                      {ALLOCATION_HEADS.map((h) => (
                        <div key={h.label} style={{ width: `${h.pct}%`, backgroundColor: h.color }} />
                      ))}
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      {ALLOCATION_HEADS.map((h) => (
                        <li key={h.label} className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg" style={{ backgroundColor: "var(--surface)" }}>
                          <span className="flex items-center gap-2 font-medium">
                            <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: h.color }} />
                            <span>{h.label}</span>
                          </span>
                          <span className="font-bold tabular-nums">{h.pct}%</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {content.stage2.workflowSteps.map((step) => (
                    <div
                      key={step.number}
                      className="p-6 rounded-2xl space-y-2.5"
                      style={{
                        backgroundColor: "var(--surface)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <span className="text-2xl font-bold tabular-nums" style={{ color: "var(--accent)" }}>
                        {step.number}
                      </span>
                      <h4 className="font-bold text-base">{step.title}</h4>
                      <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          STAGE 3 — TRUST, REFERENCE PORTFOLIO, FAQ & CONVERSION (NO WEBGL)
          ===================================================================== */}
      {content.stage3.visible && (
        <section
          aria-labelledby="stage3-heading"
          className="py-20 sm:py-28 grain-overlay"
          style={{
            backgroundColor: "var(--surface)",
            borderTop: "1px solid var(--border)",
          }}
        >
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
            {/* Reference Projects Portfolio Grid + Lightbox */}
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <p className="type-label" style={{ color: "var(--accent)" }}>
                    {content.stage3.eyebrow}
                  </p>
                  <h2 id="stage3-heading" className="type-h1">
                    {content.stage3.headline}
                  </h2>
                </div>
                <a
                  href="/projects"
                  onClick={(e) => handleLink(e, "/projects")}
                  className="inline-flex items-center gap-2 text-sm font-bold hover:underline touch-target"
                  style={{ color: "var(--accent)" }}
                >
                  <span>View all configured developments</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {content.projects.map((proj) => (
                  <article
                    key={proj.id}
                    className="scroll-reveal group rounded-2xl overflow-hidden flex flex-col"
                    style={{
                      backgroundColor: "var(--surface-raised)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxProject(proj)}
                      className="relative aspect-[4/3] w-full overflow-hidden text-left cursor-pointer"
                      aria-label={`Inspect ${proj.name} photo in lightbox`}
                    >
                      <img
                        src={proj.photoUrl}
                        alt={proj.photoAlt}
                        width={640}
                        height={480}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#131820]/80 text-[#F2EFE9]">
                        {proj.projectType}
                      </span>
                    </button>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <p className="text-xs font-medium flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{proj.city} · {proj.totalArea}</span>
                        </p>
                        <h3 className="font-bold text-base leading-snug">{proj.name}</h3>
                        <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                          {proj.summary}
                        </p>
                      </div>
                      <div className="pt-2 flex items-center justify-between text-[11px]" style={{ borderTop: "1px solid var(--border)", color: "var(--text-muted)" }}>
                        <span className="inline-flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5" />
                          {proj.status}
                        </span>
                        {proj.isReferenceDemo && <span>Demo Model</span>}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* FAQ Preview (Native Accessible Accordion) + Low-Friction 5-Field Inquiry Form */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left 6 Cols: Direct AEO FAQ Accordion */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-2">
                  <p className="type-label" style={{ color: "var(--accent)" }}>DIRECT ANSWERS</p>
                  <h2 id="home-faq-heading" className="type-h2">Frequently Asked Questions</h2>
                </div>

                <div className="tameer-accordion" aria-labelledby="home-faq-heading">
                  {content.faqs.slice(0, 4).map((faq) => (
                    <details key={faq.id}>
                      <summary>{faq.question}</summary>
                      <div className="pb-5 pl-7 text-sm sm:text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>

                <a
                  href="/faqs"
                  onClick={(e) => handleLink(e, "/faqs")}
                  className="inline-flex items-center gap-2 text-sm font-bold hover:underline"
                  style={{ color: "var(--accent)" }}
                >
                  <span>Read all FAQs</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Right 6 Cols: Low-Friction 5-Field Inquiry Form */}
              <div
                className="lg:col-span-6 rounded-3xl p-6 sm:p-8"
                style={{
                  backgroundColor: "var(--surface-raised)",
                  border: "1px solid var(--border)",
                  boxShadow: "var(--shadow-soft)",
                }}
              >
                <div className="space-y-1.5 mb-6">
                  <p className="type-label" style={{ color: "var(--accent)" }}>REQUEST A WALKTHROUGH</p>
                  <h3 className="type-h3">Configure TameerOS for Your Development</h3>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    Share your details and our team will respond on WhatsApp or email with a tailored walkthrough.
                  </p>
                </div>

                {submitted ? (
                  <div
                    role="status"
                    className="p-6 rounded-2xl space-y-3"
                    style={{
                      backgroundColor: "color-mix(in srgb, var(--success) 12%, transparent)",
                      border: "1px solid var(--success)",
                    }}
                  >
                    <p className="font-bold text-base" style={{ color: "var(--success)" }}>
                      Inquiry Received
                    </p>
                    <p className="text-sm" style={{ color: "var(--text-primary)" }}>
                      Thank you. Your request has been saved to the TameerOS desk. You can also start an instant conversation on WhatsApp.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-xs font-bold underline cursor-pointer"
                      style={{ color: "var(--accent)" }}
                    >
                      Send another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4" noValidate>
                    {formError && (
                      <div role="alert" className="p-3 rounded-xl text-xs font-medium" style={{ backgroundColor: "color-mix(in srgb, var(--error) 12%, transparent)", color: "var(--error)" }}>
                        {formError}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="inq-name" className="block text-xs font-bold mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="inq-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="e.g. Tariq Mahmood"
                          className="w-full px-3.5 py-3 rounded-xl text-sm"
                          style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                        />
                      </div>
                      <div>
                        <label htmlFor="inq-phone" className="block text-xs font-bold mb-1.5">
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="inq-phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={formState.phone}
                          onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                          placeholder="+92 300 0000000"
                          className="w-full px-3.5 py-3 rounded-xl text-sm"
                          style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="inq-email" className="block text-xs font-bold mb-1.5">
                          Business Email
                        </label>
                        <input
                          id="inq-email"
                          type="email"
                          autoComplete="email"
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="name@company.pk"
                          className="w-full px-3.5 py-3 rounded-xl text-sm"
                          style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                        />
                      </div>
                      <div>
                        <label htmlFor="inq-interest" className="block text-xs font-bold mb-1.5">
                          Primary Interest
                        </label>
                        <select
                          id="inq-interest"
                          value={formState.interest}
                          onChange={(e) => setFormState({ ...formState, interest: e.target.value })}
                          className="w-full px-3.5 py-3 rounded-xl text-sm"
                          style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                        >
                          <option>Live Platform Demo</option>
                          <option>Profit First Ledger Setup</option>
                          <option>BOQ &amp; Material Rate Tracking</option>
                          <option>Enterprise Multi-Project License</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="inq-msg" className="block text-xs font-bold mb-1.5">
                        Project Brief (Optional)
                      </label>
                      <textarea
                        id="inq-msg"
                        rows={3}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Tell us your project city, type (commercial/residential), and team size."
                        className="w-full px-3.5 py-3 rounded-xl text-sm"
                        style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="touch-target flex-1 sm:flex-none px-6 py-3.5 rounded-xl text-sm font-bold cursor-pointer transition-opacity disabled:opacity-60"
                        style={{ backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }}
                      >
                        {submitting ? "Sending..." : content.stage3.ctaButtonText}
                      </button>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="touch-target inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-medium"
                        style={{ border: "1px solid var(--border)", color: "var(--text-primary)" }}
                      >
                        <MessageCircle className="w-4 h-4" style={{ color: "var(--success)" }} />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Closing Full-Bleed Photo CTA Banner */}
            <div className="relative rounded-3xl overflow-hidden">
              <img
                src={content.stage3.closingPhotoUrl}
                alt={content.stage3.closingPhotoAlt}
                width={1600}
                height={700}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(100deg, rgba(14,18,24,0.92) 0%, rgba(19,24,32,0.72) 100%)",
                }}
              />
              <div className="relative z-10 p-8 sm:p-12 lg:p-16 max-w-2xl space-y-5 text-[#F2EFE9]">
                <h2 className="type-h1 text-[#F2EFE9]">{content.stage3.ctaHeadline}</h2>
                <p className="text-base sm:text-lg text-[#D0D6DF] leading-relaxed">
                  {content.stage3.ctaDescription}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="/app"
                    onClick={(e) => handleLink(e, "/app")}
                    className="touch-target inline-flex items-center gap-2 px-7 py-4 rounded-xl text-sm font-bold"
                    style={{ backgroundColor: "var(--accent-hex)", color: "#FAF9F6" }}
                  >
                    <span>Explore Interactive Platform</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href="/contact"
                    onClick={(e) => handleLink(e, "/contact")}
                    className="touch-target inline-flex items-center gap-2 px-7 py-4 rounded-xl text-sm font-medium bg-white/10 hover:bg-white/15 border border-white/20 text-[#F2EFE9]"
                  >
                    <span>Contact Advisory Desk</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Accessible Photo Lightbox Modal */}
      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxProject.name}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setLightboxProject(null)}
        >
          <div
            className="max-w-3xl w-full rounded-2xl overflow-hidden"
            style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10]">
              <img
                src={lightboxProject.photoUrl}
                alt={lightboxProject.photoAlt}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 touch-target inline-flex items-center justify-center rounded-full bg-black/70 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-2">
              <p className="type-label" style={{ color: "var(--accent)" }}>
                {lightboxProject.city} · {lightboxProject.totalArea} · {lightboxProject.status}
              </p>
              <h3 className="type-h3">{lightboxProject.name}</h3>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                {lightboxProject.summary}
              </p>
              {lightboxProject.isStockPlaceholder && (
                <p className="text-xs pt-2" style={{ color: "var(--text-muted)" }}>
                  Note: Architectural photography shown is a licensed stock placeholder marked for replacement with real site photos in the Admin CMS.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
