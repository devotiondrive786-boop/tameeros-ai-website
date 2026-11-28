import React, { useEffect, useState } from "react";
import {
  Lock,
  LogOut,
  Save,
  Upload,
  CheckCircle2,
  AlertTriangle,
  History,
  Download,
  RefreshCw,
  Eye,
  Layout,
  Image as ImageIcon,
  Palette,
  Phone,
  FileText,
  Users,
  Box,
  ArrowLeft,
} from "lucide-react";
import Logo from "../components/Logo";
import { getContrastRatio, type SiteContent, type LeadSubmission, type LogoAnimationPreset, type MotionPersonality } from "./cmsData";

interface AdminCMSProps {
  content: SiteContent;
  onContentPublished: (next: SiteContent) => void;
  onNavigate: (path: string) => void;
}

interface RevisionItem {
  id: string;
  timestamp: string;
  author: string;
  note: string;
}

interface ActivityItem {
  id: string;
  timestamp: string;
  user: string;
  action: string;
}

export default function AdminCMS({ content, onContentPublished, onNavigate }: AdminCMSProps) {
  const [token, setToken] = useState<string | null>(() => {
    try {
      return sessionStorage.getItem("tameeros_admin_token");
    } catch {
      return null;
    }
  });
  const [role, setRole] = useState<string>("Admin");
  const [email, setEmail] = useState("dilnawaz@tameeros.pk");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<"homepage" | "content" | "media" | "brand3d" | "contact" | "leads" | "revisions">("homepage");
  const [draft, setDraft] = useState<SiteContent>(content);
  const [leads, setLeads] = useState<LeadSubmission[]>([]);
  const [revisions, setRevisions] = useState<RevisionItem[]>([]);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [toast, setToast] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const [uploadAlt, setUploadAlt] = useState("");
  const [uploadSection, setUploadSection] = useState("Homepage Stage 1");

  // Ensure /admin is marked noindex
  useEffect(() => {
    let robotsMeta = document.querySelector('meta[name="robots"]');
    const created = !robotsMeta;
    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.setAttribute("name", "robots");
      document.head.appendChild(robotsMeta);
    }
    const prev = robotsMeta.getAttribute("content");
    robotsMeta.setAttribute("content", "noindex, nofollow");
    return () => {
      if (created) robotsMeta?.remove();
      else if (prev) robotsMeta?.setAttribute("content", prev);
    };
  }, []);

  useEffect(() => {
    setDraft(content);
  }, [content]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 3500);
  };

  const fetchAdminData = async (tok: string) => {
    try {
      const res = await fetch("/api/admin/state", {
        headers: { Authorization: `Bearer ${tok}`, "X-CSRF-Check": "1" },
      });
      if (res.status === 401) {
        handleLogout();
        return;
      }
      const data = await res.json();
      if (data.draft) setDraft(data.draft);
      if (data.leads) setLeads(data.leads);
      if (data.revisions) setRevisions(data.revisions);
      if (data.activity) setActivity(data.activity);
    } catch {}
  };

  useEffect(() => {
    if (token) fetchAdminData(token);
  }, [token]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-CSRF-Check": "1" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Invalid credentials");
      } else {
        setToken(data.token);
        setRole(data.role || "Admin");
        try {
          sessionStorage.setItem("tameeros_admin_token", data.token);
        } catch {}
      }
    } catch {
      setAuthError("Could not reach server.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    setToken(null);
    try {
      sessionStorage.removeItem("tameeros_admin_token");
    } catch {}
  };

  const saveContent = async (publish: boolean) => {
    if (!token) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          "X-CSRF-Check": "1",
        },
        body: JSON.stringify({ content: draft, publish, note: publish ? "Published live update" : "Saved draft" }),
      });
      const data = await res.json();
      if (res.ok) {
        if (publish) onContentPublished(draft);
        if (data.revisions) setRevisions(data.revisions);
        if (data.activity) setActivity(data.activity);
        showToast(publish ? "Published to live website." : "Draft saved.");
      } else {
        showToast(data.error || "Save failed");
      }
    } catch {
      showToast("Network error while saving.");
    } finally {
      setSaving(false);
    }
  };

  const handleRestoreRevision = async (revId: string) => {
    if (!token) return;
    const res = await fetch(`/api/admin/revisions/${revId}/restore`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "X-CSRF-Check": "1" },
    });
    const data = await res.json();
    if (res.ok && data.published) {
      setDraft(data.published);
      onContentPublished(data.published);
      if (data.activity) setActivity(data.activity);
      showToast("Revision restored and published.");
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !token) return;
    if (!uploadAlt.trim()) {
      showToast("Please enter descriptive alt text before uploading.");
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      showToast("File too large (max 4MB).");
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result || "");
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          "X-CSRF-Check": "1",
        },
        body: JSON.stringify({ filename: file.name, dataUrl }),
      });
      const data = await res.json();
      if (res.ok && data.url) {
        const nextMedia = [
          {
            id: `med_${Date.now()}`,
            label: `${uploadSection} — Uploaded Photo`,
            section: uploadSection,
            url: data.url,
            alt: uploadAlt.trim(),
            aspectRatio: "16:9",
            isStockPlaceholder: false,
          },
          ...draft.media,
        ];
        const nextDraft = { ...draft, media: nextMedia };
        if (uploadSection === "Homepage Stage 1") {
          nextDraft.stage1 = { ...draft.stage1, heroPhotoUrl: data.url, heroPhotoAlt: uploadAlt.trim(), heroIsStockPlaceholder: false };
        } else if (uploadSection === "Homepage Stage 3") {
          nextDraft.stage3 = { ...draft.stage3, closingPhotoUrl: data.url, closingPhotoAlt: uploadAlt.trim(), closingIsStockPlaceholder: false };
        }
        setDraft(nextDraft);
        setUploadAlt("");
        showToast("Real photo uploaded! Click Publish Live to apply.");
      } else {
        showToast(data.error || "Upload failed");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRegenerateFavicons = async () => {
    if (!token) return;
    const res = await fetch("/api/admin/regenerate-favicons", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "X-CSRF-Check": "1" },
    });
    if (res.ok) showToast("Favicon set regenerated from logo mark.");
    else showToast("Favicon regeneration failed.");
  };

  const handleExportLeadsCsv = () => {
    const header = ["ID", "Name", "Phone", "Email", "Interest", "Message", "Source", "Date", "Status"];
    const rows = leads.map((l) => [l.id, l.name, l.phone, l.email, l.interest, l.message, l.sourcePage, l.createdAt, l.status]);
    const csv = [header, ...rows].map((r) => r.map((v) => `"${String(v || "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tameeros-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Contrast check for accent color on light & dark text
  const accentContrastOnWhite = getContrastRatio(draft.brand.accentHex, "#FAF9F6");
  const accentPassesAA = accentContrastOnWhite >= 4.5;

  /* ==========================================================================
     ADMIN LOGIN SCREEN (Logo present, secure auth)
     ========================================================================== */
  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: "var(--bg)", color: "var(--text-primary)" }}>
        <div
          className="max-w-md w-full rounded-3xl p-8 space-y-6"
          style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)", boxShadow: "var(--shadow-soft)" }}
        >
          <div className="flex items-center gap-3">
            <Logo
              size={40}
              color1={content.brand.logoColors.c1}
              color2={content.brand.logoColors.c2}
              color3={content.brand.logoColors.c3}
              color4={content.brand.logoColors.c4}
              color5={content.brand.logoColors.c5}
              color6={content.brand.logoColors.c6}
            />
            <div>
              <h1 className="font-bold text-lg">{content.brand.companyName}</h1>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>Admin CMS · Protected Console</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {authError && (
              <div role="alert" className="p-3 rounded-xl text-xs font-medium" style={{ backgroundColor: "color-mix(in srgb, var(--error) 12%, transparent)", color: "var(--error)" }}>
                {authError}
              </div>
            )}
            <div>
              <label htmlFor="admin-email" className="block text-xs font-bold mb-1.5">Admin Email</label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-3 rounded-xl text-sm"
                style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
              />
            </div>
            <div>
              <label htmlFor="admin-pass" className="block text-xs font-bold mb-1.5">Password</label>
              <input
                id="admin-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-3.5 py-3 rounded-xl text-sm"
                style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
              />
            </div>
            <button
              type="submit"
              disabled={authLoading}
              className="touch-target w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold cursor-pointer"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }}
            >
              <Lock className="w-4 h-4" />
              <span>{authLoading ? "Verifying..." : "Sign In to Admin CMS"}</span>
            </button>
          </form>

          <div className="text-xs space-y-1.5 pt-3" style={{ borderTop: "1px solid var(--border)", color: "var(--text-muted)" }}>
            <p><strong>Default local credentials:</strong></p>
            <p>Admin: <code>dilnawaz@tameeros.pk</code> / <code>TameerOS@2026</code></p>
            <p>Editor: <code>editor@tameeros.pk</code> / <code>Editor@2026</code></p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("/")}
            className="text-xs font-bold inline-flex items-center gap-1.5 hover:underline cursor-pointer"
            style={{ color: "var(--accent)" }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Public Website</span>
          </button>
        </div>
      </div>
    );
  }

  /* ==========================================================================
     ADMIN DASHBOARD
     ========================================================================== */
  const TABS = [
    { id: "homepage", label: "Homepage Stages", icon: Layout },
    { id: "content", label: "Pages & FAQs", icon: FileText },
    { id: "media", label: "Media & Photos", icon: ImageIcon },
    { id: "brand3d", label: "Theme, Logo & Effects", icon: Palette },
    { id: "contact", label: "Contact & WhatsApp", icon: Phone },
    { id: "leads", label: `Leads (${leads.length})`, icon: Users },
    { id: "revisions", label: "Revisions & Logs", icon: History },
  ] as const;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row" style={{ backgroundColor: "var(--bg)", color: "var(--text-primary)" }}>
      {/* Sidebar with Logo */}
      <aside
        className="lg:w-64 shrink-0 p-5 flex flex-col justify-between gap-6"
        style={{ backgroundColor: "var(--surface)", borderRight: "1px solid var(--border)" }}
      >
        <div className="space-y-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/");
            }}
            className="flex items-center gap-2.5"
          >
            <Logo
              size={32}
              color1={draft.brand.logoColors.c1}
              color2={draft.brand.logoColors.c2}
              color3={draft.brand.logoColors.c3}
              color4={draft.brand.logoColors.c4}
              color5={draft.brand.logoColors.c5}
              color6={draft.brand.logoColors.c6}
            />
            <div>
              <div className="font-bold text-sm">{draft.brand.shortName} CMS</div>
              <div className="text-[11px]" style={{ color: "var(--text-muted)" }}>Role: {role}</div>
            </div>
          </a>

          <nav aria-label="Admin navigation" className="space-y-1">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className="w-full touch-target flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium cursor-pointer text-left transition-colors"
                  style={{
                    backgroundColor: active ? "var(--accent)" : "transparent",
                    color: active ? "var(--accent-contrast)" : "var(--text-secondary)",
                  }}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
          <button
            type="button"
            onClick={() => onNavigate("/")}
            className="w-full touch-target flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
            style={{ border: "1px solid var(--border)", color: "var(--text-primary)" }}
          >
            <Eye className="w-4 h-4" />
            <span>View Live Site</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full touch-target flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
            style={{ color: "var(--error)" }}
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Editor Panel */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 space-y-8 overflow-y-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5" style={{ borderBottom: "1px solid var(--border)" }}>
          <div>
            <h1 className="type-h2">Website Content Management</h1>
            <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
              Edit copy, photos, 3D logo settings, WhatsApp details, and theme tokens. Font is locked to Helvetica.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              disabled={saving}
              onClick={() => saveContent(false)}
              className="touch-target px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
              style={{ border: "1px solid var(--border)", backgroundColor: "var(--surface-raised)", color: "var(--text-primary)" }}
            >
              Save Draft
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => saveContent(true)}
              className="touch-target inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }}
            >
              <Save className="w-4 h-4" />
              <span>{saving ? "Publishing..." : "Publish Live"}</span>
            </button>
          </div>
        </div>

        {toast && (
          <div role="status" className="p-3.5 rounded-xl text-sm font-bold flex items-center gap-2" style={{ backgroundColor: "color-mix(in srgb, var(--success) 14%, transparent)", color: "var(--success)" }}>
            <CheckCircle2 className="w-4 h-4" />
            <span>{toast}</span>
          </div>
        )}

        {/* TAB 1: HOMEPAGE 3 STAGES */}
        {tab === "homepage" && (
          <div className="space-y-6 max-w-4xl">
            <div className="rounded-2xl p-6 space-y-4" style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}>
              <div className="flex items-center justify-between">
                <h2 className="type-h3">Stage 1 — Hero Experience</h2>
                <label className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer">
                  <input type="checkbox" checked={draft.stage1.visible} onChange={(e) => setDraft({ ...draft, stage1: { ...draft.stage1, visible: e.target.checked } })} />
                  Visible
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Eyebrow Label</label>
                  <input type="text" value={draft.stage1.eyebrow} onChange={(e) => setDraft({ ...draft, stage1: { ...draft.stage1, eyebrow: e.target.value } })} className="w-full px-3 py-2.5 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }} />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Primary CTA Text</label>
                  <input type="text" value={draft.stage1.primaryCtaText} onChange={(e) => setDraft({ ...draft, stage1: { ...draft.stage1, primaryCtaText: e.target.value } })} className="w-full px-3 py-2.5 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Hero Headline</label>
                <input type="text" value={draft.stage1.headline} onChange={(e) => setDraft({ ...draft, stage1: { ...draft.stage1, headline: e.target.value } })} className="w-full px-3 py-2.5 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }} />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Subheadline</label>
                <textarea rows={2} value={draft.stage1.subheadline} onChange={(e) => setDraft({ ...draft, stage1: { ...draft.stage1, subheadline: e.target.value } })} className="w-full px-3 py-2.5 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }} />
              </div>
            </div>

            <div className="rounded-2xl p-6 space-y-4" style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}>
              <div className="flex items-center justify-between">
                <h2 className="type-h3">Stage 2 — Capabilities &amp; Workflow</h2>
                <label className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer">
                  <input type="checkbox" checked={draft.stage2.visible} onChange={(e) => setDraft({ ...draft, stage2: { ...draft.stage2, visible: e.target.checked } })} />
                  Visible
                </label>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Stage 2 Headline</label>
                <input type="text" value={draft.stage2.headline} onChange={(e) => setDraft({ ...draft, stage2: { ...draft.stage2, headline: e.target.value } })} className="w-full px-3 py-2.5 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }} />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Stage 2 Description</label>
                <textarea rows={2} value={draft.stage2.description} onChange={(e) => setDraft({ ...draft, stage2: { ...draft.stage2, description: e.target.value } })} className="w-full px-3 py-2.5 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }} />
              </div>
            </div>

            <div className="rounded-2xl p-6 space-y-4" style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}>
              <div className="flex items-center justify-between">
                <h2 className="type-h3">Stage 3 — Portfolio &amp; Conversion CTA</h2>
                <label className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer">
                  <input type="checkbox" checked={draft.stage3.visible} onChange={(e) => setDraft({ ...draft, stage3: { ...draft.stage3, visible: e.target.checked } })} />
                  Visible
                </label>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Closing CTA Headline</label>
                <input type="text" value={draft.stage3.ctaHeadline} onChange={(e) => setDraft({ ...draft, stage3: { ...draft.stage3, ctaHeadline: e.target.value } })} className="w-full px-3 py-2.5 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }} />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Closing CTA Button Text</label>
                <input type="text" value={draft.stage3.ctaButtonText} onChange={(e) => setDraft({ ...draft, stage3: { ...draft.stage3, ctaButtonText: e.target.value } })} className="w-full px-3 py-2.5 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }} />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PAGES, FAQs & SEO */}
        {tab === "content" && (
          <div className="space-y-6 max-w-4xl">
            <div className="rounded-2xl p-6 space-y-4" style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}>
              <h2 className="type-h3">SEO &amp; Metadata</h2>
              <div>
                <label className="block text-xs font-bold mb-1">SEO Site Title</label>
                <input type="text" value={draft.seo.siteTitle} onChange={(e) => setDraft({ ...draft, seo: { ...draft.seo, siteTitle: e.target.value } })} className="w-full px-3 py-2.5 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }} />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">SEO Meta Description</label>
                <textarea rows={2} value={draft.seo.siteDescription} onChange={(e) => setDraft({ ...draft, seo: { ...draft.seo, siteDescription: e.target.value } })} className="w-full px-3 py-2.5 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }} />
              </div>
            </div>

            <div className="rounded-2xl p-6 space-y-4" style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}>
              <div className="flex items-center justify-between">
                <h2 className="type-h3">FAQs ({draft.faqs.length})</h2>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      faqs: [...draft.faqs, { id: `q_${Date.now()}`, question: "New Question?", answer: "Direct concise answer." }],
                    })
                  }
                  className="px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer"
                  style={{ backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }}
                >
                  + Add FAQ
                </button>
              </div>
              {draft.faqs.map((faq, idx) => (
                <div key={faq.id} className="p-4 rounded-xl space-y-2" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}>
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => {
                      const next = [...draft.faqs];
                      next[idx] = { ...faq, question: e.target.value };
                      setDraft({ ...draft, faqs: next });
                    }}
                    className="w-full px-3 py-2 rounded-lg text-sm font-bold"
                    style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}
                  />
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) => {
                      const next = [...draft.faqs];
                      next[idx] = { ...faq, answer: e.target.value };
                      setDraft({ ...draft, faqs: next });
                    }}
                    className="w-full px-3 py-2 rounded-lg text-xs"
                    style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: MEDIA & STOCK PLACEHOLDER MANAGER */}
        {tab === "media" && (
          <div className="space-y-6 max-w-5xl">
            <div className="rounded-2xl p-6 space-y-4" style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}>
              <h2 className="type-h3 flex items-center gap-2"><Upload className="w-5 h-5" /> Upload Real Business Photo</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Target Section</label>
                  <select value={uploadSection} onChange={(e) => setUploadSection(e.target.value)} className="w-full px-3 py-2.5 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}>
                    <option>Homepage Stage 1</option>
                    <option>Homepage Stage 3</option>
                    <option>About Page</option>
                    <option>Project Gallery</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Required Alt Text *</label>
                  <input type="text" value={uploadAlt} onChange={(e) => setUploadAlt(e.target.value)} placeholder="Describe the photo accurately" className="w-full px-3 py-2.5 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }} />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Image File (PNG/JPG/WebP, max 4MB)</label>
                  <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleImageUpload} className="w-full text-xs py-2" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {draft.media.map((m) => (
                <div key={m.id} className="rounded-2xl overflow-hidden flex flex-col" style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}>
                  <div className="relative aspect-[16/9]">
                    <img src={m.url} alt={m.alt} className="w-full h-full object-cover" />
                    {m.isStockPlaceholder && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-bold bg-amber-600 text-white">
                        Replace with real photo
                      </span>
                    )}
                  </div>
                  <div className="p-4 space-y-1">
                    <p className="font-bold text-sm">{m.label}</p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>Alt: {m.alt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: THEME, LOGO ANIMATION & PREMIUM EFFECTS (ZERO WEBGL) */}
        {tab === "brand3d" && (
          <div className="space-y-6 max-w-4xl">
            <div className="rounded-2xl p-6 space-y-4" style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}>
              <h2 className="type-h3 flex items-center gap-2"><Box className="w-5 h-5" /> Front-Page SVG Logo Animation &amp; Effects (No WebGL)</h2>
              <label className="inline-flex items-center gap-2 text-sm font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.logoAnimation.enabled}
                  onChange={(e) => setDraft({ ...draft, logoAnimation: { ...draft.logoAnimation, enabled: e.target.checked } })}
                />
                Enable Front-Page SVG Logo Entrance Animation (shows static logo when disabled)
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-bold mb-1">Logo Entrance Preset</label>
                  <select
                    value={draft.logoAnimation.preset}
                    onChange={(e) => setDraft({ ...draft, logoAnimation: { ...draft.logoAnimation, preset: e.target.value as LogoAnimationPreset } })}
                    className="w-full px-3 py-2.5 rounded-xl text-sm"
                    style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
                  >
                    <option value="assemble">Assemble (4-Block Follow-Through)</option>
                    <option value="line-draw">Line Draw (SVG Stroke Reveal)</option>
                    <option value="mask-reveal">Mask Reveal (Architectural Wipe)</option>
                    <option value="letter-stagger">Block Stagger (Sequential Rise)</option>
                    <option value="sheen">Light Sheen (Single Brass Pass)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Motion Personality Intensity</label>
                  <select
                    value={draft.logoAnimation.intensity}
                    onChange={(e) => setDraft({ ...draft, logoAnimation: { ...draft.logoAnimation, intensity: e.target.value as MotionPersonality } })}
                    className="w-full px-3 py-2.5 rounded-xl text-sm"
                    style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
                  >
                    <option value="calm">Calm &amp; Refined (2–3% squash, 250–350ms)</option>
                    <option value="balanced">Balanced &amp; Confident (3–6% squash, 200–300ms)</option>
                    <option value="playful">Playful &amp; Energetic (6–12% squash, 150–250ms)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3" style={{ borderTop: "1px solid var(--border)" }}>
                <label className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.logoAnimation.effects.cardTilt}
                    onChange={(e) => setDraft({ ...draft, logoAnimation: { ...draft.logoAnimation, effects: { ...draft.logoAnimation.effects, cardTilt: e.target.checked } } })}
                  />
                  CSS 3D Perspective Tilt
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.logoAnimation.effects.scrollProgress}
                    onChange={(e) => setDraft({ ...draft, logoAnimation: { ...draft.logoAnimation, effects: { ...draft.logoAnimation.effects, scrollProgress: e.target.checked } } })}
                  />
                  Top Scroll Progress Bar
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.logoAnimation.effects.photoZoom}
                    onChange={(e) => setDraft({ ...draft, logoAnimation: { ...draft.logoAnimation, effects: { ...draft.logoAnimation.effects, photoZoom: e.target.checked } } })}
                  />
                  Hero Ken Burns Zoom
                </label>
              </div>
            </div>

            <div className="rounded-2xl p-6 space-y-4" style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}>
              <h2 className="type-h3">Brand Accent Color &amp; WCAG 2.2 AA Contrast Guard</h2>
              <div className="flex flex-wrap items-center gap-4">
                <input
                  type="color"
                  value={draft.brand.accentHex}
                  onChange={(e) => setDraft({ ...draft, brand: { ...draft.brand, accentHex: e.target.value } })}
                  aria-label="Choose brand accent color"
                  className="w-14 h-12 rounded-xl cursor-pointer"
                />
                <div className="text-sm">
                  <p className="font-bold">Selected Accent: {draft.brand.accentHex} · Contrast vs White: {accentContrastOnWhite}:1</p>
                  {accentPassesAA ? (
                    <p className="text-xs flex items-center gap-1" style={{ color: "var(--success)" }}>
                      <CheckCircle2 className="w-3.5 h-3.5" /> Passes WCAG 2.2 AA (≥ 4.5:1)
                    </p>
                  ) : (
                    <p className="text-xs flex items-center gap-1" style={{ color: "var(--error)" }}>
                      <AlertTriangle className="w-3.5 h-3.5" /> Warning: Contrast below 4.5:1 — choose a darker accent for readable white button text.
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3" style={{ borderTop: "1px solid var(--border)" }}>
                <button
                  type="button"
                  onClick={handleRegenerateFavicons}
                  className="touch-target inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
                  style={{ border: "1px solid var(--border)", backgroundColor: "var(--bg)" }}
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Regenerate Full Favicon Set (ICO, SVG, PNGs)</span>
                </button>
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>Typography: Fixed to Helvetica family</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: CONTACT & WHATSAPP */}
        {tab === "contact" && (
          <div className="rounded-2xl p-6 space-y-4 max-w-4xl" style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}>
            <h2 className="type-h3">WhatsApp &amp; Contact Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold mb-1">WhatsApp Number (international digits only, no +)</label>
                <input type="text" value={draft.contact.whatsappNumber} onChange={(e) => setDraft({ ...draft, contact: { ...draft.contact, whatsappNumber: e.target.value } })} className="w-full px-3 py-2.5 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }} />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Display Phone Number</label>
                <input type="text" value={draft.contact.phoneDisplay} onChange={(e) => setDraft({ ...draft, contact: { ...draft.contact, phoneDisplay: e.target.value } })} className="w-full px-3 py-2.5 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }} />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Email Address</label>
                <input type="email" value={draft.contact.email} onChange={(e) => setDraft({ ...draft, contact: { ...draft.contact, email: e.target.value } })} className="w-full px-3 py-2.5 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }} />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Support Hours</label>
                <input type="text" value={draft.contact.supportHours} onChange={(e) => setDraft({ ...draft, contact: { ...draft.contact, supportHours: e.target.value } })} className="w-full px-3 py-2.5 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }} />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Predefined WhatsApp Message</label>
              <input type="text" value={draft.contact.whatsappMessage} onChange={(e) => setDraft({ ...draft, contact: { ...draft.contact, whatsappMessage: e.target.value } })} className="w-full px-3 py-2.5 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Office Address</label>
              <input type="text" value={draft.contact.address} onChange={(e) => setDraft({ ...draft, contact: { ...draft.contact, address: e.target.value } })} className="w-full px-3 py-2.5 rounded-xl text-sm" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }} />
            </div>
          </div>
        )}

        {/* TAB 6: LEADS & CSV EXPORT */}
        {tab === "leads" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="type-h3">Form Submissions ({leads.length})</h2>
              <button
                type="button"
                onClick={handleExportLeadsCsv}
                className="touch-target inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
                style={{ backgroundColor: "var(--accent)", color: "var(--accent-contrast)" }}
              >
                <Download className="w-4 h-4" />
                <span>Export CSV</span>
              </button>
            </div>
            {leads.length === 0 ? (
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>No inquiries submitted yet.</p>
            ) : (
              <div className="space-y-3">
                {leads.map((l) => (
                  <div key={l.id} className="p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3" style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}>
                    <div className="space-y-1">
                      <p className="font-bold text-sm">{l.name} · <span style={{ color: "var(--accent)" }}>{l.interest}</span></p>
                      <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{l.phone} {l.email ? `· ${l.email}` : ""}</p>
                      {l.message && <p className="text-xs" style={{ color: "var(--text-muted)" }}>{l.message}</p>}
                    </div>
                    <div className="text-xs text-right" style={{ color: "var(--text-muted)" }}>
                      <div>{l.sourcePage}</div>
                      <div>{new Date(l.createdAt).toLocaleString()}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 7: REVISIONS & ACTIVITY LOG */}
        {tab === "revisions" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl p-6 space-y-4" style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}>
              <h2 className="type-h3">Revision History</h2>
              {revisions.length === 0 ? (
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>Publish a change to create the first revision snapshot.</p>
              ) : (
                revisions.map((r) => (
                  <div key={r.id} className="p-3.5 rounded-xl flex items-center justify-between gap-3" style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}>
                    <div className="text-xs">
                      <p className="font-bold">{r.note}</p>
                      <p style={{ color: "var(--text-muted)" }}>{r.author} · {new Date(r.timestamp).toLocaleString()}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRestoreRevision(r.id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer"
                      style={{ border: "1px solid var(--border)" }}
                    >
                      Restore
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="rounded-2xl p-6 space-y-4" style={{ backgroundColor: "var(--surface-raised)", border: "1px solid var(--border)" }}>
              <h2 className="type-h3">Activity Log</h2>
              {activity.length === 0 ? (
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>No recent admin activity.</p>
              ) : (
                activity.slice(0, 15).map((a) => (
                  <div key={a.id} className="text-xs pb-2.5" style={{ borderBottom: "1px solid var(--border)" }}>
                    <p className="font-medium">{a.action}</p>
                    <p style={{ color: "var(--text-muted)" }}>{a.user} · {new Date(a.timestamp).toLocaleString()}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
