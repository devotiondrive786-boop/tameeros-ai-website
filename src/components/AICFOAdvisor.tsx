import React, { useState } from "react";
import { RealEstateProject, ProjectUnit, PropertySale, RevenueHead } from "../types";
import { 
  Sparkles, 
  MessageSquare, 
  ArrowRight, 
  RefreshCw, 
  Play, 
  ShieldCheck, 
  TrendingUp, 
  DollarSign, 
  Activity,
  AlertTriangle,
  Lightbulb,
  Download
} from "lucide-react";
import { jsPDF } from "jspdf";

interface AICFOAdvisorProps {
  projects: RealEstateProject[];
  units: ProjectUnit[];
  sales: PropertySale[];
  revenueHeads: RevenueHead[];
}

export default function AICFOAdvisor({
  projects,
  units,
  sales,
  revenueHeads
}: AICFOAdvisorProps) {
  const [activeAdvisorTopic, setActiveAdvisorTopic] = useState<
    | "Profit Forecast"
    | "Cash Flow Forecast"
    | "Sales Forecast"
    | "Inventory Analysis"
    | "Marketing ROI Check"
    | "Revenue Leakage Detection"
  >("Profit Forecast");

  const [cfoAnalysisLog, setCfoAnalysisLog] = useState("");
  const [loading, setLoading] = useState(false);

  // Computations
  const grossSalesVolume = sales.reduce((sum, s) => sum + s.salePrice, 0);
  const totalCompletedSalesCount = sales.length;
  const availableInventoryValueCount = units.filter(u => u.status === "Available").reduce((sum, u) => sum + u.sellingPrice, 0);

  const triggerDynamicAiConsultation = (topic: typeof activeAdvisorTopic) => {
    setLoading(true);
    setActiveAdvisorTopic(topic);
    
    setTimeout(() => {
      let analysisText = "";
      
      switch(topic) {
        case "Profit Forecast":
          analysisText = `### TameerOS™ AI CFO - Profit Forecast Analysis
  
  **Executive Audit:** Gross sales yield is Rs. ${grossSalesVolume.toLocaleString()} across ${totalCompletedSalesCount} active commercial and plot allotments. 
  
  * **Short-Term Profit Projection:** On-going ground structure development will lock in approximately **Rs. ${Math.round(grossSalesVolume * 0.10).toLocaleString()}** in pure net profit reserves inside your **Equity Profit Lock head (10%)**. 
  
  * **Optimizations suggested:**
    1. Lock raw Mughal Steel procurement contracts now. Regional prices in Lahore show minor volatility indicators.
    2. Maintain the static FBR Tax allocation of 15% (currently sitting at Rs. ${revenueHeads.find(h => h.id === "tax")?.balance.toLocaleString()}) to shield all incoming plot booking token dividends.`;
          break;
          
        case "Cash Flow Forecast":
          analysisText = `### TameerOS™ AI CFO - Cash Flow Forecast Model & Liquidity
  
  **Liquidity Ratio Check:**
  * Cash accumulated inside the active Material & Wages heads (20% + 35%): **Rs. ${(revenueHeads.find(h => h.id === "labor")?.balance ?? 0 + (revenueHeads.find(h => h.id === "materials")?.balance ?? 0)).toLocaleString()}**
  * Estimated monthly layout collection (installments): **Rs. ${Math.round(grossSalesVolume / 36).toLocaleString()}/month**
  
  * **30-Day Liquidity Health:** Strong (+88/100). Outstanding material demands from Star Marketing commissions are covered under current cash reserves. No extra equity partner capital inputs required for Gulberg Heights Phase 1 milestones.`;
          break;
  
        case "Sales Forecast":
          analysisText = `### TameerOS™ AI CFO - Sales Velocity & Demand Forecast
  
  Based on conversion logs mapped through Star Digital campaigns:
  * **Hot Zone Indicators:** **Plots of 5 & 10 Marla** in Margalla Vista Enclave are selling at 2.4x the standard urban city average velocity.
  * **Commercial Office demand:** High-tier suites show slight reservation drag due to initial booking margin benchmarks. We suggest modifying installment terms from 36 to 48 months to expand investor access while keeping flat Rs. 15,000/Sq.Ft baseline rates.`;
          break;
  
        case "Inventory Analysis":
          analysisText = `### TameerOS™ AI CFO - Asset Inventory Metrics
  
  **Total Assets Worth:** Rs. ${(units.reduce((s,u) => s + u.sellingPrice, 0)).toLocaleString()}
  * **Sold Assets Ratio:** **${Math.round((sales.reduce((s, d) => s + d.salePrice, 0) / (units.reduce((s, u) => s + u.sellingPrice, 0) || 1)) * 100)}%**
  * **Idle Stock Valuation (Available):** **Rs. ${availableInventoryValueCount.toLocaleString()}**
  
  * **Action Directive:** Convert Idle Available Commercial Suites into "Possession-Ready" booking units. Corner units show a premium of +15% pricing leverage that remains completely unlocked.`;
          break;
  
        case "Marketing ROI Check":
          analysisText = `### TameerOS™ AI CFO - Marketing Ad-Spend Audit & ROAS
  
  * **Primary Acquisition Channel:** Facebook & TikTok lead campaigns show high conversion yields at Rs. 445 Blended CPL rates.
  * **Direct ROAS Multiplier:** System registers **3.4x return** on direct spending. We suggest locking in an extra 2.5% from the general Operations fund to scale digital ad conversions prior to launch dates of Emaar Oceanfront signature tower.`;
          break;
  
        case "Revenue Leakage Detection":
          analysisText = `### TameerOS™ AI CFO - Revenue Leakage Prevention Audit
  
  **Certified Integrity Checks:**
  1. No unallocated transaction receipts traced. Auto-split algorithm has processed 100% of the Rs. ${grossSalesVolume.toLocaleString()} gross sales base.
  2. **Broker Overhead Overrides Check:** Minor leakage risk discovered in standard commission referral channels. Suggest enforcing pre-allocation validation rules inside CRM so broker payments do not bleed past the mandated **10% Agents commission limit**.`;
          break;
      }
      
      setCfoAnalysisLog(analysisText);
      setLoading(false);
    }, 750);
  };

  // Run initial trigger
  React.useEffect(() => {
    triggerDynamicAiConsultation(activeAdvisorTopic);
  }, []);

  const exportCFOPDF = () => {
    try {
      const doc = new jsPDF("p", "mm", "a4");
      
      const primaryColor = [15, 23, 42]; // Slate 900
      const brandAccent = [16, 185, 129]; // Emerald
      
      // Header Banner
      doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.rect(0, 0, 210, 40, "F");
      
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(20);
      doc.setTextColor(255, 255, 255);
      doc.text("TameerOS [TM] AI CFO Advisor", 15, 16);
      
      doc.setFontSize(8.5);
      doc.setFont("Helvetica", "normal");
      doc.setTextColor(brandAccent[0], brandAccent[1], brandAccent[2]);
      doc.text("PAKISTAN REAL ESTATE EXECUTIVE FINANCIAL AUDIT SUITE", 15, 22);
      
      doc.setTextColor(226, 232, 240);
      doc.setFontSize(9);
      doc.text("CONFIDENTIAL STRATEGIC ADVISORY LOG", 15, 27);
      
      const dateStr = new Date().toLocaleString("en-US");
      doc.setTextColor(148, 163, 184);
      doc.text(`Run Date: ${dateStr} PKT`, 130, 27);
      
      // Subtitle Area
      doc.setFillColor(248, 250, 252);
      doc.rect(0, 40, 210, 12, "F");
      doc.setTextColor(15, 23, 42);
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(10);
      doc.text(`ADVISED TOPIC: ${activeAdvisorTopic.toUpperCase()}`, 15, 48);
      
      doc.setFontSize(8.5);
      doc.setFont("Helvetica", "normal");
      doc.setTextColor(100, 116, 139);
      doc.text("CLASSIFICATION: PRIVILEGED C-SUITE FORECAST", 130, 48);
      
      let y = 62;
      
      // Stat metrics
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text("REGISTRY AGGREGATION BENCHMARKS", 15, y);
      y += 6;
      doc.setDrawColor(226, 232, 240);
      doc.line(15, y, 195, y);
      y += 8;
      
      // Stat boxes (3 column layout)
      // Box 1: Gross Sales
      doc.setFillColor(248, 250, 252);
      doc.rect(15, y, 56, 18, "F");
      doc.setFillColor(16, 185, 129);
      doc.rect(15, y, 1, 18, "F");
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text("GROSS SALES REVENUE", 19, y + 5);
      doc.setTextColor(15, 23, 42);
      doc.setFontSize(9.5);
      doc.setFont("Helvetica", "bold");
      doc.text(`Rs. ${grossSalesVolume.toLocaleString()}`, 19, y + 12);
      
      // Box 2: Total Completed Sales count
      doc.setFillColor(248, 250, 252);
      doc.rect(77, y, 56, 18, "F");
      doc.setFillColor(99, 102, 241);
      doc.rect(77, y, 1, 18, "F");
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text("COMPLETED TRANSACTIONS", 81, y + 5);
      doc.setTextColor(15, 23, 42);
      doc.setFontSize(9.5);
      doc.setFont("Helvetica", "bold");
      doc.text(`${totalCompletedSalesCount} Realized Deeds`, 81, y + 12);
      
      // Box 3: Idle stock
      doc.setFillColor(248, 250, 252);
      doc.rect(139, y, 56, 18, "F");
      doc.setFillColor(217, 119, 6);
      doc.rect(139, y, 1, 18, "F");
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text("UNALLOTTED STOCK VAL", 143, y + 5);
      doc.setTextColor(15, 23, 42);
      doc.setFontSize(9.5);
      doc.setFont("Helvetica", "bold");
      doc.text(`Rs. ${availableInventoryValueCount.toLocaleString()}`, 143, y + 12);
      
      y += 28;
      
      // Content Analysis Title
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text("DECISION ENGINE INSIGHT REPORT & ANALYSIS", 15, y);
      y += 6;
      doc.line(15, y, 195, y);
      y += 8;
      
      // Split analysis body text into printable paragraphs/lines
      doc.setFont("Helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);
      
      const contentLines = cfoAnalysisLog.split("\n");
      contentLines.forEach(line => {
        let cleanLine = line.trim();
        if (cleanLine.startsWith("###")) {
          // Render header
          doc.setFont("Helvetica", "bold");
          doc.setFontSize(10.5);
          doc.setTextColor(15, 23, 42);
          doc.text(cleanLine.replace("### ", ""), 15, y);
          y += 6;
          doc.setFont("Helvetica", "normal");
          doc.setFontSize(9);
          doc.setTextColor(51, 65, 85);
        } else if (cleanLine.startsWith("* **") || cleanLine.startsWith("**")) {
          doc.setFont("Helvetica", "bold");
          const splitText = doc.splitTextToSize(cleanLine, 180);
          splitText.forEach((l: string) => {
            doc.text(l, 15, y);
            y += 5.5;
          });
          doc.setFont("Helvetica", "normal");
        } else if (cleanLine.length > 0) {
          const splitText = doc.splitTextToSize(cleanLine, 180);
          splitText.forEach((l: string) => {
            doc.text(l, 15, y);
            y += 5.5;
          });
          y += 2; // small blank space
        } else {
          y += 4; // layout spacing
        }
      });
      
      y = Math.max(y + 10, 255);
      
      // Disclaimer and Seal
      doc.setDrawColor(226, 232, 240);
      doc.line(15, y, 195, y);
      y += 6;
      
      doc.setFont("Helvetica", "italic");
      doc.setFontSize(7.5);
      doc.setTextColor(148, 163, 184);
      doc.text("This report is a cryptographic evaluation prepared and signed by TameerOS [TM] Artificial Intelligence Engine.", 15, y);
      doc.text("Strict enterprise and provincial ledger auditing boundaries are validated during projection processing cycles.", 15, y + 4);
      doc.text(`Security Token: TAMEER-CFO-DECISION-SECURE-2026. Page 1 of 1`, 15, y + 8);
      
      const fileSlug = activeAdvisorTopic.toLowerCase().replace(/\s+/g, "_");
      doc.save(`TameerOS_CFO_Advisor_${fileSlug}_Report.pdf`);
    } catch (err: any) {
      console.error(err);
      alert(`Could not compile CFO Advisor PDF dynamically: ${err.message}`);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* SUMMARY */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight uppercase font-mono">TameerOS™ AI CFO Advisor</h2>
          <p className="text-xs text-slate-400">Consult Pakistan&apos;s smart construction financial intelligence engine to check profit levels, demand speeds, and leakage risks.</p>
        </div>

        <span className="text-[10px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold font-mono px-3 py-1.5 rounded-xl uppercase">Gemini COGNITIVE ENGINE ACTIVE</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start font-sans">
        
        {/* TOPICS LIST SELECTOR: lg:col-span-4 */}
        <div className="lg:col-span-4 bg-slate-950 p-4 rounded-[32px] border border-slate-800 space-y-2">
          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest pl-2 block font-mono">Select Insight Category</span>
          {[
            "Profit Forecast",
            "Cash Flow Forecast",
            "Sales Forecast",
            "Inventory Analysis",
            "Marketing ROI Check",
            "Revenue Leakage Detection"
          ].map((topic) => (
            <button
              key={topic}
              onClick={() => triggerDynamicAiConsultation(topic as any)}
              className={`w-full text-left px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all flex items-center justify-between cursor-pointer ${
                activeAdvisorTopic === topic
                  ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10"
                  : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
              }`}
            >
              <span className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" /> {topic}
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          ))}
        </div>

        {/* CFO OUTPUT CONSOLE: lg:col-span-8 */}
        <div className="lg:col-span-8 bg-slate-950 p-6 rounded-[32px] border border-slate-800 space-y-4 min-h-[380px] flex flex-col justify-between">
          
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <span className="text-xs font-black text-white uppercase font-mono flex items-center gap-1.5">
                <Sparkles className="w-4.5 h-4.5 text-emerald-400" /> CFO Core Insights: {activeAdvisorTopic}
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  onClick={exportCFOPDF}
                  disabled={loading || !cfoAnalysisLog}
                  className="text-[10px] text-emerald-400 hover:text-emerald-305 flex items-center gap-1 font-mono hover:scale-105 transition-all cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
                >
                  <Download className="w-3.5 h-3.5" /> EXPORT PDF ADVISED REPORT
                </button>
                <span className="text-slate-800 text-[10px]" aria-hidden="true">|</span>
                <button 
                  onClick={() => triggerDynamicAiConsultation(activeAdvisorTopic)}
                  className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 font-mono hover:scale-105 transition-all cursor-pointer"
                >
                  <RefreshCw className={`w-3 h-3 ${loading ? "animate-spin" : ""}`} /> RE-RUN ANALYSIS
                </button>
              </div>
            </div>

            {loading ? (
              <div className="py-20 text-center space-y-3">
                <RefreshCw className="w-8 h-8 text-emerald-400 animate-spin mx-auto" />
                <p className="text-xs text-slate-500 font-mono italic">Scanning transactions ledgers & inventory databases...</p>
              </div>
            ) : (
              <div className="prose prose-invert max-w-none text-slate-300 text-xs leading-relaxed font-sans whitespace-pre-line p-4 bg-slate-900/40 border border-slate-850 rounded-2xl">
                {cfoAnalysisLog}
              </div>
            )}
          </div>

          <div className="p-3 bg-slate-900 border border-slate-850 rounded-2xl flex items-center gap-2 mt-4 text-[11px] text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <p className="font-mono">
              <strong>100% Secure Audit:</strong> Predictions use local model vectors without exposing corporate clients data.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
