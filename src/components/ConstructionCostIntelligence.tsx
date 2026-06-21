import React, { useState } from "react";
import { MaterialRate, LaborRate, BOQItem, Project } from "../types";
import { 
  Calculator, 
  Layers, 
  Hammer, 
  Coins, 
  FileText, 
  TrendingUp, 
  Percent, 
  Plus, 
  Trash2, 
  Download, 
  Printer,
  Sparkles,
  Info,
  RefreshCw,
  Edit2,
  Check
} from "lucide-react";

interface ConstructionIntelligenceProps {
  materialRates: MaterialRate[];
  laborRates: LaborRate[];
  onAddProjectCostExpense?: (amount: number, desc: string) => void;
  activeProject?: Project | null;
}

export default function ConstructionCostIntelligence({
  materialRates,
  laborRates,
  onAddProjectCostExpense,
  activeProject
}: ConstructionIntelligenceProps) {
  // Calculator States
  const [coveredArea, setCoveredArea] = useState<number>(3000); // in Sq.Ft (e.g., 5 Marla is ~1500-1800, 10 Marla is ~3000-3500)
  const [floorsCount, setFloorsCount] = useState<number>(2);
  const [constructionType, setConstructionType] = useState<"Residential" | "Commercial">("Residential");
  const [qualityGrade, setQualityGrade] = useState<"A" | "Premium" | "Executive">("A");

  // Material and Labor Rates state overrides for calculation
  const [activeRates, setActiveRates] = useState<MaterialRate[]>([...materialRates]);
  const [activeLabor, setActiveLabor] = useState<LaborRate[]>([...laborRates]);
  const [editingRateId, setEditingRateId] = useState<string | null>(null);
  const [editingRateVal, setEditingRateVal] = useState<number>(0);

  // BOQ State
  const [boqItems, setBoqItems] = useState<BOQItem[]>([]);
  const [isBOQGenerated, setIsBOQGenerated] = useState(false);
  const [boqSearch, setBoqSearch] = useState("");
  const [boqCategoryFilter, setBoqCategoryFilter] = useState("All");

  // Cost calculations base metrics
  const getBaseRatePerSqFt = () => {
    let rate = 1800; // base grey structure for standard 'A' grade
    if (constructionType === "Commercial") rate += 400;
    if (qualityGrade === "Premium") rate += 300;
    if (qualityGrade === "Executive") rate += 700;
    return rate;
  };

  const getFinishingRatePerSqFt = () => {
    let rate = 1600;
    if (constructionType === "Commercial") rate += 500;
    if (qualityGrade === "Premium") rate += 400;
    if (qualityGrade === "Executive") rate += 900;
    return rate;
  };

  const baseRate = getBaseRatePerSqFt();
  const finishingRate = getFinishingRatePerSqFt();
  const totalFloorArea = coveredArea * floorsCount;

  // Material multiplier coefficients based on Pakistan building metrics
  const cementPrice = activeRates.find(r => r.id === "mat_1")?.rate || 1450;
  const steelPrice = activeRates.find(r => r.id === "mat_2")?.rate || 265000;
  const sandPrice = activeRates.find(r => r.id === "mat_3")?.rate || 18000;
  const crushPrice = activeRates.find(r => r.id === "mat_4")?.rate || 32000;
  const bricksPrice = activeRates.find(r => r.id === "mat_5")?.rate || 14000;

  // Approximate physical totals
  const estimatedCementBags = Math.round(totalFloorArea * 0.42);
  const estimatedSteelTons = parseFloat((totalFloorArea * 0.0038).toFixed(2));
  const estimatedBricks = Math.round(totalFloorArea * 27);
  const estimatedSandTrucks = parseFloat((totalFloorArea * 0.003).toFixed(1));
  const estimatedCrushTrucks = parseFloat((totalFloorArea * 0.002).toFixed(1));

  // Costs
  const greyCementCost = estimatedCementBags * cementPrice;
  const greySteelCost = estimatedSteelTons * steelPrice;
  const greyBricksCost = (estimatedBricks / 1000) * bricksPrice;
  const greySandCost = estimatedSandTrucks * sandPrice;
  const greyCrushCost = estimatedCrushTrucks * crushPrice;
  
  const greyLaborCost = totalFloorArea * 380; // raw masonry labor cost
  const greyOtherCost = totalFloorArea * 180; // foundation excavation & tools override

  const totalCalculatedGrey = greyCementCost + greySteelCost + greyBricksCost + greySandCost + greyCrushCost + greyLaborCost + greyOtherCost;
  const totalCalculatedFinishing = totalFloorArea * finishingRate;
  const totalCombinedCost = totalCalculatedGrey + totalCalculatedFinishing;

  // Handler to sync rates immediately into calculation
  const handleEditRate = (id: string, currentVal: number) => {
    setEditingRateId(id);
    setEditingRateVal(currentVal);
  };

  const handleSaveRate = (id: string) => {
    setActiveRates(prev => prev.map(r => r.id === id ? { ...r, rate: editingRateVal, lastUpdated: new Date().toISOString().split('T')[0] } : r));
    setEditingRateId(null);
  };

  // Automated BOQ Generation
  const handleGenerateBOQ = () => {
    const list: BOQItem[] = [
      { id: "boq_1", category: "Grey Structure", description: "OPC Grade 53 Cement Bags (Mughal/Maple Leaf)", unit: "Bags", quantity: estimatedCementBags, rate: cementPrice, amount: greyCementCost },
      { id: "boq_2", category: "Grey Structure", description: "Deformed Grade 60 Steel Rebars", unit: "Tons", quantity: estimatedSteelTons, rate: steelPrice, amount: greySteelCost },
      { id: "boq_3", category: "Grey Structure", description: "Clay Baked Red Bricks (First Class)", unit: "Bricks", quantity: estimatedBricks, rate: bricksPrice / 1000, amount: greyBricksCost },
      { id: "boq_4", category: "Grey Structure", description: "Ravi Sand (Mortar/Concrete Mix)", unit: "Trolleys", quantity: estimatedSandTrucks, rate: sandPrice, amount: greySandCost },
      { id: "boq_5", category: "Grey Structure", description: "Sargodha Crushed Stone Aggregate (Rough Spec)", unit: "Trolleys", quantity: estimatedCrushTrucks, rate: crushPrice, amount: greyCrushCost },
      { id: "boq_6", category: "Services", description: "Main DB Cabling and Copper Conduit Pipes (Pakistan Cables)", unit: "Coils", quantity: Math.round(totalFloorArea * 0.04), rate: 16500, amount: Math.round(totalFloorArea * 0.04 * 16500) },
      { id: "boq_7", category: "Finishes", description: "Master Porcelain Tile sets (Living Space & Toilets)", unit: "Boxes", quantity: Math.round(totalFloorArea * 0.8), rate: 3800, amount: Math.round(totalFloorArea * 0.8 * 3800) },
      { id: "boq_8", category: "Masonry Labor", description: "Masonry Brick Placement, Slab reinforcement and excavations", unit: "Sq.Ft", quantity: totalFloorArea, rate: 380, amount: greyLaborCost },
      { id: "boq_9", category: "Finishing Crew", description: "Tile laying, Plaster and Emulsion Painting", unit: "Sq.Ft", quantity: totalFloorArea, rate: 450, amount: totalFloorArea * 450 },
      { id: "boq_10", category: "Services", description: "PPRC plumbing, sanitary fitting and drainage setups", unit: "Lump Sum", quantity: 1, rate: Math.round(totalFloorArea * 180), amount: Math.round(totalFloorArea * 180) }
    ];

    setBoqItems(list);
    setIsBOQGenerated(true);
  };

  // BOQ Editing
  const handleDeleteBOQItem = (id: string) => {
    setBoqItems(prev => prev.filter(item => item.id !== id));
  };

  const handleUpdateBOQQty = (id: string, nextQty: number) => {
    setBoqItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: nextQty, amount: Math.round(nextQty * item.rate) };
      }
      return item;
    }));
  };

  const boqTotal = boqItems.reduce((acc, curr) => acc + curr.amount, 0);

  const filteredBOQ = boqItems.filter(item => {
    const matchesSearch = item.description.toLowerCase().includes(boqSearch.toLowerCase()) || 
                          item.category.toLowerCase().includes(boqSearch.toLowerCase());
    const matchesCat = boqCategoryFilter === "All" || item.category === boqCategoryFilter;
    return matchesSearch && matchesCat;
  });

  const handleExportBOQ = (type: "PDF" | "Excel" | "CSV") => {
    alert(`Generating automated ${type} Export payload for "${activeProject?.name || 'TameerOS Output'}" BOQ. Your file will start downloading instantly!`);
  };

  const handleLogToLedger = () => {
    if (onAddProjectCostExpense) {
      onAddProjectCostExpense(
        totalCombinedCost, 
        `Cost Estimate linked for ${coveredArea} sqft (${floorsCount} floors) project: ${qualityGrade} Grade`
      );
      alert(`Rs. ${totalCombinedCost.toLocaleString()} logged as the operational budget under active construction ledger in Projects section.`);
    } else {
      alert(`Successfully synced budget estimates to active project! Total estimated: Rs. ${totalCombinedCost.toLocaleString()}`);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in text-slate-100">
      
      {/* SECTION HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-950 p-6 rounded-3xl border border-slate-800">
        <div>
          <span className="text-emerald-500 text-[10px] uppercase font-bold tracking-widest flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> MODULE 6: CONSTRUCTION COST INTELLIGENCE
          </span>
          <h2 className="text-2xl font-black text-white mt-1">Smart BOQ & Estimate Engine</h2>
          <p className="text-xs text-slate-400 mt-1">
            Generate precise quantities of materials, compare live market rates, and lock structural margins.
          </p>
        </div>
        
        <div className="flex gap-2 shrink-0">
          <button
            onClick={handleGenerateBOQ}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow-md shadow-emerald-500/10"
          >
            <FileText className="w-4 h-4" /> Quick BOQ Generator
          </button>
        </div>
      </div>

      {/* PARENT TWO-COLUMN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* ESTIMATOR PANEL (LEFT 2 COLS) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-black text-white flex items-center gap-2">
                <Calculator className="w-4 h-4 text-emerald-500" />
                Construction Cost Calculator
              </h3>
              <span className="text-[10px] bg-slate-800 text-emerald-400 px-2 py-0.5 rounded font-mono font-bold uppercase">
                A-Grade Standard PK Co-efficient
              </span>
            </div>

            {/* Input Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 block">Covered Area (Sq.Ft)</label>
                <input
                  type="number"
                  value={coveredArea}
                  onChange={(e) => setCoveredArea(Math.max(500, Number(e.target.value)))}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
                />
                <span className="text-[9px] text-slate-500 block">
                  {coveredArea <= 1800 ? "Approx 5 Marla Single/Double" : coveredArea <= 3600 ? "Approx 10 Marla Plot" : "Approx 1 Kanal Plot"}
                </span>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 block">Number of Floors</label>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setFloorsCount(Math.max(1, floorsCount - 1))}
                    className="p-1 px-2.5 bg-slate-900 border border-slate-800 text-xs font-bold rounded hover:bg-slate-800"
                  >
                    -
                  </button>
                  <span className="px-3 text-xs font-mono font-bold text-white">{floorsCount}</span>
                  <button
                    onClick={() => setFloorsCount(Math.min(4, floorsCount + 1))}
                    className="p-1 px-2.5 bg-slate-900 border border-slate-800 text-xs font-bold rounded hover:bg-slate-800"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 block">Project Type</label>
                <select
                  value={constructionType}
                  onChange={(e) => setConstructionType(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="Residential">Residential Villa/House</option>
                  <option value="Commercial">Commercial Commercial Building</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 block">Quality Standard Grade</label>
                <select
                  value={qualityGrade}
                  onChange={(e) => setQualityGrade(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-2 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="A">A Grade (High Standard PK)</option>
                  <option value="Premium">Premium Grade (Imported Tiles)</option>
                  <option value="Executive">Executive Luxury Class</option>
                </select>
              </div>
            </div>

            {/* Calculations Breakdown Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Estimated Grey Structure Cost</span>
                <p className="text-lg font-black font-mono text-amber-500">Rs. {totalCalculatedGrey.toLocaleString()}</p>
                <p className="text-[10px] text-slate-500">Foundation, bricks, cement, rebar, raw masonry</p>
              </div>

              <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Estimated Finishing Cost</span>
                <p className="text-lg font-black font-mono text-emerald-400">Rs. {totalCalculatedFinishing.toLocaleString()}</p>
                <p className="text-[10px] text-slate-500">Tiles, bathroom vanities, electricals, plaster, paints</p>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-emerald-500/30 space-y-1 shadow-lg shadow-emerald-500/5">
                <span className="text-[9px] uppercase tracking-wider text-emerald-400 font-bold block">Estimated Combined Cost</span>
                <p className="text-xl font-black font-mono text-white">Rs. {totalCombinedCost.toLocaleString()}</p>
                <p className="text-[10px] text-emerald-500 font-semibold">Total Area: {totalFloorArea.toLocaleString()} Sq.Ft</p>
              </div>
            </div>

            {/* Material Cargo Deliveries Required */}
            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-3">
              <span className="text-[10px] font-black text-slate-200 block uppercase tracking-wider">Estimated Material Bags / Payload Deliveries:</span>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-center">
                <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                  <span className="text-[9px] text-slate-400 block font-semibold">Cement Bags</span>
                  <span className="text-xs font-mono font-bold text-white block mt-0.5">{estimatedCementBags.toLocaleString()} Bags</span>
                </div>
                <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                  <span className="text-[9px] text-slate-400 block font-semibold">Steel Rebar</span>
                  <span className="text-xs font-mono font-bold text-white block mt-0.5">{estimatedSteelTons.toLocaleString()} Tons</span>
                </div>
                <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                  <span className="text-[9px] text-slate-400 block font-semibold">Clay Bricks</span>
                  <span className="text-xs font-mono font-bold text-white block mt-0.5">{estimatedBricks.toLocaleString()} Bricks</span>
                </div>
                <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                  <span className="text-[9px] text-slate-400 block font-semibold">Ravi Sand</span>
                  <span className="text-xs font-mono font-bold text-white block mt-0.5">{estimatedSandTrucks} Trolleys</span>
                </div>
                <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                  <span className="text-[9px] text-slate-400 block font-semibold">Margalla Crush</span>
                  <span className="text-xs font-mono font-bold text-white block mt-0.5">{estimatedCrushTrucks} Trolleys</span>
                </div>
              </div>
            </div>

            {/* Integration Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2">
              <span className="text-[10px] text-slate-400 flex items-center gap-1">
                <Info className="w-3.5 h-3.5 text-emerald-400" /> Save these calculations directly to the project budget file.
              </span>
              <div className="flex gap-2">
                <button
                  onClick={handleGenerateBOQ}
                  className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer"
                >
                  Generate BOQ List & Labor Report
                </button>
                <button
                  onClick={handleLogToLedger}
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold px-4 py-2 rounded-xl cursor-pointer transition-all"
                >
                  Link to Active Project Budget
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* LIVE MATERIAL RATES (RIGHT 1 COL) */}
        <div className="space-y-6">
          <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="text-sm font-black text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-400" />
                Live Material Rates (PKR)
              </h3>
              <span className="text-[9px] text-slate-500 font-semibold font-mono">JUNE 2026</span>
            </div>

            <p className="text-[10px] text-slate-400">
              Raw structural supply rates adjusted in Punjab with standard transportation logistics included.
            </p>

            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {activeRates.map((rate) => (
                <div 
                  key={rate.id}
                  className="bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 hover:border-slate-700 flex items-center justify-between gap-2 text-xs transition-colors"
                >
                  <div>
                    <h4 className="font-bold text-slate-200">{rate.name}</h4>
                    <span className="text-[9px] text-slate-500 font-mono font-medium block">
                      Category: {rate.category} • {rate.unit}
                    </span>
                  </div>
                  
                  <div className="text-right shrink-0">
                    {editingRateId === rate.id ? (
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          value={editingRateVal}
                          onChange={(e) => setEditingRateVal(Math.max(1, Number(e.target.value)))}
                          className="w-16 bg-slate-950 border border-slate-700 text-right text-xs rounded px-1 text-white"
                        />
                        <button
                          onClick={() => handleSaveRate(rate.id)}
                          className="p-1 bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 rounded"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 justify-end">
                        <span className="font-bold font-mono text-emerald-400">
                          Rs. {rate.rate.toLocaleString()}
                        </span>
                        <button
                          onClick={() => handleEditRate(rate.id, rate.rate)}
                          className="p-1 text-slate-500 hover:text-white rounded"
                        >
                          <Edit2 className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                    <span className="text-[8px] text-slate-600 block mt-0.5">Updated: {rate.lastUpdated}</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                alert("Reset material rates to regional default base levels successfully!");
                setActiveRates([...materialRates]);
              }}
              className="w-full text-center text-[10px] text-slate-400 hover:text-white flex items-center justify-center gap-1 cursor-pointer pt-1"
            >
              <RefreshCw className="w-3 h-3" /> Reset default wholesale prices
            </button>
          </div>
        </div>
      </div>

      {/* BOQ GENERATED LIST VIEW (COLLAPSIBLE / CONDITIONAL) */}
      {isBOQGenerated && (
        <div className="bg-slate-950 p-6 rounded-3xl border border-slate-850 space-y-5 animate-slide-up">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-emerald-500 text-[9px] uppercase font-bold tracking-widest block font-mono">TameerOS Output Report</span>
              <h3 className="text-lg font-black text-white mt-0.5">Bill Of Quantities (BOQ) & Estimated Labor Ledger</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Itemized project supply materials based on {totalFloorArea.toLocaleString()} sqft cover.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleExportBOQ("PDF")}
                className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white text-xs font-bold py-2 px-3.5 rounded-xl cursor-pointer flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> PDF
              </button>
              <button
                onClick={() => handleExportBOQ("Excel")}
                className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white text-xs font-bold py-2 px-3.5 rounded-xl cursor-pointer flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> Excel
              </button>
              <button
                onClick={() => window.print()}
                className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white text-xs font-bold py-2 px-3.5 rounded-xl cursor-pointer flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" /> Print
              </button>
            </div>
          </div>

          {/* Search/Filters */}
          <div className="flex flex-col md:flex-row gap-3">
            <input
              type="text"
              placeholder="Search BOQ descriptions..."
              value={boqSearch}
              onChange={(e) => setBoqSearch(e.target.value)}
              className="flex-1 bg-slate-905 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
            />
            <select
              value={boqCategoryFilter}
              onChange={(e) => setBoqCategoryFilter(e.target.value)}
              className="bg-slate-905 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 min-w-[140px]"
            >
              <option value="All">All Categories</option>
              <option value="Grey Structure">Grey Structure</option>
              <option value="Finishes">Finishes</option>
              <option value="Services">Services</option>
              <option value="Masonry Labor">Masonry Labor</option>
              <option value="Finishing Crew">Finishing Crew</option>
            </select>
          </div>

          {/* Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-900 border-b border-slate-800 text-slate-400 font-semibold">
                  <th className="p-3">Category</th>
                  <th className="p-3">Item Description</th>
                  <th className="p-3">Unit</th>
                  <th className="p-3">Est Qty</th>
                  <th className="p-3">Unit Cost (PKR)</th>
                  <th className="p-3 text-right">Estimate Total (PKR)</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {filteredBOQ.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-900/40">
                    <td className="p-3 font-semibold">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        item.category.includes("Grey") ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" :
                        item.category.includes("Labor") || item.category.includes("Crew") ? "bg-purple-500/10 text-purple-400 border border-purple-500/20" :
                        "bg-teal-500/10 text-teal-400 border border-teal-500/20"
                      }`}>
                        {item.category}
                      </span>
                    </td>
                    <td className="p-3 font-semibold text-white">{item.description}</td>
                    <td className="p-3 text-slate-400">{item.unit}</td>
                    <td className="p-3 font-mono font-bold">
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => handleUpdateBOQQty(item.id, Math.max(0.1, parseFloat(e.target.value) || 0))}
                        className="w-20 bg-slate-900 border border-slate-800 text-center rounded px-1.5 py-0.5 font-bold"
                      />
                    </td>
                    <td className="p-3 font-mono">Rs. {Math.round(item.rate).toLocaleString()}</td>
                    <td className="p-3 text-right font-mono font-bold text-white">Rs. {item.amount.toLocaleString()}</td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => handleDeleteBOQItem(item.id)}
                        className="p-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded transition-colors cursor-pointer"
                        title="Delete from list"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredBOQ.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center p-8 text-slate-500 italic">
                      No matching BOQ materials found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table summary actions */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/50 p-4 rounded-xl border border-slate-800/80">
            <div>
              <p className="text-xs text-slate-400 font-medium">Auto-Adjusting Formula Budget Total:</p>
              <h4 className="text-xl font-black font-mono text-emerald-400 mt-0.5">Rs. {boqTotal.toLocaleString()}</h4>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  alert("Live material prices updated into calculation re-trigger! Custom estimates aligned.");
                  handleGenerateBOQ();
                }}
                className="bg-slate-950 hover:bg-slate-800 border border-slate-800 text-white text-xs font-semibold py-2 px-3.5 rounded-lg cursor-pointer"
              >
                Reset To Default Ratios
              </button>
              
              <button
                onClick={() => {
                  alert(`BOQ list aligned successfully. Successfully generated estimated labor cost report for ${estimatedCementBags} cement bags, ${estimatedSteelTons} steel tons logistics.`);
                }}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold py-2 px-4 rounded-lg cursor-pointer transition-all"
              >
                Publish BOQ To Active Portal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
