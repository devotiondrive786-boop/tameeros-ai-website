import React, { useState } from "react";
import { 
  Users, 
  CreditCard, 
  Settings, 
  Globe, 
  FileText, 
  Layers, 
  Check, 
  X, 
  Search, 
  Edit3, 
  Trash2, 
  UserMinus, 
  UserCheck, 
  AlertCircle,
  Clock,
  ExternalLink,
  Plus,
  Sliders,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import { UserProfile, MaterialRate, LaborRate, ActivityLog, FAQItem, BlogPost, RealEstateProject, RevenueHead, BrandingConfig } from "../types";
import Logo from "./Logo";

interface AdminPanelProps {
  users: UserProfile[];
  onUpdateUsers: React.Dispatch<React.SetStateAction<UserProfile[]>>;
  materialRates: MaterialRate[];
  onUpdateMaterialRates: React.Dispatch<React.SetStateAction<MaterialRate[]>>;
  laborRates: LaborRate[];
  onUpdateLaborRates: React.Dispatch<React.SetStateAction<LaborRate[]>>;
  activityLogs: ActivityLog[];
  onAddActivityLog: (logText: string) => void;
  faqs: FAQItem[];
  onUpdateFAQs: React.Dispatch<React.SetStateAction<FAQItem[]>>;
  blogs: BlogPost[];
  onUpdateBlogs: React.Dispatch<React.SetStateAction<BlogPost[]>>;
  projects: RealEstateProject[];
  revenueHeads: RevenueHead[];
  onUpdateRevenueHeads: React.Dispatch<React.SetStateAction<RevenueHead[]>>;
  branding: BrandingConfig;
  onUpdateBranding: React.Dispatch<React.SetStateAction<BrandingConfig>>;
}

export default function AdminPanel({
  users,
  onUpdateUsers,
  materialRates,
  onUpdateMaterialRates,
  laborRates,
  onUpdateLaborRates,
  activityLogs,
  onAddActivityLog,
  faqs,
  onUpdateFAQs,
  blogs,
  onUpdateBlogs,
  projects,
  revenueHeads,
  onUpdateRevenueHeads,
  branding,
  onUpdateBranding
}: AdminPanelProps) {
  const [activeAdminTab, setActiveAdminTab] = useState<"users" | "memberships" | "rates" | "website" | "logs" | "allocations">("users");

  // Dynamic splits manager states
  const [localHeads, setLocalHeads] = useState<RevenueHead[]>(revenueHeads);
  const [showAllocError, setShowAllocError] = useState<string | null>(null);
  const [showAllocSuccess, setShowAllocSuccess] = useState(false);

  // New head form
  const [newHeadName, setNewHeadName] = useState("");
  const [newHeadPercentage, setNewHeadPercentage] = useState("");
  const [newHeadPurpose, setNewHeadPurpose] = useState("");

  // Sync when parent changes or activeAdminTab changes
  React.useEffect(() => {
    setLocalHeads(revenueHeads);
  }, [revenueHeads, activeAdminTab]);

  // Filter and Search States
  const [userSearch, setUserSearch] = useState("");
  const [userRoleFilter, setUserRoleFilter] = useState("All");

  // Website Edit States (Simulated live layout updating)
  const [homepageHeading, setHomepageHeading] = useState("Pakistan's Smart Construction Intelligence Platform");
  const [homepageTagline, setHomepageTagline] = useState("Plan Better. Build Smarter. Profit More.");

  // Rates Override state
  const [searchRate, setSearchRate] = useState("");

  // Handler for User Status toggles
  const handleToggleSuspendUser = (userId: string) => {
    onUpdateUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const nextStatus = u.status === "Active" ? "Suspended" : "Active";
        onAddActivityLog(`Admin updated status of ${u.name} to ${nextStatus}`);
        return { ...u, status: nextStatus };
      }
      return u;
    }));
  };

  // Membership Accept/Reject simulation
  const handleApproveMembership = (userId: string) => {
    onUpdateUsers(prev => prev.map(u => {
      if (u.id === userId) {
        onAddActivityLog(`Approved premium Rs. 100,000 subscription for ${u.name} (${u.companyName})`);
        return { 
          ...u, 
          membershipStatus: "Approved", 
          remainingDays: 30 
        };
      }
      return u;
    }));
    alert("Subscription has been successfully approved! Full premium capabilities have been activated for this user.");
  };

  const handleRejectMembership = (userId: string) => {
    onUpdateUsers(prev => prev.map(u => {
      if (u.id === userId) {
        onAddActivityLog(`Rejected payment proof submission of ${u.name}`);
        return { ...u, membershipStatus: "Rejected", remainingDays: 0 };
      }
      return u;
    }));
    alert("Proof of payment was declined. Notification dispatch complete.");
  };

  // Rates update handler
  const handleAdminUpdateRate = (id: string, newRate: number) => {
    onUpdateMaterialRates(prev => prev.map(r => r.id === id ? { ...r, rate: newRate, lastUpdated: new Date().toISOString().split('T')[0] } : r));
    onAddActivityLog(`Admin adjusted material unit rate for ID ${id}`);
  };

  const handleAdminUpdateLaborRate = (id: string, newRate: number) => {
    onUpdateLaborRates(prev => prev.map(l => l.id === id ? { ...l, rate: newRate } : l));
    onAddActivityLog(`Admin modified labor rate for ID ${id}`);
  };

  // Filtered Users
  const filteredUsers = users.filter((u) => {
    const matchesSearch = u.name.toLowerCase().includes(userSearch.toLowerCase()) || 
                          u.companyName.toLowerCase().includes(userSearch.toLowerCase()) ||
                          u.email.toLowerCase().includes(userSearch.toLowerCase());
    const matchesRole = userRoleFilter === "All" || u.role === userRoleFilter;
    return matchesSearch && matchesRole;
  });

  // Material rates in rates tab
  const filteredRates = materialRates.filter(r => r.name.toLowerCase().includes(searchRate.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in text-slate-100">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-950 p-6 rounded-3xl border border-slate-800">
        <div>
          <span className="text-emerald-500 text-[10px] uppercase font-bold tracking-widest flex items-center gap-1.5 font-mono">
            <Settings className="w-3.5 h-3.5 animate-spin" /> BACK-OFFICE OPERATIONS PORTAL
          </span>
          <h2 className="text-2xl font-black text-white mt-1">SaaS Administrative Command Panel</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Verification of transaction logs, direct material rate overrides, site FAQ managers, and global user directory.
          </p>
        </div>

        {/* STATS BENTO BARS */}
        <div className="flex gap-4">
          <div className="bg-slate-900 px-4 py-2 rounded-xl border border-slate-800 text-center">
            <span className="text-[9px] text-slate-400 block font-bold">TOTAL SUBSCRIBERS</span>
            <span className="text-sm font-black text-white font-mono">{users.filter(u => u.membershipStatus === "Approved").length} Active</span>
          </div>
          <div className="bg-slate-900 px-4 py-2 rounded-xl border border-slate-800 text-center">
            <span className="text-[9px] text-slate-400 block font-bold font-mono">REVENUE IN RECEIPTS</span>
            <span className="text-sm font-black text-emerald-400 font-mono">Rs. 40,000</span>
          </div>
        </div>
      </div>

      {/* HORIZONTAL TAB CONTROLS */}
      <div className="flex flex-wrap gap-2 border-b border-slate-850 pb-1">
        <button
          onClick={() => setActiveAdminTab("users")}
          className={`px-4 py-2 rounded-t-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            activeAdminTab === "users" ? "bg-slate-950 border border-slate-800 text-white border-b-transparent relative z-10" : "text-slate-400 hover:text-white"
          }`}
        >
          <Users className="w-4 h-4" /> Users Directory
        </button>
        <button
          onClick={() => setActiveAdminTab("memberships")}
          className={`px-4 py-2 rounded-t-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            activeAdminTab === "memberships" ? "bg-slate-950 border border-slate-800 text-white border-b-transparent relative z-10" : "text-slate-400 hover:text-white"
          }`}
        >
          <CreditCard className="w-4 h-4" /> Subscription Receipts Queue
          {users.some(u => u.membershipStatus === "Pending") && (
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
          )}
        </button>
        <button
          onClick={() => setActiveAdminTab("rates")}
          className={`px-4 py-2 rounded-t-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            activeAdminTab === "rates" ? "bg-slate-950 border border-slate-800 text-white border-b-transparent relative z-10" : "text-slate-400 hover:text-white"
          }`}
        >
          <Layers className="w-4 h-4" /> Rates & Cost Controls
        </button>
        <button
          onClick={() => setActiveAdminTab("website")}
          className={`px-4 py-2 rounded-t-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            activeAdminTab === "website" ? "bg-slate-950 border border-slate-800 text-white border-b-transparent relative z-10" : "text-slate-400 hover:text-white"
          }`}
        >
          <Globe className="w-4 h-4" /> Website Settings & SEO
        </button>
        <button
          onClick={() => setActiveAdminTab("allocations")}
          className={`px-4 py-2 rounded-t-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            activeAdminTab === "allocations" ? "bg-slate-950 border border-slate-800 text-white border-b-transparent relative z-10" : "text-slate-400 hover:text-white"
          }`}
        >
          <Sliders className="w-4 h-4 text-sky-400" /> Revenue Split Manager
        </button>
        <button
          onClick={() => setActiveAdminTab("logs")}
          className={`px-4 py-2 rounded-t-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            activeAdminTab === "logs" ? "bg-slate-950 border border-slate-800 text-white border-b-transparent relative z-10" : "text-slate-400 hover:text-white"
          }`}
        >
          <Clock className="w-4 h-4" /> Operations Logs
        </button>
      </div>

      {/* CORE CONFIGS */}
      {activeAdminTab === "users" && (
        <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex flex-col md:flex-row justify-between gap-3 text-xs">
            <div className="flex-1 flex gap-2">
              <input
                type="text"
                placeholder="Search user profiles by name, company, email..."
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>
            <select
              value={userRoleFilter}
              onChange={(e) => setUserRoleFilter(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500 min-w-[130px]"
            >
              <option value="All">All Roles</option>
              <option value="Admin">Admin Only</option>
              <option value="User">User Only</option>
            </select>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left text-xs text-slate-300">
              <thead>
                <tr className="bg-slate-900 border-b border-slate-800 text-slate-400 font-semibold">
                  <th className="p-3">User Profile</th>
                  <th className="p-3">Company Details</th>
                  <th className="p-3">Email / Mobile</th>
                  <th className="p-3">SaaS Status</th>
                  <th className="p-3">Subscription State</th>
                  <th className="p-3 text-center">Operation Toggles</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-900/35">
                    <td className="p-3 font-semibold text-white">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
                          {u.name.charAt(0)}
                        </div>
                        <div>
                          <span>{u.name}</span>
                          <span className="block text-[10px] text-slate-500 capitalize">{u.role} Account</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 font-medium text-slate-200">{u.companyName}</td>
                    <td className="p-3">
                      <span className="block">{u.email}</span>
                      <span className="block text-[10px] text-slate-500">{u.phoneNumber}</span>
                    </td>
                    <td className="p-3 text-center md:text-left">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        u.status === "Active" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"
                      }`}>
                        {u.status}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className={`block text-[10px] font-bold ${
                        u.membershipStatus === "Approved" ? "text-emerald-400" :
                        u.membershipStatus === "Pending" ? "text-amber-500" : "text-slate-500"
                      }`}>
                        Status: {u.membershipStatus}
                      </span>
                      <span className="block text-[9px] text-slate-500">
                        {u.membershipStatus === "Approved" ? `${u.remainingDays} days remaining` : "Inactive Premium"}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex gap-1.5 justify-center">
                        <button
                          onClick={() => handleToggleSuspendUser(u.id)}
                          className={`p-1 rounded cursor-pointer ${
                            u.status === "Active" ? "bg-red-500/10 text-red-400 hover:bg-red-500/25" : "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/25"
                          }`}
                          title={u.status === "Active" ? "Suspend Account" : "Activate Account"}
                        >
                          {u.status === "Active" ? <UserMinus className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                        </button>
                        
                        <button
                          onClick={() => {
                            const newEmail = prompt(`Edit email for ${u.name}:`, u.email);
                            if (newEmail) {
                              onUpdateUsers(p => p.map(x => x.id === u.id ? { ...x, email: newEmail } : x));
                              onAddActivityLog(`Admin modified email for user ${u.name}`);
                            }
                          }}
                          className="p-1 bg-slate-900 border border-slate-800 text-slate-400 hover:text-white rounded cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBSCRIPTIONS VERIFICATION QUEUE */}
      {activeAdminTab === "memberships" && (
        <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-5">
          <div className="border-b border-slate-850 pb-2">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-emerald-400" />
              JazzCash / Bank Receipt Verifications (Rs. 100,000 / month)
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Cross-verify user-uploaded bank transactional proof screenshots with active ledger balances. Click approve to unlock instant premium flags.
            </p>
          </div>

          <div className="space-y-4">
            {users.filter(u => u.membershipStatus === "Pending").map((u) => (
              <div 
                key={u.id}
                className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col md:flex-row gap-5 justify-between md:items-center"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse block" />
                    <h4 className="font-bold text-white text-sm">{u.name} ({u.companyName})</h4>
                  </div>
                  <div className="text-xs text-slate-400 space-y-0.5 font-sans">
                    <p>📧 Email: <strong className="text-slate-100">{u.email}</strong></p>
                    <p>📱 Registered Mobile: <strong className="text-slate-100">{u.phoneNumber}</strong></p>
                    <p className="flex items-center gap-1.5 mt-1.5 self-start text-[10px] bg-slate-950 px-2 py-0.5 rounded border border-slate-850 w-fit">
                      <Clock className="w-3.5 h-3.5 text-amber-500" /> Uploaded: June 21, 2026, 03:10 PM (Today)
                    </p>
                  </div>
                </div>

                {/* SIMULATED BILL RECEIPT PREVIEW */}
                <div className="bg-slate-950 p-3 rounded-xl border border-dashed border-slate-800 text-center shrink-0 w-full md:w-52 space-y-1.5">
                  <span className="text-[9px] text-slate-500 font-bold block uppercase font-mono">Simulated Receipt Upload</span>
                  <div className="h-10 bg-emerald-950/25 border border-emerald-900/30 text-[10px] flex items-center justify-center text-emerald-400 font-bold rounded">
                    +92 322 8654411 JazzCash Proof
                  </div>
                  <span className="text-[9px] text-slate-400 font-mono block">Transaction ID: TXN_8654411_PKR</span>
                </div>

                <div className="flex gap-2 self-end md:self-center shrink-0">
                  <button
                    onClick={() => handleRejectMembership(u.id)}
                    className="bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                  >
                    <X className="w-3.5 h-3.5" /> Decline
                  </button>
                  <button
                    onClick={() => handleApproveMembership(u.id)}
                    className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1 shadow-md shadow-emerald-500/15"
                  >
                    <Check className="w-3.5 h-3.5" /> Approve & Activate
                  </button>
                </div>
              </div>
            ))}

            {users.filter(u => u.membershipStatus === "Pending").length === 0 && (
              <div className="text-center p-8 bg-slate-900/30 rounded-2xl border border-dashed border-slate-800 text-slate-500 text-xs italic">
                No pending subscription approvals in queue. Excellent operational hygiene!
              </div>
            )}
          </div>
        </div>
      )}

      {/* RATES & COST CONTROLS */}
      {activeAdminTab === "rates" && (
        <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-850 pb-3">
            <div>
              <h3 className="text-sm font-black text-white">Adjust Base Wholesale Material & Labor Rates</h3>
              <p className="text-xs text-slate-400">These base price parameters alter calculation coefficients instantly for all active users.</p>
            </div>
            <input
              type="text"
              placeholder="Filter active materials..."
              value={searchRate}
              onChange={(e) => setSearchRate(e.target.value)}
              className="bg-slate-900 border border-slate-805 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <span className="text-[10px] text-emerald-400 font-bold tracking-widest block font-mono">BUILDING MATERIALS LEDGER</span>
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                {filteredRates.map(r => (
                  <div key={r.id} className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 flex justify-between items-center text-xs">
                    <div>
                      <p className="font-bold text-slate-200">{r.name}</p>
                      <span className="text-[9px] text-slate-500">{r.unit} • {r.category}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] text-slate-400">PKR:</span>
                      <input
                        type="number"
                        defaultValue={r.rate}
                        onBlur={(e) => handleAdminUpdateRate(r.id, Math.max(1, Number(e.target.value)))}
                        className="w-20 bg-slate-950 border border-slate-800 text-right px-2 py-0.5 rounded font-mono font-bold text-white focus:border-emerald-500 focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] text-emerald-400 font-bold tracking-widest block font-mono">LABOR CREWS LEDGER</span>
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                {laborRates.map(l => (
                  <div key={l.id} className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 flex justify-between items-center text-xs">
                    <div>
                      <p className="font-bold text-slate-200">{l.role}</p>
                      <span className="text-[9px] text-slate-500">{l.unit} • {l.category}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] text-slate-400">PKR:</span>
                      <input
                        type="number"
                        defaultValue={l.rate}
                        onBlur={(e) => handleAdminUpdateLaborRate(l.id, Math.max(1, Number(e.target.value)))}
                        className="w-20 bg-slate-950 border border-slate-800 text-right px-2 py-0.5 rounded font-mono font-bold text-white focus:border-emerald-500 focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* GLOBAL WEBSITE & SEO CONFIGURATION */}
      {activeAdminTab === "website" && (
        <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-6">
          <div className="border-b border-slate-850 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h3 className="text-sm font-black text-white flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-emerald-400" />
                Real-Time branding & SEO controller
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Customize corporate identity, SVG logos, color profiles, browser meta tags, and PWA representations dynamically in real time.
              </p>
            </div>
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-xs">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping inline-block" />
              <span className="text-slate-300 font-bold font-mono text-[10px]">LIVELY SYNCING</span>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            
            {/* COLUMN 1: CORPORATE BRAND IDENTITY & LOGO GENERATOR (xl:col-span-7) */}
            <div className="xl:col-span-7 space-y-6">
              <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-5">
                <div className="flex items-center gap-2 pb-1 border-b border-slate-800">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span className="text-[11px] text-slate-200 font-black uppercase tracking-wider font-mono">
                    Brand Customizer & Color Presets
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 block font-bold uppercase tracking-wide">Brand Name</label>
                    <input
                      type="text"
                      value={branding.companyName}
                      onChange={(e) => onUpdateBranding(prev => ({ ...prev, companyName: e.target.value }))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-bold focus:border-amber-500 focus:outline-none"
                      placeholder="e.g. TameerOS™ AI Pro"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 block font-bold uppercase tracking-wide">Brand Tagline</label>
                    <input
                      type="text"
                      value={branding.tagline}
                      onChange={(e) => onUpdateBranding(prev => ({ ...prev, tagline: e.target.value }))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
                      placeholder="e.g. Turn Losses Into Profits"
                    />
                  </div>
                </div>

                {/* THEME PRESETS BUTTONS ROW */}
                <div className="space-y-2">
                  <label className="text-[10px] text-slate-400 block font-bold uppercase tracking-wide">Quick Gradient Palette Presets</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateBranding(prev => ({
                          ...prev,
                          primaryColor: "emerald",
                          logoColor1: "#f4b251", logoColor2: "#cb8118",
                          logoColor3: "#e26c54", logoColor4: "#b13720",
                          logoColor5: "#6783a4", logoColor6: "#435973"
                        }));
                        onAddActivityLog("Reset branding identity to: Tameer Classic Jade");
                      }}
                      className={`p-2 rounded-xl text-[10px] font-bold border transition-all text-left flex flex-col justify-between h-14 cursor-pointer hover:border-slate-500 ${
                        branding.primaryColor === "emerald" ? "bg-slate-950 border-emerald-500 text-white" : "bg-slate-950 hover:bg-slate-900 border-slate-850 text-slate-400"
                      }`}
                    >
                      <span>Classic Jade</span>
                      <div className="flex gap-1">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#f4b251" }} />
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#e26c54" }} />
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#435973" }} />
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onUpdateBranding(prev => ({
                          ...prev,
                          primaryColor: "sky",
                          logoColor1: "#38bdf8", logoColor2: "#0284c7",
                          logoColor3: "#06b6d4", logoColor4: "#0891b2",
                          logoColor5: "#0ea5e9", logoColor6: "#0369a1"
                        }));
                        onAddActivityLog("Updated company identity suite to: Karachi Gulf Sky");
                      }}
                      className={`p-2 rounded-xl text-[10px] font-bold border transition-all text-left flex flex-col justify-between h-14 cursor-pointer hover:border-slate-500 ${
                        branding.primaryColor === "sky" ? "bg-slate-950 border-sky-500 text-white" : "bg-slate-950 hover:bg-slate-900 border-slate-850 text-slate-400"
                      }`}
                    >
                      <span>Gulf Sky Blue</span>
                      <div className="flex gap-1">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#38bdf8" }} />
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#06b6d4" }} />
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#0369a1" }} />
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onUpdateBranding(prev => ({
                          ...prev,
                          primaryColor: "terracotta",
                          logoColor1: "#f59e0b", logoColor2: "#d97706",
                          logoColor3: "#ea580c", logoColor4: "#c2410c",
                          logoColor5: "#6b7280", logoColor6: "#374151"
                        }));
                        onAddActivityLog("Updated company identity suite to: Lahore Terracotta");
                      }}
                      className={`p-2 rounded-xl text-[10px] font-bold border transition-all text-left flex flex-col justify-between h-14 cursor-pointer hover:border-slate-500 ${
                        branding.primaryColor === "terracotta" ? "bg-slate-950 border-orange-500 text-white" : "bg-slate-950 hover:bg-slate-900 border-slate-850 text-slate-400"
                      }`}
                    >
                      <span>Terracotta Clay</span>
                      <div className="flex gap-1">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#f59e0b" }} />
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#ea580c" }} />
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#374151" }} />
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onUpdateBranding(prev => ({
                          ...prev,
                          primaryColor: "mint",
                          logoColor1: "#34d399", logoColor2: "#059669",
                          logoColor3: "#a7f3d0", logoColor4: "#047857",
                          logoColor5: "#6366f1", logoColor6: "#312e81"
                        }));
                        onAddActivityLog("Updated company identity suite to: Margalla Mint & Forest");
                      }}
                      className={`p-2 rounded-xl text-[10px] font-bold border transition-all text-left flex flex-col justify-between h-14 cursor-pointer hover:border-slate-500 ${
                        branding.primaryColor === "mint" ? "bg-slate-950 border-emerald-400 text-white" : "bg-slate-950 hover:bg-slate-900 border-slate-850 text-slate-400"
                      }`}
                    >
                      <span>Margalla Mint</span>
                      <div className="flex gap-1">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#34d399" }} />
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#a7f3d0" }} />
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#312e81" }} />
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onUpdateBranding(prev => ({
                          ...prev,
                          primaryColor: "amethyst",
                          logoColor1: "#c084fc", logoColor2: "#7e22ce",
                          logoColor3: "#f472b6", logoColor4: "#be185d",
                          logoColor5: "#818cf8", logoColor6: "#4338ca"
                        }));
                        onAddActivityLog("Updated company identity suite to: Amethyst Premium");
                      }}
                      className={`p-2 rounded-xl text-[10px] font-bold border transition-all text-left flex flex-col justify-between h-14 cursor-pointer hover:border-slate-500 ${
                        branding.primaryColor === "amethyst" ? "bg-slate-950 border-purple-500 text-white" : "bg-slate-950 hover:bg-slate-900 border-slate-850 text-slate-400"
                      }`}
                    >
                      <span>Royal Velvet</span>
                      <div className="flex gap-1">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#c084fc" }} />
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#f472b6" }} />
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#4338ca" }} />
                      </div>
                    </button>
                  </div>
                </div>

                {/* ADVANCED VECTOR INDIVIDUAL GRADIENT COLOR PICKER GRID */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-3">
                  <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-widest font-mono">Advanced Quadrant Solid Nodes Grid</span>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    
                    {/* Top Squares orangeGrad */}
                    <div className="space-y-1.5 p-2 bg-slate-900/50 rounded-lg border border-slate-850">
                      <span className="text-[8px] text-orange-400 font-bold block uppercase font-mono">Top Squares (A & B)</span>
                      <div className="flex items-center gap-2">
                        <div className="flex-1">
                          <span className="text-[7px] text-slate-500 block uppercase">Start</span>
                          <div className="flex gap-1 items-center bg-slate-950 p-1 rounded border border-slate-800">
                            <input
                              type="color"
                              value={branding.logoColor1}
                              onChange={(e) => {
                                onUpdateBranding(prev => ({ ...prev, logoColor1: e.target.value, primaryColor: "custom" }));
                              }}
                              className="w-4 h-4 rounded cursor-pointer border-0 bg-transparent p-0"
                            />
                            <span className="text-[9px] font-mono text-slate-300 uppercase">{branding.logoColor1}</span>
                          </div>
                        </div>
                        <div className="flex-1">
                          <span className="text-[7px] text-slate-500 block uppercase">End</span>
                          <div className="flex gap-1 items-center bg-slate-950 p-1 rounded border border-slate-800">
                            <input
                              type="color"
                              value={branding.logoColor2}
                              onChange={(e) => {
                                onUpdateBranding(prev => ({ ...prev, logoColor2: e.target.value, primaryColor: "custom" }));
                              }}
                              className="w-4 h-4 rounded cursor-pointer border-0 bg-transparent p-0"
                            />
                            <span className="text-[9px] font-mono text-slate-300 uppercase">{branding.logoColor2}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Left redGrad */}
                    <div className="space-y-1.5 p-2 bg-slate-900/50 rounded-lg border border-slate-850">
                      <span className="text-[8px] text-rose-400 font-bold block uppercase font-mono">Bottom Left (C)</span>
                      <div className="flex items-center gap-2">
                        <div className="flex-1">
                          <span className="text-[7px] text-slate-500 block uppercase">Start</span>
                          <div className="flex gap-1 items-center bg-slate-950 p-1 rounded border border-slate-800">
                            <input
                              type="color"
                              value={branding.logoColor3}
                              onChange={(e) => {
                                onUpdateBranding(prev => ({ ...prev, logoColor3: e.target.value, primaryColor: "custom" }));
                              }}
                              className="w-4 h-4 rounded cursor-pointer border-0 bg-transparent p-0"
                            />
                            <span className="text-[9px] font-mono text-slate-300 uppercase">{branding.logoColor3}</span>
                          </div>
                        </div>
                        <div className="flex-1">
                          <span className="text-[7px] text-slate-500 block uppercase">End</span>
                          <div className="flex gap-1 items-center bg-slate-950 p-1 rounded border border-slate-800">
                            <input
                              type="color"
                              value={branding.logoColor4}
                              onChange={(e) => {
                                onUpdateBranding(prev => ({ ...prev, logoColor4: e.target.value, primaryColor: "custom" }));
                              }}
                              className="w-4 h-4 rounded cursor-pointer border-0 bg-transparent p-0"
                            />
                            <span className="text-[9px] font-mono text-slate-300 uppercase">{branding.logoColor4}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Right blueGrad */}
                    <div className="space-y-1.5 p-2 bg-slate-900/50 rounded-lg border border-slate-850">
                      <span className="text-[8px] text-sky-400 font-bold block uppercase font-mono">Bottom Right (D)</span>
                      <div className="flex items-center gap-2">
                        <div className="flex-1">
                          <span className="text-[7px] text-slate-500 block uppercase">Start</span>
                          <div className="flex gap-1 items-center bg-slate-950 p-1 rounded border border-slate-800">
                            <input
                              type="color"
                              value={branding.logoColor5}
                              onChange={(e) => {
                                onUpdateBranding(prev => ({ ...prev, logoColor5: e.target.value, primaryColor: "custom" }));
                              }}
                              className="w-4 h-4 rounded cursor-pointer border-0 bg-transparent p-0"
                            />
                            <span className="text-[9px] font-mono text-slate-300 uppercase">{branding.logoColor5}</span>
                          </div>
                        </div>
                        <div className="flex-1">
                          <span className="text-[7px] text-slate-500 block uppercase">End</span>
                          <div className="flex gap-1 items-center bg-slate-950 p-1 rounded border border-slate-800">
                            <input
                              type="color"
                              value={branding.logoColor6}
                              onChange={(e) => {
                                onUpdateBranding(prev => ({ ...prev, logoColor6: e.target.value, primaryColor: "custom" }));
                              }}
                              className="w-4 h-4 rounded cursor-pointer border-0 bg-transparent p-0"
                            />
                            <span className="text-[9px] font-mono text-slate-300 uppercase">{branding.logoColor6}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

              {/* LIVE BRAND SHOT mock render card */}
              <div className="bg-slate-900 border border-slate-850 rounded-2xl p-4 flex flex-col md:flex-row items-center gap-4">
                <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
                  <Logo
                    size={64}
                    color1={branding.logoColor1}
                    color2={branding.logoColor2}
                    color3={branding.logoColor3}
                    color4={branding.logoColor4}
                    color5={branding.logoColor5}
                    color6={branding.logoColor6}
                  />
                </div>
                <div className="text-center md:text-left space-y-1">
                  <span className="text-[8px] font-bold text-teal-400 uppercase tracking-widest font-mono block">LIVE SHIELD RENDER PROTOTYPE</span>
                  <h4 className="text-lg font-black text-white uppercase tracking-wider font-mono">
                    {branding.companyName}
                  </h4>
                  <p className="text-xs text-slate-400 italic">
                    {branding.tagline}
                  </p>
                  <p className="text-[9px] text-emerald-400 font-mono">
                    ✅ Active Favicon Synchronized to Browser Tab Shortcut • 100% Client Sync
                  </p>
                </div>
              </div>
            </div>

            {/* COLUMN 2: REAL SEO META-TAG CONTROLLERS & GOOGLE SERP SIMULATOR (xl:col-span-5) */}
            <div className="xl:col-span-5 space-y-6">
              
              {/* META CONFIG FORM */}
              <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-4">
                <span className="text-[10px] text-teal-400 font-bold block uppercase tracking-wider font-mono">
                  🔴 Search Engine Index Registers (Lively SEO)
                </span>
                
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 block font-bold">Search Engine Document Title</label>
                  <input
                    type="text"
                    value={branding.seoTitle}
                    onChange={(e) => onUpdateBranding(prev => ({ ...prev, seoTitle: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 block font-bold">Search Meta Description Tag</label>
                  <textarea
                    rows={2}
                    value={branding.seoDescription}
                    onChange={(e) => onUpdateBranding(prev => ({ ...prev, seoDescription: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 block font-bold">Search Meta Keywords Tag</label>
                  <input
                    type="text"
                    value={branding.seoKeywords}
                    onChange={(e) => onUpdateBranding(prev => ({ ...prev, seoKeywords: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    alert(`Meta tags updated! Real browser tab title changed to "${branding.seoTitle}" with matching keywords and description in real-time.`);
                    onAddActivityLog(`Overrode dynamic SEO meta variables in DOM framework.`);
                  }}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black py-2.5 rounded-xl cursor-pointer transition-all"
                >
                  Verify Browser Sync & Lock Headers
                </button>
              </div>

              {/* REAL-TIME SIMULATED GOOGLE CARD */}
              <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
                <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider font-mono">Simulated Google SEO Mobile Index Card</span>
                <div className="bg-white p-4 rounded-xl text-slate-900 border border-slate-200 shadow-sm font-sans">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <span className="hover:underline">https://tameeros.pk</span>
                    <span className="text-[8px] text-slate-400">▼</span>
                  </div>
                  <h4 className="text-sm font-black text-blue-800 hover:underline mt-0.5 leading-snug cursor-pointer">
                    {branding.seoTitle || `${branding.companyName} - ${branding.tagline}`}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {branding.seoDescription}
                  </p>
                  <div className="flex gap-4 mt-2 text-[10px] text-blue-700 font-bold border-t border-slate-100 pt-1.5">
                    <span className="hover:underline">BOQ Generator</span>
                    <span className="hover:underline">Split Manager</span>
                    <span className="hover:underline">Grey Estimator</span>
                  </div>
                </div>
              </div>

              {/* REAL-TIME DOM DOCUMENT HEAD INJECTION PREVIEW */}
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-850 space-y-2 text-xs">
                <h5 className="font-bold text-slate-200 flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-teal-400" /> HTML Header Live Injections Preview:
                </h5>
                <div className="space-y-1 text-slate-400 font-mono text-[9px] leading-normal bg-slate-950 p-2 rounded border border-slate-850 max-h-[140px] overflow-y-auto">
                  <p className="text-indigo-400">&lt;title&gt;{branding.seoTitle}&lt;/title&gt;</p>
                  <p className="text-emerald-400">&lt;meta name=&quot;description&quot; content=&quot;{branding.seoDescription}&quot; /&gt;</p>
                  <p className="text-emerald-400">&lt;meta name=&quot;keywords&quot; content=&quot;{branding.seoKeywords}&quot; /&gt;</p>
                  <p className="text-pink-400">&lt;meta property=&quot;og:title&quot; content=&quot;{branding.companyName}&quot; /&gt;</p>
                  <p className="text-pink-400">&lt;meta property=&quot;og:description&quot; content=&quot;{branding.seoDescription}&quot; /&gt;</p>
                  <p className="text-amber-500">&lt;link rel=&quot;icon&quot; type=&quot;image/svg+xml&quot; href=&quot;data:image/svg+xml;...&quot; /&gt;</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {activeAdminTab === "allocations" && (
        <div className="space-y-6 animate-fade-in text-slate-100">
          <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-850 pb-4">
              <div>
                <h3 className="text-md font-black text-white flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-emerald-400" /> Revenue Allocation & splits manager
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Pakistan&apos;s construction business financials are highly custom. Configure tax withholding ratios, agent commissions, site wages, and marketing percentages dynamically.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-sans">Enabled Allocation Sum:</span>
                <span className={`text-md font-black font-mono px-3 py-1 rounded-xl ${
                  localHeads.filter(h => h.enabled).reduce((sum, h) => sum + h.percentage, 0) === 100
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : "bg-red-500/10 text-red-400 border border-red-500/20 animate-pulse"
                }`}>
                  {localHeads.filter(h => h.enabled).reduce((sum, h) => sum + h.percentage, 0)}%
                </span>
                <span className="text-[10px] text-slate-500">/ 100%</span>
              </div>
            </div>

            {/* ERROR AND SUCCESS DIAGNOSTIC BANNER */}
            {showAllocError && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs flex items-center gap-2 font-mono">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                <span>{showAllocError}</span>
              </div>
            )}

            {showAllocSuccess && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs flex items-center gap-2 font-mono">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Succeeded: Dynamic revenue allocation splits plan successfully committed and saved to operational configuration logs. All future property and project sales will distribute revenue accordingly!</span>
              </div>
            )}

            {/* EDITABLE SPLIT LIST */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {localHeads
                .sort((a, b) => a.order - b.order)
                .map((head, idx) => (
                  <div 
                    key={head.id} 
                    className={`p-5 rounded-2xl border transition-all ${
                      head.enabled 
                        ? "bg-slate-900 border-slate-800" 
                        : "bg-slate-950/40 border-slate-900 opacity-60"
                    }`}
                  >
                    <div className="flex justify-between items-start gap-3">
                      <div className="flex-1 space-y-1">
                        <input 
                          type="text"
                          value={head.name}
                          onChange={(e) => {
                            const newName = e.target.value;
                            setLocalHeads(prev => prev.map(h => h.id === head.id ? { ...h, name: newName } : h));
                          }}
                          className="font-extrabold text-white text-xs bg-transparent border-b border-dashed border-slate-800 focus:border-emerald-500 focus:outline-none w-full"
                          placeholder="Head Name"
                        />
                        <span className="text-[8.5px] uppercase font-mono text-slate-500 block">ID: {head.id}</span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {/* Status switch toggle */}
                        <button
                          type="button"
                          onClick={() => {
                            setLocalHeads(prev => prev.map(h => h.id === head.id ? { ...h, enabled: !h.enabled } : h));
                          }}
                          className={`px-2.5 py-1 rounded-xl text-[10px] font-bold cursor-pointer transition-colors ${
                            head.enabled 
                              ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20" 
                              : "bg-slate-800 text-slate-500 border border-transparent"
                          }`}
                        >
                          {head.enabled ? "● Enabled" : "○ Disabled"}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setLocalHeads(prev => prev.filter(h => h.id !== head.id));
                          }}
                          className="p-1 text-slate-500 hover:text-red-400 rounded hover:bg-slate-800 cursor-pointer"
                          title="Delete Segment"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-4">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-450 block font-bold">Percent Split (%)</label>
                        <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1">
                          <input 
                            type="number"
                            min="0"
                            max="100"
                            value={head.percentage}
                            onChange={(e) => {
                              const pct = Math.max(0, Math.min(100, parseInt(e.target.value) || 0));
                              setLocalHeads(prev => prev.map(h => h.id === head.id ? { ...h, percentage: pct } : h));
                            }}
                            className="bg-transparent text-white font-mono font-bold text-xs focus:outline-none w-full"
                          />
                          <span className="text-slate-500 text-xs">%</span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-450 block font-bold">Order Weight</label>
                        <input 
                          type="number"
                          value={head.order}
                          onChange={(e) => {
                            const val = parseInt(e.target.value) || 0;
                            setLocalHeads(prev => prev.map(h => h.id === head.id ? { ...h, order: val } : h));
                          }}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1 text-xs text-white text-center font-mono focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1 mt-3">
                      <label className="text-[10px] text-slate-500 block font-sans font-medium">Head Purpose, Scope & Constraints</label>
                      <textarea
                        value={head.purpose}
                        onChange={(e) => {
                          const purposeStr = e.target.value;
                          setLocalHeads(prev => prev.map(h => h.id === head.id ? { ...h, purpose: purposeStr } : h));
                        }}
                        rows={2}
                        className="w-full bg-slate-950 border border-slate-800/80 rounded-xl p-2 text-[10px] text-slate-400 focus:outline-none focus:border-slate-700"
                        placeholder="Detail purposes..."
                      />
                    </div>
                  </div>
                ))}
            </div>

            {/* SAVE ACTION BUTTON */}
            <div className="pt-4 border-t border-slate-850 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  const enabled = localHeads.filter(h => h.enabled);
                  const total = enabled.reduce((sum, h) => sum + h.percentage, 0);
                  if (total !== 100) {
                    setShowAllocError(`Total allocation percentage must equal 100%. Currently, your active splits sum up to ${total}%. Please adjust the values before saving.`);
                    setShowAllocSuccess(false);
                    return;
                  }
                  setShowAllocError(null);
                  onUpdateRevenueHeads(localHeads);
                  setShowAllocSuccess(true);
                  onAddActivityLog("Saved and deployed custom system-wide revenue allocation ratio percentages.");
                }}
                className="bg-emerald-500 hover:bg-emerald-450 text-slate-950 font-black px-6 py-3 rounded-xl cursor-pointer shadow-lg shadow-emerald-500/10 transition-transform"
              >
                Apply Allocation Ratios & Save Plan
              </button>
            </div>
          </div>

          {/* ADD NEW CUSTOM ALLOCATION HEAD */}
          <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-4">
            <h4 className="text-sm font-black text-white flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-emerald-400" /> Create Custom Revenue Allocation Head
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
              <div className="md:col-span-5 space-y-1">
                <label className="font-bold text-slate-400 block">Head Name</label>
                <input
                  type="text"
                  value={newHeadName}
                  onChange={(e) => setNewHeadName(e.target.value)}
                  placeholder="e.g. Machinery & Tools Depreciation"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none"
                />
              </div>

              <div className="md:col-span-3 space-y-1">
                <label className="font-bold text-slate-400 block">Initial Percentage (%)</label>
                <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-white">
                  <input
                    type="number"
                    value={newHeadPercentage}
                    onChange={(e) => setNewHeadPercentage(e.target.value)}
                    placeholder="10"
                    className="w-full bg-transparent font-mono focus:outline-none"
                  />
                  <span>%</span>
                </div>
              </div>

              <div className="md:col-span-4 space-y-1">
                <label className="font-bold text-slate-400 block">Define Purpose / Goal</label>
                <input
                  type="text"
                  value={newHeadPurpose}
                  onChange={(e) => setNewHeadPurpose(e.target.value)}
                  placeholder="Amortization of site loaders, generator diesel budget"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-650 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (!newHeadName) {
                  alert("Please provide an elegant and literal name for your custom allocation head.");
                  return;
                }
                const pct = parseInt(newHeadPercentage) || 0;
                const newSegment: RevenueHead = {
                  id: `head_${Date.now()}`,
                  name: newHeadName,
                  percentage: pct,
                  balance: 0,
                  enabled: true,
                  order: localHeads.length + 1,
                  purpose: newHeadPurpose || "Custom corporate financial reserve head.",
                  locked: false
                };
                setLocalHeads(prev => [...prev, newSegment]);
                setNewHeadName("");
                setNewHeadPercentage("");
                setNewHeadPurpose("");
                setShowAllocSuccess(false);
              }}
              className="bg-slate-900 hover:bg-slate-800 text-slate-205 border border-slate-800 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Split Head Segment
            </button>
          </div>
        </div>
      )}

      {/* OPERATIONS LOG */}
      {activeAdminTab === "logs" && (
        <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="border-b border-slate-850 pb-2">
            <h3 className="text-sm font-black text-white">System Security & Operation Auditor Logs</h3>
            <p className="text-xs text-slate-400 mt-1">Real-time trails tracking administrative ledger modifications, authentication tokens, and receipt states for compliance.</p>
          </div>

          <div className="space-y-2 font-mono text-xs text-slate-300 max-h-[350px] overflow-y-auto pr-1">
            {activityLogs.map((log) => (
              <div 
                key={log.id} 
                className="bg-slate-900/50 p-2 px-3 border border-slate-800 rounded-xl flex items-center justify-between gap-4"
              >
                <span className="text-[10px] text-slate-500">{log.timestamp}</span>
                <span className="flex-1 font-semibold text-slate-200">{log.action}</span>
                <span className="text-[10px] bg-slate-950 text-emerald-400/80 border border-slate-850 px-2 py-0.5 rounded font-bold">
                  @{log.userName}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
