import React, { useState } from "react";
import { ArrowRight, ArrowLeft, MapPin, Building2, MessageCircle, Mail, Phone, Clock, X, ShieldCheck, BookOpen } from "lucide-react";
import type { SiteContent, ProjectShowcaseItem, InsightPost } from "./cmsData";

interface InnerPageProps {
  content: SiteContent;
  onNavigate: (path: string) => void;
  onSubmitLead?: (lead: {
    name: string;
    phone: string;
    email: string;
    interest: string;
    message: string;
    sourcePage: string;
  }) => Promise<boolean>;
}

function Breadcrumb({ current, onNavigate }: { current: string; onNavigate: (p: string) => void }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs mb-6 flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate("/");
        }}
        className="hover:underline"
      >
        Home
      </a>
      <span aria-hidden="true">/</span>
      <span style={{ color: "var(--text-primary)", fontWeight: 700 }}>{current}</span>
    </nav>
  );
}

/* ============================================================================
   ABOUT PAGE
   ============================================================================ */
export function AboutPage({ content, onNavigate }: InnerPageProps) {
  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      <div>
        <Breadcrumb current="About" onNavigate={onNavigate} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="type-label" style={{ color: "var(--accent)" }}>ABOUT {content.brand.shortName.toUpperCase()}</p>
            <h1 className="type-h1">{content.about.headline}</h1>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {content.about.summary}
            </p>
            <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {content.about.mission}
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden aspect-[4/3]" style={{ border: "1px solid var(--border)" }}>
              <img
                src={content.about.heroPhotoUrl}
                alt={content.about.heroPhotoAlt}
                width={1200}
                height={900}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Leadership & Office Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div
          className="lg:col-span-6 rounded-3xl p-8 space-y-4 flex flex-col justify-between"
          style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}
        >
          <div className="space-y-3">
            <p className="type-label" style={{ color: "var(--accent)" }}>LEADERSHIP</p>
            <h2 className="type-h2">{content.about.founderName}</h2>
            <p className="text-sm font-bold" style={{ color: "var(--text-muted)" }}>{content.about.founderRole}</p>
            <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {content.about.founderBio}
            </p>
          </div>
          <div className="pt-4 text-xs space-y-1" style={{ borderTop: "1px solid var(--border)", color: "var(--text-muted)" }}>
            <p><strong>Corporate Registration:</strong> {content.contact.registrationNumber}</p>
            <p><strong>Head Office:</strong> {content.contact.address}</p>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-auto relative" style={{ border: "1px solid var(--border)" }}>
          <img
            src={content.about.officePhotoUrl}
            alt={content.about.officePhotoAlt}
            width={1200}
            height={900}
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <span className="absolute bottom-4 left-4 px-3 py-1.5 rounded-lg text-[11px] font-medium bg-[#131820]/80 text-[#F2EFE9]">
            Workspace Reference Photo (Replaceable in Admin CMS)
          </span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SERVICES / CAPABILITIES PAGE
   ============================================================================ */
