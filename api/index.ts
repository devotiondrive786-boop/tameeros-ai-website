import express from "express";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { GoogleGenAI } from "@google/genai";

const defaultSiteContent: any = {
  "brand": {
    "companyName": "TameerOS™ AI Pro",
    "shortName": "TameerOS",
    "tagline": "Plan Better, Build Smarter, Profit More",
    "accentHex": "#8C5A14",
    "defaultTheme": "system",
    "logoColors": {
      "c1": "#f4b251",
      "c2": "#cb8118",
      "c3": "#e26c54",
      "c4": "#b13720",
      "c5": "#6783a4",
      "c6": "#435973"
    }
  },
  "logoAnimation": {
    "enabled": true,
    "preset": "assemble",
    "intensity": "calm",
    "effects": {
      "cardTilt": true,
      "scrollProgress": true,
      "photoZoom": true
    }
  },
  "contact": {
    "whatsappNumber": "923228654411",
    "whatsappMessage": "Assalam-o-Alaikum, I would like to schedule a TameerOS™ AI Pro demo",
    "phoneDisplay": "+92 322 8654411",
    "email": "dilnawaz@tameeros.pk",
    "address": "[PLACEHOLDER: Head Office Address, Main Boulevard Gulberg, Lahore, Pakistan]",
    "supportHours": "[PLACEHOLDER: Monday – Saturday, 9:00 AM – 6:00 PM PKT]",
    "registrationNumber": "[PLACEHOLDER: SECP / NTN Corporate Registration Number]",
    "bankTitle": "DIL NAWAZ",
    "bankAccount": "57875001793118",
    "bankIban": "PK42ALFH5787005001793118",
    "jazzcashMobile": "+92 322 8654411",
    "socials": {
      "linkedin": "[PLACEHOLDER: https://linkedin.com/company/tameeros]",
      "facebook": "[PLACEHOLDER: https://facebook.com/tameeros]",
      "instagram": "[PLACEHOLDER: https://instagram.com/tameeros]",
      "youtube": "[PLACEHOLDER: https://youtube.com/@tameeros]"
    }
  },
  "seo": {
    "siteTitle": "TameerOS™ AI Pro — Smart Construction Intelligence & Profit First Platform",
    "siteDescription": "Transform construction finances into disciplined profit. Automated Profit First revenue allocation, Pakistan BOQ material rates, AI CFO leak scanning, and FBR/PRA tax compliance.",
    "keywords": "TameerOS, construction intelligence Pakistan, Profit First real estate, BOQ calculator Pakistan, FBR PRA developer tax, construction ERP Lahore Islamabad Karachi",
    "ogImage": "/og-image.svg"
  },
  "stage1": {
    "visible": true,
    "eyebrow": "SMART CONSTRUCTION INTELLIGENCE · PAKISTAN",
    "headline": "Turn Construction Revenue Into Locked Developer Profit.",
    "subheadline": "TameerOS™ AI Pro unifies automated Profit First allocation, live Pakistan BOQ material intelligence, AI CFO leak detection, and FBR/PRA compliance in one disciplined operating system.",
    "primaryCtaText": "Book a Live Demo",
    "primaryCtaHref": "/contact",
    "secondaryCtaText": "Launch Platform Workspace",
    "secondaryCtaHref": "/app",
    "trustNote": "Built for Commercial & Residential Real Estate Developers across Lahore, Islamabad, Karachi & Faisalabad",
    "heroPhotoUrl": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=82",
    "heroPhotoAlt": "Contemporary glass and concrete commercial high-rise architecture representing modern real estate development",
    "heroIsStockPlaceholder": true
  },
  "stage2": {
    "visible": true,
    "eyebrow": "THE OPERATING SYSTEM FOR DEVELOPERS",
    "headline": "Six Integrated Modules. Zero Margin Leakage.",
    "description": "Instead of spending first on site contracts and hoping profit remains at possession, TameerOS enforces structural financial discipline from every single booking and installment.",
    "workflowTitle": "The Profit First Discipline",
    "workflowSteps": [
      {
        "number": "01",
        "title": "Revenue Captured",
        "detail": "Every shop, office, apartment, or plot booking and monthly installment enters a unified project ledger in PKR."
      },
      {
        "number": "02",
        "title": "Automatic Allocation",
        "detail": "Funds split instantaneously across 6 locked heads: Tax (15%), Marketing (10%), Agents (10%), Profit Lock (10%), Labor (20%), Materials (35%)."
      },
      {
        "number": "03",
        "title": "AI Leak Control",
        "detail": "The AI CFO audits duplicate formwork rentals, overrun ad campaigns, and unallocated site receipts before cash runway shrinks."
      },
      {
        "number": "04",
        "title": "Protected Equity",
        "detail": "Developer profit reserves, FBR/PRA withholding taxes, and investor dividends remain protected from operational overruns."
      }
    ]
  },
  "stage3": {
    "visible": true,
    "eyebrow": "REFERENCE PORTFOLIOS & DIRECT CONSULTATION",
    "headline": "Built for Complex Multi-Floor & Master-Planned Developments.",
    "description": "Explore reference commercial and residential structures configured inside TameerOS, review direct answers to common developer questions, or request a tailored walkthrough for your next project.",
    "ctaHeadline": "Ready to Lock Your Next Project's Margin From Day One?",
    "ctaDescription": "Speak directly with the TameerOS team to configure your project inventory, BOQ rates, and Profit First corporate ledger heads.",
    "ctaButtonText": "Schedule Your Walkthrough",
    "closingPhotoUrl": "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=82",
    "closingPhotoAlt": "Structural steel and crane construction site at dusk illustrating disciplined project execution",
    "closingIsStockPlaceholder": true
  },
  "about": {
    "headline": "Engineering Financial Clarity for Pakistan's Built Environment.",
    "summary": "TameerOS™ AI Pro was conceived to solve the single greatest vulnerability in real estate development: profitable projects running out of cash because revenue is pooled without discipline.",
    "mission": "Our mission is to equip developers, civil contractors, and real estate syndicates with Swiss-grade financial clarity—combining automated Profit First ledger splits, local BOQ rate tracking, and provincial tax compliance in one accessible platform.",
    "founderName": "Mian Dil Nawaz",
    "founderRole": "Founder, TameerOS Enterprise Group",
    "founderBio": "Focused on modernizing Pakistan's real estate and construction sector through disciplined financial architecture, transparent investor reporting, and practical AI tooling. [PLACEHOLDER: Extended founder biography and verified credentials]",
    "heroPhotoUrl": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=82",
    "heroPhotoAlt": "Architectural blueprints, structural plans, and engineering desk for real estate development",
    "officePhotoUrl": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=82",
    "officePhotoAlt": "Modern architectural studio workspace — stock placeholder to be replaced with TameerOS office photo"
  },
  "services": [
    {
      "id": "srv-profit",
      "title": "Auto Profit First Allocator",
      "tag": "Core Financial Engine",
      "summary": "Automatically split every booking and installment across 6 locked corporate ledger accounts.",
      "details": "Configure custom percentages for Tax & FBR Levies (15%), Marketing & Growth (10%), Agents & Commissions (10%), Equity Profit Lock (10%), Wages & Site Labor (20%), and Materials & Land Recovery (35%). Locked reserves prevent accidental spending.",
      "photoUrl": "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1200&q=80",
      "photoAlt": "Geometric glass commercial tower facade symbolizing structured capital allocation",
      "isStockPlaceholder": true,
      "size": "large"
    },
    {
      "id": "srv-aicfo",
      "title": "AI CFO & Leak Scanner",
      "tag": "Gemini Intelligence",
      "summary": "Continuous PKR financial auditing that spots duplicate rentals, ad overspend, and tax deficits.",
      "details": "Powered by server-side Gemini AI with real-time awareness of your revenue, account balances, and runway. Flags operational leaks—such as overlapping scaffolding leases or low-ROI broker campaigns—with actionable recovery steps.",
      "photoUrl": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      "photoAlt": "Financial analytics and executive forecasting workspace for AI CFO monitoring",
      "isStockPlaceholder": true,
      "size": "standard"
    },
    {
      "id": "srv-boq",
      "title": "BOQ & Pakistan Material Rates",
      "tag": "Cost Intelligence",
      "summary": "Track Grade-60 steel rebars, OPC cement, Margalla crush, clay bricks, and skilled site labor.",
      "details": "Maintain live local benchmarks in PKR across structural steel, cement bags, coarse sand, aggregates, masonry bricks, structural masons, steel fixers, and project supervisors so BOQ estimates stay grounded in current market reality.",
      "photoUrl": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
      "photoAlt": "Active steel reinforcement and concrete construction engineering site",
      "isStockPlaceholder": true,
      "size": "standard"
    },
    {
      "id": "srv-tax",
      "title": "FBR & Provincial Tax Center",
      "tag": "Regulatory Compliance",
      "summary": "Dedicated compliance tracking across FBR, PRA, SRB, KPRA, BRA, and ICT authorities.",
      "details": "Manage Filer and Non-Filer withholding rates (236C, 236K, CGT, Construction & Developer Service Taxes) across Punjab, Sindh, KPK, Balochistan, and Islamabad with audit logs and filing alerts.",
      "photoUrl": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
      "photoAlt": "Structured financial compliance documentation and tax governance review",
      "isStockPlaceholder": true,
      "size": "wide"
    },
    {
      "id": "srv-inventory",
      "title": "Project & Unit Inventory Suite",
      "tag": "Sales & Stock Control",
      "summary": "Manage multi-floor commercial shops, offices, apartments, and residential plots with live availability.",
      "details": "Track unit dimensions (Sq.Ft / Marla), facing attributes (Corner, Main Boulevard, Park Facing), booking deposits, 36-month installment plans, and instant status updates from Available to Reserved or Sold.",
      "photoUrl": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "photoAlt": "Contemporary residential architectural development with landscaped frontage",
      "isStockPlaceholder": true,
      "size": "standard"
    },
    {
      "id": "srv-investors",
      "title": "Investor Syndicates, CRM & Payroll",
      "tag": "Growth & Governance",
      "summary": "Unify lead pipelines, pro-rata investor dividend ledgers, and AI workforce optimization.",
      "details": "Capture buyer and investor leads from Facebook, TikTok, Google, and referrals; record syndicate equity shares and milestone payouts; and identify repetitive administrative tasks for automation.",
      "photoUrl": "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80",
      "photoAlt": "Executive real estate partners reviewing project milestone distributions",
      "isStockPlaceholder": true,
      "size": "standard"
    }
  ],
  "projects": [
    {
      "id": "proj_1",
      "name": "Gulberg Heights Premium Sector",
      "developerName": "Dil Nawaz Builders",
      "location": "Main Boulevard Gulberg",
      "city": "Lahore",
      "status": "Launched",
      "totalArea": "10 Kanal · 12 Floors",
      "projectType": "Commercial",
      "summary": "Reference mixed-use commercial tower configured in TameerOS with 45 shops, 24 offices, and 40 apartments.",
      "photoUrl": "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&q=80",
      "photoAlt": "High-rise commercial facade — stock placeholder representing Gulberg Heights reference layout",
      "isStockPlaceholder": true,
      "isReferenceDemo": true
    },
    {
      "id": "proj_2",
      "name": "Margalla Vista Enclaves",
      "developerName": "Margalla Developers Group",
      "location": "Sector D-12, Margalla Road",
      "city": "Islamabad",
      "status": "Under Construction",
      "totalArea": "160 Kanal",
      "projectType": "Residential",
      "summary": "Reference residential master-planned enclave featuring 5 Marla and 10 Marla possession-ready plot inventories.",
      "photoUrl": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "photoAlt": "Modern residential enclave architecture — stock placeholder representing Margalla Vista reference layout",
      "isStockPlaceholder": true,
      "isReferenceDemo": true
    },
    {
      "id": "proj_3",
      "name": "Oceanfront Signature Tower",
      "developerName": "Oceanfront Associates & Co.",
      "location": "DHA Phase 8 Marina",
      "city": "Karachi",
      "status": "Planning",
      "totalArea": "5 Kanal · 25 Floors",
      "projectType": "Commercial",
      "summary": "Reference 25-story waterfront commercial & residential tower modeling 12 shops, 80 offices, and 50 apartments.",
      "photoUrl": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80",
      "photoAlt": "Waterfront high-rise skyline — stock placeholder representing Oceanfront Signature Tower reference layout",
      "isStockPlaceholder": true,
      "isReferenceDemo": true
    },
    {
      "id": "proj_4",
      "name": "Chenab Clocktower Landmark Valley",
      "developerName": "Chenab Builders & Holdings",
      "location": "Sargodha Road Interchange",
      "city": "Faisalabad",
      "status": "Launched",
      "totalArea": "24 Kanal · 8 Floors",
      "projectType": "Commercial",
      "summary": "Reference commercial arcade configured with 60 retail shops, 30 corporate offices, and 20 residential apartments.",
      "photoUrl": "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1200&q=80",
      "photoAlt": "Contemporary architectural concrete commercial arcade — stock placeholder representing Chenab Landmark reference layout",
      "isStockPlaceholder": true,
      "isReferenceDemo": true
    }
  ],
  "insights": [
    {
      "id": "p1",
      "slug": "real-estate-tokenization-scaling-punjab",
      "title": "Why Real Estate Tokenization & Automated Profit Allocation Are Scaling in Punjab",
      "excerpt": "Mian Dil Nawaz explores how transparent digital ledgers and fractionalized commercial models protect developer cash flow.",
      "content": "Real estate development in Pakistan has historically relied on manual spreadsheets and pooled bank accounts—making it easy for construction material inflation or delayed installments to erase developer margins. By combining structured unit inventories with automated Profit First allocation, developers lock away tax liabilities and net equity the moment a booking clears. Tokenized and syndicate-backed commercial layouts further allow verified investors to track pro-rata distributions with full transparency.",
      "date": "2026-06-18",
      "author": "Mian Dil Nawaz",
      "category": "Proptech & Finance",
      "readTime": "4 min read",
      "photoUrl": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
      "photoAlt": "Executive real estate financial strategy discussion — stock placeholder",
      "isStockPlaceholder": true
    },
    {
      "id": "p2",
      "slug": "profit-first-framework-pakistan-construction",
      "title": "Applying the Profit First Formula to Multi-Floor Construction Projects",
      "excerpt": "How splitting every installment into 6 dedicated corporate heads prevents mid-project liquidity crunches.",
      "content": "Traditional accounting calculates Profit = Revenue - Expenses. In high-inflation construction markets, expenses expand to consume every available rupee. TameerOS reverses the formula to Revenue - Profit - Tax = Operating Budget. When 15% is automatically ring-fenced for FBR/PRA levies and 10% is locked into Capital Equity on every sale, contractors immediately know the exact ceiling available for steel, cement, and site labor.",
      "date": "2026-06-21",
      "author": "TameerOS Research Desk",
      "category": "Financial Discipline",
      "readTime": "5 min read",
      "photoUrl": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
      "photoAlt": "Architectural elevation drawings and construction budget planning — stock placeholder",
      "isStockPlaceholder": true
    }
  ],
  "faqs": [
    {
      "id": "q1",
      "question": "How does the Auto Profit Allocator work with property sales?",
      "answer": "When any commercial shop, office, apartment, or residential plot is marked as sold or receives an installment, TameerOS automatically splits the total value across your active corporate ledger heads—defaulting to Tax 15%, Marketing 10%, Agents 10%, Profit Lock 10%, Site Labor 20%, and Materials 35%."
    },
    {
      "id": "q2",
      "question": "Does TameerOS support Pakistan FBR and provincial tax authorities?",
      "answer": "Yes, TameerOS includes a dedicated Tax Compliance Center covering FBR, PRA (Punjab), SRB (Sindh), KPRA (KPK), BRA (Balochistan), and ICT rules for both Filer and Non-Filer categories."
    },
    {
      "id": "q3",
      "question": "Can we customize BOQ material and labor rates for our city?",
      "answer": "Yes, administrators can update live PKR unit rates for Grade-60 steel rebars, OPC cement, coarse sand, Margalla crush, kiln bricks, and skilled labor directly inside the platform so project estimates reflect current local supplier pricing."
    },
    {
      "id": "q4",
      "question": "How does the AI CFO Leak Scanner protect construction margins?",
      "answer": "The AI CFO reviews your active expenses, account balances, and payroll commitments to surface operational leaks—such as overlapping formwork rentals, low-ROI broker ad campaigns, or unallocated site cash receipts—along with clear corrective actions."
    },
    {
      "id": "q5",
      "question": "Can we manage both commercial high-rises and residential plot schemes?",
      "answer": "Yes, TameerOS supports multi-floor commercial towers (shops, offices, apartments measured in Sq.Ft) as well as residential master-planned societies (plots measured in Marla or Kanal) within the same portfolio."
    }
  ],
  "media": [
    {
      "id": "med-hero",
      "label": "Homepage Stage 1 — Hero Architecture",
      "section": "Homepage Stage 1",
      "url": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=82",
      "alt": "Contemporary glass and concrete commercial high-rise architecture",
      "aspectRatio": "16:9",
      "isStockPlaceholder": true
    },
    {
      "id": "med-closing",
      "label": "Homepage Stage 3 — Closing Construction Site",
      "section": "Homepage Stage 3",
      "url": "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=82",
      "alt": "Structural steel and crane construction site at dusk",
      "aspectRatio": "16:9",
      "isStockPlaceholder": true
    },
    {
      "id": "med-about",
      "label": "About Page — Blueprint & Planning",
      "section": "About Page",
      "url": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=82",
      "alt": "Architectural blueprints and engineering desk",
      "aspectRatio": "3:2",
      "isStockPlaceholder": true
    },
    {
      "id": "med-office",
      "label": "About / Contact — Office Interior",
      "section": "About & Contact",
      "url": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=82",
      "alt": "Modern architectural studio workspace",
      "aspectRatio": "4:3",
      "isStockPlaceholder": true
    }
  ]
};

