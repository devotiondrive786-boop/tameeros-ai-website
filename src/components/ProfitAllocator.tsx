import React, { useState } from "react";
import { RevenueHead } from "../types";
import { 
  Lock, 
  Unlock, 
  Sliders, 
  Plus, 
  Trash2, 
  Check, 
  AlertTriangle, 
  Sparkles,
  Info
} from "lucide-react";

interface ProfitAllocatorProps {
  revenueHeads: RevenueHead[];
  onUpdateHeads: (heads: RevenueHead[]) => void;
}

export default function ProfitAllocator({
  revenueHeads,
  onUpdateHeads
}: ProfitAllocatorProps) {
  const [allocationStatusAlert, setAllocationStatusAlert] = useState<string | null>(null);

  // States for adding a new head
  const [newHeadName, setNewHeadName] = useState("");
  const [newHeadPercent, setNewHeadPercent] = useState("");
  const [newHeadPurpose, setNewHeadPurpose] = useState("");

  const totalPercentage = revenueHeads.reduce((sum, h) => sum + (h.enabled ? h.percentage : 0), 0);

  const handlePercentageChange = (id: string, value: number) => {
    const updated = revenueHeads.map(h => {
      if (h.id === id) {
        return { ...h, percentage: value };
      }
      return h;
    });
    onUpdateHeads(updated);
    checkIntegrity(updated);
  };

  const checkIntegrity = (currentHeads: RevenueHead[]) => {
    const sum = currentHeads.reduce((s, h) => s + (h.enabled ? h.percentage : 0), 0);
    if (sum !== 100) {
      setAllocationStatusAlert(`⚠️ Configuration Out of Balance: Total dynamic heads sum to ${sum}%. Must equal exactly 100% to save ledger allocation rules.`);
    } else {
      setAllocationStatusAlert(null);
    }
  };

  const handleToggleEnable = (id: string) => {
    const matched = revenueHeads.find(h => h.id === id);
    if (matched?.locked) {
      alert("This core regulatory ledger head is statically locked and cannot be disabled.");
      return;
    }
    const updated = revenueHeads.map(h => {
      if (h.id === id) {
        return { ...h, enabled: !h.enabled };
      }
      return h;
    });
    onUpdateHeads(updated);
    checkIntegrity(updated);
  };

  const handleToggleLock = (id: string) => {
    const updated = revenueHeads.map(h => {
      if (h.id === id) {
        return { ...h, locked: !h.locked };
      }
      return h;
    });
    onUpdateHeads(updated);
  };

  const handleAddNewHead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHeadName || !newHeadPercent) return;
    const p = parseInt(newHeadPercent);
    if (isNaN(p) || p < 0 || p > 100) return;

    const newHead: RevenueHead = {
      id: `custom_${Date.now()}`,
      name: newHeadName,
      percentage: p,
      balance: 0,
      enabled: true,
      order: revenueHeads.length + 1,
      purpose: newHeadPurpose || "Custom dynamic allocation target.",
      locked: false
    };

    const updated = [...revenueHeads, newHead];
    onUpdateHeads(updated);
    checkIntegrity(updated);

    setNewHeadName("");
    setNewHeadPercent("");
    setNewHeadPurpose("");
  };

  const handleDeleteHead = (id: string) => {
    const matched = revenueHeads.find(h => h.id === id);
    if (matched?.locked) {
      alert("This head is protected by executive rules.");
      return;
    }
    const updated = revenueHeads.filter(h => h.id !== id);
    onUpdateHeads(updated);
    checkIntegrity(updated);
  };

  const handleResetToDefault = () => {
    const defaults: RevenueHead[] = [
      { id: "tax", name: "Tax & FBR Levies", percentage: 15, balance: 4170000, enabled: true, order: 1, purpose: "FBR Withholding and regional PRA tax liabilities.", locked: true },
      { id: "marketing", name: "Marketing & Growth Fund", percentage: 10, balance: 2780000, enabled: true, order: 2, purpose: "Facebook/TikTok ad spend and customer retention.", locked: false },
      { id: "agents", name: "Agents & Commissions", percentage: 10, balance: 2780000, enabled: true, order: 3, purpose: "Realtor commissions and referral payouts.", locked: false },
      { id: "profit", name: "Equity Profit Lock", percentage: 10, balance: 2780000, enabled: true, order: 4, purpose: "Firm net earnings and locked reserve equity.", locked: true },
      { id: "labor", name: "Wages & Site Labor", percentage: 20, balance: 5560000, enabled: true, order: 5, purpose: "On-site raw construction workers and engineering wages.", locked: false },
      { id: "materials", name: "Materials & Land Recovery", percentage: 35, balance: 9730000, enabled: true, order: 6, purpose: "Cement/steel inventory buybacks and plot purchase costs.", locked: false }
    ];
    onUpdateHeads(defaults);
    setAllocationStatusAlert(null);
  };

  const handleAutoBalance = () => {
    const enabledHeads = revenueHeads.filter(h => h.enabled);
    if (enabledHeads.length === 0) return;

    const enabledSum = enabledHeads.reduce((s, h) => s + h.percentage, 0);
    if (enabledSum === 0) {
      const share = Math.floor(100 / enabledHeads.length);
      let count = 0;
      const updated = revenueHeads.map(h => {
        if (h.enabled) {
          count++;
          return { ...h, percentage: count === enabledHeads.length ? 100 - (share * (enabledHeads.length - 1)) : share };
        }
        return h;
      });
      onUpdateHeads(updated);
      setAllocationStatusAlert(null);
      return;
    }

    let remainder = 100;
    const updated = revenueHeads.map((h) => {
      if (h.enabled) {
        const isLastEnabled = enabledHeads[enabledHeads.length - 1].id === h.id;
        if (isLastEnabled) {
          return { ...h, percentage: remainder };
        } else {
          const val = Math.round((h.percentage / enabledSum) * 100);
          remainder -= val;
          return { ...h, percentage: val };
        }
      }
      return h;
    });

    onUpdateHeads(updated);
    setAllocationStatusAlert(null);
  };

  return (
    <div className="space-y-6">
      
      {/* SUMMARY BANNER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight uppercase font-mono">Auto Profit Allocator Control</h2>
          <p className="text-xs text-slate-400">Configure real-time automated revenue splits across FBR Levies, wages, contractor fees, and locked net corporate profits.</p>
        </div>

        <div className="flex gap-2">
          {totalPercentage !== 100 && (
            <button
              onClick={handleAutoBalance}
              className="text-[11px] font-mono bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-3 py-1.5 rounded-xl cursor-pointer shadow-md shadow-emerald-500/10 transition-all"
            >
              ⚡ Auto-Balance to 100%
            </button>
          )}

          <button
            onClick={handleResetToDefault}
            className="text-[11px] font-mono border border-slate-800 text-slate-400 hover:text-white px-3 py-1.5 rounded-xl bg-slate-950/80 cursor-pointer"
          >
            Reset to Corporate Defaults
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start font-sans">
        
        {/* ALLOCATION MATRIX PANEL: lg:col-span-8 */}
        <div className="lg:col-span-8 bg-slate-950 p-6 rounded-[32px] border border-slate-800 space-y-6">
          <div className="flex justify-between items-center pb-2 border-b border-slate-900">
            <h4 className="text-sm font-black text-white uppercase font-mono flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-emerald-400" /> Active Split Coefficients
            </h4>
            
            <div className="flex items-center gap-2">
              <span className={`text-xs px-3 py-1 rounded-full font-black ${
                totalPercentage === 100 ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30" : "bg-red-500/10 text-red-500 border border-red-500/30 font-mono animate-pulse"
              }`}>
                Combined Ratio: {totalPercentage}% {totalPercentage === 100 ? "✓ Statically Balanced" : "⚠️ ERROR"}
              </span>
            </div>
          </div>

          {allocationStatusAlert && (
            <div className="p-3 bg-red-500/5 border border-red-505/20 text-red-400 text-xs rounded-2xl flex items-start gap-2 max-w-2xl font-mono">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{allocationStatusAlert}</span>
            </div>
          )}

          {/* ACTIVE PARAMETERS ROWS */}
          <div className="space-y-4">
            {revenueHeads.map(head => (
              <div 
                key={head.id} 
                className={`p-4 rounded-3xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  head.enabled ? "bg-slate-900/60 border-slate-850" : "bg-slate-950 opacity-40 border-slate-900"
                }`}
              >
                <div className="space-y-1 md:max-w-md">
                  <div className="flex items-center gap-2">
                    <strong className="text-white text-sm uppercase">{head.name}</strong>
                    {head.locked && (
                      <span className="bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[8px] font-bold font-mono px-1.5 py-0.2 rounded-full flex items-center gap-0.5">
                        <Lock className="w-2.5 h-2.5" /> SAFE
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 leading-normal">{head.purpose}</p>
                </div>

                {/* SLIDER AND INPUT BLOCK */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      disabled={!head.enabled}
                      value={head.percentage}
                      onChange={(e) => handlePercentageChange(head.id, parseInt(e.target.value) || 0)}
                      className="w-24 md:w-32 accent-emerald-400 h-1 rounded bg-slate-950 cursor-pointer disabled:opacity-30"
                    />
                    <div className="relative">
                      <input
                        type="number"
                        disabled={!head.enabled}
                        value={head.percentage}
                        onChange={(e) => handlePercentageChange(head.id, parseInt(e.target.value) || 0)}
                        className="w-14 bg-slate-950 border border-slate-800 text-xs font-mono font-bold text-center py-1 rounded text-white"
                      />
                      <span className="text-[9px] text-slate-500 absolute right-1.5 top-1.5">%</span>
                    </div>
                  </div>

                  {/* ACTION CONTROLS */}
                  <div className="flex gap-1">
                    <button
                      onClick={() => handleToggleEnable(head.id)}
                      className={`p-1.5 rounded-lg cursor-pointer ${
                        head.enabled ? "bg-slate-950 text-emerald-400 border border-slate-800" : "bg-slate-900 text-slate-500"
                      }`}
                      title={head.enabled ? "Disable this allocation" : "Enable allocation"}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleToggleLock(head.id)}
                      className={`p-1.5 rounded-lg cursor-pointer ${
                        head.locked ? "bg-slate-950 text-amber-400 border border-slate-800" : "bg-slate-900 text-slate-500"
                      }`}
                      title={head.locked ? "Unlock allocation constraints" : "Lock allocation limits"}
                    >
                      <Lock className="w-3.5 h-3.5" />
                    </button>

                    {!head.locked && (
                      <button
                        onClick={() => handleDeleteHead(head.id)}
                        className="p-1.5 bg-slate-950 border border-slate-800 hover:text-red-400 text-slate-500 rounded-lg cursor-pointer"
                        title="Delete custom head"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* ADD CUSTOM HEADS: lg:col-span-4 */}
        <div className="lg:col-span-4 space-y-4">
          
          <div className="bg-slate-950 p-6 rounded-[32px] border border-slate-800 space-y-4">
            <div className="pb-2 border-b border-slate-900">
              <h4 className="text-sm font-black text-white uppercase font-mono flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-emerald-400" /> Spawn Custom Head
              </h4>
              <p className="text-[11px] text-slate-450 mt-0.5">Introduce localized developer funds or specific client retainers.</p>
            </div>

            <form onSubmit={handleAddNewHead} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-wide">Ledger Head Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. CSR Local Community Fund"
                  value={newHeadName}
                  onChange={(e) => setNewHeadName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 text-xs px-3 py-2 rounded-xl text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-wide">Target Ratio (%)</label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 5"
                  value={newHeadPercent}
                  onChange={(e) => setNewHeadPercent(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 text-xs px-3 py-2 rounded-xl text-white font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 block uppercase tracking-wide">Purpose / Mandate Description</label>
                <textarea
                  placeholder="Briefly detail what assets this allocation pool supports."
                  value={newHeadPurpose}
                  onChange={(e) => setNewHeadPurpose(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 text-xs px-3 py-2 rounded-xl text-white h-16 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-teal-500 hover:bg-teal-440 text-slate-950 font-black py-2.5 rounded-xl text-xs uppercase"
              >
                Integrate Custom Ledger Head
              </button>
            </form>
          </div>

          {/* POLICY NOTE CARD */}
          <div className="bg-slate-950 p-4 rounded-[24px] border border-slate-800 flex items-start gap-2.5 text-xs text-slate-400 font-mono">
            <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold block text-white uppercase text-[8px] tracking-wider">Policy Compliance</span>
              <p className="text-[10px] leading-normal text-slate-400">
                Automatic Profit allocations immediately register ledger balances and do not permit secondary modification once a property sale has been cleared. Ensure balanced ratios are maintained.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
