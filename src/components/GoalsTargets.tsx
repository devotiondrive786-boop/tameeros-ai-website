import React, { useState } from "react";
import { Financials, Goal } from "../types";
import { Target, TrendingUp, Sparkles, Award, Compass, Calculator } from "lucide-react";

interface GoalsTargetsProps {
  financials: Financials;
  goals: Goal;
  onUpdateGoals: (goals: Goal) => void;
}

export default function GoalsTargets({ financials, goals, onUpdateGoals }: GoalsTargetsProps) {
  const [editing, setEditing] = useState(false);
  const [formGoals, setFormGoals] = useState<Goal>({ ...goals });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateGoals(formGoals);
    setEditing(false);
  };

  // Runway days calculation
  const monthlyExpensesEstimate = (financials.revenueThisMonth * financials.expenseRatio) / 100;
  const runwayMonths = monthlyExpensesEstimate > 0 ? (financials.cashAvailable / monthlyExpensesEstimate) : 6.4;
  const runwayWeeks = Math.round(runwayMonths * 4.3);

  // Goal percentage calculations
  const revenuePercent = Math.min(100, Math.round((financials.revenueThisMonth / goals.revenueGoal) * 100));
  const profitPercent = Math.min(100, Math.round((financials.profitThisMonth / goals.profitGoal) * 100));
  const savingsPercent = Math.min(100, Math.round((financials.profitAccount / goals.savingsGoal) * 100));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Goals Config Form */}
        <div className="lg:col-span-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm self-start">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <Target className="w-4.5 h-4.5 text-emerald-600" /> Set Monthly Targets
            </h3>
          </div>
          
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 block">Revenue Goal (Rs.)</label>
              <input
                type="number"
                disabled={!editing}
                value={formGoals.revenueGoal}
                onChange={(e) => setFormGoals({ ...formGoals, revenueGoal: parseFloat(e.target.value) || 0 })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs font-mono font-bold text-slate-800 disabled:opacity-60 focus:outline-none focus:border-emerald-600 mt-1"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block">Profit Lock Goal (Rs.)</label>
              <input
                type="number"
                disabled={!editing}
                value={formGoals.profitGoal}
                onChange={(e) => setFormGoals({ ...formGoals, profitGoal: parseFloat(e.target.value) || 0 })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs font-mono font-bold text-slate-800 disabled:opacity-60 focus:outline-none focus:border-emerald-600 mt-1"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block">Expense Control Limit (Rs.)</label>
              <input
                type="number"
                disabled={!editing}
                value={formGoals.expenseLimit}
                onChange={(e) => setFormGoals({ ...formGoals, expenseLimit: parseFloat(e.target.value) || 0 })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs font-mono font-bold text-amber-600 disabled:opacity-60 focus:outline-none focus:border-emerald-600 mt-1"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block">Savings Target (Rs.)</label>
              <input
                type="number"
                disabled={!editing}
                value={formGoals.savingsGoal}
                onChange={(e) => setFormGoals({ ...formGoals, savingsGoal: parseFloat(e.target.value) || 0 })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs font-mono font-bold text-slate-800 disabled:opacity-60 focus:outline-none focus:border-emerald-600 mt-1"
              />
            </div>

            {!editing ? (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="w-full py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-lg text-xs cursor-pointer"
              >
                Modify Goals
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFormGoals({ ...goals });
                    setEditing(false);
                  }}
                  className="flex-1 py-2 border border-slate-200 hover:bg-slate-50 text-slate-500 font-bold rounded-lg text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs cursor-pointer"
                >
                  Apply Goals
                </button>
              </div>
            )}
          </form>
        </div>

        {/* Goals Progress Meters */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-4">Goal Progress Achievement</span>
            
            <div className="space-y-5">
              {/* Revenue progress bar */}
              <div>
                <div className="flex justify-between items-center text-xs text-slate-600 font-semibold mb-1">
                  <span>Revenue Goal Progress</span>
                  <span className="font-mono text-slate-900 font-bold">{revenuePercent}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-100">
                  <div className="bg-emerald-500 h-full rounded-full transition-all" style={{ width: `${revenuePercent}%` }}></div>
                </div>
                <div className="flex justify-between items-center mt-1 text-[10px] text-slate-400">
                  <span>Current: Rs. {financials.revenueThisMonth.toLocaleString()}</span>
                  <span>Target: Rs. {goals.revenueGoal.toLocaleString()}</span>
                </div>
              </div>

              {/* Profit lock progress bar */}
              <div>
                <div className="flex justify-between items-center text-xs text-slate-600 font-semibold mb-1">
                  <span>Planned Profit Locked</span>
                  <span className="font-mono text-slate-900 font-bold">{profitPercent}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-100">
                  <div className="bg-emerald-600 h-full rounded-full transition-all" style={{ width: `${profitPercent}%` }}></div>
                </div>
                <div className="flex justify-between items-center mt-1 text-[10px] text-slate-400">
                  <span>Current: Rs. {financials.profitThisMonth.toLocaleString()}</span>
                  <span>Target: Rs. {goals.profitGoal.toLocaleString()}</span>
                </div>
              </div>

              {/* Expense Limit checking bar */}
              <div>
                <div className="flex justify-between items-center text-xs text-slate-600 font-semibold mb-1">
                  <span>Expense Control Ratio Limit Progress</span>
                  <span className={`font-mono font-bold ${monthlyExpensesEstimate > goals.expenseLimit ? "text-red-600" : "text-emerald-600"}`}>
                    {Math.round((monthlyExpensesEstimate / goals.expenseLimit) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-100">
                  <div className={`h-full rounded-full transition-all ${monthlyExpensesEstimate > goals.expenseLimit ? "bg-red-500" : "bg-blue-500"}`} style={{ width: `${Math.min(100, Math.round((monthlyExpensesEstimate / goals.expenseLimit) * 100))}%` }}></div>
                </div>
                <div className="flex justify-between items-center mt-1 text-[10px] text-slate-400">
                  <span>Current monthly estimate: Rs. {Math.round(monthlyExpensesEstimate).toLocaleString()}</span>
                  <span>Limit: Rs. {goals.expenseLimit.toLocaleString()}</span>
                </div>
              </div>

              {/* Savings target */}
              <div>
                <div className="flex justify-between items-center text-xs text-slate-600 font-semibold mb-1">
                  <span>Savings Target Progress</span>
                  <span className="font-mono text-slate-900 font-bold">{savingsPercent}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-100">
                  <div className="bg-indigo-500 h-full rounded-full transition-all" style={{ width: `${savingsPercent}%` }}></div>
                </div>
                <div className="flex justify-between items-center mt-1 text-[10px] text-slate-400">
                  <span>Profit Account Balance: Rs. {financials.profitAccount.toLocaleString()}</span>
                  <span>Savings Target: Rs. {goals.savingsGoal.toLocaleString()}</span>
                </div>
              </div>

            </div>
          </div>

          {/* Runway Card Indicator */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-slate-100 p-5 rounded-xl border border-slate-800 flex items-center justify-between shadow-md">
            <div className="space-y-1">
              <span className="text-[9px] bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20 px-2 py-0.5 rounded tracking-wider uppercase">
                Cash Runway Projection
              </span>
              <h4 className="text-xl font-bold tracking-tight text-white mt-1">Approx. {runwayWeeks} Weeks Runway</h4>
              <p className="text-[11px] text-slate-400 italic">"Based on cash available divided by your active operational expense ceiling estimate."</p>
            </div>
            <div className="text-center p-3 bg-slate-800/80 rounded-xl border border-slate-700/60 grow-0 shrink-0">
              <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">Estimated Runway</span>
              <span className="text-2xl font-black font-mono text-white mt-1 block">{(runwayMonths).toFixed(1)} mo</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