const app = express();
app.use(express.json({ limit: "6mb" }));

const STORE_PATH = path.join("/tmp", "tameeros-cms-store.json");

function hashPassword(plain: string, salt?: string) {
  const s = salt || crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(plain, s, 64).toString("hex");
  return `${s}:${derived}`;
}

function verifyPassword(plain: string, stored: string) {
  const [salt, key] = String(stored || "").split(":");
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(plain, salt, 64);
  const keyBuf = Buffer.from(key, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function sanitizeText(v: unknown, maxLen = 1000): string {
  return String(v ?? "").replace(/[<>]/g, "").trim().slice(0, maxLen);
}

function loadStore() {
  if (fs.existsSync(STORE_PATH)) {
    try {
      return JSON.parse(fs.readFileSync(STORE_PATH, "utf8"));
    } catch {}
  }
  const initial = {
    published: defaultSiteContent,
    draft: defaultSiteContent,
    revisions: [],
    leads: [],
    activity: [
      {
        id: `act_${Date.now()}`,
        timestamp: new Date().toISOString(),
        user: "System",
        action: "Initialized TameerOS 2026 CMS store.",
      },
    ],
    users: [
      {
        email: "dilnawaz@tameeros.pk",
        role: "Admin",
        passwordHash: hashPassword(process.env.ADMIN_INITIAL_PASSWORD || "TameerOS@2026"),
      },
      {
        email: "editor@tameeros.pk",
        role: "Editor",
        passwordHash: hashPassword("Editor@2026"),
      },
    ],
  };
  try {
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial));
  } catch {}
  return initial;
}

