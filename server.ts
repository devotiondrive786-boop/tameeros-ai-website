import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: AI CFO Chat
  app.post("/api/chat", async (req, res) => {
    const { messages, financials } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    // Check if key exists
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      return res.json({
        text: `**[Demo Mode]** *(To unlock live personalized AI CFO analysis, add your \`GEMINI_API_KEY\` in the Secrets panel)*\n\nHere is your financial audit recommendation based on your current real estate developer numbers:\n\n* **Installment Revenue vs. Allocations:** You have Rs. ${financials.revenueThisMonth.toLocaleString()} in revenue this month. Applying your **Profit First** discipline strictly, you should ensure that Rs. ${(financials.revenueThisMonth * 0.1).toLocaleString()} is locked in your **Profit Account (Capital Reserve)**, and at least Rs. ${(financials.revenueThisMonth * 0.15).toLocaleString()} is reserved for your **Tax Account (FBR Property WHT)**.\n* **Operational Overrun Warning:** Your site material and land acquisition budgets are highly sensitive. Out of Rs. ${financials.operationsAccount.toLocaleString()} currently held in operations, ensure that Category 3 (**Not Required Now**) items like luxury lobby office sofas or premium CRM suites are strictly rejected by the expense tracker.\n* **Actionable Advice:** To increase your cash runway from **${financials.runwayWeeks || 4} weeks**, review the **AI payroll suggestions** to automate manual WhatsApp installment followups. This can save you up to **Rs. 58,000 / month** on administrative site overhead.`,
        demo: true
      });
    }

    try {
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
      
      const systemInstruction = `You are a professional, highly disciplined AI CFO and financial advisor for a real estate & construction developer business using the TameerOS Losses Into Profits platform.
TameerOS Losses Into Profits follows the strict "Profit First" system: Revenue -> Allocate -> Control -> Profit.
Instead of spending first on construction contracts or land hopes, TameerOS Losses Into Profits ensures developer profit and property taxes are planned and locked away from day one.
Always recommend financial discipline, identifying and cancelling leaks (like steel material waste or duplicate brokerage commissions), and prioritizing Profit allocations over operations.
Current Business Context:
- Revenue Today (Installments/Bookings): Rs. ${financials.revenueToday?.toLocaleString()}
- Revenue This Month: Rs. ${financials.revenueThisMonth?.toLocaleString()}
- Profit This Month (Profit Reserve): Rs. ${financials.profitThisMonth?.toLocaleString()}
- Cash Available: Rs. ${financials.cashAvailable?.toLocaleString()}
- Expense Ratio: ${financials.expenseRatio}%
- Financial Discipline Score: ${financials.disciplineScore}/100
- Runways: ${financials.runwayWeeks} weeks

Account Balances:
- Tax Account (Tax & Levies): Rs. ${financials.taxAccount?.toLocaleString()}
- Marketing Account (Acquisitions & Commissions): Rs. ${financials.marketingAccount?.toLocaleString()}
- Profit Account (Capital Equity): Rs. ${financials.profitAccount?.toLocaleString()}
- Payroll Account (Labor & Wages): Rs. ${financials.payrollAccount?.toLocaleString()}
- Operations Account (Site Materials & Land): Rs. ${financials.operationsAccount?.toLocaleString()}

Be direct, highly professional, polite but firm on spending rules. Focus strictly on contractor budget, reducing overhead, optimizing materials cost, and maximizing allocations. Format your response elegantly in Markdown. Keep suggestions actionable and highly scannable. Response must use Pakistani Rupees (Rs.) for money values.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: messages.map((m: any) => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.content }]
        })),
        config: {
          systemInstruction: systemInstruction,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: "Failed to communicate with Gemini API. Double-check your API key." });
    }
  });

  // API Route: Leak Scanner
  app.post("/api/leak-scanner", async (req, res) => {
    const { expenses, financials } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    const defaultLeaks = [
      {
        id: "l1",
        title: "Duplicate Scaffold & Formwork Rental Fees",
        description: "Simultaneous active rental payments found for both 'Capital Formwork Renters' and 'Elite Scaffolding Corp' for overlapping site construction phases.",
        severity: "danger",
        account: "Operations Account",
        amountStr: "Rs. 74,000 / month",
        action: "Consolidate scaffolding leasing agreements immediately with one vendor and terminate the secondary lease."
      },
      {
        id: "l2",
        title: "Broker Ad Spend Non-Retainer Overrun",
        description: "Ad spend on launch campaign 'Plaza Broker Outbound Cold-Call Campaign' is trailing extremely low ROI (0.9x) but is continuing automatic daily charges.",
        severity: "warning",
        account: "Marketing Account",
        amountStr: "Rs. 18,500 overspend",
        action: "Pause the automated dialer ad campaign and shift commissions strictly to a closing-only success fee basis."
      },
      {
        id: "l3",
        title: "Unallocated Custom Booking Downpayments",
        description: "Minor cash payments of Rs. 45,000 received directly at the site office are bypassing standard Profit First automation splits and getting pocketed directly in Operations.",
        severity: "danger",
        account: "Profit Account",
        amountStr: "Rs. 4,500 profit missed",
        action: "Enforce a mandatory rule that every physical cash receipt must be legally deposited and distributed first."
      },
      {
        id: "l4",
        title: "Delayed PRA Construction Services Tax Withholding",
        description: "PRA site tax reserve account balance is trailing calculated 15% minimum threshold compared to building contractor margins.",
        severity: "warning",
        account: "Tax Account",
        amountStr: "Rs. 125,000 deficit",
        action: "Perform a mandatory deposit transfer of Rs. 125,000 from Operations Account to Tax Account to avoid penalties."
      }
    ];

    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      return res.json({ leaks: defaultLeaks, demo: true });
    }

    try {
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const systemInstruction = `You are an expert AI Forensic Auditor specializing in real estate developer & construction site budget inspections.
Analyze the provided construction expenses list and financials, and generate 4 high-fidelity, highly realistic construction or property-development "financial leaks".
You must output a JSON object containing a property 'leaks' which is an array of objects.
Each leak object must contain:
1. 'id': a unique short string ID (e.g. "leak_1")
2. 'title': string title of the leak (e.g., "Scaffold Rental Bloat", "Steel Material Logistics Overrun", "Tax Reserve Deficit", "Contractor Labor Leak", "Duplicate Survey Fees")
3. 'description': highly specific and realistic description detailing why this is a leak in real estate development. Mention specific concrete suppliers, brick cargo, excavation rent, and plot bookings.
4. 'severity': must be "warning" or "danger"
5. 'account': must be EXACTLY one of: "Tax Account", "Marketing Account", "Profit Account", "Payroll Account", or "Operations Account"
6. 'amountStr': string showing money leakage or deficit in Pakistani Rupees (e.g., "Rs. 45,000 / month" or "Rs. 150,000 unallocated")
7. 'action': specific, actionable instruction on how the builder can plug this leak immediately.

Do not write text outside the JSON payload. Format must match the requested schema exactly.`;

      const prompt = `Review this recent construction operations and site payroll data: ${JSON.stringify(expenses)}
Current business metrics: ${JSON.stringify(financials)}
Generate between 3 to 4 leaks based strictly on TameerOS Losses Into Profits principles. Make sure currency is Rs. (Pakistani Rupees).`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              leaks: {
                type: "ARRAY",
                items: {
                  type: "OBJECT",
                  properties: {
                    id: { type: "STRING" },
                    title: { type: "STRING" },
                    description: { type: "STRING" },
                    severity: { type: "STRING" },
                    account: { type: "STRING" },
                    amountStr: { type: "STRING" },
                    action: { type: "STRING" }
                  },
                  required: ["id", "title", "description", "severity", "account", "amountStr", "action"]
                }
              }
            },
            required: ["leaks"]
          }
        }
      });

      const parsed = JSON.parse(response.text.trim());
      res.json(parsed);
    } catch (error: any) {
      console.error("Gemini Leak Scanner Error:", error);
      res.json({ leaks: defaultLeaks, demo: true });
    }
  });

  // API Route: AI Workforce/Payroll Suggestions
  app.post("/api/payroll-suggestions", async (req, res) => {
    const { employees } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    const defaultSuggestions = [
      {
        id: "p1",
        task: "Installment Reminder Calls & Receipt Generations",
        role: "Property Site Sales Liaison",
        automationPath: "Deploy automated WhatsApp Business API integrations linked with installment schedule triggers to eliminate manual phone followups.",
        potentialSavingStr: "Rs. 28,000 / month",
        feasibility: "High"
      },
      {
        id: "p2",
        task: "Site Gate Entry Logistics Logging",
        role: "Assistant Site Supervisor",
        automationPath: "Adopt an automated digital GatePass OCR scanner application to track cement truck and material cargo arrivals automatically.",
        potentialSavingStr: "Rs. 30,000 / month",
        feasibility: "Medium"
      },
      {
        id: "p3",
        task: "Standard CAD Layout Modifications & Rendering Schedules",
        role: "Senior Architectural Drafter",
        automationPath: "Integrate parameter CAD rendering automation to draft fast architectural layouts for client custom plots.",
        potentialSavingStr: "Rs. 22,000 / month",
        feasibility: "High"
      }
    ];

    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      return res.json({ suggestions: defaultSuggestions, demo: true });
    }

    try {
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const systemInstruction = `You are an AI Real Estate & Construction Workforce Optimization Architect.
Analyze the provided payroll role structure and identify manual, repetitive task categories that can be automated using specialized proptech software, triggers, templates, or system APIs.
You must output a JSON object containing a property 'suggestions' which is an array of objects.
Each object must contain:
1. 'id': string ID
2. 'task': specific administrative, supervisory, or mapping task (e.g., "Installment Invoice Followup", "Contractor Attendance Logging", "Material Weightment Inspection", "Custom Elevation Drafting")
3. 'role': role currently assigned to this task
4. 'automationPath': concise path of action using PropTech tools, smart databases, or integration algorithms to automate the task
5. 'potentialSavingStr': estimated monthly savings (in Rs., e.g. "Rs. 25,000 / month")
6. 'feasibility': "High", "Medium", or "Low"

Do not write text outside the JSON payload. Ensure currency is Rs. (Pakistani Rupees).`;

      const prompt = `Review this construction workforce payroll list: ${JSON.stringify(employees)}. Help identify task categories to automate to lower weekly overhead site payroll costs.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              suggestions: {
                type: "ARRAY",
                items: {
                  type: "OBJECT",
                  properties: {
                    id: { type: "STRING" },
                    task: { type: "STRING" },
                    role: { type: "STRING" },
                    automationPath: { type: "STRING" },
                    potentialSavingStr: { type: "STRING" },
                    feasibility: { type: "STRING" }
                  },
                  required: ["id", "task", "role", "automationPath", "potentialSavingStr", "feasibility"]
                }
              }
            },
            required: ["suggestions"]
          }
        }
      });

      const parsed = JSON.parse(response.text.trim());
      res.json(parsed);
    } catch (error: any) {
      console.error("Gemini Payroll Consultant Error:", error);
      res.json({ suggestions: defaultSuggestions, demo: true });
    }
  });

  // Hot Module Replacement config block: HMR handled by Express in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
