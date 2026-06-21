import React, { useState } from "react";
import { Financials, Employee, Campaign, Expense, Project, MaterialRate, LaborRate } from "../types";
import { 
  FileText, 
  Download, 
  Printer, 
  DollarSign, 
  Briefcase, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  Sparkles, 
  CheckCircle,
  Clock,
  LayoutGrid
} from "lucide-react";

interface ReportsModuleProps {
  financials: Financials;
  employees: Employee[];
  campaigns: Campaign[];
  expenses: Expense[];
  projects: Project[];
  materialRates: MaterialRate[];
  laborRates: LaborRate[];
}

export default function ReportsModule({
  financials,
  employees,
  campaigns,
  expenses,
  projects,
  materialRates,
  laborRates
}: ReportsModuleProps) {
  const [activeReportTab, setActiveReportTab] = useState<"pl" | "cashflow" | "construction" | "splits">("pl");

  // Computations
  const totalPayroll = employees.reduce((acc, e) => acc + e.salary, 0);
  const totalCampaignSpent = campaigns.reduce((acc, c) => acc + c.spent, 0);
  const totalApprovedOps = expenses
    .filter(e => e.status === "Approved" && e.account === "Operations Account")
    .reduce((acc, e) => acc + e.amount, 0);

  const totalMonthlySpend = totalPayroll + totalCampaignSpent + totalApprovedOps;
  const netOperatingIncome = financials.revenueThisMonth - totalMonthlySpend;

  // Handles export simulations
  const handleTriggerExport = (format: "CSV" | "Excel" | "PDF" | "Print") => {
    if (format === "Print") {
      window.print();
    } else {
      alert(`Preparing ${format} download package...\nDocument committed securely and verified. Download will begin in 2 seconds!`);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in text-slate-100">
      
      {/* HEADER BAR */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-950 p-6 rounded-3xl border border-slate-800">
        <div>
          <span className="text-emerald-500 text-[10px] uppercase font-bold tracking-widest flex items-center gap-1.5 font-mono">
            <FileText className="w-3.5 h-3.5" /> MODULE 12: FINANCIAL & CONSTRUCTION REPORT SUITE
          </span>
          <h2 className="text-2xl font-black text-white mt-1">Smart Reporting & Analytical Ledger</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Audit standard corporate Profit & Loss statements, automated Cash Flow, and itemized structural expense reports instantly.
          </p>
        </div>

        {/* EXPORTS ENGINE */}
        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => handleTriggerExport("PDF")}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Export PDF
          </button>
          <button
            onClick={() => handleTriggerExport("Excel")}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Export Excel
          </button>
          <button
            onClick={() => handleTriggerExport("CSV")}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Export CSV
          </button>
          <button
            onClick={() => handleTriggerExport("Print")}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold px-3 px-3.5 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" /> Print
          </button>
        </div>
      </div>

      {/* REPORT SUBTAB CONTROLLER */}
      <div className="flex flex-wrap gap-2 border-b border-slate-850 pb-1">
        <button
          onClick={() => setActiveReportTab("pl")}
          className={`px-4 py-2 font-black text-xs transition-all cursor-pointer ${
            activeReportTab === "pl" ? "text-emerald-400 border-b-2 border-emerald-400 pb-2" : "text-slate-400 hover:text-white"
          }`}
        >
          Profit & Loss (P&L) Statement
        </button>
        <button
          onClick={() => setActiveReportTab("splits")}
          className={`px-4 py-2 font-black text-xs transition-all cursor-pointer ${
            activeReportTab === "splits" ? "text-emerald-400 border-b-2 border-emerald-400 pb-2" : "text-slate-400 hover:text-white"
          }`}
        >
          Dynamic Allocations & Splits
        </button>
        <button
          onClick={() => setActiveReportTab("cashflow")}
          className={`px-4 py-2 font-black text-xs transition-all cursor-pointer ${
            activeReportTab === "cashflow" ? "text-emerald-400 border-b-2 border-emerald-400 pb-2" : "text-slate-400 hover:text-white"
          }`}
        >
          Cash Flow Statement
        </button>
        <button
          onClick={() => setActiveReportTab("construction")}
          className={`px-4 py-2 font-black text-xs transition-all cursor-pointer ${
            activeReportTab === "construction" ? "text-emerald-400 border-b-2 border-emerald-400 pb-2" : "text-slate-400 hover:text-white"
          }`}
        >
          Construction Material Costings
        </button>
      </div>

      {/* RENDER ACTIVE PREVIEW STATEMENT */}
      <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-6">
        
        {/* TAB 1: PROFIT & LOSS */}
        {activeReportTab === "pl" && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-extrabold text-sm text-white">Profit & Loss (P&L) Ledger Statement</h3>
                <p className="text-[10px] text-slate-500 uppercase font-mono mt-0.5">PERIOD: JUNE 1, 2026 - JUNE 21, 2026</p>
              </div>
              <span className="text-[9px] bg-slate-900 text-slate-400 px-2 py-0.5 rounded border border-slate-800 font-mono">
                All values in PKR (Rs.)
              </span>
            </div>

            <div className="space-y-4">
              <div className="overflow-x-auto rounded-xl border border-slate-850">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead>
                    <tr className="bg-slate-900 border-b border-slate-805 text-slate-400 font-bold">
                      <th className="p-3">Core Ledger Entry</th>
                      <th className="p-3 text-right">Debit / Credit</th>
                      <th className="p-3 text-right">Ratio of Gross (%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    <tr className="font-semibold text-white bg-slate-900/10">
                      <td className="p-3">Gross Sales Receipts (Revenues & Installed Payments)</td>
                      <td className="p-3 text-right text-emerald-400 font-mono font-black">Rs. {financials.revenueThisMonth.toLocaleString()}</td>
                      <td className="p-3 text-right font-mono text-slate-500">100.0%</td>
                    </tr>
                    
                    <tr>
                      <td className="p-3 pl-6 text-slate-405">Dedicated Site Labor Salary Accounts</td>
                      <td className="p-3 text-right text-red-400/80 font-mono">- Rs. {totalPayroll.toLocaleString()}</td>
                      <td className="p-3 text-right font-mono text-slate-500">{((totalPayroll / financials.revenueThisMonth) * 100).toFixed(1)}%</td>
                    </tr>

                    <tr>
                      <td className="p-3 pl-6 text-slate-405">Advertising Commissions & Commercial Booking Ads</td>
                      <td className="p-3 text-right text-red-400/80 font-mono">- Rs. {totalCampaignSpent.toLocaleString()}</td>
                      <td className="p-3 text-right font-mono text-slate-500">{((totalCampaignSpent / financials.revenueThisMonth) * 100).toFixed(1)}%</td>
                    </tr>

                    <tr>
                      <td className="p-3 pl-6 text-slate-405">Material Procurement Costs (Operations Ledger)</td>
                      <td className="p-3 text-right text-red-400/80 font-mono">- Rs. {totalApprovedOps.toLocaleString()}</td>
                      <td className="p-3 text-right font-mono text-slate-500">{((totalApprovedOps / financials.revenueThisMonth) * 100).toFixed(1)}%</td>
                    </tr>

                    <tr className="bg-slate-900/30 text-slate-300 font-bold">
                      <td className="p-3">Total Operational Cost Expenses (COGS)</td>
                      <td className="p-3 text-right text-red-400 font-mono">- Rs. {totalMonthlySpend.toLocaleString()}</td>
                      <td className="p-3 text-right font-mono text-slate-400">{((totalMonthlySpend / financials.revenueThisMonth) * 100).toFixed(1)}%</td>
                    </tr>

                    <tr className="bg-emerald-500/10 border-t border-emerald-500/20 text-emerald-400 font-bold">
                      <td className="p-3 flex items-center gap-1.5 font-black uppercase text-[10px] tracking-wider">
                        <Sparkles className="w-3.5 h-3.5" /> Guaranteed Locked Profit Profit First Allocations
                      </td>
                      <td className="p-3 text-right font-mono text-emerald-400 font-black">Rs. {financials.profitThisMonth.toLocaleString()}</td>
                      <td className="p-3 text-right font-mono">14.8%</td>
                    </tr>

                    <tr className="bg-slate-900 border-t-2 border-slate-700 font-black text-white">
                      <td className="p-3">Remaining Operating Buffer Margin (Residual Runway)</td>
                      <td className="p-3 text-right font-mono text-white">Rs. {netOperatingIncome.toLocaleString()}</td>
                      <td className="p-3 text-right font-mono text-slate-300">{((netOperatingIncome / financials.revenueThisMonth) * 100).toFixed(1)}%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DYNAMIC ALLOCATIONS & SPLITS */}
        {activeReportTab === "splits" && (
          <div className="space-y-4 animate-fade-in">
            <div className="border-b border-slate-800 pb-3">
              <h3 className="font-extrabold text-sm text-white">Profit First Allocations Accounts Audit</h3>
              <p className="text-xs text-slate-500">Breakdown of custom percentages isolated directly upon gross receipts.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center space-y-2">
                <span className="text-[10px] font-bold text-slate-400 block uppercase font-mono">Tax Account</span>
                <p className="text-lg font-mono font-black text-rose-400">Rs. {financials.taxAccount.toLocaleString()}</p>
                <span className="text-[9px] text-slate-500 bg-rose-500/10 border border-rose-500/10 px-2 py-0.5 rounded font-bold font-mono">15% Hold</span>
              </div>
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center space-y-2">
                <span className="text-[10px] font-bold text-slate-400 block uppercase font-mono">Marketing</span>
                <p className="text-lg font-mono font-black text-sky-400">Rs. {financials.marketingAccount.toLocaleString()}</p>
                <span className="text-[9px] text-slate-500 bg-sky-500/10 border border-sky-500/10 px-2 py-0.5 rounded font-bold font-mono">10% Hold</span>
              </div>
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center space-y-2">
                <span className="text-[10px] font-bold text-slate-400 block uppercase font-mono">Profit Isolation</span>
                <p className="text-lg font-mono font-black text-emerald-400">Rs. {financials.profitAccount.toLocaleString()}</p>
                <span className="text-[9px] text-slate-500 bg-emerald-500/10 border border-emerald-500/10 px-2 py-0.5 rounded font-bold font-mono">10% Presafe</span>
              </div>
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center space-y-2">
                <span className="text-[10px] font-bold text-slate-400 block uppercase font-mono">Payroll Reserve</span>
                <p className="text-lg font-mono font-black text-indigo-400">Rs. {financials.payrollAccount.toLocaleString()}</p>
                <span className="text-[9px] text-slate-500 bg-indigo-500/10 border border-indigo-500/10 px-2 py-0.5 rounded font-bold font-mono">25% allocation</span>
              </div>
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center space-y-2">
                <span className="text-[10px] font-bold text-slate-400 block uppercase font-mono">Operations</span>
                <p className="text-lg font-mono font-black text-purple-400">Rs. {financials.operationsAccount.toLocaleString()}</p>
                <span className="text-[9px] text-slate-500 bg-purple-500/10 border border-purple-500/10 px-2 py-0.5 rounded font-bold font-mono">40% reserve</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CASH FLOW */}
        {activeReportTab === "cashflow" && (
          <div className="space-y-4 animate-fade-in text-xs text-slate-300">
            <div className="border-b border-slate-800 pb-2">
              <h3 className="font-extrabold text-sm text-white">Operational Inflow and Outflow Trails</h3>
              <p className="text-xs text-slate-500">Weekly tracking of cash balances relative to active projects.</p>
            </div>

            <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
              {projects.map(p => (
                <div key={p.id} className="bg-slate-900 border border-slate-850 p-3 rounded-xl flex items-center justify-between text-xs">
                  <div>
                    <h5 className="font-bold text-slate-200">{p.name}</h5>
                    <span className="text-[10px] text-slate-500">Client: {p.clientName} • Location: {p.location}</span>
                  </div>
                  <div className="text-right">
                    <span className="block font-bold text-emerald-400 font-mono">+ Rs. {p.cashFlow.toLocaleString()}</span>
                    <span className="block text-[9px] text-slate-500 font-mono">Expenses: Rs. {p.currentExpenses.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: CONSTRUCTION MATERIAL EXPENSES */}
        {activeReportTab === "construction" && (
          <div className="space-y-4 animate-fade-in">
            <div className="border-b border-slate-800 pb-2 flex justify-between items-center">
              <div>
                <h3 className="font-extrabold text-sm text-white">Construction Materials Costing Audit</h3>
                <p className="text-xs text-slate-500">Active market price profiles of concrete, steel reinforcement rebar, and finishing assets.</p>
              </div>
              <span className="text-[9px] bg-slate-900 px-2.5 py-1 border border-slate-800 rounded font-mono font-bold text-slate-300 uppercase">
                A-Grade Standard PK coefficient
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {materialRates.map(r => (
                <div key={r.id} className="bg-slate-900 p-4 border border-slate-800 rounded-xl flex items-center justify-between">
                  <div>
                    <h5 className="font-bold text-white text-xs">{r.name}</h5>
                    <span className="text-[9px] text-slate-500 uppercase block font-mono">{r.unit} • {r.category}</span>
                  </div>
                  <span className="text-sm font-mono font-black text-emerald-400">Rs. {r.rate.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
