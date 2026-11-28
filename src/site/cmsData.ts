export type LogoAnimationPreset = "assemble" | "line-draw" | "mask-reveal" | "letter-stagger" | "sheen";
export type MotionPersonality = "calm" | "balanced" | "playful";

export interface MediaAsset {
  id: string;
  label: string;
  section: string;
  url: string;
  alt: string;
  aspectRatio: string;
  isStockPlaceholder: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  tag: string;
  summary: string;
  details: string;
  photoUrl: string;
  photoAlt: string;
  isStockPlaceholder: boolean;
  size: "large" | "wide" | "standard";
}

export interface ProjectShowcaseItem {
  id: string;
  name: string;
  developerName: string;
  location: string;
  city: string;
  status: string;
  totalArea: string;
  projectType: "Commercial" | "Residential";
  summary: string;
  photoUrl: string;
  photoAlt: string;
  isStockPlaceholder: boolean;
  isReferenceDemo: boolean;
}

export interface InsightPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
  photoUrl: string;
  photoAlt: string;
  isStockPlaceholder: boolean;
}

export interface FAQEntry {
  id: string;
  question: string;
  answer: string;
}

export interface LeadSubmission {
  id: string;
  name: string;
  phone: string;
  email: string;
  interest: string;
  message: string;
  sourcePage: string;
  createdAt: string;
  status: "New" | "Contacted" | "Qualified";
}

export interface SiteContent {
  brand: {
    companyName: string;
    shortName: string;
    tagline: string;
    accentHex: string;
    defaultTheme: "system" | "light" | "dark";
    logoColors: {
      c1: string;
      c2: string;
      c3: string;
      c4: string;
      c5: string;
      c6: string;
    };
    customLogoMarkDataUrl?: string;
  };
  logoAnimation: {
    enabled: boolean;
    preset: LogoAnimationPreset;
    intensity: MotionPersonality;
    effects: {
      cardTilt: boolean;
      scrollProgress: boolean;
      photoZoom: boolean;
    };
  };
  contact: {
    whatsappNumber: string; // International digits only, e.g. 923228654411
    whatsappMessage: string;
    phoneDisplay: string;
    email: string;
    address: string;
    supportHours: string;
    registrationNumber: string;
    bankTitle: string;
    bankAccount: string;
    bankIban: string;
    jazzcashMobile: string;
    socials: {
      linkedin: string;
      facebook: string;
      instagram: string;
      youtube: string;
    };
  };
  seo: {
    siteTitle: string;
    siteDescription: string;
    keywords: string;
    ogImage: string;
  };
  stage1: {
    visible: boolean;
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCtaText: string;
    primaryCtaHref: string;
    secondaryCtaText: string;
    secondaryCtaHref: string;
    trustNote: string;
    heroPhotoUrl: string;
    heroPhotoAlt: string;
    heroIsStockPlaceholder: boolean;
  };
  stage2: {
    visible: boolean;
    eyebrow: string;
    headline: string;
    description: string;
    workflowTitle: string;
    workflowSteps: { number: string; title: string; detail: string }[];
  };
  stage3: {
    visible: boolean;
    eyebrow: string;
    headline: string;
    description: string;
    ctaHeadline: string;
    ctaDescription: string;
    ctaButtonText: string;
    closingPhotoUrl: string;
    closingPhotoAlt: string;
    closingIsStockPlaceholder: boolean;
  };
  about: {
    headline: string;
    summary: string;
    mission: string;
    founderName: string;
    founderRole: string;
    founderBio: string;
    heroPhotoUrl: string;
    heroPhotoAlt: string;
    officePhotoUrl: string;
    officePhotoAlt: string;
  };
  services: ServiceItem[];
  projects: ProjectShowcaseItem[];
  insights: InsightPost[];
  faqs: FAQEntry[];
  media: MediaAsset[];
}

