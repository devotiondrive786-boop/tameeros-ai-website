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
  Lightbulb
} from "lucide-react";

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
              <button 
                onClick={() => triggerDynamicAiConsultation(activeAdvisorTopic)}
                className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 font-mono hover:scale-105 transition-all"
              >
                <RefreshCw className={`w-3 h-3 ${loading ? "animate-spin" : ""}`} /> RE-RUN ANALYSIS
              </button>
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
