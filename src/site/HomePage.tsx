import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin, Building2, X, MessageCircle, Loader2 } from "lucide-react";
import AnimatedBrandLogo from "./AnimatedBrandLogo";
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
  { label: "Tax & FBR Levies (Locked)", pct: 15, color: "#8C5A14" },
  { label: "Equity Profit Lock", pct: 10, color: "#E2B055" },
  { label: "Marketing & Growth", pct: 10, color: "#b13720" },
  { label: "Agents & Commissions", pct: 10, color: "#e26c54" },
];

// UX Law 5 (Postel's Law): Accept flexible phone/email inputs, normalize cleanly on output
function normalizePhone(raw: string): string {
  const trimmed = raw.trim().replace(/[^\d+]/g, "");
  if (trimmed.startsWith("03") && trimmed.length === 11) {
    return `+92 ${trimmed.slice(1, 4)} ${trimmed.slice(4)}`;
  }
  return raw.trim().replace(/\s+/g, " ");
}

function BrandDivider() {
  return (
    <div className="brand-divider py-2" aria-hidden="true">
      <span className="grid grid-cols-2 gap-1">
        <span className="w-2 h-2 rounded-[2px]" style={{ backgroundColor: "#f4b251" }} />
        <span className="w-2 h-2 rounded-[2px]" style={{ backgroundColor: "#cb8118" }} />
        <span className="w-2 h-2 rounded-[2px]" style={{ backgroundColor: "#e26c54" }} />
        <span className="w-2 h-2 rounded-[2px]" style={{ backgroundColor: "#6783a4" }} />
      </span>
    </div>
  );
}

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
    const cleanName = formState.name.trim();
    const cleanPhone = normalizePhone(formState.phone);
    const cleanEmail = formState.email.trim().toLowerCase();

    if (!cleanName || cleanPhone.replace(/\D/g, "").length < 7) {
      setFormError("Please enter your name and a valid phone or WhatsApp number (e.g. 0322 8654411 or +92 322 8654411).");
      setFormPose("error");
      window.setTimeout(() => setFormPose("rest"), 420);
      return;
    }

    setFormPose("loading");
    const ok = await onSubmitLead({
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      interest: formState.interest,
      message: formState.message.trim(),
      sourcePage: "Homepage Stage 3",
    });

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
  const animCfg = content.logoAnimation || {
    enabled: true,
    preset: "assemble" as const,
    intensity: "calm" as const,
    effects: { cardTilt: true, scrollProgress: true, photoZoom: true },
  };

  return (
    <div>
      {/* =====================================================================
          STAGE 1 — SPLIT HERO: TEXT LEFT, ANIMATED SVG LOGO + PHOTO RIGHT (ZERO WEBGL)
          DNA-TOS-V5 (A4 Moody Dark Luxe + C2 Split Hero + G1 Heavy Helvetica)
          ===================================================================== */}
      {content.stage1.visible && (
        <section
          aria-label="Brand introduction"
          className="relative overflow-hidden grain-overlay"
          style={{
            backgroundColor: "#121318",
            color: "#F5F2EC",
            borderBottom: "1px solid rgba(226, 176, 85, 0.22)",
          }}
        >
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left 6 Cols: Immediate HTML Typography & Fitts's Law Large CTAs */}
              <div className="lg:col-span-6 space-y-6">
                <div className="reveal-stagger-1 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-lg text-xs font-bold tracking-[0.12em] uppercase" style={{ backgroundColor: "rgba(226, 176, 85, 0.14)", color: "#E2B055", border: "1px solid rgba(226, 176, 85, 0.28)" }}>
                  <span>{content.stage1.eyebrow}</span>
                </div>

                <h1 className="type-display reveal-stagger-2 text-[#F5F2EC]">
                  {content.stage1.headline}
                </h1>

                <p className="type-lead reveal-stagger-3 text-[#B8B9C2] max-w-xl">
                  {content.stage1.subheadline}
                </p>

                <div className="reveal-stagger-4 flex flex-wrap items-center gap-3.5 pt-2">
                  <a
                    href={content.stage1.primaryCtaHref}
                    onClick={(e) => handleLink(e, content.stage1.primaryCtaHref)}
                    className="btn-motion touch-target inline-flex items-center gap-2.5 px-7 py-4 text-sm sm:text-base font-bold"
                    style={{ backgroundColor: "#E2B055", color: "#121318" }}
                  >
                    <span>{content.stage1.primaryCtaText}</span>
                    <span className="btn-arrow"><ArrowRight className="w-4 h-4" /></span>
                  </a>

                  <a
                    href={content.stage1.secondaryCtaHref}
                    onClick={(e) => handleLink(e, content.stage1.secondaryCtaHref)}
                    className="btn-motion touch-target inline-flex items-center gap-2 px-6 py-4 text-sm sm:text-base font-bold text-[#F5F2EC] hover:bg-white/10"
                    style={{ border: "1px solid rgba(245,242,236,0.28)" }}
                  >
                    <span>{content.stage1.secondaryCtaText}</span>
                    <span className="btn-arrow"><ArrowUpRight className="w-4 h-4" /></span>
                  </a>
                </div>

                <p className="reveal-stagger-4 text-xs sm:text-sm text-[#8A8C98] pt-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#E2B055]" />
                  <span>{content.stage1.trustNote}</span>
                </p>
              </div>

              {/* Right 6 Cols: Architectural Hero Photo + Pure SVG Animated Logo Centerpiece */}
              <div className="lg:col-span-6 relative">
                <div
                  className="relative overflow-hidden aspect-[4/3] sm:aspect-[16/11]"
                  style={{
                    borderRadius: "var(--radius-lg)",
                    border: "1px solid rgba(226, 176, 85, 0.24)",
                    boxShadow: "var(--elev-4)",
                  }}
                >
                  <img
                    src={content.stage1.heroPhotoUrl}
                    alt={content.stage1.heroPhotoAlt}
                    width={1600}
                    height={1100}
                    fetchPriority="high"
                    decoding="async"
                    className={`w-full h-full object-cover ${animCfg.effects.photoZoom ? "hero-ken-burns" : ""}`}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(140deg, rgba(18,19,24,0.68) 0%, rgba(18,19,24,0.32) 55%, rgba(18,19,24,0.72) 100%)",
                    }}
                  />

                  {/* Centered Pure SVG + CSS Animated Logo (Zero WebGL) */}
                  <div className="absolute inset-0 flex items-center justify-center p-6">
                    <AnimatedBrandLogo
                      enabled={animCfg.enabled}
                      preset={animCfg.preset}
                      tiltEnabled={animCfg.effects.cardTilt}
                      colors={content.brand.logoColors}
                      companyName={content.brand.companyName}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          STAGE 2 — SPLIT-SCREEN STICKY SHOWCASE (LIGHT ARCHITECTURAL BAND)
          DNA-TOS-V5 (B4 Split-Screen + L2 Raised Cards + UX Law 8 Whole Card Clickable)
          ===================================================================== */}
      {content.stage2.visible && (
        <section
          aria-labelledby="stage2-heading"
          className="py-20 sm:py-28 grain-overlay"
          style={{ backgroundColor: "var(--bg)" }}
        >
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left 5 Cols: Sticky Editorial Overview + Profit First Ratio Ledger */}
              <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
                <p className="type-label" style={{ color: "var(--accent)" }}>
                  {content.stage2.eyebrow}
                </p>
                <h2 id="stage2-heading" className="type-h1">
                  {content.stage2.headline}
                </h2>
                <p className="type-lead" style={{ color: "var(--text-secondary)" }}>
                  {content.stage2.description}
                </p>

                <BrandDivider />

                {/* Profit First 6-Head Allocation Summary (Miller's Law chunked) */}
                <div className="space-y-3 p-5 rounded-xl" style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)", boxShadow: "var(--elev-1)" }}>
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                    <span>{content.stage2.workflowTitle}</span>
                    <span className="tabular-nums" style={{ color: "var(--accent)" }}>100% Allocated</span>
                  </div>
                  <div className="h-3 w-full rounded-full overflow-hidden flex" aria-hidden="true">
                    {ALLOCATION_HEADS.map((h) => (
                      <div key={h.label} style={{ width: `${h.pct}%`, backgroundColor: h.color }} />
                    ))}
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                    {ALLOCATION_HEADS.map((h) => (
                      <li key={h.label} className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md" style={{ backgroundColor: "var(--surface)" }}>
                        <span className="flex items-center gap-2 font-medium">
                          <span className="w-2 h-2 rounded-sm shrink-0" style={{ backgroundColor: h.color }} />
                          <span className="truncate">{h.label}</span>
                        </span>
                        <span className="font-bold tabular-nums">{h.pct}%</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 4-Step Interactive Workflow Selector */}
                <div className="grid grid-cols-2 gap-2.5">
                  {content.stage2.workflowSteps.map((step, i) => {
                    const active = activeStepIdx === i;
                    return (
                      <button
                        key={step.number}
                        type="button"
                        onClick={() => setActiveStepIdx(i)}
                        className="text-left p-3.5 rounded-xl transition-all cursor-pointer touch-target"
                        style={{
                          backgroundColor: active ? "var(--surface-raised)" : "var(--surface)",
                          border: active ? "1px solid var(--accent)" : "1px solid var(--border)",
                          boxShadow: active ? "var(--elev-2)" : "none",
                        }}
                      >
                        <span className="text-xs font-bold tabular-nums" style={{ color: "var(--accent)" }}>{step.number}</span>
                        <div className="font-bold text-sm mt-0.5">{step.title}</div>
                      </button>
                    );
                  })}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  <strong>Step {content.stage2.workflowSteps[activeStepIdx]?.number}:</strong>{" "}
                  {content.stage2.workflowSteps[activeStepIdx]?.detail}
                </p>
              </div>

              {/* Right 7 Cols: Fully Clickable Raised Capability Cards (UX Law 8 + Solid Drawing 3D) */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {content.services.map((srv, idx) => (
                  <a
                    key={srv.id}
                    href="/services"
                    onClick={(e) => handleLink(e, "/services")}
                    className="card-raised scroll-reveal group flex flex-col overflow-hidden text-left no-underline"
                    style={{
                      backgroundColor: "var(--surface-raised)",
                      border: "1px solid var(--border)",
                      color: "inherit",
                    }}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden" style={{ backgroundColor: "var(--surface)" }}>
                      <img
                        src={srv.photoUrl}
                        alt={srv.photoAlt}
                        width={800}
                        height={500}
                        loading="lazy"
                        decoding="async"
                        className="card-photo w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#121318]/85 text-[#E2B055]">
                        0{idx + 1} · {srv.tag}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <h3 className="type-h3">{srv.title}</h3>
                        <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                          {srv.summary}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider pt-2" style={{ color: "var(--accent)" }}>
                        <span>Explore Module</span>
                        <span className="card-follow-arrow inline-flex"><ArrowRight className="w-3.5 h-3.5" /></span>
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          STAGE 3 — PORTFOLIO, FAQ & POSTEL'S LAW CONVERSION BAND
          ===================================================================== */}
      {content.stage3.visible && (
        <section
          aria-labelledby="stage3-heading"
          className="py-20 sm:py-28 grain-overlay"
          style={{
            backgroundColor: "var(--surface)",
            borderTop: "1px solid var(--border-strong)",
          }}
        >
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
            {/* Reference Developments */}
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <p className="type-label" style={{ color: "var(--accent)" }}>{content.stage3.eyebrow}</p>
                  <h2 id="stage3-heading" className="type-h1">{content.stage3.headline}</h2>
                </div>
                <a
                  href="/projects"
                  onClick={(e) => handleLink(e, "/projects")}
                  className="btn-motion btn-outline-sweep touch-target inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider shrink-0"
                >
                  <span>All Developments</span>
                  <span className="btn-arrow"><ArrowRight className="w-4 h-4" /></span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {content.projects.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setLightboxProject(proj)}
                    className="card-raised scroll-reveal text-left flex flex-col overflow-hidden cursor-pointer p-0"
                    style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)", color: "inherit" }}
                    aria-label={`Inspect ${proj.name} details and photo`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={proj.photoUrl}
                        alt={proj.photoAlt}
                        width={640}
                        height={480}
                        loading="lazy"
                        decoding="async"
                        className="card-photo w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#121318]/85 text-[#F5F2EC]">
                        {proj.projectType}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3 w-full">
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
                        <span className="inline-flex items-center gap-1"><Building2 className="w-3.5 h-3.5" />{proj.status}</span>
                        {proj.isReferenceDemo && <span>Demo Model</span>}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <BrandDivider />

            {/* FAQ Preview + Postel's Law 5-Field Conversion Form */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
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
                  className="link-editorial text-xs font-bold uppercase tracking-wider"
                  style={{ color: "var(--accent)" }}
                >
                  <span>Read All FAQs</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div
                data-state={formPose}
                className={`lg:col-span-6 rounded-2xl p-6 sm:p-8 ${formPose === "error" ? "feedback-shake" : ""}`}
                style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)", boxShadow: "var(--elev-2)" }}
              >
                <div className="space-y-1.5 mb-6">
                  <p className="type-label" style={{ color: "var(--accent)" }}>DIRECT CONSULTATION</p>
                  <h3 className="type-h3">{content.stage3.ctaHeadline}</h3>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    {content.stage3.ctaDescription}
                  </p>
                </div>

                {formPose === "success" ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="feedback-success-pop p-6 rounded-xl space-y-3"
                    style={{ backgroundColor: "color-mix(in srgb, var(--success) 12%, transparent)", border: "1px solid var(--success)" }}
                  >
                    <div className="flex items-center gap-2 font-bold text-base" style={{ color: "var(--success)" }}>
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Walkthrough Request Confirmed</span>
                    </div>
                    <p className="text-sm">Your details were received cleanly. Our advisory desk will contact you via WhatsApp or email shortly.</p>
                    <button type="button" onClick={() => setFormPose("rest")} className="text-xs font-bold underline cursor-pointer" style={{ color: "var(--accent)" }}>
                      Send another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4" noValidate>
                    {formError && (
                      <div role="alert" aria-live="assertive" className="p-3 rounded-lg text-xs font-bold" style={{ backgroundColor: "color-mix(in srgb, var(--error) 12%, transparent)", border: "1px solid var(--error)", color: "var(--error)" }}>
                        {formError}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="inq-name" className="block text-xs font-bold mb-1.5">Full Name *</label>
                        <input id="inq-name" type="text" required autoComplete="name" value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} placeholder="e.g. Tariq Mahmood" className="w-full px-3.5 py-3 rounded-lg text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border-strong)", color: "var(--text-primary)" }} />
                      </div>
                      <div>
                        <label htmlFor="inq-phone" className="block text-xs font-bold mb-1.5">Phone / WhatsApp *</label>
                        <input id="inq-phone" type="tel" required autoComplete="tel" value={formState.phone} onChange={(e) => setFormState({ ...formState, phone: e.target.value })} placeholder="0322 8654411 or +92..." className="w-full px-3.5 py-3 rounded-lg text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border-strong)", color: "var(--text-primary)" }} />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="inq-email" className="block text-xs font-bold mb-1.5">Business Email</label>
                        <input id="inq-email" type="email" autoComplete="email" value={formState.email} onChange={(e) => setFormState({ ...formState, email: e.target.value })} placeholder="name@company.pk" className="w-full px-3.5 py-3 rounded-lg text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border-strong)", color: "var(--text-primary)" }} />
                      </div>
                      <div>
                        <label htmlFor="inq-interest" className="block text-xs font-bold mb-1.5">Primary Interest</label>
                        <select id="inq-interest" value={formState.interest} onChange={(e) => setFormState({ ...formState, interest: e.target.value })} className="w-full px-3.5 py-3 rounded-lg text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border-strong)", color: "var(--text-primary)" }}>
                          <option>Live Platform Demo</option>
                          <option>Profit First Ledger Setup</option>
                          <option>BOQ &amp; Material Rate Tracking</option>
                          <option>Enterprise Multi-Project License</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="inq-msg" className="block text-xs font-bold mb-1.5">Project Brief (Optional)</label>
                      <textarea id="inq-msg" rows={3} value={formState.message} onChange={(e) => setFormState({ ...formState, message: e.target.value })} placeholder="Project city, type (commercial/residential), and team size." className="w-full px-3.5 py-3 rounded-lg text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border-strong)", color: "var(--text-primary)" }} />
                    </div>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button type="submit" disabled={formPose === "loading"} className="btn-motion touch-target inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold cursor-pointer disabled:opacity-60" style={{ backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }}>
                        {formPose === "loading" ? (<><Loader2 className="w-4 h-4 animate-spin" /><span>Submitting...</span></>) : (<><span>{content.stage3.ctaButtonText}</span><span className="btn-arrow"><ArrowRight className="w-4 h-4" /></span></>)}
                      </button>
                      <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-motion btn-outline-sweep touch-target inline-flex items-center gap-2 px-5 py-3.5 text-sm font-bold">
                        <MessageCircle className="w-4 h-4" />
                        <span>WhatsApp Direct</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Closing Photo CTA Card */}
            <div className="relative rounded-2xl overflow-hidden" style={{ boxShadow: "var(--elev-3)" }}>
              <img src={content.stage3.closingPhotoUrl} alt={content.stage3.closingPhotoAlt} width={1600} height={640} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(100deg, rgba(18,19,24,0.92) 0%, rgba(18,19,24,0.68) 100%)" }} />
              <div className="relative z-10 p-8 sm:p-12 lg:p-14 max-w-2xl space-y-5 text-[#F5F2EC]">
                <h2 className="type-h1 text-[#F5F2EC]">{content.stage3.ctaHeadline}</h2>
                <p className="text-base sm:text-lg text-[#B8B9C2] leading-relaxed">{content.stage3.ctaDescription}</p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a href="/app" onClick={(e) => handleLink(e, "/app")} className="btn-motion touch-target inline-flex items-center gap-2 px-7 py-4 text-sm font-bold" style={{ backgroundColor: "#E2B055", color: "#121318" }}>
                    <span>Open Interactive Workspace</span>
                    <span className="btn-arrow"><ArrowUpRight className="w-4 h-4" /></span>
                  </a>
                  <a href="/contact" onClick={(e) => handleLink(e, "/contact")} className="btn-motion touch-target inline-flex items-center gap-2 px-6 py-4 text-sm font-bold text-[#F5F2EC] hover:bg-white/10" style={{ border: "1px solid rgba(245,242,236,0.28)" }}>
                    <span>Contact Desk</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Accessible Photo Lightbox */}
      {lightboxProject && (
        <div role="dialog" aria-modal="true" aria-label={lightboxProject.name} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setLightboxProject(null)}>
          <div className="modal-enter max-w-3xl w-full rounded-2xl overflow-hidden" style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)", boxShadow: "var(--elev-4)" }} onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-[16/10]">
              <img src={lightboxProject.photoUrl} alt={lightboxProject.photoAlt} className="w-full h-full object-cover" />
              <button type="button" onClick={() => setLightboxProject(null)} aria-label="Close lightbox" className="btn-motion absolute top-3 right-3 touch-target inline-flex items-center justify-center rounded-full bg-black/75 text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-2">
              <p className="type-label" style={{ color: "var(--accent)" }}>{lightboxProject.city} · {lightboxProject.totalArea} · {lightboxProject.status}</p>
              <h3 className="type-h3">{lightboxProject.name}</h3>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{lightboxProject.summary}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
