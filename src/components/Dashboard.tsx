import React, { useState } from "react";
import { Financials, AccountAllocation, Property, RevenueHead } from "../types";
import {
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Sparkles,
  PlusCircle,
  Calculator,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Building,
  Wrench,
  Percent,
  Plus,
  Trash2,
  Check,
  Search,
  MapPin,
  TrendingUp as TrendingIcon,
  HelpCircle,
  X,
  Megaphone,
  Gem
} from "lucide-react";

interface DashboardProps {
  financials: Financials;
  allocations: AccountAllocation;
  onReceiveRevenue: (amount: number) => void;
  onUpdateAllocations: (allocs: AccountAllocation) => void;
  properties: Property[];
  onUpdateProperties: React.Dispatch<React.SetStateAction<Property[]>>;
  revenueHeads: RevenueHead[];
  onTriggerPropertySale: (amount: number, name: string) => void;
}

export default function Dashboard({
  financials,
  allocations,
  onReceiveRevenue,
  onUpdateAllocations,
  properties,
  onUpdateProperties,
  revenueHeads,
  onTriggerPropertySale
}: DashboardProps) {
  const [revenueInput, setRevenueInput] = useState<string>("1000000"); // Default 1 Million or 10 Million
  const [showAllocNotice, setShowAllocNotice] = useState(false);
  const [customReceipt, setCustomReceipt] = useState<number | null>(null);

  // Selling Property temporary state
  const [sellingProperty, setSellingProperty] = useState<Property | null>(null);
  const [sellingPriceInput, setSellingPriceInput] = useState<string>("");

  // Portfolio Dashboard View controls
  const [activeTab, setActiveTab] = useState<"overview" | "portfolio">("overview");
  const [propertySearch, setPropertySearch] = useState("");
  const [propertyFilter, setPropertyFilter] = useState("All");

  // Form states to Add or Edit properties
  const [isAddingProperty, setIsAddingProperty] = useState(false);
  const [editingPropertyId, setEditingPropertyId] = useState<string | null>(null);
  const [propName, setPropName] = useState("");
  const [propType, setPropType] = useState<"Residential" | "Commercial" | "Apartment" | "Villa" | "Retail">("Apartment");
  const [propUnit, setPropUnit] = useState("");
  const [propValue, setPropValue] = useState("");
  const [propRent, setPropRent] = useState("");
  const [propMaint, setPropMaint] = useState("");
  const [propStatus, setPropStatus] = useState<"Rented" | "Vacant" | "Under Maintenance" | "Sold Out">("Vacant");
  const [propTenant, setPropTenant] = useState("");

  const handleSaveProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!propName || !propUnit || !propValue) return;

    const propertyData: Property = {
      id: editingPropertyId || `prop_${Date.now()}`,
      name: propName,
      type: propType,
      unitNumber: propUnit,
      acquisitionCost: parseFloat(propValue) || 0,
      monthlyRent: parseFloat(propRent) || 0,
      monthlyMaintenance: parseFloat(propMaint) || 0,
      status: propStatus,
      tenantName: propStatus === "Rented" ? propTenant : ""
    };

    if (editingPropertyId) {
      onUpdateProperties((prev) =>
        prev.map((p) => (p.id === editingPropertyId ? propertyData : p))
      );
      setEditingPropertyId(null);
    } else {
      onUpdateProperties((prev) => [...prev, propertyData]);
    }

    // Reset fields
    setPropName("");
    setPropType("Apartment");
    setPropUnit("");
    setPropValue("");
    setPropRent("");
    setPropMaint("");
    setPropStatus("Vacant");
    setPropTenant("");
    setIsAddingProperty(false);
  };

  const handleEditProperty = (p: Property) => {
    setEditingPropertyId(p.id);
    setPropName(p.name);
    setPropType(p.type);
    setPropUnit(p.unitNumber);
    setPropValue(p.acquisitionCost.toString());
    setPropRent(p.monthlyRent.toString());
    setPropMaint(p.monthlyMaintenance.toString());
    setPropStatus(p.status);
    setPropTenant(p.tenantName || "");
    setIsAddingProperty(true);
  };

  const handleDeleteProperty = (id: string) => {
    onUpdateProperties((prev) => prev.filter((p) => p.id !== id));
  };

  // Rent quick deposit integration
  const handleDepositRent = (p: Property) => {
    if (p.monthlyRent <= 0) return;
    setRevenueInput(p.monthlyRent.toString());
    // Directly update splitter field showing them how to split it!
    setActiveTab("overview");
  };

  // Portfolio aggregates
  const totalRent = properties.reduce((acc, p) => p.status === "Rented" ? acc + p.monthlyRent : acc, 0);
  const totalMaint = properties.reduce((acc, p) => acc + p.monthlyMaintenance, 0);
  const totalValue = properties.reduce((acc, p) => acc + p.acquisitionCost, 0);
  const totalNetCashflow = totalRent - totalMaint;
  const portfolioYield = totalValue > 0 ? ((totalRent * 12 - totalMaint * 12) / totalValue) * 100 : 0;

  // Profit First quick calculations based on input
  const inputAmt = parseFloat(revenueInput) || 0;
  const calculated = {
    tax: (inputAmt * (allocations.taxPercent / 100)),
    marketing: (inputAmt * (allocations.marketingPercent / 100)),
    profit: (inputAmt * (allocations.profitPercent / 100)),
    payroll: (inputAmt * (allocations.payrollPercent / 100)),
    operations: (inputAmt * (allocations.operationsPercent / 100)),
  };

  const handleApplyAllocation = () => {
    if (inputAmt <= 0) return;
    onReceiveRevenue(inputAmt);
    setCustomReceipt(inputAmt);
    setShowAllocNotice(true);
    setTimeout(() => setShowAllocNotice(false), 5000);
  };

  return (
    <div className="space-y-6">
      {/* Overview & Live Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-5 rounded-xl border border-slate-200 shadow-sm gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">TameerOS Losses Into Profits</h2>
          <p className="text-xs text-slate-500 mt-0.5">Every Rupee Has a Purpose • Run your real estate developer transactions with strict Profit First rules.</p>
        </div>
        <div className="flex gap-4 items-center">
          <div className="text-right">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Discipline Strategy</span>
            <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded border border-emerald-200">
              Revenue ➜ Allocate ➜ Control ➜ Profit
            </span>
          </div>
        </div>
      </div>

      {/* Tab Selectors */}
      <div className="flex border-b border-slate-200 gap-1 sm:gap-2">
        <button
          onClick={() => setActiveTab("overview")}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 px-4 sm:px-6 transition-all cursor-pointer ${
            activeTab === "overview"
              ? "border-emerald-500 text-slate-900"
              : "border-transparent text-slate-400 hover:text-slate-600"
          }`}
        >
          Overview & Smart Splitter
        </button>
        <button
          onClick={() => {
            setActiveTab("portfolio");
            setIsAddingProperty(false);
          }}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 px-4 sm:px-6 transition-all cursor-pointer flex items-center gap-1.5 sm:gap-2 ${
            activeTab === "portfolio"
              ? "border-emerald-500 text-slate-900"
              : "border-transparent text-slate-400 hover:text-slate-600"
          }`}
        >
          <Building className="w-4 h-4 text-emerald-500" />
          Real Estate Portfolio
        </button>
      </div>

      {/* Overview Tab Content */}
      {activeTab === "overview" && (
        <div className="space-y-6 animate-fade-in">
          {/* KPI Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-all">
              <div className="flex justify-between items-start">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Revenue Today</p>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                  <ArrowUpRight className="w-3 h-3" /> +15%
                </span>
              </div>
              <p className="text-2xl font-bold font-mono text-slate-900 mt-2">Rs. {financials.revenueToday.toLocaleString()}</p>
              <div className="w-full bg-slate-100 h-1 rounded-full mt-4 overflow-hidden">
                <div className="bg-slate-400 h-full w-[85%]"></div>
              </div>
              <span className="text-[9px] text-slate-400 mt-1 block">Goal target: Rs. 150,000 / day</span>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-all">
              <div className="flex justify-between items-start">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Revenue This Month</p>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                  <ArrowUpRight className="w-3 h-3" /> +18.4%
                </span>
              </div>
              <p className="text-2xl font-bold font-mono text-slate-900 mt-2">Rs. {financials.revenueThisMonth.toLocaleString()}</p>
              <div className="w-full bg-slate-100 h-1 rounded-full mt-4 overflow-hidden">
                <div className="bg-emerald-500 h-full w-[62.5%]"></div>
              </div>
              <span className="text-[9px] text-slate-400 mt-1 block">62.5% of Rs. 2,000,000 goal achieved</span>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-all">
              <div className="flex justify-between items-start">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Profit Locked</p>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded flex items-center">
                  14.8% Margin
                </span>
              </div>
              <p className="text-2xl font-bold font-mono text-emerald-600 mt-2">Rs. {financials.profitThisMonth.toLocaleString()}</p>
              <div className="w-full bg-slate-100 h-1 rounded-full mt-4 overflow-hidden">
                <div className="bg-emerald-500 h-full w-[61.6%]"></div>
              </div>
              <span className="text-[9px] text-slate-400 mt-1 block">Goal target: Rs. 300,000 locked</span>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-all">
              <div className="flex justify-between items-start">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Cash Available</p>
                <span className="text-xs font-bold text-slate-500 bg-slate-50 px-1.5 py-0.5 rounded">
                  Across 5 balances
                </span>
              </div>
              <p className="text-2xl font-bold font-mono text-slate-900 mt-2">Rs. {financials.cashAvailable.toLocaleString()}</p>
              <div className="w-full bg-slate-100 h-1 rounded-full mt-4 overflow-hidden">
                <div className="bg-blue-500 h-full w-[74%]"></div>
              </div>
              <span className="text-[9px] text-slate-400 mt-1 block">Provides estimated 6.4 months runway</span>
            </div>
          </div>

          {/* Secondary Quick Metrics Cards: Expense Ratio, Score */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Financial Discipline Score</span>
                <span className="text-2xl font-extrabold text-slate-900 mt-1 block">{financials.disciplineScore}/100</span>
                <span className="text-xs text-emerald-600 font-medium mt-1 inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> High Allocation Honesty
                </span>
              </div>
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="32" cy="32" r="28" stroke="#f1f5f9" strokeWidth="6" fill="transparent" />
                  <circle cx="32" cy="32" r="28" stroke="#10b981" strokeWidth="6" fill="transparent"
                    strokeDasharray={`${2 * Math.PI * 28}`}
                    strokeDashoffset={`${2 * Math.PI * 28 * (1 - financials.disciplineScore / 100)}`}
                    strokeLinecap="round" />
                </svg>
                <span className="absolute text-[11px] font-bold text-slate-700">{financials.disciplineScore}%</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Expense Control Ratio</span>
                <span className="text-2xl font-extrabold text-slate-900 mt-1 block">{financials.expenseRatio}%</span>
                <span className="text-xs text-orange-600 font-medium mt-1 inline-flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> Near 60% standard limit
                </span>
              </div>
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="32" cy="32" r="28" stroke="#f1f5f9" strokeWidth="6" fill="transparent" />
                  <circle cx="32" cy="32" r="28" stroke="#ff9800" strokeWidth="6" fill="transparent"
                    strokeDasharray={`${2 * Math.PI * 28}`}
                    strokeDashoffset={`${2 * Math.PI * 28 * (1 - financials.expenseRatio / 100)}`}
                    strokeLinecap="round" />
                </svg>
                <span className="absolute text-[11px] font-bold text-slate-700">{financials.expenseRatio}%</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Growth Momentum Score</span>
                <span className="text-2xl font-extrabold text-slate-900 mt-1 block">{financials.growthScore}%</span>
                <span className="text-xs text-indigo-600 font-medium mt-1 inline-flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> Strong Lead generation
                </span>
              </div>
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="32" cy="32" r="28" stroke="#f1f5f9" strokeWidth="6" fill="transparent" />
                  <circle cx="32" cy="32" r="28" stroke="#6366f1" strokeWidth="6" fill="transparent"
                    strokeDasharray={`${2 * Math.PI * 28}`}
                    strokeDashoffset={`${2 * Math.PI * 28 * (1 - financials.growthScore / 100)}`}
                    strokeLinecap="round" />
                </svg>
                <span className="absolute text-[11px] font-bold text-slate-700">{financials.growthScore}%</span>
              </div>
            </div>
          </div>

          {/* Profit First Distribution Engine */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-md">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-2">
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Revenue Distribution Engine</h3>
                <p className="text-slate-500 text-xs mt-0.5">Simulate automatic allocation before depositing live funds.</p>
              </div>
              <div className="bg-slate-100 p-0.5 rounded-lg flex gap-1">
                <button
                  onClick={() => setRevenueInput("100000")}
                  className={`text-[10px] px-2.5 py-1 rounded font-bold uppercase transition-all ${revenueInput === "100000" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"}`}
                >
                  Rs. 100k
                </button>
                <button
                  onClick={() => setRevenueInput("500000")}
                  className={`text-[10px] px-2.5 py-1 rounded font-bold uppercase transition-all ${revenueInput === "500000" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"}`}
                >
                  Rs. 500k
                </button>
                <button
                  onClick={() => setRevenueInput("1000000")}
                  className={`text-[10px] px-2.5 py-1 rounded font-bold uppercase transition-all ${revenueInput === "1000000" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"}`}
                >
                  Rs. 1M
                </button>
              </div>
            </div>

            {/* Input & Split Form */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-4 space-y-3">
                <label className="text-xs font-semibold text-slate-700 block">Incoming Revenue Amount (Rs.)</label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-2.5 text-xs text-slate-400 font-mono">Rs.</span>
                    <input
                      type="number"
                      value={revenueInput}
                      onChange={(e) => setRevenueInput(e.target.value)}
                      placeholder="Enter revenue amount..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyAllocation}
                    className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 shadow-sm shadow-emerald-500/10 cursor-pointer"
                  >
                    <PlusCircle className="w-3.5 h-3.5" /> Allocate
                  </button>
                </div>
                <p className="text-[10px] text-slate-400 font-medium">Clicking "Allocate" immediately increments your smart account balances in real time.</p>
              </div>

              <div className="lg:col-span-8 space-y-4">
                {/* Visual allocation bar */}
                <div>
                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-bold uppercase mb-2">
                    <span>Distribution Breakdown</span>
                    <span>Active Allocations Sum: {revenueHeads.filter(h => h.enabled).reduce((sum, h) => sum + h.percentage, 0)}%</span>
                  </div>
                  <div className="w-full h-8 rounded-lg overflow-hidden flex shadow-inner border border-slate-100">
                    {revenueHeads.filter(h => h.enabled).map((head, idx) => {
                      const colors = ["bg-amber-500", "bg-sky-500", "bg-emerald-500", "bg-purple-500", "bg-rose-500", "bg-indigo-500", "bg-teal-500", "bg-slate-500"];
                      const bgClass = colors[idx % colors.length];
                      return (
                        <div
                          key={head.id}
                          className={`${bgClass} h-full flex items-center justify-center text-[10px] text-white font-bold transition-all truncate px-1`}
                          style={{ width: `${head.percentage}%` }}
                          title={`${head.name}: ${head.percentage}%`}
                        >
                          {head.percentage > 4 && `${head.percentage}%`}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Calculations items with money representation */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {revenueHeads.filter(h => h.enabled).map((head, idx) => {
                    const textColors = ["text-amber-600", "text-sky-600", "text-emerald-600", "text-purple-600", "text-rose-600", "text-indigo-600", "text-teal-600", "text-slate-600"];
                    const clr = textColors[idx % textColors.length];
                    const share = inputAmt * (head.percentage / 100);
                    return (
                      <div key={head.id} className="bg-slate-55 p-2 rounded-lg border border-slate-205/60 text-center flex flex-col justify-between">
                        <div>
                          <span className={`text-[9.5px] font-black block uppercase ${clr}`} title={head.purpose}>
                            {head.name}
                          </span>
                          <span className="text-[10px] text-slate-500 font-medium">({head.percentage}%)</span>
                        </div>
                        <p className="font-bold font-mono text-slate-800 text-[11px] mt-1.5 break-all">
                          Rs. {share.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {showAllocNotice && (
              <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs flex items-center justify-between animate-fade-in">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Allocated **Rs. {customReceipt?.toLocaleString()}** across {revenueHeads.filter(h => h.enabled).length} dynamic Profit First accounts successfully in real time.
                </span>
              </div>
            )}
          </div>

          {/* Rules Notice */}
          <div className="bg-slate-900 text-white p-5 rounded-xl border border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm">
            <div>
              <span className="text-[9px] bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20 px-2 py-0.5 rounded tracking-wider uppercase">
                Profit First Allocation Formula
              </span>
              <p className="text-xs text-slate-300 mt-2">
                "Your business gets built on consistent financial habits. Rather than counting *Revenue - Expenses = Profit*, TameerOS Losses Into Profits teaches you to allocate *Revenue - Profit = Expenses*. What remains in Operations is your operational ceiling."
              </p>
            </div>
            <div className="shrink-0">
              <span className="text-[10px] text-slate-400 font-mono block">Current Split Ratio</span>
              <span className="text-sm font-bold font-mono text-white mt-1 block">
                {allocations.taxPercent}% Tax | {allocations.profitPercent}% Profit | {allocations.marketingPercent}% Mktg
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Real Estate Portfolio Tab Content */}
      {activeTab === "portfolio" && (
        <div className="space-y-6 animate-fade-in">
          {/* Header & Add Trigger */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-white p-5 rounded-xl border border-slate-200 shadow-sm gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <Building className="w-5 h-5 text-emerald-600" /> Individual Property Performance Dashboard
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Track capitalization yields, tenant occupancy, and maintenance losses per developer unit.</p>
            </div>
            <button
              onClick={() => {
                setEditingPropertyId(null);
                setPropName("");
                setPropType("Apartment");
                setPropUnit("");
                setPropValue("");
                setPropRent("");
                setPropMaint("");
                setPropStatus("Vacant");
                setPropTenant("");
                setIsAddingProperty(!isAddingProperty);
              }}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-3.5 py-2 rounded-lg text-xs flex items-center gap-1.5 cursor-pointer self-start sm:self-auto transition-all"
            >
              {isAddingProperty ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              {isAddingProperty ? "Close Panel" : "Add Property Unit"}
            </button>
          </div>

          {/* Form Area if active */}
          {isAddingProperty && (
            <form onSubmit={handleSaveProperty} className="bg-white p-5 rounded-xl border border-slate-200 shadow-md space-y-4">
              <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
                {editingPropertyId ? "Edit Property Performance Record" : "Add Property Performance Record"}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block">Property Name / Location</label>
                  <input
                    type="text"
                    required
                    value={propName}
                    onChange={(e) => setPropName(e.target.value)}
                    placeholder="e.g. Centaurus Residencia, Islamabad"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 focus:bg-white mt-1 text-slate-800"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block">Unit No. / Identifier</label>
                  <input
                    type="text"
                    required
                    value={propUnit}
                    onChange={(e) => setPropUnit(e.target.value)}
                    placeholder="e.g. Suite 508-B, Shop 4"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 focus:bg-white mt-1 text-slate-800"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block">Asset Category</label>
                  <select
                    value={propType}
                    onChange={(e) => setPropType(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs mt-1 text-slate-800"
                  >
                    <option value="Apartment">Apartment Suite</option>
                    <option value="Villa">Villa / House</option>
                    <option value="Retail">Retail Shop</option>
                    <option value="Commercial">Office / Executive Suite</option>
                    <option value="Residential">Residential Land Plot</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block">Acquisition Cost / Valuation (Rs.)</label>
                  <input
                    type="number"
                    required
                    value={propValue}
                    onChange={(e) => setPropValue(e.target.value)}
                    placeholder="e.g. 18500000"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 focus:bg-white mt-1 text-slate-800 font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block">Monthly Market Rent (Rs.)</label>
                  <input
                    type="number"
                    value={propRent}
                    onChange={(e) => setPropRent(e.target.value)}
                    placeholder="e.g. 145000"
                    disabled={propStatus !== "Rented" && propStatus !== "Sold Out"}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 focus:bg-white mt-1 text-slate-800 disabled:opacity-50 font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block">Monthly Maintenance Cost (Rs.)</label>
                  <input
                    type="number"
                    value={propMaint}
                    onChange={(e) => setPropMaint(e.target.value)}
                    placeholder="e.g. 18500"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 focus:bg-white mt-1 text-slate-800 font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block">Occupancy Status</label>
                  <select
                    value={propStatus}
                    onChange={(e) => {
                      setPropStatus(e.target.value as any);
                      if (e.target.value !== "Rented") {
                        setPropTenant("");
                      }
                    }}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs mt-1 text-slate-800"
                  >
                    <option value="Rented">Active Rented</option>
                    <option value="Vacant">Vacant</option>
                    <option value="Under Maintenance">Under Maintenance</option>
                    <option value="Sold Out">Sold Out</option>
                  </select>
                </div>
              </div>

              {propStatus === "Rented" && (
                <div className="animate-fade-in">
                  <label className="text-xs font-semibold text-slate-700 block">Tenant Name / Organization</label>
                  <input
                    type="text"
                    required
                    value={propTenant}
                    onChange={(e) => setPropTenant(e.target.value)}
                    placeholder="e.g. Brig. (R) Tariq Mahmood"
                    className="w-[50%] min-w-[280px] bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 focus:bg-white mt-1 text-slate-800"
                  />
                </div>
              )}

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-4 py-2 rounded-lg text-xs cursor-pointer flex items-center gap-1 shadow-sm"
                >
                  <Check className="w-3.5 h-3.5" /> {editingPropertyId ? "Save Changes" : "Save Record"}
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddingProperty(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-3 py-2 rounded-lg text-xs cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Portfolio KPI Aggregate Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <span className="text-[10px] text-slate-500 font-bold uppercase block">Portfolio Assets</span>
              <p className="text-xl font-bold font-mono text-slate-900 mt-1">{properties.length} Units</p>
              <span className="text-[9px] text-slate-400 mt-1.5 block">Total managed assets</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <span className="text-[10px] text-slate-500 font-bold uppercase block">Monthly Rent Income</span>
              <p className="text-xl font-bold font-mono text-emerald-600 mt-1">Rs. {totalRent.toLocaleString()}</p>
              <span className="text-[9px] text-slate-400 mt-1.5 block">From active rented spaces</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <span className="text-[10px] text-slate-500 font-bold uppercase block">Monthly Maintenance Loss</span>
              <p className="text-xl font-bold font-mono text-red-500 mt-1">Rs. {totalMaint.toLocaleString()}</p>
              <span className="text-[9px] text-slate-400 mt-1.5 block">Unavoidable physical drag</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <span className="text-[10px] text-slate-500 font-bold uppercase block">Net Yield Margin (Mo.)</span>
              <p className={`text-xl font-bold font-mono mt-1 ${totalNetCashflow >= 0 ? "text-emerald-700" : "text-red-700"}`}>
                Rs. {totalNetCashflow.toLocaleString()}
              </p>
              <span className="text-[9px] text-slate-400 mt-1.5 block">Current monthly landlord cashflow</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm bg-gradient-to-br from-indigo-50 to-white border-indigo-200">
              <span className="text-[10px] text-indigo-700 font-extrabold uppercase block">Net Capital Yield (Annual)</span>
              <p className="text-xl font-black font-mono text-indigo-700 mt-1">{portfolioYield.toFixed(2)}%</p>
              <span className="text-[9px] text-indigo-500 font-semibold mt-1.5 block">Benchmark Target: 7.00%</span>
            </div>
          </div>

          {/* Search Table Filters */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-3 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search by property unit or location..."
                value={propertySearch}
                onChange={(e) => setPropertySearch(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Status Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 self-start md:self-auto">
              {["All", "Rented", "Vacant", "Under Maintenance"].map((st) => (
                <button
                  key={st}
                  onClick={() => setPropertyFilter(st)}
                  className={`text-[10px] px-2.5 py-1 rounded-md font-bold transition-all cursor-pointer ${
                    propertyFilter === st
                      ? "bg-slate-950 text-white"
                      : "bg-slate-50 border border-slate-200/60 text-slate-500 hover:text-slate-950 hover:bg-slate-100"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Properties Detail Listing Grid / Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto border-0">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold font-sans">
                    <th className="p-4">Property & Type</th>
                    <th className="p-4">Unit / ID</th>
                    <th className="p-4 text-right">Book Value</th>
                    <th className="p-4 text-right">Rent Income</th>
                    <th className="p-4 text-right">Maintenance Cost</th>
                    <th className="p-4 text-center">Net Yield (Annual)</th>
                    <th className="p-4">Occupancy / Tenant</th>
                    <th className="p-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {properties
                    .filter((p) => {
                      const matchesSearch =
                        p.name.toLowerCase().includes(propertySearch.toLowerCase()) ||
                        p.unitNumber.toLowerCase().includes(propertySearch.toLowerCase());
                      const matchesFilter = propertyFilter === "All" || p.status === propertyFilter;
                      return matchesSearch && matchesFilter;
                    })
                    .map((p) => {
                      // Net yield computation per unit
                      // Yield = ((Rent_Annual) - (Maintenance_Annual)) / Acquisition_Cost * 100
                      const rentAnnual = (p.status === "Rented" ? p.monthlyRent : 0) * 12;
                      const maintAnnual = p.monthlyMaintenance * 12;
                      const unitNetAnnual = rentAnnual - maintAnnual;
                      const unitYield = p.acquisitionCost > 0 ? (unitNetAnnual / p.acquisitionCost) * 100 : 0;

                      // Yield category color
                      let yieldColorClass = "text-yellow-600 bg-yellow-50 border-yellow-200";
                      if (unitYield >= 6.5) {
                        yieldColorClass = "text-emerald-700 bg-emerald-50 border-emerald-200";
                      } else if (unitYield < 0) {
                        yieldColorClass = "text-red-600 bg-red-50 border-red-200";
                      }

                      return (
                        <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 border border-slate-200 shrink-0">
                                <Building className="w-4 h-4 text-slate-600" />
                              </div>
                              <div>
                                <span className="font-bold text-slate-900 block">{p.name}</span>
                                <span className="text-[10px] text-slate-400 flex items-center gap-0.5 mt-0.5 font-sans">
                                  <MapPin className="w-2.5 h-2.5" /> Pakistan
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <span className="font-bold text-slate-700 block">{p.unitNumber}</span>
                            <span className="text-[9px] bg-slate-100 text-slate-500 border border-slate-200 px-1.5 py-0.5 rounded-full mt-1 inline-block uppercase font-bold tracking-wider font-sans">
                              {p.type}
                            </span>
                          </td>
                          <td className="p-4 text-right font-mono font-bold text-slate-800">
                            Rs. {p.acquisitionCost.toLocaleString()}
                          </td>
                          <td className="p-4 text-right font-mono text-emerald-600 font-bold">
                            {p.status === "Rented" ? `Rs. ${p.monthlyRent.toLocaleString()}` : "—"}
                          </td>
                          <td className="p-4 text-right font-mono text-red-500">
                            Rs. {p.monthlyMaintenance.toLocaleString()}
                          </td>
                          <td className="p-4 text-center">
                            <span className={`px-2 py-0.5 rounded border text-[11px] font-mono font-extrabold ${yieldColorClass}`}>
                              {unitYield.toFixed(2)}%
                            </span>
                          </td>
                          <td className="p-4 font-sans">
                            <div className="flex flex-col gap-1 items-start">
                              <span
                                className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded border tracking-wider block ${
                                  p.status === "Rented"
                                    ? "bg-emerald-500/10 text-emerald-700 border-emerald-500/20"
                                    : p.status === "Vacant"
                                    ? "bg-amber-500/10 text-amber-700 border-amber-500/20"
                                    : p.status === "Under Maintenance"
                                    ? "bg-orange-500/10 text-orange-700 border-orange-500/20"
                                    : "bg-slate-500/10 text-slate-600 border-slate-500/20"
                                }`}
                              >
                                {p.status}
                              </span>
                              {p.status === "Rented" && p.tenantName && (
                                <span className="text-[11px] text-slate-500 mt-1 block font-semibold leading-none">
                                  👤 {p.tenantName}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex gap-1.5 justify-center items-center">
                              {p.status !== "Sold Out" && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSellingProperty(p);
                                    setSellingPriceInput(p.acquisitionCost.toString());
                                  }}
                                  className="px-2 py-1 text-[10px] font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 rounded transition-all cursor-pointer shadow-sm hover:shadow"
                                >
                                  Mark SOLD
                                </button>
                              )}
                              {p.status === "Rented" && p.monthlyRent > 0 && (
                                <button
                                  onClick={() => handleDepositRent(p)}
                                  title="Push Rent directly into Splitter Box"
                                  className="p-1 hover:bg-emerald-50 hover:text-emerald-700 text-slate-500 rounded border border-transparent hover:border-emerald-200 transition-all cursor-pointer flex items-center justify-center"
                                >
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                              )}
                              <button
                                onClick={() => handleEditProperty(p)}
                                title="Edit Record"
                                className="p-1 hover:bg-slate-100 hover:text-slate-800 text-slate-500 rounded border border-transparent hover:border-slate-200 transition-all cursor-pointer flex items-center justify-center"
                              >
                                <svg
                                  className="w-3.5 h-3.5"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  viewBox="0 0 24 24"
                                >
                                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                  <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                </svg>
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm("Are you sure you want to delete this property unit?")) {
                                    handleDeleteProperty(p.id);
                                  }
                                }}
                                title="Delete Record"
                                className="p-1 hover:bg-red-50 hover:text-red-600 text-slate-500 rounded border border-transparent hover:border-red-200 transition-all cursor-pointer flex items-center justify-center"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  {properties.filter((p) => {
                    const matchesSearch =
                      p.name.toLowerCase().includes(propertySearch.toLowerCase()) ||
                      p.unitNumber.toLowerCase().includes(propertySearch.toLowerCase());
                    const matchesFilter = propertyFilter === "All" || p.status === propertyFilter;
                    return matchesSearch && matchesFilter;
                  }).length === 0 && (
                    <tr>
                      <td colSpan={8} className="p-8 text-center text-slate-400 font-bold border-t border-slate-100">
                        No property units found matching the selected filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* DYNAMIC REGISTERED PROPERTY SALE CONFIRMATION MODAL OVERLAY */}
      {sellingProperty && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in font-sans">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 max-w-md w-full space-y-4 shadow-xl">
            <div className="flex justify-between items-start gap-3">
              <div>
                <span className="text-emerald-600 text-[10px] uppercase font-bold tracking-wider font-mono">
                  🔴 Automatic Ledger Distribution Triggered
                </span>
                <h3 className="text-base font-black text-slate-900 mt-1">
                  Mark Property as SOLD
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Distribute the incoming property sales revenue instantly across Pakistan corporate financial heads defined by the administrator.
                </p>
              </div>
              <button 
                type="button" 
                onClick={() => setSellingProperty(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl space-y-1 text-xs">
              <p className="font-bold text-slate-800">{sellingProperty.name}</p>
              <div className="flex justify-between text-slate-500 text-[11px] font-sans">
                <span>Unit: {sellingProperty.unitNumber}</span>
                <span>Book Value: Rs. {sellingProperty.acquisitionCost.toLocaleString()}</span>
              </div>
            </div>

            <form 
              onSubmit={(e) => {
                e.preventDefault();
                const amt = parseFloat(sellingPriceInput) || 0;
                if (amt <= 0) {
                  alert("Please enter a valid Pakistani Rupees amount greater than Rs. 0.");
                  return;
                }
                // Mark property SOLD OUT
                onUpdateProperties(prev => prev.map(p => p.id === sellingProperty.id ? { ...p, status: "Sold Out" } : p));
                // Call parent handler
                onTriggerPropertySale(amt, `${sellingProperty.name} (${sellingProperty.unitNumber})`);
                setSellingProperty(null);
              }}
              className="space-y-4"
            >
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Property Final Selling Price (PKR)</label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs text-slate-405 font-mono">Rs.</span>
                  <input
                    type="number"
                    required
                    value={sellingPriceInput}
                    onChange={(e) => setSellingPriceInput(e.target.value)}
                    placeholder="e.g. 10000000"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-bold text-slate-800 font-mono focus:outline-none focus:bg-white focus:border-amber-500"
                  />
                </div>
                <p className="text-[10px] text-slate-400">Defaulted to target book value. You can adjust this to the actual client closing sale price.</p>
              </div>

              {/* DYNAMIC LIVE PERCENT SHARE PREVIEW */}
              <div className="border border-slate-150 rounded-2xl bg-slate-50/50 p-4 space-y-2.5">
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Real-Time Allocation Ratios Preview
                </h4>
                
                <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                  {revenueHeads.filter(h => h.enabled).map((head) => {
                    const priceVal = parseFloat(sellingPriceInput) || 0;
                    const allocatedShare = priceVal * (head.percentage / 100);
                    return (
                      <div key={head.id} className="flex justify-between items-center text-[11px] bg-white p-2 rounded-lg border border-slate-100 font-sans">
                        <div className="space-y-0.5">
                          <span className="font-bold text-slate-800">{head.name}</span>
                          <span className="text-[9px] text-slate-400 font-mono block">Ratio: {head.percentage}%</span>
                        </div>
                        <span className="font-extrabold font-mono text-emerald-600 text-xs">
                          Rs. {allocatedShare.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="border-t border-slate-200/55 pt-2 flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-600">Total Dynamic Splits Sum:</span>
                  <span className="font-black text-slate-900">
                    Rs. {(parseFloat(sellingPriceInput) || 0).toLocaleString()} (100%)
                  </span>
                </div>
              </div>

              <div className="flex gap-2.5 pt-1.5">
                <button
                  type="submit"
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-4 py-2.5 rounded-xl text-xs flex-1 cursor-pointer transition-transform text-center shadow-md shadow-emerald-500/10"
                >
                  Confirm Sale & Distribute
                </button>
                <button
                  type="button"
                  onClick={() => setSellingProperty(null)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-4 py-2.5 rounded-xl text-xs cursor-pointer text-center"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
