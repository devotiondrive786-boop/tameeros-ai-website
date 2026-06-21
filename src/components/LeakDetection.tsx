import React, { useState } from "react";
import { Expense, Financials, Leak } from "../types";
import { ShieldAlert, AlertCircle, RefreshCw, Zap, ShieldCheck, Check } from "lucide-react";

interface LeakDetectionProps {
  expenses: Expense[];
  financials: Financials;
}

export default function LeakDetection({ expenses, financials }: LeakDetectionProps) {
  const [leaks, setLeaks] = useState<Leak[]>([
    {
      id: "l1",
      title: "Duplicate Scaffold & Formwork Rental Fees",
      description: "Simultaneous active rental payments found for both 'Capital Formwork Renters' and 'Elite Scaffolding Corp' for overlapping site construction phases.",
      severity: "danger",
      account: "Operations Account (Materials & Land)",
      amountStr: "Rs. 74,000 / month",
      action: "Consolidate scaffolding leasing agreements immediately with one vendor and terminate the secondary lease."
    },
    {
      id: "l2",
      title: "Broker Ad Spend Non-Retainer Overrun",
      description: "Ad spend on launch campaign 'Plaza Broker Outbound Cold-Call Campaign' is trailing extremely low ROI (0.9x) but is continuing automatic daily charges.",
      severity: "warning",
      account: "Marketing Account (Agents & Commissions)",
      amountStr: "Rs. 18,500 overspend",
      action: "Pause the automated dialer ad campaign and shift commissions strictly to a closing-only success fee basis."
    },
    {
      id: "l3",
      title: "Delayed PRA Construction Services Tax Withholding",
      description: "PRA site tax reserve account balance is trailing calculated 15% minimum threshold compared to building contractor margins.",
      severity: "warning",
      account: "Tax Account (Tax & FBR Levies)",
      amountStr: "Rs. 125,000 deficit",
      action: "Perform a mandatory deposit transfer of Rs. 125,000 from Operations to Tax to avoid late penalties."
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [closedLeaks, setClosedLeaks] = useState<string[]>([]);
  const [customFeedback, setCustomFeedback] = useState<string | null>(null);

  const handleScan = async () => {
    setLoading(true);
    setCustomFeedback(null);
    try {
      const response = await fetch("/api/leak-scanner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expenses, financials })
      });
      const data = await response.json();
      if (data.leaks) {
        setLeaks(data.leaks);
        setCustomFeedback("🔍 Fresh financial audit complete! Gemini has identified active leaks and potential savings priorities.");
      }
    } catch (e) {
      console.error(e);
      setCustomFeedback("⚠️ Could not reach live audit engine. Showing local cached warnings.");
    } finally {
      setLoading(false);
    }
  };

  const handleCloseLeak = (id: string, leakTitle: string) => {
    setClosedLeaks((prev) => [...prev, id]);
    alert(`Success: Close request processed! Action step [${leakTitle}] marked resolved.`);
  };

  return (
    <div className="space-y-6">
      {/* Visual leak banner */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-500" /> AI Leak Scanner & Forensic Auditing
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">TameerOS automatically scans construction site contractor contracts, brokerage commissions, and material supply overruns to flag cash leaks.</p>
        </div>
        <button
          onClick={handleScan}
          disabled={loading}
          className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-4 py-2.5 rounded-lg flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin text-emerald-400" : ""}`} />
          {loading ? "Sweeping Invoices..." : "Trigger AI Leak Scan"}
        </button>
      </div>

      {customFeedback && (
        <div className="p-3 bg-indigo-50 border border-indigo-200 text-indigo-800 rounded-lg text-xs font-semibold animate-fade-in">
          {customFeedback}
        </div>
      )}

      {/* Main Leaks List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Leaks display */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Active Leak Audit Logs</span>
              <span className="text-xs text-slate-500">{leaks.length - closedLeaks.length} unresolved threads</span>
            </div>

            <div className="space-y-4">
              {leaks.map((l) => {
                const isClosed = closedLeaks.includes(l.id);
                if (isClosed) return null;

                const isDanger = l.severity === "danger" || l.severity === "high";

                return (
                  <div
                    key={l.id}
                    className={`p-4 rounded-xl border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all ${
                      isDanger ? "bg-red-50/40 border-red-200" : "bg-amber-50/40 border-amber-200"
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex gap-2 items-center flex-wrap">
                        <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                          isDanger ? "bg-red-150 text-red-700" : "bg-amber-150 text-amber-700"
                        }`}>
                          {isDanger ? "🚨 CRITICAL OUTFLOW" : "⚠️ WARNING"}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">• {l.account}</span>
                      </div>
                      <h4 className="font-extrabold text-slate-900 text-sm leading-tight">{l.title}</h4>
                      <p className="text-xs text-slate-600 leading-normal">{l.description}</p>
                      
                      <div className="pt-2 text-[11px] text-slate-500">
                        <span className="font-semibold text-slate-800">Resolution Path:</span> {l.action}
                      </div>
                    </div>

                    <div className="sm:text-right flex sm:flex-col items-end gap-3 sm:gap-1.5 justify-between w-full sm:w-auto mt-2 sm:mt-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-dashed border-slate-200">
                      <div>
                        <span className="text-[9px] text-slate-400 block uppercase font-bold">Wasted Cashflow</span>
                        <span className="font-mono font-bold text-sm text-red-600 block leading-tight">{l.amountStr}</span>
                      </div>
                      <button
                        onClick={() => handleCloseLeak(l.id, l.title)}
                        className="bg-slate-950 hover:bg-slate-800 text-white font-bold text-[10px] px-2.5 py-1.5 rounded uppercase tracking-wider shadow-sm cursor-pointer"
                      >
                        Plug Outflow
                      </button>
                    </div>
                  </div>
                );
              })}

              {leaks.length === closedLeaks.length && (
                <div className="p-8 text-center bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-150">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3 text-emerald-600">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <p className="font-bold text-sm">Perfect Score Achieve!</p>
                  <p className="text-xs text-emerald-600 mt-1">All flagged financial leaks and duplicate bills are plugged. Your runway looks solid.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Proactive Alerts & Tips */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900 text-amber-300 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider mb-2">
                <AlertCircle className="w-4 h-4 text-amber-400 animate-pulse" /> Leak Alerts
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex gap-2 items-start">
                  <span className="text-amber-400 mt-0.5">•</span>
                  <span><strong>Broker Ad Spend Overrun:</strong> Campaigns with budget trailing under 1.0x ROI are drawing active reserves.</span>
                </li>
                <li className="flex gap-2 items-start">
                  <span className="text-amber-400 mt-0.5">•</span>
                  <span><strong>Site Wages Over Target:</strong> Active payroll allocations exceed strict developer wage cap margin guidelines.</span>
                </li>
                <li className="flex gap-2 items-start">
                  <span className="text-amber-400 mt-0.5">•</span>
                  <span><strong>Tax Reserve Shortage:</strong> Underpaid PRA/LDA advance liability estimates show Rs. 125,000 deficit.</span>
                </li>
                <li className="flex gap-2 items-start">
                  <span className="text-amber-400 mt-0.5">•</span>
                  <span><strong>Offline Allocation Skip:</strong> Cash plot installment deposits bypassed direct automatic profit splits.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-3">Leak Resolution Impact</span>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-600">Redundant scaffolding leases cut:</span>
                <span className="font-mono font-bold text-slate-800">Rs. 74,000/mo</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-600">Commissions re-negotiated:</span>
                <span className="font-mono font-bold text-slate-800">Rs. 18,500/mo</span>
              </div>
              <div className="flex justify-between items-center text-xs border-t border-slate-100 pt-2.5">
                <span className="font-bold text-slate-800">Projected Run Savings:</span>
                <span className="font-mono font-extrabold text-emerald-600 text-sm">Rs. 92,500/mo</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