function saveStore(store: any) {
  try {
    fs.writeFileSync(STORE_PATH, JSON.stringify(store));
  } catch {}
}

const sessions = new Map();
const loginAttempts = new Map();

app.get("/api/content", (_req, res) => {
  const store = loadStore();
  res.json(store.published);
});

app.post("/api/leads", (req, res) => {
  const store = loadStore();
  const name = sanitizeText(req.body?.name, 120);
  const phone = sanitizeText(req.body?.phone, 60);
  const email = sanitizeText(req.body?.email, 160);
  const interest = sanitizeText(req.body?.interest, 120);
  const message = sanitizeText(req.body?.message, 1500);
  const sourcePage = sanitizeText(req.body?.sourcePage || "Website", 80);

  if (!name || !phone) {
    return res.status(400).json({ error: "Name and phone/WhatsApp are required." });
  }
  const lead = {
    id: `lead_${Date.now()}`,
    name,
    phone,
    email,
    interest,
    message,
    sourcePage,
    createdAt: new Date().toISOString(),
    status: "New",
  };
  store.leads.unshift(lead);
  store.activity.unshift({
    id: `act_${Date.now()}`,
    timestamp: new Date().toISOString(),
    user: "Public Form",
    action: `New lead submitted by ${name} (${interest}) from ${sourcePage}.`,
  });
  saveStore(store);
  res.status(201).json({ ok: true, id: lead.id });
});

