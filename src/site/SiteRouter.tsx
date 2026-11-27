import React, { Suspense, lazy, useEffect, useState } from "react";
import SiteLayout from "./SiteLayout";
import HomePage from "./HomePage";
import {
  AboutPage,
  ServicesPage,
  ProjectsPage,
  InsightsPage,
  FAQsPage,
  ContactPage,
  LegalPage,
  NotFoundPage,
} from "./InnerPages";
import AdminCMS from "./AdminCMS";
import { defaultSiteContent, type SiteContent } from "./cmsData";
import { ArrowLeft } from "lucide-react";

const TameerOSWorkspace = lazy(() => import("../App"));

const ROUTE_META: Record<string, { title: string; desc: string }> = {
  "/": {
    title: "TameerOS™ AI Pro — Smart Construction Intelligence & Profit First Platform",
    desc: "Automated Profit First allocation, Pakistan BOQ material intelligence, AI CFO leak scanning, and FBR/PRA tax compliance.",
  },
  "/about": {
    title: "About TameerOS™ AI Pro — Construction Financial Architecture",
    desc: "Learn about TameerOS Enterprise Group, our Profit First mission for Pakistan real estate developers, and leadership.",
  },
  "/services": {
    title: "Capabilities & Modules — TameerOS™ AI Pro",
    desc: "Explore all six integrated modules: Auto Profit First Allocator, AI CFO, BOQ Material Rates, FBR/PRA Tax Center, Inventory, and Investors.",
  },
  "/projects": {
    title: "Reference Developments — TameerOS™ AI Pro",
    desc: "Inspect commercial towers and residential plot schemes structured inside TameerOS across Lahore, Islamabad, Karachi, and Faisalabad.",
  },
  "/insights": {
    title: "Insights & Proptech Briefings — TameerOS™ AI Pro",
    desc: "Field notes on Profit First developer finance, real estate tokenization, and construction cost control in Pakistan.",
  },
  "/faqs": {
    title: "Frequently Asked Questions — TameerOS™ AI Pro",
    desc: "Direct answers on automated Profit First splits, FBR/PRA tax compliance, BOQ rates, and AI CFO leak scanning.",
  },
  "/contact": {
    title: "Contact & Book a Live Demo — TameerOS™ AI Pro",
    desc: "Schedule a live TameerOS walkthrough or connect directly with our advisory desk via WhatsApp.",
  },
  "/privacy": {
    title: "Privacy Policy — TameerOS™ AI Pro",
    desc: "How TameerOS™ AI Pro protects client inquiries and corporate financial data.",
  },
  "/terms": {
    title: "Terms & Conditions — TameerOS™ AI Pro",
    desc: "Terms of service and regulatory advisory notices for TameerOS™ AI Pro.",
  },
  "/admin": {
    title: "Admin CMS — TameerOS™ AI Pro",
    desc: "Protected content management console.",
  },
  "/app": {
    title: "TameerOS™ AI Pro — Interactive SaaS Workspace",
    desc: "Launch the full interactive TameerOS real estate and construction financial platform.",
  },
};

export default function SiteRouter() {
  const [path, setPath] = useState<string>(() => window.location.pathname || "/");
  const [content, setContent] = useState<SiteContent>(defaultSiteContent);

  // Fetch published CMS content from backend
  useEffect(() => {
    fetch("/api/content")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.brand && data?.stage1) {
          setContent(data);
        }
      })
      .catch(() => {});
  }, []);

  // Browser back/forward navigation sync
  useEffect(() => {
    const onPop = () => {
      setPath(window.location.pathname || "/");
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Sync brand accent token & page SEO / JSON-LD metadata
  useEffect(() => {
    document.documentElement.style.setProperty("--accent-hex", content.brand.accentHex);

    const meta = ROUTE_META[path] || {
      title: `Page Not Found — ${content.brand.companyName}`,
      desc: content.seo.siteDescription,
    };
    document.title = path === "/" ? content.seo.siteTitle : meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", path === "/" ? content.seo.siteDescription : meta.desc);

    const canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) canonEl.setAttribute("href", `${window.location.origin}${path}`);

    // Dynamic FAQPage JSON-LD on / and /faqs
    const existingFaqLd = document.getElementById("faq-jsonld");
    if (path === "/" || path === "/faqs") {
      const ld = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: content.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      };
      const el = existingFaqLd || document.createElement("script");
      el.id = "faq-jsonld";
      el.setAttribute("type", "application/ld+json");
      el.textContent = JSON.stringify(ld);
      if (!existingFaqLd) document.head.appendChild(el);
    } else if (existingFaqLd) {
      existingFaqLd.remove();
    }
  }, [path, content]);

  const navigate = (nextPath: string) => {
    if (nextPath === path) return;
    const apply = () => {
      window.history.pushState({}, "", nextPath);
      setPath(nextPath);
      window.scrollTo({ top: 0 });
    };
    // Progressive View Transitions API
    if (typeof (document as any).startViewTransition === "function") {
      (document as any).startViewTransition(apply);
    } else {
      apply();
    }
  };

  const handleSubmitLead = async (lead: {
    name: string;
    phone: string;
    email: string;
    interest: string;
    message: string;
    sourcePage: string;
  }) => {
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      return res.ok;
    } catch {
      return false;
    }
  };

  if (path === "/admin") {
    return (
      <AdminCMS
        content={content}
        onContentPublished={(next) => setContent(next)}
        onNavigate={navigate}
      />
    );
  }

  if (path === "/app") {
    return (
      <div className="min-h-screen flex flex-col">
        <div
          className="px-4 py-2 flex items-center justify-between text-xs"
          style={{ backgroundColor: "#0E1218", color: "#F2EFE9", borderBottom: "1px solid rgba(255,255,255,0.1)" }}
        >
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-1.5 font-bold hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to {content.brand.companyName} Website</span>
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin")}
            className="opacity-80 hover:opacity-100 underline cursor-pointer"
          >
            Open Admin CMS
          </button>
        </div>
        <Suspense
          fallback={
            <div className="flex-1 flex items-center justify-center p-12 text-sm" style={{ color: "var(--text-muted)" }}>
              Loading TameerOS™ AI Pro Workspace...
            </div>
          }
        >
          <TameerOSWorkspace />
        </Suspense>
      </div>
    );
  }

  let pageNode: React.ReactNode;
  switch (path) {
    case "/":
      pageNode = <HomePage content={content} onNavigate={navigate} onSubmitLead={handleSubmitLead} />;
      break;
    case "/about":
      pageNode = <AboutPage content={content} onNavigate={navigate} />;
      break;
    case "/services":
      pageNode = <ServicesPage content={content} onNavigate={navigate} />;
      break;
    case "/projects":
      pageNode = <ProjectsPage content={content} onNavigate={navigate} />;
      break;
    case "/insights":
      pageNode = <InsightsPage content={content} onNavigate={navigate} />;
      break;
    case "/faqs":
      pageNode = <FAQsPage content={content} onNavigate={navigate} />;
      break;
    case "/contact":
      pageNode = <ContactPage content={content} onNavigate={navigate} onSubmitLead={handleSubmitLead} />;
      break;
    case "/privacy":
      pageNode = <LegalPage type="privacy" content={content} onNavigate={navigate} />;
      break;
    case "/terms":
      pageNode = <LegalPage type="terms" content={content} onNavigate={navigate} />;
      break;
    default:
      pageNode = <NotFoundPage onNavigate={navigate} />;
      break;
  }

  return (
    <SiteLayout content={content} currentPath={path} onNavigate={navigate}>
      {pageNode}
    </SiteLayout>
  );
}
