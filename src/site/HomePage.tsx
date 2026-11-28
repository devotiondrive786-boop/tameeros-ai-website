import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, ArrowDown, CheckCircle2, MapPin, Building2, X, MessageCircle, Loader2 } from "lucide-react";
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
  { label: "Materials & Land Recovery", pct: 35, color: "#0E5A55" },
  { label: "Wages & Site Labor", pct: 20, color: "#2D7A74" },
  { label: "Tax & FBR Levies (Locked)", pct: 15, color: "#B86B14" },
  { label: "Equity Profit Lock", pct: 10, color: "#D4953A" },
  { label: "Marketing & Growth", pct: 10, color: "#527988" },
  { label: "Agents & Commissions", pct: 10, color: "#889FA3" },
];

export default function HomePage({ content, onNavigate, onSubmitLead }: HomePageProps) {
  const [lightboxProject, setLightboxProject] = useState<ProjectShowcaseItem | null>(null);
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "Live Platform Demo",
    message: "",
  });
  const [formPose, setFormPose] = useState<"rest" | "loading" | "success" | "error">("rest");
  const [formError, setFormError] = useState("");

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (!formState.name.trim() || !formState.phone.trim()) {
      setFormError("Please enter your full name and phone or WhatsApp number.");
      setFormPose("error");
      window.setTimeout(() => setFormPose("rest"), 420);
      return;
    }
    setFormPose("loading");
    const ok = await onSubmitLead({ ...formState, sourcePage: "Homepage Stage 3" });
    if (ok) {
      setFormPose("success");
      setFormState({ name: "", phone: "", email: "", interest: "Live Platform Demo", message: "" });
    } else {
      setFormError("Could not submit inquiry right now. Please message us on WhatsApp directly.");
      setFormPose("error");
    }
  };

  const cleanWaNum = content.contact.whatsappNumber.replace(/[^0-9]/g, "");
  const waHref = `https://wa.me/${cleanWaNum}?text=${encodeURIComponent(content.contact.whatsappMessage)}`;

  return (
    <div>
      {/* =====================================================================
          STAGE 1 — FRAMED PHOTO "WINDOW" HERO + 3D WEBGL LOGO FLOATING AT EDGE
          DNA-TOS-V4 (C5 + G3 Contrast Helvetica + J2 Corner Registration Marks)
          ===================================================================== */}
      {content.stage1.visible && (
        <section
          aria-label="Brand introduction"
          className="relative pt-10 sm:pt-14 pb-16 sm:pb-24 grain-overlay"
          style={{ backgroundColor: "var(--bg)" }}
        >
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {/* Top Editorial Masthead Row — Immediate HTML Typography */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8" style={{ borderBottom: "1px solid var(--border-strong)" }}>
              <div className="lg:col-span-8 space-y-4">
                <div className="reveal-stagger-1 flex items-center gap-3">
                  <span className="type-label px-3 py-1 rounded-full" style={{ backgroundColor: "var(--surface)", color: "var(--accent)", border: "1px solid var(--border)" }}>
                    00 / OVERVIEW
                  </span>
                  <span className="type-label" style={{ color: "var(--text-muted)" }}>
                    {content.stage1.eyebrow}
                  </span>
                </div>

                <h1 className="type-display reveal-stagger-2">
                  {content.stage1.headline}
                </h1>
              </div>

              <div className="lg:col-span-4 space-y-5">
                <p className="type-lead reveal-stagger-3" style={{ color: "var(--text-secondary)" }}>
                  {content.stage1.subheadline}
                </p>
                <div className="reveal-stagger-4 flex flex-wrap items-center gap-3">
                  <a
                    href={content.stage1.primaryCtaHref}
                    onClick={(e) => handleLink(e, content.stage1.primaryCtaHref)}
                    className="btn-motion touch-target inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-bold"
                    style={{ backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }}
                  >
                    <span>{content.stage1.primaryCtaText}</span>
                    <span className="btn-arrow"><ArrowRight className="w-4 h-4" /></span>
                  </a>

                  <a
                    href={content.stage1.secondaryCtaHref}
                    onClick={(e) => handleLink(e, content.stage1.secondaryCtaHref)}
                    className="btn-motion touch-target inline-flex items-center gap-2 px-5 py-3.5 text-sm font-bold"
                    style={{ border: "1px solid var(--border-strong)", color: "var(--text-primary)" }}
                  >
                    <span>{content.stage1.secondaryCtaText}</span>
                    <span className="btn-arrow"><ArrowUpRight className="w-4 h-4" /></span>
                  </a>
                </div>
              </div>
            </div>

            {/* Framed Architectural Photo "Window" + 3D WebGL Logo Floating at Right Edge (ONLY WebGL on site) */}
            <div className="relative">
              <div className="arch-frame overflow-hidden relative aspect-[16/9] sm:aspect-[21/9]" style={{ backgroundColor: "#0B1B1C" }}>
                <img
                  src={content.stage1.heroPhotoUrl}
                  alt={content.stage1.heroPhotoAlt}
                  width={1920}
                  height={820}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover hero-ken-burns"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(100deg, rgba(10,20,21,0.72) 0%, rgba(14,77,74,0.38) 55%, rgba(10,20,21,0.68) 100%)",
                  }}
                />

                {/* Window Specimen Caption Bar */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-lg p-3.5 sm:p-4 liquid-glass flex items-center justify-between gap-4" style={{ borderRadius: "var(--radius-frame)" }}>
                  <div className="text-xs leading-snug">
                    <span className="type-label block" style={{ color: "var(--accent)" }}>FIG. 01 · ARCHITECTURAL DISCIPLINE</span>
                    <span className="font-medium" style={{ color: "var(--text-primary)" }}>{content.stage1.trustNote}</span>
                  </div>
                </div>
              </div>

              {/* 3D WebGL Brand Logo Anchored at the Framed Window Edge (Stage 1 ONLY) */}
              <div
                className="mt-6 lg:mt-0 lg:absolute lg:-top-10 lg:right-8 z-20 w-full max-w-[260px] sm:max-w-[290px] lg:w-[290px] mx-auto liquid-glass p-4"
                style={{ borderRadius: "var(--radius-card)" }}
              >
                <WebGLBrandLogo
                  enabled={content.logo3d.enabled}
                  material={content.logo3d.material}
                  rotationSpeed={content.logo3d.rotationSpeed}
                  tiltStrength={content.logo3d.tiltStrength}
                  colors={content.brand.logoColors}
                  companyName={content.brand.companyName}
                />
                <div className="pt-2 mt-2 flex items-center justify-between text-[10px] tracking-[0.12em] uppercase" style={{ borderTop: "1px solid var(--border)", color: "var(--text-muted)" }}>
                  <span>3D Emblem</span>
                  <span className="tabular-nums">Revenue → Profit</span>
                </div>
              </div>
            </div>

            {/* Principle 2 (Anticipation): Hero Scroll Cue */}
            <div className="flex items-center justify-between pt-2 text-xs" style={{ color: "var(--text-muted)" }}>
              <a href="#stage-2" className="inline-flex items-center gap-2 font-bold uppercase tracking-widest hover:underline">
                <span className="scroll-cue-motion inline-flex"><ArrowDown className="w-4 h-4" style={{ color: "var(--accent)" }} /></span>
                <span>Scroll to Capabilities</span>
              </a>
              <span className="hidden sm:inline tabular-nums">PKR LEDGER · 6 ALLOCATION HEADS · FBR / PRA</span>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          STAGE 2 — SWISS EDITORIAL INDEX + PHOTO SPECIMENS (NO WEBGL)
          DNA-TOS-V4 (B1 Swiss Grid + F4 Framed Borders + H4 Full-bleed break)
          ===================================================================== */}
      {content.stage2.visible && (
        <section
          id="stage-2"
          aria-labelledby="stage2-heading"
          className="py-20 sm:py-28"
          style={{ backgroundColor: "var(--surface)", borderTop: "1px solid var(--border-strong)" }}
        >
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {/* Editorial Header */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7 space-y-3">
                <p className="type-label" style={{ color: "var(--accent)" }}>
                  01 / CAPABILITIES INDEX · {content.stage2.eyebrow}
                </p>
                <h2 id="stage2-heading" className="type-h1">
                  {content.stage2.headline}
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="type-lead" style={{ color: "var(--text-secondary)" }}>
                  {content.stage2.description}
                </p>
              </div>
            </div>

            {/* Swiss Editorial Magazine Rows — Each capability has framed photo + numbered index */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {content.services.map((srv, idx) => (
                <article
                  key={srv.id}
                  className="card-motion scroll-reveal arch-frame flex flex-col justify-between p-4 sm:p-5"
                  style={{ backgroundColor: "var(--surface-raised)" }}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs pb-2" style={{ borderBottom: "1px solid var(--border)" }}>
                      <span className="font-bold tabular-nums" style={{ color: "var(--accent)" }}>
                        0{idx + 1} / 0{content.services.length}
                      </span>
                      <span className="type-label" style={{ color: "var(--text-muted)" }}>{srv.tag}</span>
                    </div>

                    <div className="relative aspect-[4/3] overflow-hidden" style={{ borderRadius: "var(--radius-frame)", backgroundColor: "var(--surface)" }}>
                      <img
                        src={srv.photoUrl}
                        alt={srv.photoAlt}
                        width={800}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className="card-photo w-full h-full object-cover"
                      />
                    </div>

                    <div className="space-y-2">
                      <h3 className="type-h3">{srv.title}</h3>
                      <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                        {srv.summary}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 flex items-center justify-between" style={{ borderTop: "1px solid var(--border)" }}>
                    <a
                      href="/services"
                      onClick={(e) => handleLink(e, "/services")}
                      className="link-editorial text-xs font-bold uppercase tracking-wider"
                      style={{ color: "var(--accent)" }}
                    >
                      <span>Inspect Specification</span>
                      <span className="card-follow-arrow inline-flex"><ArrowRight className="w-3.5 h-3.5" /></span>
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* Principle 3 (Staging Focus): Interactive 4-Step Profit First Ledger Architecture */}
            <div
              className="scroll-reveal arch-frame p-6 sm:p-10 lg:p-12"
              style={{ backgroundColor: "var(--surface-raised)" }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <p className="type-label" style={{ color: "var(--accent)" }}>
                    02 / LEDGER DISCIPLINE
                  </p>
                  <h3 className="type-h2">{content.stage2.workflowTitle}</h3>
                  <p className="type-lead text-base" style={{ color: "var(--text-secondary)" }}>
                    Every rupee from property bookings or installments distributes instantaneously across six corporate accounts before site spending begins.
                  </p>

                  {/* Tabular-nums Allocation Breakdown */}
                  <div className="space-y-3 pt-2">
                    <div className="h-3 w-full overflow-hidden flex" style={{ borderRadius: "var(--radius-frame)" }} aria-hidden="true">
                      {ALLOCATION_HEADS.map((h) => (
                        <div key={h.label} style={{ width: `${h.pct}%`, backgroundColor: h.color }} />
                      ))}
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {ALLOCATION_HEADS.map((h) => (
                        <li key={h.label} className="flex items-center justify-between gap-2 px-3 py-2" style={{ backgroundColor: "var(--surface)", border: "1px solid var(--border)" }}>
                          <span className="flex items-center gap-2 font-medium">
                            <span className="w-2.5 h-2.5 shrink-0" style={{ backgroundColor: h.color }} />
                            <span>{h.label}</span>
                          </span>
                          <span className="font-bold tabular-nums">{h.pct}%</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {content.stage2.workflowSteps.map((step, i) => {
                    const focused = activeStepIdx === i;
                    return (
                      <button
                        key={step.number}
                        type="button"
                        onClick={() => setActiveStepIdx(i)}
                        onMouseEnter={() => setActiveStepIdx(i)}
                        className="text-left p-6 transition-all duration-300 cursor-pointer"
                        style={{
                          backgroundColor: focused ? "var(--bg)" : "var(--surface)",
                          border: focused ? "1px solid var(--accent)" : "1px solid var(--border)",
                          opacity: focused ? 1 : 0.78,
                          borderRadius: "var(--radius-card)",
                        }}
                      >
                        <span className="text-2xl font-black tabular-nums block mb-2" style={{ color: "var(--accent)" }}>
                          {step.number}
                        </span>
                        <h4 className="font-bold text-base mb-1.5">{step.title}</h4>
                        <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                          {step.detail}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          STAGE 3 — FULL-BLEED PHOTO BREAK, SPECIMEN PORTFOLIO, FAQ & INQUIRY (NO WEBGL)
          ===================================================================== */}
      {content.stage3.visible && (
        <section
          aria-labelledby="stage3-heading"
          className="grain-overlay"
          style={{ backgroundColor: "var(--bg)", borderTop: "1px solid var(--border-strong)" }}
        >
          {/* DNA H4: Full-Bleed Architectural Photo Break */}
          <div className="relative h-[44vh] min-h-[320px] max-h-[480px] overflow-hidden flex items-end">
            <img
              src={content.stage3.closingPhotoUrl}
              alt={content.stage3.closingPhotoAlt}
              width={1920}
              height={760}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to top, rgba(10,20,21,0.92) 0%, rgba(14,77,74,0.45) 60%, rgba(10,20,21,0.25) 100%)",
              }}
            />
            <div className="relative z-10 max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14 text-[#F3EFE6]">
              <p className="type-label text-[#3EC4B8] mb-2">03 / {content.stage3.eyebrow}</p>
              <h2 id="stage3-heading" className="type-h1 text-[#F3EFE6] max-w-3xl">
                {content.stage3.headline}
              </h2>
            </div>
          </div>

          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 space-y-20">
            {/* Reference Developments Grid with Corner Registration Frames */}
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <p className="type-lead max-w-2xl" style={{ color: "var(--text-secondary)" }}>
                  {content.stage3.description}
                </p>
                <a
                  href="/projects"
                  onClick={(e) => handleLink(e, "/projects")}
                  className="link-editorial text-xs font-bold uppercase tracking-wider shrink-0"
                  style={{ color: "var(--accent)" }}
                >
                  <span>View All Developments</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {content.projects.map((proj, idx) => (
                  <article
                    key={proj.id}
                    className="card-motion scroll-reveal arch-frame flex flex-col p-3.5"
                    style={{ backgroundColor: "var(--surface-raised)" }}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxProject(proj)}
                      className="relative aspect-[4/3] w-full overflow-hidden text-left cursor-pointer mb-4"
                      style={{ borderRadius: "var(--radius-frame)" }}
                      aria-label={`Inspect ${proj.name} photo in lightbox`}
                    >
                      <img
                        src={proj.photoUrl}
                        alt={proj.photoAlt}
                        width={640}
                        height={480}
                        loading="lazy"
                        decoding="async"
                        className="card-photo w-full h-full object-cover"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-[#0A1415]/85 text-[#F3EFE6]">
                        P-0{idx + 1} · {proj.projectType}
                      </span>
                    </button>

                    <div className="flex-1 flex flex-col justify-between gap-3 px-1">
                      <div className="space-y-1.5">
                        <p className="text-xs font-medium flex items-center gap-1 tabular-nums" style={{ color: "var(--text-muted)" }}>
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{proj.city} · {proj.totalArea}</span>
                        </p>
                        <h3 className="font-bold text-base leading-snug">{proj.name}</h3>
                        <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                          {proj.summary}
                        </p>
                      </div>
                      <div className="pt-2.5 flex items-center justify-between text-[11px]" style={{ borderTop: "1px solid var(--border)", color: "var(--text-muted)" }}>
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

            {/* FAQ Preview + 5-Field Conversion Form (Principle 4 Poses + Principle 10 Shake/Success) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-2">
                  <p className="type-label" style={{ color: "var(--accent)" }}>04 / DIRECT ANSWERS</p>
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
                  className="link-editorial text-xs font-bold uppercase tracking-wider"
                  style={{ color: "var(--accent)" }}
                >
                  <span>Read Full Knowledge Base</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div
                data-state={formPose}
                className={`lg:col-span-6 arch-frame p-6 sm:p-8 ${formPose === "error" ? "feedback-shake" : ""}`}
                style={{ backgroundColor: "var(--surface-raised)", boxShadow: "var(--shadow-soft)" }}
              >
                <div className="space-y-1.5 mb-6">
                  <p className="type-label" style={{ color: "var(--accent)" }}>05 / SCHEDULE WALKTHROUGH</p>
                  <h3 className="type-h3">{content.stage3.ctaHeadline}</h3>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    {content.stage3.ctaDescription}
                  </p>
                </div>

                {formPose === "success" ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="feedback-success-pop p-6 space-y-3"
                    style={{
                      backgroundColor: "color-mix(in srgb, var(--success) 12%, transparent)",
                      border: "1px solid var(--success)",
                      borderRadius: "var(--radius-card)",
                    }}
                  >
                    <div className="flex items-center gap-2 font-bold text-base" style={{ color: "var(--success)" }}>
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Walkthrough Request Confirmed</span>
                    </div>
                    <p className="text-sm" style={{ color: "var(--text-primary)" }}>
                      Your inquiry has been logged in the TameerOS desk. Our advisor will reach out via WhatsApp or email shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setFormPose("rest")}
                      className="text-xs font-bold underline cursor-pointer"
                      style={{ color: "var(--accent)" }}
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4" noValidate>
                    {formError && (
                      <div
                        role="alert"
                        aria-live="assertive"
                        className="p-3 text-xs font-bold"
                        style={{
                          backgroundColor: "color-mix(in srgb, var(--error) 12%, transparent)",
                          border: "1px solid var(--error)",
                          color: "var(--error)",
                          borderRadius: "var(--radius-frame)",
                        }}
                      >
                        {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="inq-name" className="block text-xs font-bold mb-1.5">Full Name *</label>
                        <input
                          id="inq-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="e.g. Tariq Mahmood"
                          className="w-full px-3.5 py-3 text-sm"
                          style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border-strong)", borderRadius: "var(--radius-frame)", color: "var(--text-primary)" }}
                        />
                      </div>
                      <div>
                        <label htmlFor="inq-phone" className="block text-xs font-bold mb-1.5">Phone / WhatsApp *</label>
                        <input
                          id="inq-phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={formState.phone}
                          onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                          placeholder="+92 300 0000000"
                          className="w-full px-3.5 py-3 text-sm"
                          style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border-strong)", borderRadius: "var(--radius-frame)", color: "var(--text-primary)" }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="inq-email" className="block text-xs font-bold mb-1.5">Business Email</label>
                        <input
                          id="inq-email"
                          type="email"
                          autoComplete="email"
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="name@company.pk"
                          className="w-full px-3.5 py-3 text-sm"
                          style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border-strong)", borderRadius: "var(--radius-frame)", color: "var(--text-primary)" }}
                        />
                      </div>
                      <div>
                        <label htmlFor="inq-interest" className="block text-xs font-bold mb-1.5">Primary Interest</label>
                        <select
                          id="inq-interest"
                          value={formState.interest}
                          onChange={(e) => setFormState({ ...formState, interest: e.target.value })}
                          className="w-full px-3.5 py-3 text-sm"
                          style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border-strong)", borderRadius: "var(--radius-frame)", color: "var(--text-primary)" }}
                        >
                          <option>Live Platform Demo</option>
                          <option>Profit First Ledger Setup</option>
                          <option>BOQ &amp; Material Rate Tracking</option>
                          <option>Enterprise Multi-Project License</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="inq-msg" className="block text-xs font-bold mb-1.5">Project Brief (Optional)</label>
                      <textarea
                        id="inq-msg"
                        rows={3}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Project city, type (commercial/residential), and team size."
                        className="w-full px-3.5 py-3 text-sm"
                        style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border-strong)", borderRadius: "var(--radius-frame)", color: "var(--text-primary)" }}
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="submit"
                        disabled={formPose === "loading"}
                        className="btn-motion touch-target inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold cursor-pointer disabled:opacity-60"
                        style={{ backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }}
                      >
                        {formPose === "loading" ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Submitting...</span>
                          </>
                        ) : (
                          <>
                            <span>{content.stage3.ctaButtonText}</span>
                            <span className="btn-arrow"><ArrowRight className="w-4 h-4" /></span>
                          </>
                        )}
                      </button>

                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-motion touch-target inline-flex items-center gap-2 px-5 py-3.5 text-sm font-bold"
                        style={{ border: "1px solid var(--border-strong)", color: "var(--text-primary)" }}
                      >
                        <MessageCircle className="w-4 h-4" style={{ color: "var(--success)" }} />
                        <span>WhatsApp Direct</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Principle 3 (Staging) + Principle 5 (Follow-Through): Accessible Photo Lightbox */}
      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxProject.name}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setLightboxProject(null)}
        >
          <div
            className="modal-enter arch-frame max-w-3xl w-full overflow-hidden"
            style={{ backgroundColor: "var(--surface-raised)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10]">
              <img src={lightboxProject.photoUrl} alt={lightboxProject.photoAlt} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                aria-label="Close lightbox"
                className="btn-motion absolute top-3 right-3 touch-target inline-flex items-center justify-center bg-black/75 text-white cursor-pointer"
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
                  Stock placeholder photo — marked for replacement with real project photography in the Admin CMS.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
