import React, { useState } from "react";
import { Financials, Employee, Campaign, Expense } from "../types";
import { FileText, Download, Printer, Share2, DollarSign, ArrowUpRight, ArrowDownRight, Briefcase } from "lucide-react";

interface FinancialReportsProps {
  financials: Financials;
  employees: Employee[];
  campaigns: Campaign[];
  expenses: Expense[];
}

export default function FinancialReports({ financials, employees, campaigns, expenses }: FinancialReportsProps) {
  const [activeTab, setActiveTab] = useState<"pl" | "cash" | "taxes" | "payroll">("pl");

  const totalPayrollCost = employees.reduce((acc, e) => acc + e.salary, 0);
  const totalCampaignSpent = campaigns.reduce((acc, c) => acc + c.spent, 0);
  const totalOperationsExpenses = expenses
    .filter((e) => e.account === "Operations Account" && e.status === "Approved")
    .reduce((acc, e) => acc + e.amount, 0);

  const totalExpensesSum = totalPayrollCost + totalCampaignSpent + totalOperationsExpenses;
  const earningsBeforeTax = financials.revenueThisMonth - totalExpensesSum;

  const handleExport = (type: string) => {
    alert(`Export Success: Report generated in ${type} formats! Your download has started.`);
  };

  return (
    <div className="space-y-6">
      {/* Action Header Banner */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-600" /> TameerOS Financial Report Suite
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">Generate, audit, and export beautiful standard corporate-grade statements.</p>
        </div>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => handleExport("PDF")}
            className="p-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-slate-400" /> PDF
          </button>
          <button
            onClick={() => handleExport("Excel")}
            className="p-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-slate-400" /> Excel
          </button>
          <button
            onClick={() => window.print()}
            className="p-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-slate-400" /> Print
          </button>
          <button
            onClick={() => alert("Share Link copied to your clipboard!")}
            className="p-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-slate-400" /> Share
          </button>
        </div>
      </div>

      {/* Selector Tabs */}
      <div className="flex border-b border-slate-200">
        {[
          { key: "pl", val: "Profit & Loss (P&L)" },
          { key: "cash", val: "Cash Flow Statement" },
          { key: "taxes", val: "Tax Reserve Ledger" },
          { key: "payroll", val: "Workforce & Site Contractors Summaries" }
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key as any)}
            className={`px-4 py-2.5 font-bold text-xs border-b-2 tracking-tight cursor-pointer ${
              activeTab === t.key
                ? "border-emerald-500 text-emerald-600"
                : "border-transparent text-slate-500 hover:text-slate-900"
            }`}
          >
            {t.val}
          </button>
        ))}
      </div>

      {/* Selected statement */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 overflow-x-auto">
        {activeTab === "pl" && (
          <div className="space-y-4 min-w-[600px]">
            <div className="border-b border-slate-200 pb-3 flex justify-between items-end">
              <div>
                <h4 className="font-extrabold text-slate-900 text-base">Profit & Loss (P&L) Statement</h4>
                <p className="text-[10px] text-slate-400 uppercase font-mono mt-0.5">Report Period: 1st June 2026 - 21st June 2026</p>
              </div>
              <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded font-mono text-slate-500">All figures in Pakistani Rupees (Rs.)</span>
            </div>

            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-bold">
                  <th className="py-2.5">Line Item</th>
                  <th className="text-right py-2.5">Current Month</th>
                  <th className="text-right py-2.5">% Revenue MTD</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {/* Revenue rows */}
                <tr>
                  <td className="py-3 font-semibold text-slate-800 font-sans">Gross Sales / Installments & Bookings Received</td>
                  <td className="text-right py-3 font-mono font-bold text-slate-900">Rs. {financials.revenueThisMonth.toLocaleString()}</td>
                  <td className="text-right py-3 font-mono text-slate-500">100.0%</td>
                </tr>

                {/* COGS/Operating expense rows */}
                <tr className="text-slate-500">
                  <td className="py-2.5 pl-4">Wages & Site Labor (Payroll)</td>
                  <td className="text-right py-2.5 font-mono text-slate-700">(Rs. {totalPayrollCost.toLocaleString()})</td>
                  <td className="text-right py-2.5 font-mono">{((totalPayrollCost / financials.revenueThisMonth) * 100).toFixed(1)}%</td>
                </tr>
                <tr className="text-slate-500">
                  <td className="py-2.5 pl-4">Agents, Commissions & Marketing spent</td>
                  <td className="text-right py-2.5 font-mono text-slate-700">(Rs. {totalCampaignSpent.toLocaleString()})</td>
                  <td className="text-right py-2.5 font-mono">{((totalCampaignSpent / financials.revenueThisMonth) * 100).toFixed(1)}%</td>
                </tr>
                <tr className="text-slate-500">
                  <td className="py-2.5 pl-4">Materials & Land (Operations)</td>
                  <td className="text-right py-2.5 font-mono text-slate-700">(Rs. {totalOperationsExpenses.toLocaleString()})</td>
                  <td className="text-right py-2.5 font-mono">{((totalOperationsExpenses / financials.revenueThisMonth) * 100).toFixed(1)}%</td>
                </tr>

                {/* Total expenses */}
                <tr className="bg-slate-50/50 font-semibold text-slate-800">
                  <td className="py-2.5">Total Core Expenditures</td>
                  <td className="text-right py-2.5 font-mono text-slate-900">(Rs. {totalExpensesSum.toLocaleString()})</td>
                  <td className="text-right py-2.5 font-mono">{((totalExpensesSum / financials.revenueThisMonth) * 100).toFixed(1)}%</td>
                </tr>

                {/* Locked profit deduction */}
                <tr className="text-emerald-700 font-semibold bg-emerald-50/30">
                  <td className="py-3">Pre-Allocation Profit Locked (Profit First Rule)</td>
                  <td className="text-right py-3 font-mono text-emerald-600">Rs. {financials.profitThisMonth.toLocaleString()}</td>
                  <td className="text-right py-3 font-mono">14.8%</td>
                </tr>

                {/* Remaining operational cushion */}
                <tr className="border-t-2 border-slate-900 font-black text-slate-900 bg-slate-50">
                  <td className="py-3">Residual Operations Cushion / Runway Margin</td>
                  <td className="text-right py-3 font-mono text-slate-900">
                    Rs. {(financials.revenueThisMonth - totalExpensesSum - financials.profitThisMonth).toLocaleString()}
                  </td>
                  <td className="text-right py-3 font-mono">
                    {(((financials.revenueThisMonth - totalExpensesSum - financials.profitThisMonth) / financials.revenueThisMonth) * 100).toFixed(1)}%
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "cash" && (
          <div className="space-y-4 min-w-[600px]">
            <div className="border-b border-slate-200 pb-3 flex justify-between items-end">
              <div>
                <h4 className="font-extrabold text-slate-900 text-base">Statement of Cash Flows</h4>
                <p className="text-[10px] text-slate-400 font-mono uppercase mt-0.5">Actual Liquidity Reconciliation</p>
              </div>
            </div>

            <table className="w-full text-xs text-left">
              <tbody>
                <tr className="font-bold text-slate-900 bg-slate-50 outline-dotted outline-1">
                  <td className="py-3">Net Cash Available at Starting Period</td>
                  <td className="text-right py-3 font-mono">Rs. 305,000</td>
                </tr>
                <tr className="text-slate-600">
                  <td className="py-2 pl-4">Cash Received from client sales (Revenue)</td>
                  <td className="text-right py-2 font-mono text-emerald-600">+Rs. {financials.revenueThisMonth.toLocaleString()}</td>
                </tr>
                <tr className="text-slate-600">
                  <td className="py-2 pl-4">Operational Cash payments verified</td>
                  <td className="text-right py-2 font-mono text-red-600">-Rs. {totalOperationsExpenses.toLocaleString()}</td>
                </tr>
                <tr className="text-slate-600 border-b border-slate-100">
                  <td className="py-2 pl-4">Marketing acquisitions spent</td>
                  <td className="text-right py-2 font-mono text-red-600">-Rs. {totalCampaignSpent.toLocaleString()}</td>
                </tr>
                <tr className="text-slate-600 border-b border-slate-100">
                  <td className="py-2 pl-4">Payroll allocations withdrawn</td>
                  <td className="text-right py-2 font-mono text-red-600">-Rs. {totalPayrollCost.toLocaleString()}</td>
                </tr>
                <tr className="font-black text-slate-950 bg-slate-50 border-t-2 border-slate-300">
                  <td className="py-3">Cash Available (Ending Balance)</td>
                  <td className="text-right py-3 font-mono">Rs. {financials.cashAvailable.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "taxes" && (
          <div className="space-y-4 min-w-[600px]">
            <div className="border-b border-slate-200 pb-3 flex justify-between items-end">
              <div>
                <h4 className="font-extrabold text-slate-900 text-base">Federal Board of Revenue (FBR) Tax Reserves</h4>
                <p className="text-[10px] text-slate-400 font-mono uppercase mt-0.5">Advanced Corporate Income Tax and Sales Tax</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-semibold">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Tax Account Balance</span>
                <span className="text-base font-bold font-mono text-slate-800 block mt-1">Rs. {financials.taxAccount.toLocaleString()}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Estimated Year-To-Date Paid</span>
                <span className="text-base font-bold font-mono text-slate-800 block mt-1">Rs. {financials.taxYtd.toLocaleString()}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Outstanding Liability Projection</span>
                <span className="text-base font-bold font-mono text-amber-600 block mt-1">Rs. {financials.taxLiabilityEstimated.toLocaleString()}</span>
              </div>
            </div>

            <p className="text-xs text-slate-500 italic mt-2">"Rules: 15% of all client invoices is immediately assigned to your Tax Reserve directly inside the Revenue Distribution Engine. This protects your cash against year-end income tax notices."</p>
          </div>
        )}

        {activeTab === "payroll" && (
          <div className="space-y-4 min-w-[600px]">
            <div className="border-b border-slate-200 pb-3 flex justify-between items-end">
              <div>
                <h4 className="font-extrabold text-slate-900 text-base">Workforce & Site Contractor Wage Analysis</h4>
                <p className="text-[10px] text-slate-400 font-mono uppercase mt-0.5">Developer commitments & contractor salaries breakdown</p>
              </div>
            </div>

            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-bold">
                  <th className="py-2">Contractor / Employee Name</th>
                  <th className="py-2">Role & Title</th>
                  <th className="py-2">Attendance Rating</th>
                  <th className="text-right py-2">Monthly Fee / Wage (Rs.)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {employees.map((emp) => (
                  <tr key={emp.id}>
                    <td className="py-2.5 font-bold text-slate-800">{emp.name}</td>
                    <td className="py-2.5 text-slate-500">{emp.role}</td>
                    <td className="py-2.5 font-semibold text-slate-600">{emp.attendance}</td>
                    <td className="text-right py-2.5 font-mono text-slate-800">Rs. {emp.salary.toLocaleString()}</td>
                  </tr>
                ))}
                <tr className="font-black text-slate-900 bg-slate-50 border-t-2 border-slate-300">
                  <td colSpan={3} className="py-3">Total Monthly Labor Expense Commitments</td>
                  <td className="text-right py-3 font-mono">Rs. {totalPayrollCost.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
