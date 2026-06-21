import React, { useState } from "react";
import { RealEstateProject, ProjectUnit, PropertySale } from "../types";
import { 
  PlusCircle, 
  User, 
  Smartphone, 
  FileCheck, 
  CreditCard, 
  DollarSign, 
  ShieldCheck, 
  Trash2,
  Calendar,
  AlertTriangle
} from "lucide-react";

interface PropertySalesProps {
  projects: RealEstateProject[];
  units: ProjectUnit[];
  sales: PropertySale[];
  onTriggerSale: (saleData: {
    buyerName: string;
    cnic: string;
    mobileNumber: string;
    projectId: string;
    unitId: string;
    saleDate: string;
    salePrice: number;
    paymentPlan: string;
  }) => void;
}

export default function PropertySales({
  projects,
  units,
  sales,
  onTriggerSale
}: PropertySalesProps) {
  const [buyerName, setBuyerName] = useState("");
  const [cnic, setCnic] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [selectedUnitId, setSelectedUnitId] = useState("");
  const [saleDate, setSaleDate] = useState(new Date().toISOString().split("T")[0]);
  const [salePrice, setSalePrice] = useState("");
  const [paymentPlan, setPaymentPlan] = useState("Monthly Installment Plan (36 Months)");

  const [notification, setNotification] = useState<string | null>(null);

  // Filter units for selected project that are AVAILABLE
  const availableUnits = units.filter(
    (u) => u.projectId === selectedProjectId && u.status === "Available"
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !buyerName ||
      !cnic ||
      !mobileNumber ||
      !selectedProjectId ||
      !selectedUnitId ||
      !salePrice
    ) {
      alert("Please fill all mandatory variables.");
      return;
    }

    const price = parseFloat(salePrice);
    if (isNaN(price)) {
      alert("Invalid Selling Price amount.");
      return;
    }

    // Complete transaction
    onTriggerSale({
      buyerName,
      cnic,
      mobileNumber,
      projectId: selectedProjectId,
      unitId: selectedUnitId,
      saleDate,
      salePrice: price,
      paymentPlan
    });

    setNotification(`Premium Sale Deed Logged successfully for buyer "${buyerName}"! Revenue split is automated.`);
    
    // Clear Form
    setBuyerName("");
    setCnic("");
    setMobileNumber("");
    setSelectedProjectId("");
    setSelectedUnitId("");
    setSalePrice("");

    setTimeout(() => setNotification(null), 5000);
  };

  return (
    <div className="space-y-6">
      
      {/* SECTION SUMMARY */}
      <div>
        <h2 className="text-xl font-black text-white tracking-tight uppercase font-mono">Property Sales Registry</h2>
        <p className="text-xs text-slate-400">Manage real estate deeds, log buyer CNIC metrics, execute immediate booking splits, and secure ledger credits.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start font-sans">
        
        {/* SALE FORM: lg:col-span-5 */}
        <div className="lg:col-span-5 bg-slate-950 p-6 rounded-[32px] border border-slate-800 space-y-4">
          <div className="pb-2 border-b border-slate-900">
            <h4 className="text-sm font-black text-white flex items-center gap-1.5 uppercase font-mono">
              <FileCheck className="w-4.5 h-4.5 text-emerald-400" /> Log Premium Allotment
            </h4>
            <p className="text-[11px] text-slate-450 mt-0.5">Registers corporate property deed certificates in the system database instantly.</p>
          </div>

          {notification && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs p-3.5 rounded-2xl flex gap-1.5 animate-pulse">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{notification}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            
            {/* Buyer Name */}
            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-wide">Buyer / Purchaser Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="e.g. Mian Zubair Ahmed"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white pl-9"
                />
                <User className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
              </div>
            </div>

            {/* CNIC & Mobile */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-wide">National CNIC No.</label>
                <input
                  type="text"
                  required
                  placeholder="35201-XXXXXXX-X"
                  value={cnic}
                  onChange={(e) => setCnic(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-wide">Active Mobile No.</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="+92 3XX XXXXXXX"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white pl-8"
                  />
                  <Smartphone className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-3" />
                </div>
              </div>
            </div>

            {/* Selection of project */}
            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-wide">Project Portfolio Source</label>
              <select
                value={selectedProjectId}
                required
                onChange={(e) => {
                  setSelectedProjectId(e.target.value);
                  setSelectedUnitId("");
                }}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
              >
                <option value="">-- Choose Corporate Project --</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} [{p.city}]
                  </option>
                ))}
              </select>
            </div>

            {/* Selection of specific unit */}
            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-wide">Select Allotted Unit No.</label>
              <select
                value={selectedUnitId}
                required
                onChange={(e) => {
                  setSelectedUnitId(e.target.value);
                  const matched = units.find((u) => u.id === e.target.value);
                  if (matched) {
                    setSalePrice(matched.sellingPrice.toString());
                  }
                }}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-mono"
              >
                <option value="">-- Select Available Unit --</option>
                {availableUnits.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.unitNumber} ({u.unitType}) - size: {u.size} - Rs. {u.sellingPrice.toLocaleString()}
                  </option>
                ))}
              </select>
              {selectedProjectId && availableUnits.length === 0 && (
                <span className="text-[9px] text-amber-400 italic block mt-0.5">⚠️ No Available units found in this project.</span>
              )}
            </div>

            {/* Sale price */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-wide">Agreed Selling Price (Rs.)</label>
                <input
                  type="number"
                  placeholder="Selling Price in PKR"
                  value={salePrice}
                  required
                  onChange={(e) => setSalePrice(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-wide">Sale Closing Date</label>
                <input
                  type="date"
                  value={saleDate}
                  required
                  onChange={(e) => setSaleDate(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            {/* Payment Plan */}
            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-wide">Custom Installment & Payment Plan</label>
              <select
                value={paymentPlan}
                onChange={(e) => setPaymentPlan(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-mono"
              >
                <option value="Lump Sum 100% Cash Transfer">Lump Sum 100% Cash Transfer</option>
                <option value="Monthly Installments Plan (36 Months)">Monthly Installments Plan (36 Months)</option>
                <option value="Installment Booking 10%, Balance 4 Years">Installment Booking 10%, Balance 4 Years</option>
                <option value="Half-Yearly Split Dividend Series">Half-Yearly Split Dividend Series</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-450 text-slate-950 font-black py-2.5 rounded-xl text-xs cursor-pointer tracking-wider uppercase flex items-center justify-center gap-1 mt-3"
            >
              <PlusCircle className="w-4 h-4" /> Book Premium Unit Sale
            </button>
          </form>

          <div className="p-3 bg-slate-900 rounded-2xl flex items-start gap-2 border border-slate-850">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-[9px] text-slate-400 leading-normal font-mono">
              By logging this transaction, TameerOS will deduct the estimated cost price from cash balances and auto allocate the net profit to corporate ledger accounts in real-time.
            </p>
          </div>
        </div>

        {/* COMPLETED SALES TABLE: lg:col-span-7 */}
        <div className="lg:col-span-7 bg-slate-950 p-6 rounded-[32px] border border-slate-800 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-900">
            <div>
              <h4 className="text-sm font-black text-white flex items-center gap-1.5 uppercase font-mono">
                <CreditCard className="w-4.5 h-4.5 text-indigo-400" /> Active Sold Index
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Historical verification ledger of all closed property deeds inside Pakistan.</p>
            </div>
            <span className="text-[10px] bg-slate-900 text-slate-400 border border-slate-800 px-2 py-1 rounded font-bold">{sales.length} Sales Locked</span>
          </div>

          <div className="space-y-4 overflow-y-auto max-h-[500px] pr-2">
            {sales.map((sale) => (
              <div
                key={sale.id}
                className="bg-slate-900/60 p-4 rounded-2xl border border-slate-850 hover:border-slate-800 transition-all space-y-3 relative group"
              >
                
                {/* Sale details line */}
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h4 className="text-sm font-bold text-white uppercase font-sans">{sale.buyerName}</h4>
                      <span className="text-[8px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 px-1 rounded uppercase font-mono font-bold">
                        {sale.unitType} SOLD
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">Project: <strong>{sale.projectName}</strong></p>
                    <p className="text-[10px] text-slate-500 font-mono">Unit Number: {sale.unitNumber} • Buyer CNIC: {sale.cnic} • Contact: {sale.mobileNumber}</p>
                  </div>

                  <div className="text-right flex flex-col items-end">
                    <span className="text-sm font-black text-emerald-400 font-mono">Rs. {sale.salePrice.toLocaleString()}</span>
                    <span className="text-[9px] text-slate-500 font-mono flex items-center gap-0.5 mt-0.5">
                      <Calendar className="w-3 h-3" /> {sale.saleDate}
                    </span>
                  </div>
                </div>

                {/* Automation Allocation breakdown pool */}
                <div className="grid grid-cols-3 gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-850/60 text-[9px] text-slate-400 font-mono">
                  <div>
                    <span className="block text-slate-500">Tax Pool (15%):</span>
                    <strong className="text-white">Rs. {Math.round(sale.salePrice * 0.15).toLocaleString()}</strong>
                  </div>
                  <div>
                    <span className="block text-slate-500">Profit Pool (10%):</span>
                    <strong className="text-[#cb8118]">Rs. {Math.round(sale.salePrice * 0.10).toLocaleString()}</strong>
                  </div>
                  <div>
                    <span className="block text-slate-500">Marketing (10%):</span>
                    <strong className="text-sky-400">Rs. {Math.round(sale.salePrice * 0.10).toLocaleString()}</strong>
                  </div>
                </div>

                <div className="flex justify-between items-center text-[10px] text-slate-500 pt-1 pointer-events-none">
                  <span className="italic">{sale.paymentPlan}</span>
                  <span className="text-emerald-400 flex items-center gap-1 font-bold">● Approved Allotment Certificate</span>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
}
