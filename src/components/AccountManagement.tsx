import React, { useState } from "react";
import { Financials, AccountAllocation, Employee, Campaign, Reminder, WorkforceSuggestion } from "../types";
import { Sliders, Calendar, ShieldAlert, BadgePercent, TrendingUp, Users, Settings, Wrench, Edit3, Save, Sparkles, AlertCircle, ArrowRight, Check } from "lucide-react";

interface AccountManagementProps {
  financials: Financials;
  allocations: AccountAllocation;
  employees: Employee[];
  campaigns: Campaign[];
  reminders: Reminder[];
  onUpdateAllocations: (allocs: AccountAllocation) => void;
  onOptimizeEmployee: (empId: string) => void;
  onToggleReminder: (reminderId: string) => void;
}

export default function AccountManagement({
  financials,
  allocations,
  employees,
  campaigns,
  reminders,
  onUpdateAllocations,
  onOptimizeEmployee,
  onToggleReminder
}: AccountManagementProps) {
  const [editingRatio, setEditingRatio] = useState(false);
  const [tempAlloc, setTempAlloc] = useState<AccountAllocation>({ ...allocations });
  const [scannedSuggestions, setScannedSuggestions] = useState<WorkforceSuggestion[]>([]);
  const [scanningWorkforce, setScanningWorkforce] = useState(false);

  const handleRatioSave = () => {
    const total = 
      tempAlloc.taxPercent + 
      tempAlloc.marketingPercent + 
      tempAlloc.profitPercent + 
      tempAlloc.payrollPercent + 
      tempAlloc.operationsPercent;

    if (total !== 100) {
      alert(`Allocation ratios must sum up to exactly 100%. Current sum: ${total}%`);
      return;
    }
    onUpdateAllocations(tempAlloc);
    setEditingRatio(false);
  };

  const handleFetchOptimization = async () => {
    setScanningWorkforce(true);
    try {
      const response = await fetch("/api/payroll-suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ employees })
      });
      const data = await response.json();
      if (data.suggestions) {
        setScannedSuggestions(data.suggestions);
      }
    } catch (e) {
      console.error(e);
      // Fallback suggestions
      setScannedSuggestions([
        {
          id: "p1",
          task: "Manual bookkeeping ledger transfer",
          role: "Administrative Assistant",
          automationPath: "Use automated Bank OCR scraping and native Profit First CSV ingestion.",
          potentialSavingStr: "Rs. 18,000 / month",
          feasibility: "High"
        },
        {
          id: "p2",
          task: "Outbound customer cold emailing",
          role: "Marketing & Graphics Lead",
          automationPath: "Enable drip email sequence triggers with Gen-AI context variables.",
          potentialSavingStr: "Rs. 25,000 / month",
          feasibility: "High"
        }
      ]);
    } finally {
      setScanningWorkforce(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Percentage Allocations Adjuster Block */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
              <Sliders className="w-5 h-5 text-emerald-600" /> Smart Account Allocation Ratios
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Define your operational flow limits. Ratios MUST sum up to exactly 100%.</p>
          </div>
          {!editingRatio ? (
            <button
              onClick={() => {
                setTempAlloc({ ...allocations });
                setEditingRatio(true);
              }}
              className="px-3 py-1.5 border border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" /> Adjust Percentages
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={() => setEditingRatio(false)}
                className="px-3 py-1.5 border border-slate-200 text-slate-500 hover:bg-slate-50 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleRatioSave}
                className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" /> Save Changes
              </button>
            </div>
          )}
        </div>

        {/* Real-time status sum indicator */}
        {editingRatio && (
          <div className="mb-4 text-xs font-semibold p-2.5 bg-slate-50 rounded border border-slate-200">
            Total Status Indicator:{" "}
            <span
              className={
                tempAlloc.taxPercent +
                  tempAlloc.marketingPercent +
                  tempAlloc.profitPercent +
                  tempAlloc.payrollPercent +
                  tempAlloc.operationsPercent ===
                100
                  ? "text-emerald-600"
                  : "text-red-600 animate-pulse"
              }
            >
              {tempAlloc.taxPercent +
                tempAlloc.marketingPercent +
                tempAlloc.profitPercent +
                tempAlloc.payrollPercent +
                tempAlloc.operationsPercent}
              %
            </span>{" "}
            (Target: 100%)
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-6">
          {/* Slider inputs or status indicators */}
          {[
            {
              key: "taxPercent" as keyof AccountAllocation,
              label: "Tax & FBR Levies",
              color: "amber",
              info: "Auto-reserved for withholding levies, PRA services tax, and FBR filings.",
              balance: financials.taxAccount
            },
            {
              key: "marketingPercent" as keyof AccountAllocation,
              label: "Agents & Commissions",
              color: "purple",
              info: "Acquisition budgets, builder commissions, and plot booking campaigns.",
              balance: financials.marketingAccount
            },
            {
              key: "profitPercent" as keyof AccountAllocation,
              label: "Equity Profit Lock",
              color: "emerald",
              info: "Planned equity profit from day one. Saved securely on every installment received.",
              balance: financials.profitAccount
            },
            {
              key: "payrollPercent" as keyof AccountAllocation,
              label: "Wages & Site Labor",
              color: "blue",
              info: "Senior engineers, site supervisor wages, and contractor labor fees.",
              balance: financials.payrollAccount
            },
            {
              key: "operationsPercent" as keyof AccountAllocation,
              label: "Materials & Land",
              color: "slate",
              info: "Site construction materials, steel bulk supply, bricks, cement, scaffold rent.",
              balance: financials.operationsAccount
            }
          ].map((item) => {
            const val = editingRatio ? tempAlloc[item.key] : allocations[item.key];
            const colorClass = 
              item.color === "emerald" ? "text-emerald-600 bg-emerald-50" :
              item.color === "amber" ? "text-amber-600 bg-amber-50" :
              item.color === "purple" ? "text-purple-600 bg-purple-50" :
              item.color === "blue" ? "text-blue-600 bg-blue-50" : "text-slate-600 bg-slate-50";

            return (
              <div key={item.key} className="bg-slate-50 p-4 rounded-xl border border-slate-200/60 relative">
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${colorClass}`}>
                  {item.label}
                </span>
                
                <p className="text-[10px] text-slate-400 mt-1 min-h-[30px] leading-tight">{item.info}</p>
                <div className="my-3">
                  <span className="text-xs text-slate-400 block font-medium">Allocation Percentage</span>
                  <div className="flex gap-2 items-center mt-1">
                    {editingRatio ? (
                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="5"
                        value={val}
                        onChange={(e) => setTempAlloc({ ...tempAlloc, [item.key]: parseInt(e.target.value) })}
                        className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                      />
                    ) : (
                      <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            item.color === "emerald" ? "bg-emerald-500" :
                            item.color === "amber" ? "bg-amber-500" :
                            item.color === "purple" ? "bg-purple-500" :
                            item.color === "blue" ? "bg-blue-500" : "bg-slate-500"
                          }`}
                          style={{ width: `${val}%` }}
                        ></div>
                      </div>
                    )}
                    <span className="text-sm font-bold font-mono text-slate-800 shrink-0">{val}%</span>
                  </div>
                </div>

                <div className="mt-2 pt-2 border-t border-slate-200/80">
                  <span className="text-[9px] text-slate-400 block font-medium">Current Balance</span>
                  <span className="text-sm font-bold font-mono text-slate-900 block mt-0.5 uppercase">
                    Rs. {item.balance.toLocaleString()}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2 Grid Columns: Tax/Marketing and Payroll */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Tax Rules & Marketing ROI campaigns */}
        <div className="space-y-6">
          {/* Tax Account Metrics */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5 mb-3">
              <BadgePercent className="w-4.5 h-4.5 text-amber-500" /> Tax Reserve & Liability Control
            </h4>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/60">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Tax Deposits (YTD)</span>
                <span className="text-base font-bold font-mono text-slate-800 block mt-1">
                  Rs. {financials.taxYtd.toLocaleString()}
                </span>
                <span className="text-[9px] text-slate-400">Total withheld from invoices</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/60">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Estimated Liability</span>
                <span className="text-base font-bold font-mono text-amber-600 block mt-1">
                  Rs. {financials.taxLiabilityEstimated.toLocaleString()}
                </span>
                <span className="text-[9px] text-amber-600 font-medium">Deficit: Rs. {(financials.taxLiabilityEstimated - financials.taxAccount).toLocaleString()}</span>
              </div>
            </div>

            {/* Reminders List */}
            <div className="space-y-2.5">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Advanced Tax Reminders</span>
              {reminders.map((rem) => (
                <div key={rem.id} className="flex justify-between items-center bg-slate-50/50 p-2.5 rounded-lg border border-slate-150 text-xs">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={rem.completed}
                      onChange={() => onToggleReminder(rem.id)}
                      className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 w-4 h-4 cursor-pointer"
                    />
                    <div>
                      <p className={`font-medium ${rem.completed ? "line-through text-slate-400" : "text-slate-800"}`}>
                        {rem.title}
                      </p>
                      <span className="text-[9px] text-slate-400">Due: {rem.dueDate}</span>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-slate-700">Rs. {rem.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Marketing Campaigns Account Metrics */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5 mb-3">
              <TrendingUp className="w-4.5 h-4.5 text-purple-600" /> Marketing Budget & ROI Tracker
            </h4>
            <div className="space-y-3">
              {campaigns.map((c) => (
                <div key={c.id} className="bg-slate-50 p-3 rounded-lg border border-slate-200/60 text-xs space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex gap-1.5 items-center">
                      <span className="font-bold text-slate-800">{c.name}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                        c.status === "Active" ? "bg-emerald-100 text-emerald-800" :
                        c.status === "Completed" ? "bg-blue-100 text-blue-800" : "bg-slate-200 text-slate-600"
                      }`}>
                        {c.status}
                      </span>
                    </div>
                    <span className="font-mono text-slate-500">ROI: <strong className={c.roi >= 2.0 ? "text-emerald-600" : "text-amber-600"}>{c.roi}x</strong></span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] text-slate-500 border-t border-slate-100">
                    <div>
                      <span>Budget:</span>
                      <strong className="block font-sans text-slate-700 font-semibold">Rs. {c.budget.toLocaleString()}</strong>
                    </div>
                    <div>
                      <span>Spent:</span>
                      <strong className="block font-sans text-slate-700 font-semibold">Rs. {c.spent.toLocaleString()}</strong>
                    </div>
                    <div>
                      <span>Leads Generated:</span>
                      <strong className="block font-sans text-slate-700 font-semibold">{c.leadsGenerated} leads</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Payroll Account & Workforce AI Optimization */}
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <Users className="w-4.5 h-4.5 text-blue-500" /> Workforce & Salaries Ledger
              </h4>
              <button
                type="button"
                onClick={handleFetchOptimization}
                disabled={scanningWorkforce}
                className="bg-slate-900 text-white font-bold text-[10px] px-2.5 py-1.5 rounded uppercase tracking-wider flex items-center gap-1 hover:bg-slate-800 cursor-pointer disabled:opacity-50"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                {scanningWorkforce ? "Analyzing Workforce..." : "AI Task Optimization"}
              </button>
            </div>

            {/* Member List */}
            <div className="space-y-2.5 mb-5">
              {employees.map((emp) => (
                <div key={emp.id} className="flex justify-between items-center bg-slate-50/70 p-3 rounded-lg border border-slate-150 text-xs">
                  <div>
                    <p className="font-bold text-slate-800">{emp.name}</p>
                    <p className="text-[10px] text-slate-500">{emp.role} • Attendance: {emp.attendance}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-slate-700">Rs. {emp.salary.toLocaleString()}/mo</span>
                    {emp.isOptimized ? (
                      <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-1.5 py-0.5 rounded">
                        AUTOPILOT CHANNELS ACTIVE
                      </span>
                    ) : (
                      <button
                        onClick={() => onOptimizeEmployee(emp.id)}
                        className="bg-blue-50 hover:bg-blue-100 hover:text-blue-900 text-blue-700 font-semibold text-[10px] px-1.5 py-1 rounded border border-blue-200 cursor-pointer"
                      >
                        Reduce Cost
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Workforce optimization alert / results section */}
            <div className="bg-slate-900 text-slate-100 rounded-xl p-4 border border-slate-800">
              <span className="text-[9px] bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20 px-2 py-0.5 rounded tracking-wider uppercase">
                AI CFO Workforce Insights
              </span>
              
              {scannedSuggestions.length === 0 ? (
                <div className="mt-2 text-xs text-slate-400">
                  <p>Click "AI Task Optimization" above to scan roles and identify redundant clerical and email tasks that can be fully automated via Gemini workflows to slash payroll overhead.</p>
                </div>
              ) : (
                <div className="mt-3 space-y-3">
                  {scannedSuggestions.map((s) => (
                    <div key={s.id} className="bg-slate-950 p-2.5 rounded border border-slate-800 text-xs space-y-1">
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="font-bold text-emerald-400">Save {s.potentialSavingStr}</span>
                        <span className="px-1 bg-emerald-950 border border-emerald-800 text-white rounded text-[8px] font-mono leading-none py-0.5">
                          Feasibility: {s.feasibility}
                        </span>
                      </div>
                      <p className="text-slate-200 font-bold">Automate: {s.task}</p>
                      <p className="text-[10px] text-slate-400">{s.automationPath}</p>
                    </div>
                  ))}
                  <div className="pt-2 text-[10px] text-slate-500 italic text-center">
                    Integrating automated CRM workflow schedule reduces manual follow-up logs up to 15 hours / week.
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
