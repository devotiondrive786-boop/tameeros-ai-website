import React, { useState } from "react";
import { RealEstateProject, ProjectUnit } from "../types";
import { 
  Building, 
  Map, 
  Plus, 
  Search, 
  Filter, 
  Settings, 
  CheckCircle,
  AlertCircle,
  CornerDownRight,
  TrendingUp,
  X,
  Layers,
  Sparkles
} from "lucide-react";

interface UnitManagementProps {
  projects: RealEstateProject[];
  units: ProjectUnit[];
  onAddUnit: (unit: Omit<ProjectUnit, "id" | "projectName">) => void;
  onUpdateUnitStatus: (unitId: string, newStatus: ProjectUnit["status"]) => void;
}

export default function UnitManagement({
  projects,
  units,
  onAddUnit,
  onUpdateUnitStatus
}: UnitManagementProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [projectIdFilter, setProjectIdFilter] = useState("All");
  const [unitTypeFilter, setUnitTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // Add unit state variables
  const [projectId, setProjectId] = useState("");
  const [unitType, setUnitType] = useState<ProjectUnit["unitType"]>("Shop");
  const [unitNumber, setUnitNumber] = useState("");
  const [floorNumber, setFloorNumber] = useState("");
  const [block, setBlock] = useState("");
  const [facing, setFacing] = useState("");
  const [size, setSize] = useState("");
  const [sellingRate, setSellingRate] = useState("");
  const [costPrice, setCostPrice] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [bookingAmount, setBookingAmount] = useState("");
  const [monthlyInstallment, setMonthlyInstallment] = useState("");
  
  // Plot facing factors
  const [corner, setCorner] = useState(false);
  const [doubleRoad, setDoubleRoad] = useState(false);
  const [parkFacing, setParkFacing] = useState(false);
  const [mainBoulevard, setMainBoulevard] = useState(false);
  const [commercialFacing, setCommercialFacing] = useState(false);
  const [possessionReady, setPossessionReady] = useState(false);

  const handleCreateUnit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectId || !unittype_valid() || !unitNumber || !size || !sellingPrice) {
      alert("Please fill all mandatory variables.");
      return;
    }

    const rate = parseFloat(sellingRate) || 0;
    const cost = parseFloat(costPrice) || 0;
    const sell = parseFloat(sellingPrice) || 0;
    const booking = parseFloat(bookingAmount) || 0;
    const monthly = parseFloat(monthlyInstallment) || 0;

    onAddUnit({
      projectId,
      unitType,
      unitNumber,
      floorNumber: unitType !== "Plot" ? floorNumber : undefined,
      block: block || undefined,
      facing: facing || undefined,
      corner,
      doubleRoad,
      parkFacing,
      mainBoulevard,
      commercialFacing,
      possessionReady,
      size,
      sellingRate: rate,
      costPrice: cost,
      sellingPrice: sell,
      bookingAmount: booking || Math.round(sell * 0.10),
      monthlyInstallment: monthly || Math.round((sell * 0.90) / 36),
      status: "Available"
    });

    setShowAddModal(false);

    // Reset fields
    setUnitNumber("");
    setFloorNumber("");
    setBlock("");
    setFacing("");
    setSize("");
    setSellingRate("");
    setCostPrice("");
    setSellingPrice("");
    setBookingAmount("");
    setMonthlyInstallment("");
    setCorner(false);
    setDoubleRoad(false);
    setParkFacing(false);
    setMainBoulevard(false);
    setCommercialFacing(false);
    setPossessionReady(false);
  };

  const unittype_valid = () => {
    return ["Shop", "Office", "Apartment", "Plot"].includes(unitType);
  };

  // Filter Units
  const filteredUnits = units.filter((u) => {
    const matchesSearch = u.unitNumber.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          u.projectName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesProject = projectIdFilter === "All" || u.projectId === projectIdFilter;
    const matchesType = unitTypeFilter === "All" || u.unitType === unitTypeFilter;
    const matchesStatus = statusFilter === "All" || u.status === statusFilter;

    return matchesSearch && matchesProject && matchesType && matchesStatus;
  });

  return (
    <div className="space-y-6">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight uppercase font-mono">Unit Inventory Director</h2>
          <p className="text-xs text-slate-400">Track and manage every shop lot, residential plot, or high-tier apartment block within one unified grid.</p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-emerald-500 hover:bg-emerald-450 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl cursor-pointer flex items-center gap-1.5 transition-all"
        >
          <Plus className="w-4 h-4" /> Allot New Unit Lot
        </button>
      </div>

      {/* SEARCH AND FILTERS */}
      <div className="bg-slate-950 p-4 rounded-3xl border border-slate-800 grid grid-cols-1 md:grid-cols-4 gap-3 font-sans">
        
        {/* Search Input */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search unit number or project..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white pl-8 focus:outline-none"
          />
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-3" />
        </div>

        {/* Project Selector */}
        <select
          value={projectIdFilter}
          onChange={(e) => setProjectIdFilter(e.target.value)}
          className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:text-white"
        >
          <option value="All">All Projects</option>
          {projects.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>

        {/* Unit Type Selector */}
        <select
          value={unitTypeFilter}
          onChange={(e) => setUnitTypeFilter(e.target.value)}
          className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:text-white"
        >
          <option value="All">All Types (Shops/Plots/Apts)</option>
          <option value="Shop">Shops</option>
          <option value="Office">Offices</option>
          <option value="Apartment">Apartments</option>
          <option value="Plot">Plots (Residential)</option>
        </select>

        {/* Status Seller */}
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:text-white"
        >
          <option value="All">All Statuses</option>
          <option value="Available">Available</option>
          <option value="Reserved">Reserved</option>
          <option value="Sold">Sold</option>
        </select>

      </div>

      {/* CORE UNITS INVENTORY TABLE CARD */}
      <div className="bg-slate-950 rounded-[32px] border border-slate-800 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-sans">
            <thead>
              <tr className="border-b border-slate-850/80 bg-slate-900/60 text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">
                <th className="py-3.5 px-6">Unit / Project No.</th>
                <th className="py-3.5 px-4">Size & Sector</th>
                <th className="py-3.5 px-4 font-mono">Pricing Rates</th>
                <th className="py-3.5 px-4">Margin Estimation</th>
                <th className="py-3.5 px-4">Location & Facing Markers</th>
                <th className="py-3.5 px-4 text-center">Availability Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850 text-xs text-slate-300">
              {filteredUnits.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500 font-mono">
                    ⚠️ No inventory units found matching specified filters.
                  </td>
                </tr>
              ) : (
                filteredUnits.map((unit) => (
                  <tr key={unit.id} className="hover:bg-slate-900/40 transition-colors">
                    
                    {/* Unit Number & Name */}
                    <td className="py-4 px-6 space-y-1">
                      <div className="flex items-center gap-1.5 font-bold font-mono text-white text-sm">
                        <span>{unit.unitNumber}</span>
                        <span className={`text-[8px] px-1.5 py-0.5 rounded uppercase font-bold ${
                          unit.unitType === "Plot" ? "bg-teal-500/10 text-teal-400 border border-teal-500/20" : "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                        }`}>
                          {unit.unitType}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 truncate max-w-[190px]">{unit.projectName}</p>
                    </td>

                    {/* Size & Sector details */}
                    <td className="py-4 px-4 space-y-1">
                      <strong className="text-white block font-mono">{unit.size}</strong>
                      {unit.floorNumber ? (
                        <span className="text-[10px] text-slate-500 font-mono block">{unit.floorNumber}</span>
                      ) : (
                        <span className="text-[10px] text-slate-500 font-mono block">Land Area plot</span>
                      )}
                    </td>

                    {/* Cost / Selling prices */}
                    <td className="py-4 px-4 space-y-1 font-mono">
                      <p className="text-slate-300">Sale: <strong className="text-emerald-400">Rs. {unit.sellingPrice.toLocaleString()}</strong></p>
                      <p className="text-[10px] text-slate-450">Cost: Rs. {unit.costPrice.toLocaleString()}</p>
                    </td>

                    {/* Net locked margin layout */}
                    <td className="py-4 px-4 space-y-1">
                      <strong className="text-white font-mono block">Rs. {(unit.sellingPrice - unit.costPrice).toLocaleString()}</strong>
                      <span className="text-[10px] text-emerald-400 font-mono font-semibold">
                        +{Math.round(((unit.sellingPrice - unit.costPrice) / (unit.costPrice || 1)) * 100)}% Profit
                      </span>
                    </td>

                    {/* Location Facings / Badges */}
                    <td className="py-4 px-4 max-w-xs">
                      <div className="flex flex-wrap gap-1">
                        {unit.block && (
                          <span className="text-[8px] bg-slate-900 border border-slate-800 text-slate-400 px-1 py-0.5 rounded uppercase font-mono">{unit.block}</span>
                        )}
                        {unit.corner && <span className="text-[8px] bg-amber-500/10 border border-amber-500/20 text-amber-400 px-1 py-0.5 rounded font-mono font-bold">CORNER</span>}
                        {unit.doubleRoad && <span className="text-[8px] bg-sky-500/10 border border-sky-500/20 text-sky-450 px-1 py-0.5 rounded font-mono">DOUBLE RD</span>}
                        {unit.parkFacing && <span className="text-[8px] bg-teal-500/10 border border-teal-500/20 text-teal-400 px-1 py-0.5 rounded font-mono">PARK SIDE</span>}
                        {unit.mainBoulevard && <span className="text-[8px] bg-violet-500/10 border border-violet-500/20 text-violet-400 px-1 py-0.5 rounded font-mono">MAIN BLVD</span>}
                        {unit.possessionReady && <span className="text-[8px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-1 py-0.5 rounded font-mono font-bold">POSSESSION</span>}
                        {unit.facing && <span className="text-[9px] text-slate-450 italic mt-0.5 block font-serif truncate max-w-[150px]">&quot;{unit.facing}&quot;</span>}
                      </div>
                    </td>

                    {/* Status updater dropdown */}
                    <td className="py-4 px-4 text-center">
                      <div className="inline-flex items-center gap-2">
                        <select
                          value={unit.status}
                          onChange={(e) => onUpdateUnitStatus(unit.id, e.target.value as any)}
                          className={`text-[10px] font-bold uppercase rounded-lg border px-2.5 py-1 focus:outline-none cursor-pointer transition-all ${
                            unit.status === "Available" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-550/20" :
                            unit.status === "Reserved" ? "bg-amber-505/10 text-amber-400 border-amber-505/20" :
                            "bg-slate-900 text-slate-500 border-slate-800"
                          }`}
                        >
                          <option value="Available">Available</option>
                          <option value="Reserved">Reserved</option>
                          <option value="Sold">Sold</option>
                        </select>
                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD NEW UNIT MODAL OVERLAY */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto animate-fade-in font-sans">
          <div className="bg-slate-900 text-slate-100 rounded-[32px] border border-slate-800 p-6 max-w-lg w-full relative space-y-4">
            
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1.5 pb-2 border-b border-slate-800">
              <h3 className="text-lg font-black text-white flex items-center gap-1.5 uppercase font-mono">
                <Sparkles className="w-5 h-5 text-emerald-400" /> Allot Individual Unit Lot
              </h3>
              <p className="text-xs text-slate-400">Map a commercial boutique shop space, rental workspace office, or residential sector plot.</p>
            </div>

            <form onSubmit={handleCreateUnit} className="space-y-3">
              
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-450 block uppercase tracking-wide">Parent Project Portfolio</label>
                  <select
                    value={projectId}
                    required
                    onChange={(e) => setProjectId(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="">-- Choose Project --</option>
                    {projects.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-455 block uppercase tracking-wide">Unit Asset Category</label>
                  <select
                    value={unitType}
                    onChange={(e) => setUnitType(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-mono"
                  >
                    <option value="Shop">Shop (Commercial)</option>
                    <option value="Office">Office (Workspaces)</option>
                    <option value="Apartment">Apartment (Suites)</option>
                    <option value="Plot">Plot (Residential)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">Unit Identity Number</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Shop G-15 or Plot 88"
                    value={unitNumber}
                    onChange={(e) => setUnitNumber(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">Structure Size (e.g. Area)</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 5 Marla / 250 Sq.Ft"
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-mono"
                  />
                </div>
              </div>

              {unitType !== "Plot" && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">Floor Number (For commercial)</label>
                    <input
                      type="text"
                      placeholder="e.g. Ground Floor, 2nd Floor"
                      value={floorNumber}
                      onChange={(e) => setFloorNumber(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">Block / Wing Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Executive Block B"
                      value={block}
                      onChange={(e) => setBlock(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">Specific Orientation / Facing factors</label>
                <input
                  type="text"
                  placeholder="e.g. Sunset lobby corner, near civic park"
                  value={facing}
                  onChange={(e) => setFacing(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              {/* SPECIFIC DESIGN OPTION checkboxes */}
              <div className="p-3 bg-slate-950 rounded-2xl border border-slate-850 space-y-2">
                <span className="text-[9px] text-teal-400 font-bold block uppercase tracking-wider font-mono">Location Modifiers & Premiums</span>
                <div className="grid grid-cols-3 gap-2 text-[10px]">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" checked={corner} onChange={(e) => setCorner(e.target.checked)} className="rounded" />
                    <span>☑ Corner Plot</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" checked={doubleRoad} onChange={(e) => setDoubleRoad(e.target.checked)} className="rounded" />
                    <span>☑ Double Road</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" checked={parkFacing} onChange={(e) => setParkFacing(e.target.checked)} className="rounded" />
                    <span>☑ Park Facing</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" checked={mainBoulevard} onChange={(e) => setMainBoulevard(e.target.checked)} className="rounded" />
                    <span>☑ Main Boulevard</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" checked={commercialFacing} onChange={(e) => setCommercialFacing(e.target.checked)} className="rounded" />
                    <span>☑ Comm Facing</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" checked={possessionReady} onChange={(e) => setPossessionReady(e.target.checked)} className="rounded" />
                    <span>☑ Possession Ready</span>
                  </label>
                </div>
              </div>

              {/* Pricing details */}
              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400 block font-mono">Cost Price (Rs.)</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 12M"
                    value={costPrice}
                    onChange={(e) => setCostPrice(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-xs text-white font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400 block font-mono">Selling Price (Rs.)</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 18M"
                    value={sellingPrice}
                    onChange={(e) => setSellingPrice(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-xs text-white font-mono"
                  />
                </div>
                <div className="space-y-1 font-mono">
                  <label className="text-[9px] text-slate-400 block">Selling Rate/Sq.Ft</label>
                  <input
                    type="number"
                    placeholder="e.g. 24000"
                    value={sellingRate}
                    onChange={(e) => setSellingRate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 block">Booking Token (Rs.)</label>
                  <input
                    type="number"
                    placeholder="Auto 10% defaults"
                    value={bookingAmount}
                    onChange={(e) => setBookingAmount(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 block">Installment / Month (Rs.)</label>
                  <input
                    type="number"
                    placeholder="Installment value"
                    value={monthlyInstallment}
                    onChange={(e) => setMonthlyInstallment(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-440 text-slate-950 font-black py-2.5 rounded-xl cursor-pointer text-xs uppercase"
              >
                Index Unit Allotment Records
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