app.post("/api/admin/login", (req, res) => {
  const store = loadStore();
  const ip = String(req.headers["x-forwarded-for"] || req.ip || "remote");
  const now = Date.now();
  const rec = loginAttempts.get(ip);
  if (rec && rec.lockedUntil > now) {
    return res.status(429).json({ error: "Too many failed attempts. Please wait 5 minutes." });
  }
  const email = sanitizeText(req.body?.email, 160).toLowerCase();
  const password = String(req.body?.password || "");
  const user = store.users.find((u: any) => u.email.toLowerCase() === email);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    const count = (rec?.count || 0) + 1;
    loginAttempts.set(ip, { count, lockedUntil: count >= 5 ? now + 5 * 60 * 1000 : 0 });
    return res.status(401).json({ error: "Invalid email or password." });
  }
  loginAttempts.delete(ip);
  const token = crypto.randomBytes(32).toString("hex");
  sessions.set(token, { email: user.email, role: user.role, expiresAt: now + 12 * 60 * 60 * 1000 });
  res.json({ token, role: user.role, email: user.email });
});

const requireAdmin: express.RequestHandler = (req: any, res, next) => {
  if (req.headers["x-csrf-check"] !== "1") {
    return res.status(403).json({ error: "Missing CSRF header." });
  }
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  const sess = sessions.get(token);
  if (!sess || sess.expiresAt < Date.now()) {
    return res.status(401).json({ error: "Session expired. Please log in again." });
  }
  req.adminUser = sess;
  next();
}

