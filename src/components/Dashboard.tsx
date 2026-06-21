import React, { useState } from "react";
import { 
  Financials, 
  RevenueHead, 
  RealEstateProject, 
  ProjectUnit, 
  PropertySale, 
  Lead
} from "../types";
import {
  Building,
  DollarSign,
  TrendingUp,
  Percent,
  PlusCircle,
  Users,
  CheckCircle,
  AlertCircle,
  Calculator,
  ArrowUpRight,
  TrendingUp as TrendingIcon,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  PieChart
} from "lucide-react";

interface DashboardProps {
  financials: Financials;
  revenueHeads: RevenueHead[];
  projects: RealEstateProject[];
  units: ProjectUnit[];
  sales: PropertySale[];
  leads: Lead[];
  onTriggerQuickSale: (unitId: string, buyerName: string, salePrice: number) => void;
}

export default function Dashboard({
  financials,
  revenueHeads,
  projects,
  units,
  sales,
  leads,
  onTriggerQuickSale
}: DashboardProps) {
  const [quickSaleUnitId, setQuickSaleUnitId] = useState("");
  const [quickBuyerName, setQuickBuyerName] = useState("");
  const [quickSalePriceInput, setQuickSalePriceInput] = useState("");
  const [showQuickSaleSuccess, setShowQuickSaleSuccess] = useState(false);

  // Aggregates
  const totalUnitsCount = units.length;
  const availableUnitsCheck = units.filter(u => u.status === "Available");
  const reservedUnitsCheck = units.filter(u => u.status === "Reserved");
  const soldUnitsCheck = units.filter(u => u.status === "Sold");

  const totalSalesValue = sales.reduce((sum, s) => sum + s.salePrice, 0);
  const totalInventoryValue = units.reduce((sum, u) => sum + u.sellingPrice, 0);
  const totalCostPriceOfInventory = units.reduce((sum, u) => sum + u.costPrice, 0);
  const projectedProfitMargin = totalInventoryValue - totalCostPriceOfInventory;

  // Render SVG Area Chart representing the Real Estate Sales Trend
  const renderMiniChart = () => {
    return (
      <div className="w-full h-44 mt-4 relative bg-slate-900/40 rounded-2xl border border-slate-800 p-4 overflow-hidden flex flex-col justify-between">
        <div className="flex justify-between items-center z-10">
          <span className="text-[10px] text-slate-400 font-mono">FINANCIAL INFLOW VELOCITY</span>
          <span className="text-xs text-emerald-400 font-bold flex items-center gap-0.5 font-mono">
            +38.4% YoY <TrendingIcon className="w-3 h-3" />
          </span>
        </div>
        <div className="flex-1 flex items-end justify-between gap-1 relative pt-4 bottom-2 px-1">
          {/* Custom SVG Line path and fill simulating a professional grid chart */}
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <path
              d="M 0 85 Q 15 65 30 75 T 60 45 T 85 20 T 100 15 L 100 100 L 0 100 Z"
              fill="url(#chartGrad)"
            />
            <path
              d="M 0 85 Q 15 65 30 75 T 60 45 T 85 20 T 100 15"
              fill="none"
              stroke="#10b981"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Grid markers lines */}
            <line x1="0" y1="33" x2="100" y2="33" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="0.5" strokeDasharray="3 3" />
            <line x1="0" y1="66" x2="100" y2="66" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="0.5" strokeDasharray="3 3" />
          </svg>
          <div className="text-[8px] text-slate-500 font-mono absolute left-2 top-2">Rs. 30M</div>
          <div className="text-[8px] text-slate-500 font-mono absolute left-2 top-14">Rs. 15M</div>
          <div className="text-[8px] text-slate-500 font-mono absolute left-2 top-24">Rs. 5M</div>
        </div>
        <div className="flex justify-between text-[9px] text-slate-500 font-mono border-t border-slate-800/60 pt-2 z-10">
          <span>Q1-2026</span>
          <span>APR</span>
          <span>MAY</span>
          <span>JUN (NOW)</span>
        </div>
      </div>
    );
  };

  const handleQuickSaleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickSaleUnitId || !quickBuyerName || !quickSalePriceInput) return;
    const price = parseFloat(quickSalePriceInput);
    if (isNaN(price)) return;
    onTriggerQuickSale(quickSaleUnitId, quickBuyerName, price);
    setShowQuickSaleSuccess(true);
    setQuickBuyerName("");
    setQuickSalePriceInput("");
    setQuickSaleUnitId("");
    setTimeout(() => setShowQuickSaleSuccess(false), 4000);
  };

  return (
    <div className="space-y-6">
      
      {/* HEADER BANNER CARDS */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 p-6 rounded-[32px] border border-slate-800 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[9px] text-emerald-400 font-mono font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
              ENTERPRISE PLATFORM ACTIVE
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-1.5 font-sans">
            TameerOS™ AI Real Estate Command Center
          </h2>
          <p className="text-xs text-slate-400">
            Real-time shop allotments, plot status controls, broker commissions split systems, and active lead flow trackers.
          </p>
        </div>
        
        <div className="flex gap-3">
          <div className="bg-slate-900/80 border border-slate-850 px-4 py-2 rounded-2xl text-center">
            <span className="text-[9px] font-mono text-slate-500 block uppercase">FBR Tax Target</span>
            <span className="text-xs text-slate-350 font-bold">15% Locked</span>
          </div>
          <div className="bg-slate-900/80 border border-slate-850 px-4 py-2 rounded-2xl text-center">
            <span className="text-[9px] font-mono text-slate-500 block uppercase">Platform Status</span>
            <span className="text-xs text-emerald-400 font-black">White-Label</span>
          </div>
        </div>
      </div>

      {/* CORE BENTO STATISTICS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* TOTAL UNITS/INVENTORY */}
        <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800 flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider font-mono block">Active Inventory</span>
            <h3 className="text-2xl font-black text-white font-mono">{totalUnitsCount} Units</h3>
            <p className="text-[10px] text-slate-400">
              <span className="text-emerald-400 font-bold">{availableUnitsCheck.length}</span> Available • <span className="text-indigo-400 font-bold">{soldUnitsCheck.length}</span> Sold
            </p>
          </div>
          <div className="w-11 h-11 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center text-emerald-400">
            <Building className="w-5 h-5" />
          </div>
        </div>

        {/* PROPERTY SALES VALUE */}
        <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800 flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Total Sales Booked</span>
            <h3 className="text-lg font-black text-emerald-400 font-mono">Rs. {totalSalesValue.toLocaleString()}</h3>
            <p className="text-[10px] text-slate-450 font-mono">{sales.length} Approved Deeds</p>
          </div>
          <div className="w-11 h-11 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center text-emerald-400">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        {/* INVENTORY GROSS WORTH */}
        <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800 flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider font-mono block">Portfolio Asset Worth</span>
            <h3 className="text-lg font-black text-white font-mono">Rs. {totalInventoryValue.toLocaleString()}</h3>
            <p className="text-[10px] text-slate-400 italic">Unbooked: Rs. {(totalInventoryValue - totalSalesValue).toLocaleString()}</p>
          </div>
          <div className="w-11 h-11 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center text-indigo-400">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        {/* PROJECTED INVESTMENT PROFIT */}
        <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800 flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-teal-400 uppercase tracking-wider font-mono block">Inherent Profit locked</span>
            <h3 className="text-lg font-black text-white font-mono">Rs. {projectedProfitMargin.toLocaleString()}</h3>
            <p className="text-[10px] text-emerald-400 font-semibold font-mono">Avg: +{Math.round((projectedProfitMargin / (totalCostPriceOfInventory || 1)) * 100)}% Cost-to-Sell</p>
          </div>
          <div className="w-11 h-11 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center text-teal-400">
            <Percent className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* MID SECTION: CHARTS BLOCK & QUICK TRANSACTION SIMULATOR */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* GRAPH & HEAD LEDGERS (lg:col-span-8) */}
        <div className="lg:col-span-8 bg-slate-950 p-6 rounded-[32px] border border-slate-800 space-y-6">
          <div className="flex justify-between items-center pb-2 border-b border-slate-900">
            <div>
              <h4 className="text-sm font-black text-white flex items-center gap-1.5 uppercase font-mono">
                <PieChart className="w-4 h-4 text-emerald-400" /> Corporate Ledger Allocation Balances
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">Fund pools automatically updated across active projects on every sales receipt.</p>
            </div>
            <span className="text-[10px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-mono font-bold">LIVE SYNC</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {revenueHeads.map(head => (
              <div key={head.id} className="bg-slate-900/60 p-4 rounded-2xl border border-slate-850 hover:border-slate-800 transition-all space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-bold text-slate-300 block truncate max-w-[120px]">{head.name}</span>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">{head.percentage}%</span>
                </div>
                <h5 className="text-md font-black text-white font-mono">Rs. {head.balance.toLocaleString()}</h5>
                <div className="w-full bg-slate-950 h-1 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${head.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>

          {renderMiniChart()}
        </div>

        {/* QUICK ALLOTMENT / SALE SIMULATOR (lg:col-span-4) */}
        <div className="lg:col-span-4 bg-slate-950 p-6 rounded-[32px] border border-slate-800 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="pb-2 border-b border-slate-900">
              <h4 className="text-sm font-black text-white flex items-center gap-1.5 uppercase font-mono">
                <Calculator className="w-4 h-4 text-amber-500" /> Fast Booking Agent
              </h4>
              <p className="text-[11px] text-slate-455 mt-0.5">Allot available Commercial or Residential units immediately. System splits revenue in real-time.</p>
            </div>

            {showQuickSaleSuccess && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-2xl text-emerald-400 text-xs flex items-start gap-1.5 animate-pulse">
                <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Unit Allotted Safely!</p>
                  <p className="text-[10px] text-slate-300">Revenue split allocated across all FBR Tax/Wages/Marketing heads.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleQuickSaleSubmit} className="space-y-3 font-sans">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-450 block font-bold uppercase tracking-wide">Select Available Unit</label>
                <select
                  value={quickSaleUnitId}
                  onChange={(e) => {
                    setQuickSaleUnitId(e.target.value);
                    const selected = availableUnitsCheck.find(u => u.id === e.target.value);
                    if (selected) {
                      setQuickSalePriceInput(selected.sellingPrice.toString());
                    }
                  }}
                  required
                  className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg px-2.5 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="">-- Choose Unit --</option>
                  {availableUnitsCheck.map(u => (
                    <option key={u.id} value={u.id}>
                      [{u.projectName.substring(0, 15)}..] {u.unitNumber} ({u.size}) - Rs. {u.sellingPrice.toLocaleString()}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-450 block font-bold uppercase tracking-wide">Buyer / Purchaser Name</label>
                <input
                  type="text"
                  placeholder="e.g. Chaudhary Muhammad Bilal"
                  value={quickBuyerName}
                  required
                  onChange={(e) => setQuickBuyerName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg px-2.5 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-450 block font-bold uppercase tracking-wide">Selling Price (PKR)</label>
                <input
                  type="number"
                  placeholder="Selling Price in Rs."
                  value={quickSalePriceInput}
                  required
                  onChange={(e) => setQuickSalePriceInput(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg px-2.5 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-2.5 rounded-xl text-xs cursor-pointer tracking-wider uppercase transition-all flex items-center justify-center gap-1"
              >
                Allot Plot/Unit & Process Split
              </button>
            </form>
          </div>

          <div className="bg-slate-900 border border-slate-850 p-3 rounded-2xl flex items-start gap-2 mt-4">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <p className="text-[10px] text-slate-400 leading-normal">
              <strong>Secured ISO-Split Algorithm:</strong> Auto logs buyer details, closes inventory availability, and creates certified financial logs instantly.
            </p>
          </div>
        </div>

      </div>

      {/* RECENT SALES & ACTIVE LEAD INTEGRATION DASHBOARD GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* RECENT SALES TRANSACTIONS */}
        <div className="bg-slate-950 p-6 rounded-[32px] border border-slate-800 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-900">
            <h4 className="text-sm font-black text-white flex items-center gap-1.5 uppercase font-mono">
              <CheckCircle className="w-4 h-4 text-emerald-500" /> Recent Sales Deeds
            </h4>
            <span className="text-[10px] font-mono text-slate-400">{sales.length} Deals Completed</span>
          </div>

          <div className="space-y-3 max-h-[290px] overflow-y-auto pr-1">
            {sales.map(sale => (
              <div key={sale.id} className="bg-slate-900/50 p-3 rounded-xl border border-slate-850 flex justify-between items-center gap-2">
                <div className="truncate">
                  <h5 className="text-xs font-bold text-white uppercase">{sale.buyerName}</h5>
                  <p className="text-[10px] text-slate-400 truncate mt-0.5">
                    Unit: <strong className="text-emerald-400">{sale.unitNumber}</strong> • {sale.projectName}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs font-black text-emerald-450 font-mono block">Rs. {sale.salePrice.toLocaleString()}</span>
                  <span className="text-[9px] text-slate-500 font-mono italic">{sale.saleDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ACTIVE HOT LEADS FLOW */}
        <div className="bg-slate-950 p-6 rounded-[32px] border border-slate-800 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-900">
            <h4 className="text-sm font-black text-white flex items-center gap-1.5 uppercase font-mono">
              <Users className="w-4 h-4 text-emerald-400" /> Active Lead Pipeline
            </h4>
            <span className="text-[10px] font-mono text-slate-400">{leads.length} Leads Tracked</span>
          </div>

          <div className="space-y-3 max-h-[290px] overflow-y-auto pr-1">
            {leads.map(lead => (
              <div key={lead.id} className="bg-slate-900/50 p-3 rounded-xl border border-slate-850 flex justify-between items-start gap-2">
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h5 className="text-xs font-bold text-white truncate">{lead.fullName}</h5>
                    <span className="text-[8px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-1 rounded uppercase font-mono font-bold shrink-0">
                      {lead.leadSource}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400">Mobile: <strong className="font-mono text-slate-300">{lead.mobileNumber}</strong></p>
                  <p className="text-[10px] text-slate-500 italic truncate mt-0.5">&quot;{lead.notes}&quot;</p>
                </div>
                <span className="shrink-0 text-[9px] bg-slate-950 border border-slate-850 text-slate-300 px-2 py-0.5 rounded-full font-bold">
                  {lead.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
