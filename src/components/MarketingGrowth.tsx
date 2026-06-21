import React, { useState } from "react";
import { Campaign, Lead } from "../types";
import { 
  Megaphone, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Heart, 
  Plus, 
  Check, 
  BarChart, 
  Activity,
  HelpCircle,
  Sparkles
} from "lucide-react";

interface MarketingGrowthProps {
  campaigns: Campaign[];
  leads: Lead[];
  onAddCampaign: (campaign: Omit<Campaign, "id">) => void;
}

export default function MarketingGrowth({
  campaigns,
  leads,
  onAddCampaign
}: MarketingGrowthProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState("");
  const [budget, setBudget] = useState("");
  const [spent, setSpent] = useState("");
  const [roi, setRoi] = useState("");
  const [leadsGenerated, setLeadsGenerated] = useState("");
  const [status, setStatus] = useState<Campaign["status"]>("Active");

  // Sum Stats
  const totalCampaignBudget = campaigns.reduce((sum, c) => sum + c.budget, 0);
  const totalCampaignSpent = campaigns.reduce((sum, c) => sum + c.spent, 0);
  const totalLeadsCampaign = campaigns.reduce((sum, c) => sum + c.leadsGenerated, 0);
  const averageCPL = totalLeadsCampaign > 0 ? Math.round(totalCampaignSpent / totalLeadsCampaign) : 0;

  // Pie chart stats for lead sources
  const leadSourceCounts = leads.reduce((acc, lead) => {
    acc[lead.leadSource] = (acc[lead.leadSource] || 0) + 1;
    return acc;
  }, {} as { [key: string]: number });

  const totalRegisteredLeads = leads.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !budget || !spent) return;

    onAddCampaign({
      name,
      budget: parseFloat(budget) || 0,
      spent: parseFloat(spent) || 0,
      roi: parseFloat(roi) || 1.0,
      leadsGenerated: parseInt(leadsGenerated) || 0,
      status
    });

    setShowAddForm(false);
    setName("");
    setBudget("");
    setSpent("");
    setRoi("");
    setLeadsGenerated("");
  };

  return (
    <div className="space-y-6">
      
      {/* SECTION HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight uppercase font-mono">Marketing & Growth Hub</h2>
          <p className="text-xs text-slate-400">Track high-yield digital ad campaigns, analyze cost per lead (CPL), and monitor real-time ROI metrics.</p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-emerald-500 hover:bg-emerald-450 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl cursor-pointer flex items-center gap-1 transition-all"
        >
          <Plus className="w-4 h-4" /> {showAddForm ? "Close Ad Manager" : "Create Ad Campaign"}
        </button>
      </div>

      {/* CORE AD SPENT/CPL METRICS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800">
          <span className="text-[9px] text-slate-500 font-bold block uppercase tracking-wide">Acquisition Budget</span>
          <h4 className="text-lg font-black text-white font-mono mt-1">Rs. {totalCampaignBudget.toLocaleString()}</h4>
          <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden mt-2.5">
            <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${Math.min((totalCampaignSpent / (totalCampaignBudget || 1)) * 100, 100)}%` }} />
          </div>
          <span className="text-[9px] text-slate-450 font-mono mt-1.5 block">Spent Ratio: {Math.round((totalCampaignSpent / (totalCampaignBudget || 1)) * 100)}%</span>
        </div>

        <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800">
          <span className="text-[9px] text-sky-450 font-bold block uppercase tracking-wide">Total Campaign Spent</span>
          <h4 className="text-lg font-black text-white font-mono mt-1">Rs. {totalCampaignSpent.toLocaleString()}</h4>
          <span className="text-[9px] text-slate-450 font-mono mt-1 block">Live Digital Ad Pools</span>
        </div>

        <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800">
          <span className="text-[9px] text-indigo-400 block uppercase font-bold tracking-wide">Total Leads Generated</span>
          <h4 className="text-lg font-black text-indigo-400 font-mono mt-1">{totalLeadsCampaign} Submittals</h4>
          <span className="text-[9px] text-emerald-400 font-bold font-mono mt-1 block">Conversions: High</span>
        </div>

        <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800">
          <span className="text-[9px] text-slate-550 block uppercase font-mono tracking-wide">Blended Avg Cost Per Lead</span>
          <h4 className="text-lg font-black text-emerald-400 font-mono mt-1">Rs. {averageCPL.toLocaleString()} <span className="text-xs text-slate-400 font-normal">/ CPL</span></h4>
          <span className="text-[9px] text-slate-450 font-mono block mt-1">Pakistan Ad Market Coefficient</span>
        </div>
      </div>

      {/* CORE SECTIONS: CAMPAIGNS AND LEAD SOURCE SPREADING */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start font-sans">
        
        {/* ADD CAMPAIGN FORM OR CAMPAIGN DIRECTORY: lg:col-span-8 */}
        <div className="lg:col-span-8 space-y-4">
          
          {showAddForm && (
            <div className="bg-slate-950 p-6 rounded-[32px] border border-slate-800 space-y-4 animate-fade-in">
              <div className="pb-2 border-b border-slate-900">
                <h4 className="text-sm font-black text-white uppercase font-mono flex items-center gap-1.5">
                  <Sparkles className="w-5 h-5 text-emerald-400" /> Spawn New Digital Booking Campaign
                </h4>
                <p className="text-xs text-slate-400">Deploy marketing funds to optimize CTRs and lead acquisition.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 block font-bold uppercase">Campaign Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. DHA Villas Lead Launch"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 text-xs px-3 py-2 rounded-xl text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 block font-bold uppercase">Campaign status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as any)}
                      className="w-full bg-slate-900 border border-slate-800 text-xs px-3 py-2 rounded-xl text-white"
                    >
                      <option value="Active">Active</option>
                      <option value="Completed">Completed</option>
                      <option value="Paused">Paused</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 block font-bold uppercase">Allocated Budget (PKR)</label>
                    <input
                      type="number"
                      required
                      placeholder="PKR Budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 text-xs px-3 py-2 rounded-xl text-white font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 block font-bold uppercase">Spent To Date (PKR)</label>
                    <input
                      type="number"
                      required
                      placeholder="PKR Spent"
                      value={spent}
                      onChange={(e) => setSpent(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 text-xs px-3 py-2 rounded-xl text-white font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 block font-bold uppercase">Expected Lead Outputs</label>
                    <input
                      type="number"
                      placeholder="e.g. 450"
                      value={leadsGenerated}
                      onChange={(e) => setLeadsGenerated(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 text-xs px-3 py-2 rounded-xl text-white font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 block font-bold uppercase">ROI Multiplier (ROAS x)</label>
                    <input
                      type="text"
                      placeholder="e.g. 3.5"
                      value={roi}
                      onChange={(e) => setRoi(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 text-xs px-3 py-2 rounded-xl text-white font-mono"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-440 text-slate-950 font-black py-2.5 rounded-xl text-xs uppercase"
                >
                  Index Ad Campaign Metrics
                </button>
              </form>
            </div>
          )}

          {/* ACTIVE CAMPAIGN DIRECTORY PANEL */}
          <div className="bg-slate-950 p-6 rounded-[32px] border border-slate-800 space-y-4">
            <h4 className="text-sm font-black text-white uppercase font-mono flex items-center gap-1.5">
              <Megaphone className="w-4 h-4 text-emerald-400" /> Active Acquisition Channels
            </h4>

            <div className="space-y-3.5 max-h-[460px] overflow-y-auto pr-2">
              {campaigns.map(camp => (
                <div key={camp.id} className="bg-slate-900/60 p-4 rounded-2xl border border-slate-850 hover:border-slate-800 transition-all flex justify-between items-center gap-4">
                  
                  <div className="space-y-1 truncate">
                    <div className="flex items-center gap-2">
                      <strong className="text-white text-xs block uppercase font-mono">{camp.name}</strong>
                      <span className={`text-[8px] font-bold px-1.5 rounded ${
                        camp.status === "Active" ? "bg-emerald-500/10 text-emerald-400" : "bg-slate-950 text-slate-400"
                      }`}>
                        {camp.status}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-mono">
                      Budget: Rs. {camp.budget.toLocaleString()} • Spent: <span className="text-sky-400">Rs. {camp.spent.toLocaleString()}</span>
                    </p>
                    <p className="text-[10px] text-slate-500">Leads Generated: <strong>{camp.leadsGenerated}</strong></p>
                  </div>

                  {/* ROI block */}
                  <div className="text-right shrink-0 bg-slate-950 px-3.5 py-2 rounded-xl border border-slate-850">
                    <span className="text-[8px] text-slate-500 block uppercase">ROI MULTIPLIER</span>
                    <strong className="text-xs text-emerald-400 font-mono font-black">{camp.roi}x</strong>
                  </div>

                </div>
              ))}
            </div>
          </div>

        </div>

        {/* LEAD ACQUISITION SOURCES ANALYSIS: lg:col-span-4 */}
        <div className="lg:col-span-4 bg-slate-950 p-6 rounded-[32px] border border-slate-800 space-y-4">
          <div className="pb-2 border-b border-slate-900">
            <h4 className="text-sm font-black text-white uppercase font-mono flex items-center gap-1.5">
              <BarChart className="w-4 h-4 text-emerald-400" /> Source Spread
            </h4>
            <p className="text-[11px] text-slate-400 mt-0.5">Performance tracking of client leads mapped by digital source.</p>
          </div>

          <div className="space-y-3 pt-2">
            {([
              { source: "Facebook", color: "bg-blue-500" },
              { source: "Google", color: "bg-red-500" },
              { source: "YouTube", color: "bg-rose-600" },
              { source: "TikTok", color: "bg-teal-400" },
              { source: "Website", color: "bg-emerald-400" },
              { source: "Referral", color: "bg-indigo-400" }
            ]).map(item => {
              const count = leadSourceCounts[item.source] || 0;
              const ratio = totalRegisteredLeads > 0 ? (count / totalRegisteredLeads) * 100 : 0;

              return (
                <div key={item.source} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-300 font-bold block">{item.source} Channel</span>
                    <strong className="text-white font-mono">{count} Leads ({Math.round(ratio)}%)</strong>
                  </div>
                  <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                    <div className={`${item.color} h-full rounded-full transition-all`} style={{ width: `${ratio || 5}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-850 mt-4 flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400 shrink-0" />
            <p className="text-[10px] text-slate-400 font-mono">
              <strong>TikTok & Facebook Leads</strong> show the highest conversion velocities for 5 & 10 Marla residential layouts.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
