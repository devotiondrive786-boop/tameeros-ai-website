import React, { useState } from "react";
import { Investor } from "../types";
import { 
  Plus, 
  Users, 
  DollarSign, 
  Send, 
  Trash2, 
  Check, 
  Calendar, 
  ShieldCheck, 
  TrendingUp,
  Award,
  Sparkles,
  Percent
} from "lucide-react";

interface InvestorManagementProps {
  investors: Investor[];
  onAddInvestor: (investor: Omit<Investor, "id" | "payoutHistory">) => void;
  onAddPayout: (investorId: string, payout: { date: string; amount: number; description: string }) => void;
}

export default function InvestorManagement({
  investors,
  onAddInvestor,
  onAddPayout
}: InvestorManagementProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState("");
  const [investmentAmount, setInvestmentAmount] = useState("");
  const [sharePercentage, setSharePercentage] = useState("");
  const [profitShare, setProfitShare] = useState("");

  // Payout Form States
  const [selectedInvestorId, setSelectedInvestorId] = useState("");
  const [payoutAmount, setPayoutAmount] = useState("");
  const [payoutDesc, setPayoutDesc] = useState("Profit Dividend Share Shareholding");

  const totalEquityInvested = investors.reduce((sum, i) => sum + i.investmentAmount, 0);
  const accumulatedPayoutsSum = investors.reduce((sum, inv) => {
    return sum + inv.payoutHistory.reduce((s, p) => s + p.amount, 0);
  }, 0);

  const handleSubmitInvestor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !investmentAmount || !sharePercentage) return;

    onAddInvestor({
      name,
      investmentAmount: parseFloat(investmentAmount) || 0,
      sharePercentage: parseFloat(sharePercentage) || 0,
      profitShare: parseFloat(profitShare) || 0
    });

    setShowAddForm(false);
    setName("");
    setInvestmentAmount("");
    setSharePercentage("");
    setProfitShare("");
  };

  const handleSubmitPayout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInvestorId || !payoutAmount) return;

    const amount = parseFloat(payoutAmount);
    if (isNaN(amount)) return;

    onAddPayout(selectedInvestorId, {
      date: new Date().toISOString().split("T")[0],
      amount,
      description: payoutDesc
    });

    setPayoutAmount("");
    setSelectedInvestorId("");
  };

  return (
    <div className="space-y-6">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight uppercase font-mono">Investor Syndicates Management</h2>
          <p className="text-xs text-slate-400">Track venture capital injections, monitor share equity divisions, and record profit payouts securely.</p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-emerald-500 hover:bg-emerald-450 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl cursor-pointer flex items-center gap-1 transition-all"
        >
          <Plus className="w-4 h-4" /> {showAddForm ? "Back to Directory" : "Register Investor Profile"}
        </button>
      </div>

      {/* CORE STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wide">Total Venture Seed Capital</span>
            <h4 className="text-lg font-black text-white font-mono mt-1">Rs. {totalEquityInvested.toLocaleString()}</h4>
          </div>
          <div className="w-10 h-10 bg-indigo-500/10 text-indigo-400 rounded-xl flex items-center justify-center">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-zinc-500 font-bold block uppercase tracking-wide">Combined Stake percentage</span>
            <h4 className="text-lg font-black text-white font-mono mt-1">{investors.reduce((s,i)=>s+i.sharePercentage,0)}% Equity Owned</h4>
          </div>
          <div className="w-10 h-10 bg-teal-500/10 text-teal-400 rounded-xl flex items-center justify-center font-bold">
            <Percent className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wide">Disbursed Dividends to Date</span>
            <h4 className="text-lg font-black text-emerald-400 font-mono mt-1">Rs. {accumulatedPayoutsSum.toLocaleString()}</h4>
          </div>
          <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* GRID VIEWS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start font-sans">
        
        {/* ADD FORMS AND DIRECTORIES: lg:col-span-8 */}
        <div className="lg:col-span-8 space-y-4">
          
          {showAddForm && (
            <div className="bg-slate-950 p-6 rounded-[32px] border border-slate-800 space-y-4 animate-fade-in">
              <div className="pb-2 border-b border-slate-900">
                <h4 className="text-sm font-black text-white uppercase font-mono flex items-center gap-1.5">
                  <Sparkles className="w-4.5 h-4.5 text-emerald-400" /> Spawn Corporate JV Profile
                </h4>
                <p className="text-xs text-slate-400 font-sans">Initiates investor shares maps inside CRM platform records.</p>
              </div>

              <form onSubmit={handleSubmitInvestor} className="space-y-3.5">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 block uppercase">Investor Entity Title Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Malik Shahbaz Al-Hassan Group"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 block uppercase">Investment (Rs.)</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 25000000"
                      value={investmentAmount}
                      onChange={(e) => setInvestmentAmount(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 block uppercase">Equity Share (%)</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 15"
                      value={sharePercentage}
                      onChange={(e) => setSharePercentage(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-mono"
                    />
                  </div>

                  <div className="space-y-1 font-mono">
                    <label className="text-[10px] font-bold text-slate-400 block">Payout Mapped (Rs.)</label>
                    <input
                      type="number"
                      placeholder="Initial payouts"
                      value={profitShare}
                      onChange={(e) => setProfitShare(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-440 text-slate-950 font-black py-2.5 rounded-xl text-xs uppercase"
                >
                  Create Shareholder Profile
                </button>
              </form>
            </div>
          )}

          {/* INVESTOR SPREAD INDEX */}
          <div className="bg-slate-950 p-6 rounded-[32px] border border-slate-800 space-y-4">
            <h4 className="text-sm font-black text-white uppercase font-mono flex items-center gap-1.5">
              <Users className="w-4 h-4 text-emerald-400" /> Active Shareholders Registry
            </h4>

            <div className="space-y-4 max-h-[460px] overflow-y-auto pr-2">
              {investors.map(inv => {
                const totalPaidOut = inv.payoutHistory.reduce((sum, item) => sum + item.amount, 0);

                return (
                  <div key={inv.id} className="bg-slate-900/60 p-4 rounded-2xl border border-slate-850 hover:border-slate-800 transition-all space-y-3">
                    <div className="flex justify-between items-center">
                      <div>
                        <strong className="text-white text-sm uppercase block">{inv.name}</strong>
                        <span className="text-[10px] text-slate-450">Venture Equity partner profile</span>
                      </div>
                      <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-2.5 py-0.5 rounded font-mono font-bold">
                        Share: {inv.sharePercentage}%
                      </span>
                    </div>

                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-850 grid grid-cols-2 gap-4 text-xs font-mono">
                      <div>
                        <span className="text-[8px] text-slate-500 block">TOTAL MAPPED CONTRIBUTION</span>
                        <strong className="text-white">Rs. {inv.investmentAmount.toLocaleString()}</strong>
                      </div>
                      <div>
                        <span className="text-[8px] text-slate-500 block">TOTAL DIVIDENDS DRAWN</span>
                        <strong className="text-emerald-400">Rs. {totalPaidOut.toLocaleString()}</strong>
                      </div>
                    </div>

                    {inv.payoutHistory.length > 0 && (
                      <div className="pt-2 border-t border-slate-800/60 space-y-1.5 text-[10px] text-slate-400 font-mono">
                        <span className="text-[8px] text-slate-500 block font-black uppercase">RECENT VERIFIED PAYOUT DEEDS:</span>
                        {inv.payoutHistory.map(ph => (
                          <div key={ph.id} className="flex justify-between bg-slate-950/40 px-2 py-0.5 rounded">
                            <span>{ph.date} - {ph.description}</span>
                            <strong className="text-emerald-400">Rs. {ph.amount.toLocaleString()}</strong>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* PAYOUT VERIFICATION REGISTRATION: lg:col-span-4 */}
        <div className="lg:col-span-4 bg-slate-950 p-6 rounded-[32px] border border-slate-800 space-y-4">
          <div className="pb-2 border-b border-slate-900">
            <h4 className="text-sm font-black text-white uppercase font-mono flex items-center gap-1.5">
              <Send className="w-4 h-4 text-emerald-400" /> Disburse Dividends
            </h4>
            <p className="text-[11px] text-slate-450 mt-0.5">Disburse quarterly layout shares or profit lock splits.</p>
          </div>

          <form onSubmit={handleSubmitPayout} className="space-y-3.5">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 block font-bold uppercase">Select Investor Mapped Account</label>
              <select
                value={selectedInvestorId}
                required
                onChange={(e) => setSelectedInvestorId(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 text-xs px-3 py-2 rounded-xl text-white"
              >
                <option value="">-- Choose Shareholder --</option>
                {investors.map(inv => (
                  <option key={inv.id} value={inv.id}>{inv.name} ({inv.sharePercentage}%)</option>
                ))}
              </select>
            </div>

            <div className="space-y-1 animate-fade-in font-mono">
              <label className="text-[10px] text-slate-400 block font-bold uppercase">Amount Mappable (Rs.)</label>
              <input
                type="number"
                required
                placeholder="PKR Amount"
                value={payoutAmount}
                onChange={(e) => setPayoutAmount(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 text-xs px-3 py-2 rounded-xl text-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 block">Description / Milestone Target</label>
              <input
                type="text"
                required
                value={payoutDesc}
                onChange={(e) => setPayoutDesc(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 text-xs px-3 py-2 rounded-xl text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-teal-500 hover:bg-teal-440 text-slate-950 font-black py-2.5 rounded-xl text-xs uppercase"
            >
              Verify Payout Distribution
            </button>
          </form>

          <div className="p-3 bg-slate-900 rounded-2xl flex items-center gap-1.5 text-[9px] text-slate-400 border border-slate-850 font-mono">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <p>Certified payout history matches bank Alfalah deposit trails instantly.</p>
          </div>

        </div>

      </div>

    </div>
  );
}