app.get("/api/admin/state", requireAdmin, (_req, res) => {
  const store = loadStore();
  res.json({
    published: store.published,
    draft: store.draft,
    leads: store.leads,
    revisions: store.revisions.map(({ id, timestamp, author, note }: any) => ({ id, timestamp, author, note })),
    activity: store.activity.slice(0, 50),
  });
});

app.put("/api/admin/content", requireAdmin, (req, res) => {
  const store = loadStore();
  const user = (req as any).adminUser;
  const nextContent = req.body?.content;
  const publish = Boolean(req.body?.publish);
  const note = sanitizeText(req.body?.note || (publish ? "Published update" : "Saved draft"), 160);
  if (!nextContent || typeof nextContent !== "object") {
    return res.status(400).json({ error: "Invalid content payload." });
  }
  store.draft = nextContent;
  if (publish) {
    store.revisions.unshift({
      id: `rev_${Date.now()}`,
      timestamp: new Date().toISOString(),
      author: user.email,
      note,
      snapshot: JSON.parse(JSON.stringify(store.published)),
    });
    store.revisions = store.revisions.slice(0, 20);
    store.published = nextContent;
  }
  store.activity.unshift({
    id: `act_${Date.now()}`,
    timestamp: new Date().toISOString(),
    user: user.email,
    action: publish ? `Published live changes: ${note}` : `Saved draft: ${note}`,
  });
  saveStore(store);
  res.json({
    ok: true,
    revisions: store.revisions.map(({ id, timestamp, author, note: n }: any) => ({ id, timestamp, author, note: n })),
    activity: store.activity.slice(0, 50),
  });
});

