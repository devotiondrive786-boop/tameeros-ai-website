import React, { useState } from "react";
import { Campaign, RevenueHead } from "../types";
import { 
  TrendingUp, 
  Megaphone, 
  Target, 
  DollarSign, 
  Sparkles, 
  Users, 
  Plus, 
  X, 
  ArrowUpRight, 
  Percent, 
  LineChart, 
  Compass, 
  MousePointerClick,
  Monitor,
  Share2,
  Tv2
} from "lucide-react";

interface MarketingFundModuleProps {
  campaigns: Campaign[];
  marketingFundHead: RevenueHead;
  onUpdateCampaigns: React.Dispatch<React.SetStateAction<Campaign[]>>;
  onUpdateFundBalance: (amount: number) => void;
}

export default function MarketingFundModule({
  campaigns,
  marketingFundHead,
  onUpdateCampaigns,
  onUpdateFundBalance
}: MarketingFundModuleProps) {
  const [isAddingCampaign, setIsAddingCampaign] = useState(false);
  const [newCampName, setNewCampName] = useState("");
  const [newCampBudget, setNewCampBudget] = useState("");
  const [newCampStatus, setNewCampStatus] = useState<"Active" | "Completed" | "Paused">("Active");

  // Input state for simulate spend
  const [simSpentCampId, setSimSpentCampId] = useState<string | null>(null);
  const [simSpentAmount, setSimSpentAmount] = useState("");
  const [simLeadsAmount, setSimLeadsAmount] = useState("");

  const handleCreateCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCampName || !newCampBudget) return;

    const budgetVal = parseFloat(newCampBudget) || 0;
    if (budgetVal > marketingFundHead.balance) {
      alert(`Warning: The requested campaign budget (Rs. ${budgetVal.toLocaleString()}) exceeds the current Marketing & Growth Fund balance (Rs. ${marketingFundHead.balance.toLocaleString()}).`);
    }

    const newCampaign: Campaign = {
      id: `camp_${Date.now()}`,
      name: newCampName,
      budget: budgetVal,
      spent: 0,
      roi: parseFloat((Math.random() * (4.5 - 1.2) + 1.2).toFixed(1)), // Simulate starting reasonable ROI
      leadsGenerated: 0,
      status: newCampStatus
    };

    onUpdateCampaigns(prev => [newCampaign, ...prev]);
    setIsAddingCampaign(false);
    setNewCampName("");
    setNewCampBudget("");
    setNewCampStatus("Active");
  };

  const handleSimulateSpent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!simSpentCampId || !simSpentAmount) return;

    const spentVal = parseFloat(simSpentAmount) || 0;
    const leadsVal = parseInt(simLeadsAmount) || 0;

    if (spentVal > marketingFundHead.balance) {
      alert(`Action Blocked: This spending level exceeds the current Marketing Fund holding of Rs. ${marketingFundHead.balance.toLocaleString()}. Please trigger a property sale or allocate funds first.`);
      return;
    }

    onUpdateCampaigns(prev => prev.map(c => {
      if (c.id === simSpentCampId) {
        const nextSpent = c.spent + spentVal;
        const nextLeads = c.leadsGenerated + leadsVal;
        // recalculate synthetic ROI based on performance
        const nextRoi = nextLeads > 0 ? parseFloat(( (nextLeads * 850) / (nextSpent || 1) * 3 ).toFixed(1)) : c.roi;
        return {
          ...c,
          spent: nextSpent,
          leadsGenerated: nextLeads,
          roi: nextRoi > 0.5 ? Math.min(nextRoi, 8.5) : 1.2
        };
      }
      return c;
    }));

    // Deduct from marketing fund balance
    onUpdateFundBalance(-spentVal);

    setSimSpentCampId(null);
    setSimSpentAmount("");
    setSimLeadsAmount("");
  };

  // Perform analytical aggregates
  const totalAllocated = campaigns.reduce((acc, c) => acc + c.budget, 0);
  const totalSpent = campaigns.reduce((acc, c) => acc + c.spent, 0);
  const totalLeads = campaigns.reduce((acc, c) => acc + c.leadsGenerated, 0);
  const avgCpl = totalLeads > 0 ? Math.round(totalSpent / totalLeads) : 0;
  
  // Calculate weights of different channel distributions (simulation)
  const channels = [
    { name: "Facebook Ads", icon: Share2, percentage: 40, spend: totalSpent * 0.4, leads: Math.round(totalLeads * 0.42), color: "bg-blue-500", cpl: totalSpent * 0.4 / (totalLeads * 0.42 || 1) },
    { name: "Google & Maps Search", icon: Compass, percentage: 30, spend: totalSpent * 0.3, leads: Math.round(totalLeads * 0.28), color: "bg-emerald-500", cpl: totalSpent * 0.3 / (totalLeads * 0.28 || 1) },
    { name: "YouTube Brand Promos", icon: Tv2, percentage: 20, spend: totalSpent * 0.2, leads: Math.round(totalLeads * 0.18), color: "bg-red-500", cpl: totalSpent * 0.2 / (totalLeads * 0.18 || 1) },
    { name: "TikTok Lead Acquisition", icon: Target, percentage: 10, spend: totalSpent * 0.1, leads: Math.round(totalLeads * 0.12), color: "bg-slate-350", cpl: totalSpent * 0.1 / (totalLeads * 0.12 || 1) }
  ];

  return (
    <div className="space-y-6 text-slate-100 animate-fade-in">
      
      {/* HEADER HERO */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-950 p-6 rounded-3xl border border-slate-800">
        <div>
          <span className="text-emerald-500 text-[10px] uppercase font-bold tracking-widest flex items-center gap-1.5 font-mono">
            <Megaphone className="w-3.5 h-3.5 text-sky-400" /> MODULE 8: INTEGRATED MARKETING & GROWTH FUND
          </span>
          <h2 className="text-2xl font-black text-white mt-1">Growth Campaigns & Lead Gen Tracker</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Optimize Facebook/Google spend, monitor concrete Customer Acquisition Costs (CAC), and review live lead generation ROI metrics.
          </p>
        </div>

        <button
          onClick={() => setIsAddingCampaign(!isAddingCampaign)}
          className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black py-2.5 px-4 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-lg shadow-emerald-500/10 transition-all shrink-0"
        >
          {isAddingCampaign ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {isAddingCampaign ? "Hide Form" : "Launch Target Campaign"}
        </button>
      </div>

      {/* CORE STATS BENTO BOARD */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        
        {/* Held Balance Box */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800/80">
          <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider">Held Fund Balance</span>
          <h4 className="text-xl font-black text-sky-400 font-mono mt-1">Rs. {marketingFundHead.balance.toLocaleString()}</h4>
          <span className="text-[9px] bg-sky-500/10 text-sky-400 border border-sky-500/20 px-1.5 py-0.5 rounded font-bold font-mono inline-block mt-1">
            {marketingFundHead.percentage}% Alloc Ratio
          </span>
        </div>

        {/* Total Campaigns budget */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800/80">
          <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider">Allocated Budgets</span>
          <h4 className="text-xl font-black text-white font-mono mt-1">Rs. {totalAllocated.toLocaleString()}</h4>
          <span className="text-[9px] text-slate-400 font-sans block mt-1">Active + Complete</span>
        </div>

        {/* Monthly Spent */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800/80">
          <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider">Total Marketing Spending</span>
          <h4 className="text-xl font-black text-amber-500 font-mono mt-1">Rs. {totalSpent.toLocaleString()}</h4>
          <div className="w-full bg-slate-900 h-1 rounded-full mt-2.5 overflow-hidden">
            <div 
              className="bg-amber-400 h-full" 
              style={{ width: `${Math.min((totalSpent / (totalAllocated || 1)) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* Total Leads */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800/80">
          <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider">Acquired Leads</span>
          <h4 className="text-xl font-black text-white font-mono mt-1">{totalLeads.toLocaleString()}</h4>
          <span className="text-[9px] text-slate-400 font-sans block mt-1">Avg Lead Conversion</span>
        </div>

        {/* Cust Acquisition CPL */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800/80">
          <span className="text-[10px] text-sky-400 font-bold block uppercase tracking-wider flex items-center gap-1">
            <Target className="w-3.5 h-3.5" /> Unit Lead Cost CPL
          </span>
          <h4 className="text-xl font-black text-emerald-400 font-mono mt-1">Rs. {avgCpl > 0 ? avgCpl.toLocaleString() : "—"}</h4>
          <span className="text-[9px] text-slate-400 font-sans block mt-1">CPL target: &lt; Rs. 1,500</span>
        </div>

      </div>

      {/* NEW CAMPAIGN DIALOG INLINE */}
      {isAddingCampaign && (
        <form onSubmit={handleCreateCampaign} className="bg-slate-950 p-6 border border-slate-800 rounded-3xl space-y-4 text-xs animate-slide-up">
          <h3 className="text-sm font-black text-white border-b border-slate-850 pb-2">Launch New Digital Lead Campaign</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-400 block">Campaign Name</label>
              <input
                type="text"
                required
                value={newCampName}
                onChange={(e) => setNewCampName(e.target.value)}
                placeholder="e.g. Centaurus 5-Marla Luxury Suite Launch"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-600 focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-400 block">Planned Budget Allocation (PKR)</label>
              <input
                type="number"
                required
                value={newCampBudget}
                onChange={(e) => setNewCampBudget(e.target.value)}
                placeholder="e.g. 250000"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-400 block">Status</label>
              <select
                value={newCampStatus}
                onChange={(e) => setNewCampStatus(e.target.value as any)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
              >
                <option value="Active">Active / Distribute Ads Now</option>
                <option value="Paused">Paused / On Hold</option>
                <option value="Completed">Completed / Archived</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-2.5 rounded-xl block cursor-pointer transition-colors"
          >
            Deploy Campaign & Initialize Tracking
          </button>
        </form>
      )}

      {/* DYNAMIC SPEND SIMULATOR MODAL PANEL */}
      {simSpentCampId && (
        <form onSubmit={handleSimulateSpent} className="bg-slate-950 p-6 border border-sky-900 rounded-3xl space-y-4 text-xs">
          <div className="flex justify-between items-center border-b border-slate-850 pb-2">
            <h3 className="text-sm font-black text-white">Log Ad Expenditure</h3>
            <button type="button" onClick={() => setSimSpentCampId(null)} className="text-slate-400 hover:text-white"><X className="w-4 h-4" /></button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-450 block">Expenditure Value (PKR)</label>
              <input
                type="number"
                required
                value={simSpentAmount}
                onChange={(e) => setSimSpentAmount(e.target.value)}
                placeholder="e.g. 15000"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-450 block">Leads Acquired</label>
              <input
                type="number"
                required
                value={simLeadsAmount}
                onChange={(e) => setSimLeadsAmount(e.target.value)}
                placeholder="e.g. 18"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-sky-500 hover:bg-sky-450 text-slate-950 font-extrabold py-2 rounded-xl block cursor-pointer"
          >
            Deduct & Post Spend Ledger
          </button>
        </form>
      )}

      {/* INTERACTIVE WORKSPACE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Campaign ROI & Status list */}
        <div className="lg:col-span-7 bg-slate-950 p-6 rounded-3xl border border-slate-800/80 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-900">
            <div className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-sky-400" />
              <h3 className="font-extrabold text-sm text-white">Ad Campaigns & Tracking ROI</h3>
            </div>
            <span className="text-[10px] text-slate-500 uppercase font-mono">{campaigns.length} campaigns active</span>
          </div>

          <div className="space-y-3">
            {campaigns.map(c => {
              const spentPercent = Math.min(Math.round((c.spent / (c.budget || 1)) * 100), 100);
              const cpl = c.leadsGenerated > 0 ? Math.round(c.spent / c.leadsGenerated) : 0;
              return (
                <div key={c.id} className="bg-slate-900/50 p-4 rounded-2xl border border-slate-850 space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <div>
                      <h4 className="font-bold text-white text-xs">{c.name}</h4>
                      <span className="text-[9px] text-slate-500 font-sans mt-0.5 block">Budget Allocation: Rs. {c.budget.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                        c.status === "Active" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                        c.status === "Paused" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" :
                        "bg-slate-800 text-slate-400"
                      }`}>
                        {c.status}
                      </span>
                      <strong className={`font-mono text-xs ${c.roi >= 2.0 ? "text-emerald-400" : "text-amber-500"}`}>{c.roi}x ROI</strong>
                    </div>
                  </div>

                  {/* Spent progress bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                      <span>Spent: Rs. {c.spent.toLocaleString()} ({spentPercent}%)</span>
                      <span>Left: Rs. {(c.budget - c.spent).toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${spentPercent > 90 ? "bg-red-500" : spentPercent > 60 ? "bg-amber-400" : "bg-sky-400"}`}
                        style={{ width: `${spentPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Output indicators */}
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-900 text-[10px] text-slate-400">
                    <div>
                      <span>Leads Acquired</span>
                      <strong className="block text-white font-mono mt-0.5">{c.leadsGenerated} leads</strong>
                    </div>
                    <div>
                      <span>Account CPL</span>
                      <strong className="block text-white font-mono mt-0.5">Rs. {cpl > 0 ? cpl.toLocaleString() : "—"}</strong>
                    </div>
                    <div className="flex justify-end items-center">
                      {c.status === "Active" && (
                        <button
                          onClick={() => setSimSpentCampId(c.id)}
                          type="button"
                          className="bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/20 px-2 py-1 rounded text-[9px] font-black cursor-pointer"
                        >
                          + Log Ad Spent
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Growth & Channel breakdown performance */}
        <div className="lg:col-span-5 bg-slate-950 p-6 rounded-3xl border border-slate-800/80 space-y-4">
          <div className="flex items-center gap-1.5 pb-2 border-b border-slate-900">
            <LineChart className="w-4 h-4 text-emerald-400" />
            <h3 className="font-extrabold text-sm text-white">Channel Lead cost Analysis</h3>
          </div>

          <div className="space-y-4">
            
            {/* Visual breakdown bars */}
            <div className="space-y-3">
              {channels.map(ch => {
                const iconMap = {
                  FacebookAds: <Compass className="w-4 h-4 text-blue-400" />,
                  default: <Target className="w-4 h-4 text-emerald-400" />
                };
                return (
                  <div key={ch.name} className="bg-slate-900/40 p-3 rounded-xl border border-slate-850/60 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-1.5 font-bold text-white text-xs">
                        <ch.icon className="w-3.5 h-3.5 text-slate-400" />
                        {ch.name}
                      </div>
                      <span className="font-mono text-slate-450 text-[10px]">{ch.percentage}% of Traffic</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-[10px] text-slate-400">
                      <div>
                        <span>Spendings:</span>
                        <strong className="block text-slate-200 mt-0.5">Rs. {ch.spend.toLocaleString()}</strong>
                      </div>
                      <div>
                        <span>Captured:</span>
                        <strong className="block text-slate-200 mt-0.5">{ch.leads} Leads</strong>
                      </div>
                      <div className="text-right">
                        <span>Averaged CPL:</span>
                        <strong className="block text-emerald-400 font-mono mt-0.5">
                          Rs. {ch.leads > 0 ? Math.round(ch.cpl).toLocaleString() : "—"}
                        </strong>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Growth diagnostic card */}
            <div className="bg-slate-900 p-4 border border-slate-850 rounded-2xl space-y-2 text-xs">
              <div className="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full text-[9px] font-black">
                <Sparkles className="w-3.5 h-3.5" /> Performance Diagnosis
              </div>
              <h4 className="font-bold text-slate-200 text-xs">SEO & GEO Location Optimization</h4>
              <p className="text-[10px] text-slate-450 leading-relaxed font-sans mt-1">
                Organic Pakistan regional property search volume is up **+14.2%** this week. High geographic location optimization scores on map pins around Centaurus Residencia and DHA Lahore provide free leads routing directly to WhatsApp.
              </p>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
