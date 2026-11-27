import express from "express";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { GoogleGenAI } from "@google/genai";
import { defaultSiteContent } from "../src/site/cmsData";

const app = express();
app.use(express.json({ limit: "6mb" }));

const STORE_PATH = path.join("/tmp", "tameeros-cms-store.json");

function hashPassword(plain: string, salt?: string) {
  const s = salt || crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(plain, s, 64).toString("hex");
  return `${s}:${derived}`;
}

function verifyPassword(plain: string, stored: string) {
  const [salt, key] = stored.split(":");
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
    revisions: [] as any[],
    leads: [] as any[],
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

const sessions = new Map<string, { email: string; role: string; expiresAt: number }>();
const loginAttempts = new Map<string, { count: number; lockedUntil: number }>();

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

app.get("/sitemap.xml", (req, res) => {
  const host = req.headers["x-forwarded-host"] || req.get("host") || "tameeros-ai.vercel.app";
  const proto = req.headers["x-forwarded-proto"] || "https";
  const base = `${proto}://${host}`;
  const urls = ["/", "/about", "/services", "/projects", "/insights", "/faqs", "/contact", "/privacy", "/terms"];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${base}${u}</loc><changefreq>weekly</changefreq></url>`)
    .join("\n")}\n</urlset>`;
  res.type("application/xml").send(xml);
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

const requireAdmin: express.RequestHandler = (req, res, next) => {
  if (req.headers["x-csrf-check"] !== "1") {
    return res.status(403).json({ error: "Missing CSRF header." });
  }
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  const sess = sessions.get(token);
  if (!sess || sess.expiresAt < Date.now()) {
    return res.status(401).json({ error: "Session expired. Please log in again." });
  }
  (req as any).adminUser = sess;
  next();
};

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

// AI CFO Chat Endpoint (Gemini + Demo Fallback)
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