app.post("/api/admin/revisions/:id/restore", requireAdmin, (req, res) => {
  const store = loadStore();
  const user = (req as any).adminUser;
  const rev = store.revisions.find((r: any) => r.id === req.params.id);
  if (!rev) return res.status(404).json({ error: "Revision not found." });
  store.published = rev.snapshot;
  store.draft = rev.snapshot;
  store.activity.unshift({
    id: `act_${Date.now()}`,
    timestamp: new Date().toISOString(),
    user: user.email,
    action: `Restored revision ${rev.id} (${rev.note}).`,
  });
  saveStore(store);
  res.json({ ok: true, published: store.published, activity: store.activity.slice(0, 50) });
});

app.post("/api/admin/upload", requireAdmin, (req, res) => {
  const dataUrl = String(req.body?.dataUrl || "");
  if (!/^data:image\/(png|jpeg|webp);base64,/.test(dataUrl)) {
    return res.status(400).json({ error: "Only PNG, JPEG, or WebP images are allowed." });
  }
  res.json({ ok: true, url: dataUrl });
});

app.post("/api/admin/regenerate-favicons", requireAdmin, (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/chat", async (req, res) => {
  const { messages, financials } = req.body || {};
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return res.json({
      text: `**[Demo Mode]** *(Add \`GEMINI_API_KEY\` in Vercel Environment Variables to unlock live Gemini AI CFO responses)*\n\n* **Profit First Lock:** Ensure 10% (Rs. ${((financials?.revenueThisMonth || 27800000) * 0.1).toLocaleString()}) stays locked in your Profit Reserve and 15% in your FBR/PRA Tax Account.`,
      demo: true,
    });
  }
  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: (messages || []).map((m: any) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }],
      })),
    });
    res.json({ text: response.text });
  } catch {
    res.status(500).json({ error: "Failed to reach Gemini API." });
  }
});