export function ServicesPage({ content, onNavigate }: InnerPageProps) {
  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
      <div className="max-w-3xl space-y-4">
        <Breadcrumb current="Capabilities" onNavigate={onNavigate} />
        <p className="type-label" style={{ color: "var(--accent)" }}>PLATFORM CAPABILITIES</p>
        <h1 className="type-h1">Every Financial &amp; Operational Tool a Real Estate Developer Needs.</h1>
        <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          TameerOS™ AI Pro replaces disconnected spreadsheets with six integrated modules tailored to Pakistan&apos;s construction industry, PKR billing cycles, and FBR/PRA regulatory requirements.
        </p>
      </div>

      <div className="space-y-8">
        {content.services.map((srv, idx) => (
          <article
            key={srv.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl p-5 sm:p-8"
            style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}
          >
            <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
              <div className="rounded-2xl overflow-hidden aspect-[16/10]">
                <img
                  src={srv.photoUrl}
                  alt={srv.photoAlt}
                  width={960}
                  height={600}
                  loading={idx === 0 ? "eager" : "lazy"}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className={`lg:col-span-7 space-y-4 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
              <span className="type-label inline-block px-3 py-1 rounded-full" style={{ backgroundColor: "var(--surface)", color: "var(--accent)" }}>
                0{idx + 1} · {srv.tag}
              </span>
              <h2 className="type-h2">{srv.title}</h2>
              <p className="text-base font-medium" style={{ color: "var(--text-primary)" }}>{srv.summary}</p>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>{srv.details}</p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="/app"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/app");
                  }}
                  className="touch-target inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold"
                  style={{ backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }}
                >
                  <span>Try in Live Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/contact");
                  }}
                  className="touch-target inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium"
                  style={{ border: "1px solid var(--border)", color: "var(--text-primary)" }}
                >
                  <span>Request Custom Setup</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   PROJECTS PAGE (Filterable + Lightbox)
   ============================================================================ */
export function ProjectsPage({ content, onNavigate }: InnerPageProps) {
  const [filter, setFilter] = useState<"All" | "Commercial" | "Residential">("All");
  const [activeLightbox, setActiveLightbox] = useState<ProjectShowcaseItem | null>(null);

  const filtered = filter === "All" ? content.projects : content.projects.filter((p) => p.projectType === filter);

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <Breadcrumb current="Projects" onNavigate={onNavigate} />
          <p className="type-label" style={{ color: "var(--accent)" }}>CONFIGURED DEVELOPMENTS</p>
          <h1 className="type-h1">Reference Commercial &amp; Residential Portfolios.</h1>
          <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Inspect how multi-floor commercial towers and residential plot schemes are structured inside TameerOS across Lahore, Islamabad, Karachi, and Faisalabad.
          </p>
        </div>

        <div className="flex items-center gap-2" role="group" aria-label="Filter projects by type">
          {(["All", "Commercial", "Residential"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className="touch-target px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer transition-colors"
              style={{
                backgroundColor: filter === t ? "var(--accent)" : "var(--surface-raised)",
                color: filter === t ? "var(--accent-contrast)" : "var(--text-primary)",
                border: "1px solid var(--border)",
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((proj) => (
          <article
            key={proj.id}
            className="rounded-3xl overflow-hidden flex flex-col"
            style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}
          >
            <button
              type="button"
              onClick={() => setActiveLightbox(proj)}
              className="relative aspect-[16/10] w-full overflow-hidden cursor-pointer group"
              aria-label={`Open full view of ${proj.name}`}
            >
              <img
                src={proj.photoUrl}
                alt={proj.photoAlt}
                width={960}
                height={600}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold bg-[#131820]/80 text-[#F2EFE9]">
                {proj.projectType} · {proj.status}
              </span>
            </button>
            <div className="p-6 sm:p-8 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <p className="text-xs font-medium flex items-center gap-1.5" style={{ color: "var(--text-muted)" }}>
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{proj.location}, {proj.city} · {proj.totalArea}</span>
                </p>
                <h2 className="type-h3">{proj.name}</h2>
                <p className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                  Developer Entity: {proj.developerName}
                </p>
                <p className="text-sm sm:text-base leading-relaxed pt-1" style={{ color: "var(--text-secondary)" }}>
                  {proj.summary}
                </p>
              </div>
              <div className="pt-4 flex items-center justify-between" style={{ borderTop: "1px solid var(--border)" }}>
                <span className="text-xs inline-flex items-center gap-1.5" style={{ color: "var(--text-muted)" }}>
                  <Building2 className="w-4 h-4" />
                  {proj.isReferenceDemo ? "Platform Reference Layout" : "Verified Project"}
                </span>
                <a
                  href="/app"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/app");
                  }}
                  className="text-sm font-bold hover:underline inline-flex items-center gap-1"
                  style={{ color: "var(--accent)" }}
                >
                  <span>Open Unit Ledger</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {activeLightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.name}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setActiveLightbox(null)}
        >
          <div
            className="max-w-3xl w-full rounded-2xl overflow-hidden"
            style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10]">
              <img src={activeLightbox.photoUrl} alt={activeLightbox.photoAlt} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => setActiveLightbox(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 touch-target inline-flex items-center justify-center rounded-full bg-black/70 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-2">
              <h3 className="type-h3">{activeLightbox.name}</h3>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{activeLightbox.summary}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   INSIGHTS / BLOG PAGE
   ============================================================================ */
export function InsightsPage({ content, onNavigate }: InnerPageProps) {
  const [selectedPost, setSelectedPost] = useState<InsightPost | null>(null);

  if (selectedPost) {
    return (
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
        <button
          type="button"
          onClick={() => setSelectedPost(null)}
          className="inline-flex items-center gap-2 text-sm font-bold hover:underline cursor-pointer touch-target"
          style={{ color: "var(--accent)" }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all insights</span>
        </button>

        <header className="space-y-4">
          <p className="type-label" style={{ color: "var(--accent)" }}>
            {selectedPost.category} · {selectedPost.date} · {selectedPost.readTime}
          </p>
          <h1 className="type-h1">{selectedPost.title}</h1>
          <p className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>
            By {selectedPost.author}
          </p>
        </header>

        <div className="rounded-3xl overflow-hidden aspect-[16/9]">
          <img src={selectedPost.photoUrl} alt={selectedPost.photoAlt} width={1200} height={675} className="w-full h-full object-cover" />
        </div>

        <div className="text-base sm:text-lg leading-relaxed space-y-4" style={{ color: "var(--text-secondary)" }}>
          <p className="font-medium" style={{ color: "var(--text-primary)" }}>{selectedPost.excerpt}</p>
          <p>{selectedPost.content}</p>
        </div>
      </article>
    );
  }

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <div className="max-w-2xl space-y-3">
        <Breadcrumb current="Insights" onNavigate={onNavigate} />
        <p className="type-label" style={{ color: "var(--accent)" }}>RESEARCH &amp; INSIGHTS</p>
        <h1 className="type-h1">Construction Finance &amp; Proptech Briefings.</h1>
        <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          Practical field notes on Profit First developer accounting, FBR/PRA compliance, and modern real estate finance in Pakistan.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {content.insights.map((post) => (
          <article
            key={post.id}
            className="rounded-3xl overflow-hidden flex flex-col"
            style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}
          >
            <div className="aspect-[16/10] overflow-hidden">
              <img src={post.photoUrl} alt={post.photoAlt} width={960} height={600} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <p className="type-label" style={{ color: "var(--accent)" }}>
                  {post.category} · {post.date}
                </p>
                <h2 className="type-h3">{post.title}</h2>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {post.excerpt}
                </p>
              </div>
              <div className="pt-4 flex items-center justify-between" style={{ borderTop: "1px solid var(--border)" }}>
                <span className="text-xs inline-flex items-center gap-1.5" style={{ color: "var(--text-muted)" }}>
                  <BookOpen className="w-3.5 h-3.5" />
                  {post.author} · {post.readTime}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className="text-sm font-bold hover:underline inline-flex items-center gap-1 cursor-pointer touch-target"
                  style={{ color: "var(--accent)" }}
                >
                  <span>Read article</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   FAQs PAGE (Native Accessible Accordion + AEO Direct Answers)
   ============================================================================ */
export function FAQsPage({ content, onNavigate }: InnerPageProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="space-y-3">
        <Breadcrumb current="FAQs" onNavigate={onNavigate} />
        <p className="type-label" style={{ color: "var(--accent)" }}>ANSWER ENGINE KNOWLEDGE BASE</p>
        <h1 className="type-h1">Frequently Asked Questions</h1>
        <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          Direct, concise answers on how TameerOS™ AI Pro automates Profit First allocations, BOQ rate tracking, and FBR/PRA tax compliance.
        </p>
      </div>

      <section className="tameer-accordion" aria-label="Frequently Asked Questions">
        {content.faqs.map((faq, idx) => (
          <details key={faq.id} open={idx === 0}>
            <summary>{faq.question}</summary>
            <div className="pb-6 pl-7 text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {faq.answer}
            </div>
          </details>
        ))}
      </section>

      <div
        className="rounded-3xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}
      >
        <div>
          <h2 className="type-h3">Still have a specific question?</h2>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
            Reach our advisory desk directly via WhatsApp or the contact form.
          </p>
        </div>
        <a
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/contact");
          }}
          className="touch-target inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold shrink-0"
          style={{ backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }}
        >
          <span>Contact Us</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}

/* ============================================================================
   CONTACT PAGE
   ============================================================================ */
export function ContactPage({ content, onNavigate, onSubmitLead }: InnerPageProps) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "Live Platform Demo",
    message: "",
  });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");

  const cleanWaNum = content.contact.whatsappNumber.replace(/[^0-9]/g, "");
  const waHref = `https://wa.me/${cleanWaNum}?text=${encodeURIComponent(`${content.contact.whatsappMessage} (From Contact Page)`)}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    if (!form.name.trim() || !form.phone.trim()) {
      setErr("Please enter your full name and phone/WhatsApp number.");
      return;
    }
    if (!onSubmitLead) return;
    setBusy(true);
    const ok = await onSubmitLead({ ...form, sourcePage: "Contact Page" });
    setBusy(false);
    if (ok) {
      setDone(true);
      setForm({ name: "", phone: "", email: "", interest: "Live Platform Demo", message: "" });
    } else {
      setErr("Unable to send right now. Please message us on WhatsApp.");
    }
  };

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <div className="max-w-2xl space-y-3">
        <Breadcrumb current="Contact" onNavigate={onNavigate} />
        <p className="type-label" style={{ color: "var(--accent)" }}>DIRECT ADVISORY DESK</p>
        <h1 className="type-h1">Schedule a Live TameerOS Walkthrough.</h1>
        <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          Connect with our team to onboard your real estate development, configure Profit First allocation heads, or activate an enterprise subscription.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl overflow-hidden aspect-[16/10]" style={{ border: "1px solid var(--border)" }}>
            <img
              src={content.about.officePhotoUrl}
              alt={content.about.officePhotoAlt}
              width={960}
              height={600}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="rounded-3xl p-6 sm:p-8 space-y-4" style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}>
            <h2 className="type-h3">Contact Details</h2>
            <ul className="space-y-3 text-sm" style={{ color: "var(--text-secondary)" }}>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "var(--accent)" }} />
                <span><strong>Phone / JazzCash / WhatsApp:</strong> {content.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "var(--accent)" }} />
                <span><strong>Email:</strong> {content.contact.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "var(--accent)" }} />
                <span><strong>Office:</strong> {content.contact.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "var(--accent)" }} />
                <span><strong>Hours:</strong> {content.contact.supportHours}</span>
              </li>
            </ul>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-target w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold"
              style={{ backgroundColor: "#14532D", color: "#FAF9F6" }}
            >
              <MessageCircle className="w-4 h-4" />
              <span>Open Direct WhatsApp Chat</span>
            </a>
          </div>
        </div>

        <div className={`lg:col-span-7 arch-frame p-6 sm:p-10 ${err ? "feedback-shake" : ""}`} style={{ backgroundColor: "var(--surface-raised)" }}>
          <h2 className="type-h2 mb-6">Send an Inquiry</h2>
          {done ? (
            <div role="status" aria-live="polite" className="feedback-success-pop p-6 space-y-3" style={{ backgroundColor: "color-mix(in srgb, var(--success) 12%, transparent)", border: "1px solid var(--success)", borderRadius: "var(--radius-card)" }}>
              <p className="font-bold text-base" style={{ color: "var(--success)" }}>Message Received</p>
              <p className="text-sm">Thank you for contacting {content.brand.companyName}. Our team will follow up shortly.</p>
              <button type="button" onClick={() => setDone(false)} className="text-xs font-bold underline cursor-pointer" style={{ color: "var(--accent)" }}>
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {err && <div role="alert" className="p-3 rounded-xl text-xs font-medium" style={{ backgroundColor: "color-mix(in srgb, var(--error) 12%, transparent)", color: "var(--error)" }}>{err}</div>}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-bold mb-1.5">Full Name *</label>
                  <input id="c-name" type="text" required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text-primary)" }} />
                </div>
                <div>
                  <label htmlFor="c-phone" className="block text-xs font-bold mb-1.5">Phone / WhatsApp *</label>
                  <input id="c-phone" type="tel" required autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text-primary)" }} />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-email" className="block text-xs font-bold mb-1.5">Email Address</label>
                  <input id="c-email" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text-primary)" }} />
                </div>
                <div>
                  <label htmlFor="c-interest" className="block text-xs font-bold mb-1.5">Topic</label>
                  <select id="c-interest" value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })} className="w-full px-4 py-3 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text-primary)" }}>
                    <option>Live Platform Demo</option>
                    <option>Enterprise License</option>
                    <option>FBR &amp; PRA Tax Configuration</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="c-msg" className="block text-xs font-bold mb-1.5">Message</label>
                <textarea id="c-msg" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text-primary)" }} />
              </div>
              <button type="submit" disabled={busy} className="touch-target px-7 py-4 rounded-xl text-sm font-bold cursor-pointer" style={{ backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }}>
                {busy ? "Sending..." : "Request Walkthrough"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   PRIVACY POLICY & TERMS PAGES
   ============================================================================ */
export function LegalPage({ type, content, onNavigate }: InnerPageProps & { type: "privacy" | "terms" }) {
  const isPrivacy = type === "privacy";
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
      <Breadcrumb current={isPrivacy ? "Privacy Policy" : "Terms & Conditions"} onNavigate={onNavigate} />
      <p className="type-label" style={{ color: "var(--accent)" }}>LEGAL DOCUMENTATION</p>
      <h1 className="type-h1">{isPrivacy ? "Privacy Policy" : "Terms & Conditions"}</h1>
      <p className="text-xs" style={{ color: "var(--text-muted)" }}>Effective Date: 2026 · Entity: {content.brand.companyName}</p>
      <div className="space-y-4 text-sm sm:text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
        {isPrivacy ? (
          <>
            <p>{content.brand.companyName} respects the privacy of real estate developers, contractors, and visitors using our website and SaaS platform.</p>
            <p><strong>Information Collected:</strong> We collect contact details submitted voluntarily via our inquiry forms (name, phone/WhatsApp, email, and project brief) solely to respond to demo and support requests.</p>
            <p><strong>Data Security:</strong> Administrative access uses salted cryptographic password hashing, session authentication, and rate limiting. We never sell client financial data or lead records to third parties.</p>
            <p><strong>Contact for Data Requests:</strong> Email {content.contact.email} or call {content.contact.phoneDisplay}.</p>
          </>
        ) : (
          <>
            <p>By accessing {content.brand.companyName}, you agree to use the construction intelligence, BOQ estimation, and Profit First ledger modules strictly for lawful business operations.</p>
            <p><strong>Financial &amp; Tax Advisory Notice:</strong> Automated tax rates (FBR, PRA, SRB, KPRA, BRA, ICT) and AI CFO insights are decision-support tools. Final statutory tax filings should be verified by your registered chartered accountant or tax advisor.</p>
            <p><strong>Corporate Entity Details:</strong> {content.contact.registrationNumber} · {content.contact.address}</p>
          </>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   404 NOT FOUND PAGE (Includes Logo & Helpful Navigation)
   ============================================================================ */
export function NotFoundPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-6">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold" style={{ backgroundColor: "var(--surface)", color: "var(--accent)" }}>
        <ShieldCheck className="w-4 h-4" />
        <span>404 · PAGE NOT FOUND</span>
      </div>
      <h1 className="type-h1">This page does not exist.</h1>
      <p className="text-base" style={{ color: "var(--text-secondary)" }}>
        The link may have moved or been updated. Return to the homepage or jump directly into one of our main sections below.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        {[
          { l: "Go to Homepage", p: "/" },
          { l: "Capabilities", p: "/services" },
          { l: "Projects", p: "/projects" },
          { l: "Contact Desk", p: "/contact" },
        ].map((item, idx) => (
          <a
            key={item.p}
            href={item.p}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.p);
            }}
            className="touch-target inline-flex items-center px-5 py-3 rounded-xl text-sm font-bold"
            style={
              idx === 0
                ? { backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }
                : { border: "1px solid var(--border)", color: "var(--text-primary)" }
            }
          >
            {item.l}
          </a>
        ))}
      </div>
    </div>
  );
}
