import React, { useState } from "react";
import { Expense, ExpenseCategory } from "../types";
import { ShieldCheck, ShieldAlert, Plus, Coins, Play, Ban, CheckCircle, HelpCircle } from "lucide-react";

interface ExpenseApprovalProps {
  expenses: Expense[];
  onAddExpense: (expense: Omit<Expense, "id">) => void;
  onUpdateStatus: (expId: string, status: "Approved" | "Blocked") => void;
}

export default function ExpenseApproval({ expenses, onAddExpense, onUpdateStatus }: ExpenseApprovalProps) {
  const [title, setTitle] = useState("");
  const [vendor, setVendor] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<ExpenseCategory>("Essential");
  const [account, setAccount] = useState("Operations Account");
  const [validationMsg, setValidationMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !amount) return;

    const amt = parseFloat(amount);
    if (isNaN(amt) || amt <= 0) return;

    // Rule Checking: If marked "Not Required Now", Finance Approval is strictly Blocked
    let status: "Approved" | "Blocked" | "Pending" = "Pending";
    if (category === "Not Required Now") {
      status = "Blocked";
      setValidationMsg(`❌ Finance Approval Blocked! "${title}" is marked "Not Required Now" which violates Profit First discipline rules.`);
    } else {
      status = "Approved"; // Auto approve Essential or Growth for fluid demo
      setValidationMsg(`✅ Expense Approved successfully: Rs. ${amt.toLocaleString()} charged to ${account}.`);
    }

    onAddExpense({
      title,
      amount: amt,
      category,
      account,
      date: new Date().toISOString().split("T")[0],
      status,
      vendor: vendor || "Standard Vendor"
    });

    // Reset fields
    setTitle("");
    setVendor("");
    setAmount("");
    setTimeout(() => setValidationMsg(null), 6000);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Submit Form */}
        <div className="lg:col-span-5 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 text-sm mb-3">Submit Expense for Approval</h3>
          <p className="text-slate-500 text-xs mb-4">Add single expenditures to run the budget checker.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 block">Expense Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Mughal Foundation Steel Rebar, Brick supply, Site Office VIP sofa..."
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 focus:bg-white mt-1 text-slate-800"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 block">Amount (Rs.)</label>
                <input
                  type="number"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Rs. Amount"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 focus:bg-white mt-1 text-slate-800"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 block">Vendor Name</label>
                <input
                  type="text"
                  value={vendor}
                  onChange={(e) => setVendor(e.target.value)}
                  placeholder="e.g. Mughal Steel, Star Marketing..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 focus:bg-white mt-1 text-slate-800"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Taxonomy Category</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { cat: "Essential", desc: "No site construction without it" },
                  { cat: "Growth", desc: "Drives plot deposits & conversions" },
                  { cat: "Not Required Now", desc: "Luxury interior, non-urgent spend" }
                ].map((item) => (
                  <button
                    key={item.cat}
                    type="button"
                    onClick={() => setCategory(item.cat as ExpenseCategory)}
                    className={`p-2.5 rounded-lg border text-left flex flex-col justify-between h-20 cursor-pointer ${
                      category === item.cat
                        ? "bg-slate-900 border-slate-900 text-white"
                        : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                    }`}
                  >
                    <span className="text-[11px] font-bold block leading-none">{item.cat}</span>
                    <span className={`text-[8px] leading-tight block mt-1 ${category === item.cat ? "text-slate-300" : "text-slate-400"}`}>
                      {item.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block">Associate Account Charge</label>
              <select
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs mt-1 text-slate-800"
              >
                <option value="Operations Account">Materials & Land (Operations)</option>
                <option value="Marketing Account">Agents & Commissions (Marketing)</option>
                <option value="Payroll Account">Wages & Site Labor (Payroll)</option>
                <option value="Tax Account">Tax & FBR Levies (Tax)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 shadow-sm shadow-emerald-500/10 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Allocate & Screen Expense
            </button>
          </form>

          {validationMsg && (
            <div className={`mt-4 p-3 rounded-lg text-xs ${validationMsg.includes("Blocked") ? "bg-red-50 text-red-800 border border-red-200" : "bg-emerald-50 text-emerald-800 border border-emerald-250"}`}>
              {validationMsg}
            </div>
          )}
        </div>

        {/* Ledger */}
        <div className="lg:col-span-7 bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Discipline Ledger</h3>
              <p className="text-slate-500 text-xs">Only Essential and Growth expenses receive approval. Unnecessary luxury is frozen.</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 max-h-[460px] pr-1 scrollbar-thin scrollbar-thumb-slate-200">
            {expenses.map((exp) => (
              <div
                key={exp.id}
                className={`flex items-center justify-between p-3.5 rounded-xl border transition-all ${
                  exp.status === "Blocked"
                    ? "bg-red-50/45 border-red-150 opacity-80"
                    : exp.status === "Approved"
                    ? "bg-emerald-55 border-emerald-200"
                    : "bg-amber-50/50 border-amber-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                      exp.status === "Approved"
                        ? "bg-emerald-500"
                        : exp.status === "Blocked"
                        ? "bg-red-500"
                        : "bg-amber-500"
                    }`}
                  ></div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="font-bold text-xs text-slate-800">{exp.title}</p>
                      <span className="text-[10px] text-slate-400 font-medium">({exp.vendor})</span>
                    </div>
                    <div className="flex gap-2 items-center text-[10px] text-slate-500 mt-1">
                      <span className="px-1.5 py-0.5 rounded bg-slate-100 uppercase tracking-wide font-semibold text-[9px]">
                        {exp.category}
                      </span>
                      <span>•</span>
                      <span>{exp.account}</span>
                      <span>•</span>
                      <span>{exp.date}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="font-mono font-bold text-xs text-slate-900 shrink-0">
                    Rs. {exp.amount.toLocaleString()}
                  </span>
                  
                  {exp.status === "Blocked" ? (
                    <span className="text-[9px] bg-red-100 text-red-800 font-extrabold px-2 py-1 rounded inline-flex items-center gap-1">
                      <Ban className="w-3 h-3" /> LOCKED
                    </span>
                  ) : exp.status === "Approved" ? (
                    <span className="text-[9px] bg-emerald-100 text-emerald-800 font-extrabold px-2 py-1 rounded inline-flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> ACTIVE
                    </span>
                  ) : (
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => onUpdateStatus(exp.id, "Approved")}
                        className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-[9px] px-1.5 py-0.5 rounded"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => onUpdateStatus(exp.id, "Blocked")}
                        className="bg-red-500 hover:bg-red-400 text-white font-bold text-[9px] px-1.5 py-0.5 rounded"
                      >
                        Block
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200/80 text-[10px] text-slate-500 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Auto-moderation guarantees that luxury and optional expenditures cannot draw money from either Profit or Tax pools.
          </div>
        </div>

      </div>
    </div>
  );
}