export const defaultSiteContent: SiteContent = {
  brand: {
    companyName: "TameerOS™ AI Pro",
    shortName: "TameerOS",
    tagline: "Plan Better, Build Smarter, Profit More",
    accentHex: "#8C5A14",
    defaultTheme: "system",
    logoColors: {
      c1: "#f4b251",
      c2: "#cb8118",
      c3: "#e26c54",
      c4: "#b13720",
      c5: "#6783a4",
      c6: "#435973",
    },
  },
  logoAnimation: {
    enabled: true,
    preset: "assemble",
    intensity: "calm",
    effects: {
      cardTilt: true,
      scrollProgress: true,
      photoZoom: true,
    },
  },
  contact: {
    whatsappNumber: "923228654411",
    whatsappMessage: "Assalam-o-Alaikum, I would like to schedule a TameerOS™ AI Pro demo",
    phoneDisplay: "+92 322 8654411",
    email: "dilnawaz@tameeros.pk",
    address: "[PLACEHOLDER: Head Office Address, Main Boulevard Gulberg, Lahore, Pakistan]",
    supportHours: "[PLACEHOLDER: Monday – Saturday, 9:00 AM – 6:00 PM PKT]",
    registrationNumber: "[PLACEHOLDER: SECP / NTN Corporate Registration Number]",
    bankTitle: "DIL NAWAZ",
    bankAccount: "57875001793118",
    bankIban: "PK42ALFH5787005001793118",
    jazzcashMobile: "+92 322 8654411",
    socials: {
      linkedin: "[PLACEHOLDER: https://linkedin.com/company/tameeros]",
      facebook: "[PLACEHOLDER: https://facebook.com/tameeros]",
      instagram: "[PLACEHOLDER: https://instagram.com/tameeros]",
      youtube: "[PLACEHOLDER: https://youtube.com/@tameeros]",
    },
  },
  seo: {
    siteTitle: "TameerOS™ AI Pro — Smart Construction Intelligence & Profit First Platform",
    siteDescription:
      "Transform construction finances into disciplined profit. Automated Profit First revenue allocation, Pakistan BOQ material rates, AI CFO leak scanning, and FBR/PRA tax compliance.",
    keywords:
      "TameerOS, construction intelligence Pakistan, Profit First real estate, BOQ calculator Pakistan, FBR PRA developer tax, construction ERP Lahore Islamabad Karachi",
    ogImage: "/og-image.svg",
  },
  stage1: {
    visible: true,
    eyebrow: "SMART CONSTRUCTION INTELLIGENCE · PAKISTAN",
    headline: "Turn Construction Revenue Into Locked Developer Profit.",
    subheadline:
      "TameerOS™ AI Pro unifies automated Profit First allocation, live Pakistan BOQ material intelligence, AI CFO leak detection, and FBR/PRA compliance in one disciplined operating system.",
    primaryCtaText: "Book a Live Demo",
    primaryCtaHref: "/contact",
    secondaryCtaText: "Launch Platform Workspace",
    secondaryCtaHref: "/app",
    trustNote: "Built for Commercial & Residential Real Estate Developers across Lahore, Islamabad, Karachi & Faisalabad",
    heroPhotoUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=82",
    heroPhotoAlt: "Contemporary glass and concrete commercial high-rise architecture representing modern real estate development",
    heroIsStockPlaceholder: true,
  },
  stage2: {
    visible: true,
    eyebrow: "THE OPERATING SYSTEM FOR DEVELOPERS",
    headline: "Six Integrated Modules. Zero Margin Leakage.",
    description:
      "Instead of spending first on site contracts and hoping profit remains at possession, TameerOS enforces structural financial discipline from every single booking and installment.",
    workflowTitle: "The Profit First Discipline",
    workflowSteps: [
      {
        number: "01",
        title: "Revenue Captured",
        detail: "Every shop, office, apartment, or plot booking and monthly installment enters a unified project ledger in PKR.",
      },
      {
        number: "02",
        title: "Automatic Allocation",
        detail: "Funds split instantaneously across 6 locked heads: Tax (15%), Marketing (10%), Agents (10%), Profit Lock (10%), Labor (20%), Materials (35%).",
      },
      {
        number: "03",
        title: "AI Leak Control",
        detail: "The AI CFO audits duplicate formwork rentals, overrun ad campaigns, and unallocated site receipts before cash runway shrinks.",
      },
      {
        number: "04",
        title: "Protected Equity",
        detail: "Developer profit reserves, FBR/PRA withholding taxes, and investor dividends remain protected from operational overruns.",
      },
    ],
  },
  stage3: {
    visible: true,
    eyebrow: "REFERENCE PORTFOLIOS & DIRECT CONSULTATION",
    headline: "Built for Complex Multi-Floor & Master-Planned Developments.",
    description:
      "Explore reference commercial and residential structures configured inside TameerOS, review direct answers to common developer questions, or request a tailored walkthrough for your next project.",
    ctaHeadline: "Ready to Lock Your Next Project's Margin From Day One?",
    ctaDescription:
      "Speak directly with the TameerOS team to configure your project inventory, BOQ rates, and Profit First corporate ledger heads.",
    ctaButtonText: "Schedule Your Walkthrough",
    closingPhotoUrl:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=82",
    closingPhotoAlt: "Structural steel and crane construction site at dusk illustrating disciplined project execution",
    closingIsStockPlaceholder: true,
  },
  about: {
    headline: "Engineering Financial Clarity for Pakistan's Built Environment.",
    summary:
      "TameerOS™ AI Pro was conceived to solve the single greatest vulnerability in real estate development: profitable projects running out of cash because revenue is pooled without discipline.",
    mission:
      "Our mission is to equip developers, civil contractors, and real estate syndicates with Swiss-grade financial clarity—combining automated Profit First ledger splits, local BOQ rate tracking, and provincial tax compliance in one accessible platform.",
    founderName: "Mian Dil Nawaz",
    founderRole: "Founder, TameerOS Enterprise Group",
    founderBio:
      "Focused on modernizing Pakistan's real estate and construction sector through disciplined financial architecture, transparent investor reporting, and practical AI tooling. [PLACEHOLDER: Extended founder biography and verified credentials]",
    heroPhotoUrl:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=82",
    heroPhotoAlt: "Architectural blueprints, structural plans, and engineering desk for real estate development",
    officePhotoUrl:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=82",
    officePhotoAlt: "Modern architectural studio workspace — stock placeholder to be replaced with TameerOS office photo",
  },
  services: [
    {
      id: "srv-profit",
      title: "Auto Profit First Allocator",
      tag: "Core Financial Engine",
      summary: "Automatically split every booking and installment across 6 locked corporate ledger accounts.",
      details:
        "Configure custom percentages for Tax & FBR Levies (15%), Marketing & Growth (10%), Agents & Commissions (10%), Equity Profit Lock (10%), Wages & Site Labor (20%), and Materials & Land Recovery (35%). Locked reserves prevent accidental spending.",
      photoUrl:
        "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Geometric glass commercial tower facade symbolizing structured capital allocation",
      isStockPlaceholder: true,
      size: "large",
    },
    {
      id: "srv-aicfo",
      title: "AI CFO & Leak Scanner",
      tag: "Gemini Intelligence",
      summary: "Continuous PKR financial auditing that spots duplicate rentals, ad overspend, and tax deficits.",
      details:
        "Powered by server-side Gemini AI with real-time awareness of your revenue, account balances, and runway. Flags operational leaks—such as overlapping scaffolding leases or low-ROI broker campaigns—with actionable recovery steps.",
      photoUrl:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Financial analytics and executive forecasting workspace for AI CFO monitoring",
      isStockPlaceholder: true,
      size: "standard",
    },
    {
      id: "srv-boq",
      title: "BOQ & Pakistan Material Rates",
      tag: "Cost Intelligence",
      summary: "Track Grade-60 steel rebars, OPC cement, Margalla crush, clay bricks, and skilled site labor.",
      details:
        "Maintain live local benchmarks in PKR across structural steel, cement bags, coarse sand, aggregates, masonry bricks, structural masons, steel fixers, and project supervisors so BOQ estimates stay grounded in current market reality.",
      photoUrl:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Active steel reinforcement and concrete construction engineering site",
      isStockPlaceholder: true,
      size: "standard",
    },
    {
      id: "srv-tax",
      title: "FBR & Provincial Tax Center",
      tag: "Regulatory Compliance",
      summary: "Dedicated compliance tracking across FBR, PRA, SRB, KPRA, BRA, and ICT authorities.",
      details:
        "Manage Filer and Non-Filer withholding rates (236C, 236K, CGT, Construction & Developer Service Taxes) across Punjab, Sindh, KPK, Balochistan, and Islamabad with audit logs and filing alerts.",
      photoUrl:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Structured financial compliance documentation and tax governance review",
      isStockPlaceholder: true,
      size: "wide",
    },
    {
      id: "srv-inventory",
      title: "Project & Unit Inventory Suite",
      tag: "Sales & Stock Control",
      summary: "Manage multi-floor commercial shops, offices, apartments, and residential plots with live availability.",
      details:
        "Track unit dimensions (Sq.Ft / Marla), facing attributes (Corner, Main Boulevard, Park Facing), booking deposits, 36-month installment plans, and instant status updates from Available to Reserved or Sold.",
      photoUrl:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Contemporary residential architectural development with landscaped frontage",
      isStockPlaceholder: true,
      size: "standard",
    },
    {
      id: "srv-investors",
      title: "Investor Syndicates, CRM & Payroll",
      tag: "Growth & Governance",
      summary: "Unify lead pipelines, pro-rata investor dividend ledgers, and AI workforce optimization.",
      details:
        "Capture buyer and investor leads from Facebook, TikTok, Google, and referrals; record syndicate equity shares and milestone payouts; and identify repetitive administrative tasks for automation.",
      photoUrl:
        "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Executive real estate partners reviewing project milestone distributions",
      isStockPlaceholder: true,
      size: "standard",
    },
  ],
  projects: [
    {
      id: "proj_1",
      name: "Gulberg Heights Premium Sector",
      developerName: "Dil Nawaz Builders",
      location: "Main Boulevard Gulberg",
      city: "Lahore",
      status: "Launched",
      totalArea: "10 Kanal · 12 Floors",
      projectType: "Commercial",
      summary: "Reference mixed-use commercial tower configured in TameerOS with 45 shops, 24 offices, and 40 apartments.",
      photoUrl:
        "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "High-rise commercial facade — stock placeholder representing Gulberg Heights reference layout",
      isStockPlaceholder: true,
      isReferenceDemo: true,
    },
    {
      id: "proj_2",
      name: "Margalla Vista Enclaves",
      developerName: "Margalla Developers Group",
      location: "Sector D-12, Margalla Road",
      city: "Islamabad",
      status: "Under Construction",
      totalArea: "160 Kanal",
      projectType: "Residential",
      summary: "Reference residential master-planned enclave featuring 5 Marla and 10 Marla possession-ready plot inventories.",
      photoUrl:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Modern residential enclave architecture — stock placeholder representing Margalla Vista reference layout",
      isStockPlaceholder: true,
      isReferenceDemo: true,
    },
    {
      id: "proj_3",
      name: "Oceanfront Signature Tower",
      developerName: "Oceanfront Associates & Co.",
      location: "DHA Phase 8 Marina",
      city: "Karachi",
      status: "Planning",
      totalArea: "5 Kanal · 25 Floors",
      projectType: "Commercial",
      summary: "Reference 25-story waterfront commercial & residential tower modeling 12 shops, 80 offices, and 50 apartments.",
      photoUrl:
        "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Waterfront high-rise skyline — stock placeholder representing Oceanfront Signature Tower reference layout",
      isStockPlaceholder: true,
      isReferenceDemo: true,
    },
    {
      id: "proj_4",
      name: "Chenab Clocktower Landmark Valley",
      developerName: "Chenab Builders & Holdings",
      location: "Sargodha Road Interchange",
      city: "Faisalabad",
      status: "Launched",
      totalArea: "24 Kanal · 8 Floors",
      projectType: "Commercial",
      summary: "Reference commercial arcade configured with 60 retail shops, 30 corporate offices, and 20 residential apartments.",
      photoUrl:
        "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Contemporary architectural concrete commercial arcade — stock placeholder representing Chenab Landmark reference layout",
      isStockPlaceholder: true,
      isReferenceDemo: true,
    },
  ],
  insights: [
    {
      id: "p1",
      slug: "real-estate-tokenization-scaling-punjab",
      title: "Why Real Estate Tokenization & Automated Profit Allocation Are Scaling in Punjab",
      excerpt: "Mian Dil Nawaz explores how transparent digital ledgers and fractionalized commercial models protect developer cash flow.",
      content:
        "Real estate development in Pakistan has historically relied on manual spreadsheets and pooled bank accounts—making it easy for construction material inflation or delayed installments to erase developer margins. By combining structured unit inventories with automated Profit First allocation, developers lock away tax liabilities and net equity the moment a booking clears. Tokenized and syndicate-backed commercial layouts further allow verified investors to track pro-rata distributions with full transparency.",
      date: "2026-06-18",
      author: "Mian Dil Nawaz",
      category: "Proptech & Finance",
      readTime: "4 min read",
      photoUrl:
        "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Executive real estate financial strategy discussion — stock placeholder",
      isStockPlaceholder: true,
    },
    {
      id: "p2",
      slug: "profit-first-framework-pakistan-construction",
      title: "Applying the Profit First Formula to Multi-Floor Construction Projects",
      excerpt: "How splitting every installment into 6 dedicated corporate heads prevents mid-project liquidity crunches.",
      content:
        "Traditional accounting calculates Profit = Revenue - Expenses. In high-inflation construction markets, expenses expand to consume every available rupee. TameerOS reverses the formula to Revenue - Profit - Tax = Operating Budget. When 15% is automatically ring-fenced for FBR/PRA levies and 10% is locked into Capital Equity on every sale, contractors immediately know the exact ceiling available for steel, cement, and site labor.",
      date: "2026-06-21",
      author: "TameerOS Research Desk",
      category: "Financial Discipline",
      readTime: "5 min read",
      photoUrl:
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Architectural elevation drawings and construction budget planning — stock placeholder",
      isStockPlaceholder: true,
    },
  ],
  faqs: [
    {
      id: "q1",
      question: "How does the Auto Profit Allocator work with property sales?",
      answer:
        "When any commercial shop, office, apartment, or residential plot is marked as sold or receives an installment, TameerOS automatically splits the total value across your active corporate ledger heads—defaulting to Tax 15%, Marketing 10%, Agents 10%, Profit Lock 10%, Site Labor 20%, and Materials 35%.",
    },
    {
      id: "q2",
      question: "Does TameerOS support Pakistan FBR and provincial tax authorities?",
      answer:
        "Yes, TameerOS includes a dedicated Tax Compliance Center covering FBR, PRA (Punjab), SRB (Sindh), KPRA (KPK), BRA (Balochistan), and ICT rules for both Filer and Non-Filer categories.",
    },
    {
      id: "q3",
      question: "Can we customize BOQ material and labor rates for our city?",
      answer:
        "Yes, administrators can update live PKR unit rates for Grade-60 steel rebars, OPC cement, coarse sand, Margalla crush, kiln bricks, and skilled labor directly inside the platform so project estimates reflect current local supplier pricing.",
    },
    {
      id: "q4",
      question: "How does the AI CFO Leak Scanner protect construction margins?",
      answer:
        "The AI CFO reviews your active expenses, account balances, and payroll commitments to surface operational leaks—such as overlapping formwork rentals, low-ROI broker ad campaigns, or unallocated site cash receipts—along with clear corrective actions.",
    },
    {
      id: "q5",
      question: "Can we manage both commercial high-rises and residential plot schemes?",
      answer:
        "Yes, TameerOS supports multi-floor commercial towers (shops, offices, apartments measured in Sq.Ft) as well as residential master-planned societies (plots measured in Marla or Kanal) within the same portfolio.",
    },
  ],
  media: [
    {
      id: "med-hero",
      label: "Homepage Stage 1 — Hero Architecture",
      section: "Homepage Stage 1",
      url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=82",
      alt: "Contemporary glass and concrete commercial high-rise architecture",
      aspectRatio: "16:9",
      isStockPlaceholder: true,
    },
    {
      id: "med-closing",
      label: "Homepage Stage 3 — Closing Construction Site",
      section: "Homepage Stage 3",
      url: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=82",
      alt: "Structural steel and crane construction site at dusk",
      aspectRatio: "16:9",
      isStockPlaceholder: true,
    },
    {
      id: "med-about",
      label: "About Page — Blueprint & Planning",
      section: "About Page",
      url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=82",
      alt: "Architectural blueprints and engineering desk",
      aspectRatio: "3:2",
      isStockPlaceholder: true,
    },
    {
      id: "med-office",
      label: "About / Contact — Office Interior",
      section: "About & Contact",
      url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=82",
      alt: "Modern architectural studio workspace",
      aspectRatio: "4:3",
      isStockPlaceholder: true,
    },
  ],
};

// WCAG 2.2 Contrast Ratio Calculator for Admin Theme Picker
export function hexToLuminance(hex: string): number {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return 0;
  const rgb = [0, 2, 4].map((i) => {
    const v = parseInt(clean.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

export function getContrastRatio(hex1: string, hex2: string): number {
  const l1 = hexToLuminance(hex1);
  const l2 = hexToLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}
