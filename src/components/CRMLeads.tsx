import React, { useState } from "react";
import { Lead } from "../types";
import { 
  Plus, 
  Users, 
  Search, 
  Trash2, 
  Check, 
  X, 
  Mail, 
  MessageCircle, 
  PhoneCall,
  Smartphone,
  Tag,
  Calendar,
  Sparkles
} from "lucide-react";

interface CRMLeadsProps {
  leads: Lead[];
  onAddLead: (lead: Omit<Lead, "id" | "createdAt">) => void;
  onUpdateLeadStatus: (leadId: string, newStatus: Lead["status"]) => void;
}

export default function CRMLeads({
  leads,
  onAddLead,
  onUpdateLeadStatus
}: CRMLeadsProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sourceFilter, setSourceFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // Add lead form fields
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [leadSource, setLeadSource] = useState<Lead["leadSource"]>("Facebook");
  const [status, setStatus] = useState<Lead["status"]>("New Lead");
  const [projectNameOfInterest, setProjectNameOfInterest] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !mobileNumber || !email) return;

    onAddLead({
      fullName,
      mobileNumber,
      email,
      companyName: companyName || undefined,
      leadSource,
      status,
      projectNameOfInterest: projectNameOfInterest || undefined,
      notes: notes || "No specific comments added."
    });

    setShowAddModal(false);

    // Reset fields
    setFullName("");
    setMobileNumber("");
    setEmail("");
    setCompanyName("");
    setNotes("");
    setProjectNameOfInterest("");
  };

  const filteredLeads = leads.filter(l => {
    const matchesSearch = l.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          l.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSource = sourceFilter === "All" || l.leadSource === sourceFilter;
    const matchesStatus = statusFilter === "All" || l.status === statusFilter;

    return matchesSearch && matchesSource && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight uppercase font-mono">CRM & Leads Funnel</h2>
          <p className="text-xs text-slate-400">Nurture interested buyers, coordinate physical site inspections, and prioritize high-value property investors.</p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-emerald-500 hover:bg-emerald-450 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl cursor-pointer flex items-center gap-1 transition-all"
        >
          <Plus className="w-4 h-4" /> Add Hot Lead
        </button>
      </div>

      {/* SEARCH AND FILTERS BAR */}
      <div className="bg-slate-950 p-4 rounded-3xl border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-3 font-sans">
        <div className="relative">
          <input
            type="text"
            placeholder="Search lead name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white pl-8 focus:outline-none"
          />
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-3" />
        </div>

        <select
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value)}
          className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300"
        >
          <option value="All">All Sources (Social / Web)</option>
          <option value="Facebook">Facebook</option>
          <option value="Google">Google</option>
          <option value="YouTube">YouTube</option>
          <option value="TikTok">TikTok</option>
          <option value="Website">Website</option>
          <option value="Referral">Referral</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300"
        >
          <option value="All">All Statuses</option>
          <option value="New Lead">New Lead</option>
          <option value="Interested Buyer">Interested Buyer</option>
          <option value="Investor">Investor</option>
          <option value="Follow-Up">Follow-Up</option>
          <option value="Site Visit Done">Site Visit Done</option>
        </select>
      </div>

      {/* LEADS LIST DIRECTORY GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredLeads.map(lead => (
          <div key={lead.id} className="bg-slate-950 p-5 rounded-[32px] border border-slate-800 hover:border-slate-700 transition-all space-y-4 flex flex-col justify-between">
            
            <div className="space-y-3">
              <div className="flex justify-between items-start gap-2">
                <div className="truncate">
                  <h4 className="text-sm font-extrabold text-white uppercase font-sans truncate">{lead.fullName}</h4>
                  {lead.companyName && (
                    <p className="text-[10px] text-slate-450 italic mt-0.5">{lead.companyName}</p>
                  )}
                </div>

                <span className="text-[8px] bg-slate-900 border border-slate-850 px-2 py-0.5 rounded-full font-mono text-slate-400 shrink-0">
                  {lead.leadSource}
                </span>
              </div>

              {/* CONTACT METRICS CARD */}
              <div className="p-3.5 bg-slate-900/60 rounded-2xl border border-slate-850 font-sans space-y-1.5 text-xs text-slate-300">
                <p className="flex items-center gap-1.5 font-mono"><Smartphone className="w-3.5 h-3.5 text-emerald-400" /> {lead.mobileNumber}</p>
                <p className="flex items-center gap-1.5 truncation truncate"><Mail className="w-3.5 h-3.5 text-indigo-400" /> {lead.email}</p>
                {lead.projectNameOfInterest && (
                  <p className="text-[10px] text-slate-400 border-t border-slate-800/80 pt-1.5">Interested Target: <strong className="text-white">{lead.projectNameOfInterest}</strong></p>
                )}
              </div>

              {/* NOTES */}
              <div className="p-3 bg-slate-900/30 rounded-xl border border-dotted border-slate-850">
                <span className="text-[8px] text-slate-500 font-mono block uppercase">COMMUNICATION COMMENTS:</span>
                <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2 italic">&quot;{lead.notes}&quot;</p>
              </div>
            </div>

            {/* LOWER PORTION: SATISFACTION DROPDOWN STATUS */}
            <div className="pt-3 border-t border-slate-900 mt-2 flex justify-between items-center bg-slate-900/10 -mx-5 -mb-5 p-5 rounded-b-[32px]">
              <span className="text-[9px] text-slate-550 font-mono block">Registered Q2</span>
              
              <select
                value={lead.status}
                onChange={(e) => onUpdateLeadStatus(lead.id, e.target.value as any)}
                className="text-[10px] font-black uppercase tracking-wider bg-slate-900 text-emerald-450 border border-emerald-500/20 rounded-lg px-2 py-1 focus:outline-none cursor-pointer hover:bg-slate-850"
              >
                <option value="New Lead">New Lead</option>
                <option value="Interested Buyer">Interested Buyer</option>
                <option value="Investor">Investor</option>
                <option value="Follow-Up">Follow-Up</option>
                <option value="Site Visit Done">Site Visit Done</option>
              </select>
            </div>

          </div>
        ))}
      </div>

      {/* ADD LEAD MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto animate-fade-in font-sans">
          <div className="bg-slate-900 text-slate-100 rounded-[32px] border border-slate-800 p-6 max-w-md w-full relative space-y-4">
            
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1.5 pb-2 border-b border-slate-800">
              <h3 className="text-sm font-black text-white flex items-center gap-1.5 uppercase font-mono">
                <Sparkles className="w-5 h-5 text-emerald-400" /> Log Hot Client Lead
              </h3>
              <p className="text-xs text-slate-400">Map digital prospects profile details to prioritize broker overlays.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 block uppercase">Prospect Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mian Shahrukh"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 block uppercase">Mobile Number</label>
                  <input
                    type="text"
                    required
                    placeholder="+92 300 1234567"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white pl-3"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 block uppercase">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="prospect@domain.pk"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 block uppercase">Lead Acquisition Source</label>
                  <select
                    value={leadSource}
                    onChange={(e) => setLeadSource(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="Facebook">Facebook Ads</option>
                    <option value="Google">Google Search</option>
                    <option value="YouTube">YouTube Review</option>
                    <option value="TikTok">TikTok Digital</option>
                    <option value="Website">Portal Website</option>
                    <option value="Referral">Agency Referral</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 block uppercase">Project of Interest</label>
                  <input
                    type="text"
                    placeholder="e.g. Gulberg Heights Tower"
                    value={projectNameOfInterest}
                    onChange={(e) => setProjectNameOfInterest(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 block uppercase">Prospect Work Company (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Rawal Cement Association"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 block uppercase font-mono">Special Directives & Notes</label>
                <textarea
                  placeholder="Comments regarding budget options or plot location queries."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white h-20 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-440 text-slate-950 font-black py-2.5 rounded-xl cursor-pointer text-xs uppercase"
              >
                Log Lead into Salesforce Pipelines
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