app.post("/api/leak-scanner", (_req, res) => {
  res.json({
    demo: true,
    leaks: [
      {
        id: "l1",
        title: "Duplicate Scaffold & Formwork Rental Fees",
        description: "Overlapping active rental payments detected across two formwork vendors.",
        severity: "danger",
        account: "Operations Account",
        amountStr: "Rs. 74,000 / month",
        action: "Consolidate scaffolding leasing agreements with a single primary vendor.",
      },
      {
        id: "l2",
        title: "Delayed PRA Construction Services Tax Withholding",
        description: "Tax reserve balance is trailing the 15% minimum threshold.",
        severity: "warning",
        account: "Tax Account",
        amountStr: "Rs. 125,000 deficit",
        action: "Transfer Rs. 125,000 from Operations to Tax Account immediately.",
      },
    ],
  });
});

app.post("/api/payroll-consultant", (_req, res) => {
  res.json({
    demo: true,
    suggestions: [
      {
        id: "s1",
        task: "Manual WhatsApp Installment Reminders",
        role: "Site Recovery Coordinator",
        automationPath: "Automated scheduled WhatsApp payment reminders via TameerOS.",
        potentialSavingStr: "Rs. 45,000 / month",
        feasibility: "High",
      },
    ],
  });
});

export default app;
