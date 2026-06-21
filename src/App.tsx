import React, { useState } from "react";
import {
  initialProjects,
  initialUnits,
  initialSales,
  initialRevenueHeads,
  initialLeads,
  initialInvestors,
  initialCampaigns,
  initialUsers,
  initialActivityLogs,
  initialBlogPosts,
  initialFAQs,
  initialMaterialRates,
  initialLaborRates
} from "./initialData";
import { 
  RealEstateProject, 
  ProjectUnit, 
  PropertySale, 
  RevenueHead, 
  Lead, 
  Investor, 
  Campaign, 
  UserProfile, 
  ActivityLog, 
  BlogPost, 
  FAQItem,
  BrandingConfig,
  AdminUser,
  Financials,
  MaterialRate,
  LaborRate
} from "./types";
import {
  LayoutDashboard,
  Wallet,
  Receipt,
  ShieldAlert,
  Target,
  FileText,
  Crown,
  Sparkles,
  Menu,
  X,
  PlusCircle,
  Check,
  ChevronRight,
  ArrowLeft,
  AlertCircle,
  CreditCard,
  Building,
  Briefcase,
  Megaphone,
  Users,
  Settings,
  DollarSign,
  Plus,
  HelpCircle,
  CheckCircle2,
  Lock,
  MessageSquare,
  TrendingUp,
  Award,
  BookOpen,
  Smartphone,
  Shield,
  Upload,
  Calendar,
  Layers,
  MapPin,
  RefreshCw,
  LogOut,
  Trash2,
  Copy,
  Archive,
  Search,
  Filter,
  Sliders,
  Cpu,
  Bell
} from "lucide-react";

// Import custom subcomponents
import Dashboard from "./components/Dashboard";
import ProjectInventory from "./components/ProjectInventory";
import PropertySales from "./components/PropertySales";
import UnitManagement from "./components/UnitManagement";
import ProfitAllocator from "./components/ProfitAllocator";
import BusinessReports from "./components/BusinessReports";
import MarketingGrowth from "./components/MarketingGrowth";
import AICFOAdvisor from "./components/AICFOAdvisor";
import CRMLeads from "./components/CRMLeads";
import InvestorManagement from "./components/InvestorManagement";
import AdminPanel from "./components/AdminPanel";
import AuthSystem from "./components/AuthSystem";
import Logo from "./components/Logo";
import TaxCenter from "./components/TaxCenter";
import AIWorkforce from "./components/AIWorkforce";

export default function App() {
  // Configurable payment credentials from VITE_ environment variables (with fallback values)
  const envObj = (import.meta as any).env || {};
  const ALFALAH_TITLE = envObj.VITE_ALFALAH_TITLE || "DIL NAWAZ";
  const ALFALAH_ACCOUNT = envObj.VITE_ALFALAH_ACCOUNT || "57875001793118";
  const ALFALAH_IBAN = envObj.VITE_ALFALAH_IBAN || "PK42ALFH5787005001793118";
  const ALFALAH_SWIFT = envObj.VITE_ALFALAH_SWIFT || "ALFHPKKAXXX";
  const ALFALAH_BRANCH = envObj.VITE_ALFALAH_BRANCH || "5787";
  const JAZZCASH_MOBILE = envObj.VITE_JAZZCASH_MOBILE || "+92 322 8654411";

  // --- Real Estate SaaS Global States ---
  const [financials, setFinancials] = useState<Financials>({
    revenueToday: 1350000,
    revenueThisMonth: 27800000,
    profitThisMonth: 2780000,
    cashAvailable: 15400000,
    taxAccount: 4170000,
    marketingAccount: 2780000,
    profitAccount: 2780000,
    payrollAccount: 5560000,
    operationsAccount: 9730000,
    disciplineScore: 98
  });
  const [projectsList, setProjectsList] = useState<RealEstateProject[]>([...initialProjects]);
  const [unitsList, setUnitsList] = useState<ProjectUnit[]>([...initialUnits]);
  const [salesList, setSalesList] = useState<PropertySale[]>([...initialSales]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([...initialCampaigns]);
  const [leadsList, setLeadsList] = useState<Lead[]>([...initialLeads]);
  const [investorsList, setInvestorsList] = useState<Investor[]>([...initialInvestors]);

  // Dynamic system-wide revenue heads
  const [revenueHeads, setRevenueHeads] = useState<RevenueHead[]>([...initialRevenueHeads]);
  
  const [users, setUsers] = useState<UserProfile[]>([...initialUsers]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([...initialActivityLogs]);
  const [blogs, setBlogs] = useState<BlogPost[]>([...initialBlogPosts]);
  const [faqs, setFaqs] = useState<FAQItem[]>([...initialFAQs]);
  const [materialRates, setMaterialRates] = useState<MaterialRate[]>([...initialMaterialRates]);
  const [laborRates, setLaborRates] = useState<LaborRate[]>([...initialLaborRates]);

  // Mobile simulator state declarations
  const [currentScreen, setCurrentScreen] = useState<"welcome" | "signup" | "login" | "subscription" | "payment_method" | "payment_verification" | "logged_in_app">("welcome");
  const [signUpName, setSignUpName] = useState("");
  const [signUpCompany, setSignUpCompany] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpMobile, setSignUpMobile] = useState("");

  // Auth User Session
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(users[0]); // Starts as logged in User us_1 for direct friction-free preview
  const [isMobileSimulator, setIsMobileSimulator] = useState<boolean>(false); // Desktop Widescreen is default, can toggle Simulator mode

  // Subscription Details
  const [subscriptionStatus, setSubscriptionStatus] = useState<"None" | "Pending" | "Approved" | "Rejected">("Approved");
  const [subscriptionExpiryDate, setSubscriptionExpiryDate] = useState<string | null>("2027-06-30");
  const [selectedPlan, setSelectedPlan] = useState<"Premium" | "Enterprise">("Premium");

  // Real estate project details
  const [selectedProject, setSelectedProject] = useState<RealEstateProject | null>(projectsList[0]);
  const [projectSearch, setProjectSearch] = useState("");
  const [projectTypeFilter, setProjectTypeFilter] = useState("All");
  const [projectArchiveStatus, setProjectArchiveStatus] = useState<"active" | "archived">("active");

  // Real-time Brand Identity Configuration State
  const [branding, setBranding] = useState<BrandingConfig>({
    companyName: "TameerOS™ AI Pro",
    tagline: "Plan Better, Build Smarter, Profit More",
    primaryColor: "emerald",
    logoColor1: "#f4b251", // orange grad start
    logoColor2: "#cb8118", // orange grad end
    logoColor3: "#e26c54", // red grad start
    logoColor4: "#b13720", // red grad end
    logoColor5: "#6783a4", // blue grad start
    logoColor6: "#435973", // blue grad end
    seoTitle: "TameerOS™ AI Pro - Turn Losses Into Profits",
    seoDescription: "SaaS platform transforming Pakistan construction sector using custom BOQ tools and automatic Profit First financial allocations.",
    seoKeywords: "TameerOS, construction calculator pakistan, cement price lahore, steel rebar rawalpindi, BOQ generator, profit first pakistan"
  });

  // Dynamic Browser Tab & PWA Branding Controller
  React.useEffect(() => {
    // 1. Update document title
    if (branding.seoTitle) {
      document.title = branding.seoTitle;
    } else {
      document.title = `${branding.companyName} - ${branding.tagline}`;
    }

    // 2. Update meta tags
    const updateOrCreateMeta = (identifierAttr: string, identifierValue: string, contentValue: string) => {
      let metaEl = document.querySelector(`meta[${identifierAttr}="${identifierValue}"]`);
      if (!metaEl) {
        metaEl = document.createElement("meta");
        metaEl.setAttribute(identifierAttr, identifierValue);
        document.head.appendChild(metaEl);
      }
      metaEl.setAttribute("content", contentValue);
    };

    updateOrCreateMeta("name", "description", branding.seoDescription);
    updateOrCreateMeta("name", "keywords", branding.seoKeywords);
    updateOrCreateMeta("property", "og:title", branding.seoTitle || branding.companyName);
    updateOrCreateMeta("property", "og:description", branding.seoDescription);

    // 3. Dynamic PWA favicon update using SVG Data URI
    const makeSvgFavicon = () => {
      const svgText = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='none'>
        <defs>
          <linearGradient id='o' x1='0' y1='0' x2='1' y2='1'>
            <stop offset='0%' stop-color='${branding.logoColor1}'/>
            <stop offset='100%' stop-color='${branding.logoColor2}'/>
          </linearGradient>
          <linearGradient id='r' x1='0' y1='0' x2='1' y2='1'>
            <stop offset='0%' stop-color='${branding.logoColor3}'/>
            <stop offset='100%' stop-color='${branding.logoColor4}'/>
          </linearGradient>
          <linearGradient id='b' x1='0' y1='0' x2='1' y2='1'>
            <stop offset='100%' stop-color='${branding.logoColor6}'/>
            <stop offset='0%' stop-color='${branding.logoColor5}'/>
          </linearGradient>
          <filter id='s' x='-10%' y='-10%' width='130%' height='130%'>
            <feDropShadow dx='0' dy='2.5' stdDeviation='2.5' flood-color='#000000' flood-opacity='0.25'/>
            <feDropShadow dx='0' dy='0.5' stdDeviation='0.8' flood-color='#000000' flood-opacity='0.15'/>
          </filter>
        </defs>
        <rect x='13' y='13' width='34' height='34' rx='10' fill='url(#o)' filter='url(#s)'/>
        <rect x='53' y='13' width='34' height='34' rx='10' fill='url(#o)' filter='url(#s)'/>
        <rect x='13' y='53' width='34' height='34' rx='10' fill='url(#r)' filter='url(#s)'/>
        <rect x='53' y='53' width='34' height='34' rx='10' fill='url(#b)' filter='url(#s)'/>
      </svg>`;
      return `data:image/svg+xml,${svgText.replace(/#/g, "%23")}`;
    };

    let linkEl = document.querySelector("link[rel='icon']") as HTMLLinkElement;
    if (!linkEl) {
      linkEl = document.createElement("link");
      linkEl.rel = "icon";
      linkEl.type = "image/svg+xml";
      document.head.appendChild(linkEl);
    }
    linkEl.href = makeSvgFavicon();
  }, [branding]);

  // Unified form states for Add / Edit project
  const [isCreatingProject, setIsCreatingProject] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projName, setProjName] = useState("");
  const [projClient, setProjClient] = useState("");
  const [projLocation, setProjLocation] = useState("");
  const [projType, setProjType] = useState<"Commercial" | "Residential">("Residential");
  const [projCoveredArea, setProjCoveredArea] = useState<number>(3000);
  const [projFloors, setProjFloors] = useState<number>(2);
  const [projSellingPrice, setProjSellingPrice] = useState("");
  const [projEstimatedCost, setProjEstimatedCost] = useState("");
  const [projStartDate, setProjStartDate] = useState("2026-07-01");
  const [projCompletionDate, setProjCompletionDate] = useState("2027-12-30");

  // Notifications alerts block
  const [notifications, setNotifications] = useState([
    { id: "not_1", title: "Subscription Approved", desc: "Premium TameerOS features are fully unlocked. Thank you for your support!", time: "Recently", active: true },
    { id: "not_2", title: "FBR Filing Approaching", desc: "Punjab Revenue Authority (PRA) service tax compliance is due by 25th.", time: "1 day ago", active: false }
  ]);
  const [showNotificationCenter, setShowNotificationCenter] = useState(false);

  // Active view routers
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "projects" | "sales" | "units" | "profit" | "reports" | "marketing" | "aicfo" | "crm" | "investors" | "admin" | "tax" | "workforce"
  >("dashboard");

  // Payments workflow temporary states
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<"JazzCash" | "BankTransfer">("JazzCash");
  const [transactionId, setTransactionId] = useState("");
  const [uploadedScreenshot, setUploadedScreenshot] = useState<string | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);
  const [verificationNotes, setVerificationNotes] = useState("");

  // --- Dynamic System Handlers ---
  const handleAddNewActivityLog = (text: string) => {
    const newLog: ActivityLog = {
      id: `log_${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      userName: currentUser ? currentUser.name : "System",
      action: text
    };
    setActivityLogs((prev) => [newLog, ...prev]);
  };

  const handleReceiveRevenue = (amount: number) => {
    const enabledHeads = revenueHeads.filter(h => h.enabled);
    const updatedHeads = revenueHeads.map(h => {
      if (h.enabled) {
        const share = amount * (h.percentage / 100);
        return { ...h, balance: h.balance + share };
      }
      return h;
    });

    setRevenueHeads(updatedHeads);

    // Project shares for compatibility aggregates
    const taxAmt = amount * ((updatedHeads.find(h => h.id === "tax")?.percentage ?? 15) / 100);
    const mktgAmt = amount * ((updatedHeads.find(h => h.id === "marketing")?.percentage ?? 10) / 100);
    const profitAmt = amount * ((updatedHeads.find(h => h.id === "profit")?.percentage ?? 10) / 100);
    const payrollAmt = amount * ((updatedHeads.find(h => h.id === "labor")?.percentage ?? 20) / 100);
    const opsAmt = amount * ((updatedHeads.find(h => h.id === "materials")?.percentage ?? 35) / 100);

    setFinancials((prev) => ({
      ...prev,
      revenueToday: prev.revenueToday + amount,
      revenueThisMonth: prev.revenueThisMonth + amount,
      profitThisMonth: prev.profitThisMonth + profitAmt,
      cashAvailable: prev.cashAvailable + amount,
      taxAccount: prev.taxAccount + taxAmt,
      marketingAccount: prev.marketingAccount + mktgAmt,
      profitAccount: prev.profitAccount + profitAmt,
      payrollAccount: prev.payrollAccount + payrollAmt,
      operationsAccount: prev.operationsAccount + opsAmt
    }));

    handleAddNewActivityLog(`Allocated Rs. ${amount.toLocaleString()} across custom configuration dynamic split heads.`);
  };

  const handleTriggerPropertySale = (saleAmount: number, sourceName: string) => {
    const enabledHeads = revenueHeads.filter(h => h.enabled);
    const updatedHeads = revenueHeads.map(h => {
      if (h.enabled) {
        const share = saleAmount * (h.percentage / 100);
        return { ...h, balance: h.balance + share };
      }
      return h;
    });

    setRevenueHeads(updatedHeads);

    const detailsMsg = enabledHeads.map(h => `${h.name} (${h.percentage}%): Rs. ${(saleAmount * (h.percentage / 100)).toLocaleString()}`).join(", ");
    handleAddNewActivityLog(`AUTOMATIC PROPERTY SALE: Marked "${sourceName}" as SOLD for Rs. ${saleAmount.toLocaleString()}. Revenue splits executed: ${detailsMsg}`);

    const taxAmt = saleAmount * ((updatedHeads.find(h => h.id === "tax")?.percentage ?? 15) / 100);
    const mktgAmt = saleAmount * ((updatedHeads.find(h => h.id === "marketing")?.percentage ?? 10) / 100);
    const profitAmt = saleAmount * ((updatedHeads.find(h => h.id === "profit")?.percentage ?? 10) / 100);
    const payrollAmt = saleAmount * ((updatedHeads.find(h => h.id === "labor")?.percentage ?? 20) / 100);
    const opsAmt = saleAmount * ((updatedHeads.find(h => h.id === "materials")?.percentage ?? 35) / 100);

    setFinancials((prev) => ({
      ...prev,
      revenueToday: prev.revenueToday + saleAmount,
      revenueThisMonth: prev.revenueThisMonth + saleAmount,
      profitThisMonth: prev.profitThisMonth + profitAmt,
      cashAvailable: prev.cashAvailable + saleAmount,
      taxAccount: prev.taxAccount + taxAmt,
      marketingAccount: prev.marketingAccount + mktgAmt,
      profitAccount: prev.profitAccount + profitAmt,
      payrollAccount: prev.payrollAccount + payrollAmt,
      operationsAccount: prev.operationsAccount + opsAmt
    }));

    setNotifications(prev => [
      {
        id: `bulletin_${Date.now()}`,
        title: "🏛️ Automatic Sale Distribution",
        desc: `Asset "${sourceName}" completed sale for Rs. ${saleAmount.toLocaleString()}. 100% split deposited sequentially to your dynamic company reserves successfully.`,
        time: "Just Now",
        active: true
      },
      ...prev
    ]);
  };

  const handleTriggerQuickSale = (unitId: string, buyerName: string, salePrice: number) => {
    const targetUnit = unitsList.find(u => u.id === unitId);
    if (!targetUnit) return;
    
    const newSale: PropertySale = {
      id: `sale_${Date.now()}`,
      buyerName,
      cnic: "37405-" + Math.floor(1000000 + Math.random() * 9000000) + "-5",
      mobileNumber: "+92 321 " + Math.floor(1000000 + Math.random() * 9000000),
      projectId: targetUnit.projectId,
      projectName: targetUnit.projectName,
      unitId: targetUnit.id,
      unitNumber: targetUnit.unitNumber,
      unitType: targetUnit.unitType,
      saleDate: new Date().toISOString().split('T')[0],
      salePrice: salePrice,
      paymentPlan: "Direct Dashboard Quick Booking"
    };
    
    setSalesList(prev => [newSale, ...prev]);
    setUnitsList(prev => prev.map(u => u.id === unitId ? { ...u, status: "Sold" } : u));
    
    handleTriggerPropertySale(salePrice, `${targetUnit.projectName} - ${targetUnit.unitNumber}`);
  };

  const handleCreateProject = (projectData: Omit<RealEstateProject, "id">) => {
    const newProject: RealEstateProject = {
      ...projectData,
      id: `proj_${Date.now()}`
    };
    setProjectsList(prev => [newProject, ...prev]);
    handleAddNewActivityLog(`Created project "${newProject.name}" in Pakistan registry.`);
  };

  const handleAddNewSale = (saleData: {
    buyerName: string;
    cnic: string;
    mobileNumber: string;
    projectId: string;
    unitId: string;
    saleDate: string;
    salePrice: number;
    paymentPlan: string;
  }) => {
    const targetUnit = unitsList.find(u => u.id === saleData.unitId);
    const targetProject = projectsList.find(p => p.id === saleData.projectId);
    if (!targetUnit) return;

    const newSale: PropertySale = {
      id: `sale_${Date.now()}`,
      buyerName: saleData.buyerName,
      cnic: saleData.cnic,
      mobileNumber: saleData.mobileNumber,
      projectId: saleData.projectId,
      projectName: targetProject?.name || "Unknown Project",
      unitId: saleData.unitId,
      unitNumber: targetUnit.unitNumber,
      unitType: targetUnit.unitType,
      saleDate: saleData.saleDate,
      salePrice: saleData.salePrice,
      paymentPlan: saleData.paymentPlan
    };

    setSalesList(prev => [newSale, ...prev]);
    setUnitsList(prev => prev.map(u => u.id === saleData.unitId ? { ...u, status: "Sold" } : u));
    
    handleTriggerPropertySale(saleData.salePrice, `${targetProject?.name || "Project"} - ${targetUnit.unitNumber}`);
  };

  const handleAddUnit = (unitData: Omit<ProjectUnit, "id" | "projectName">) => {
    const parentProject = projectsList.find(p => p.id === unitData.projectId);
    const newUnit: ProjectUnit = {
      ...unitData,
      id: `unit_${Date.now()}`,
      projectName: parentProject?.name || "Unknown Project"
    };
    setUnitsList(prev => [newUnit, ...prev]);
    handleAddNewActivityLog(`Added unit ${unitData.unitNumber} to project "${newUnit.projectName}".`);
  };

  const handleUpdateUnitStatus = (unitId: string, newStatus: ProjectUnit["status"]) => {
    setUnitsList(prev => prev.map(u => u.id === unitId ? { ...u, status: newStatus } : u));
    handleAddNewActivityLog(`Updated unit ID ${unitId} status to ${newStatus}.`);
  };

  const handleAddCampaign = (campaignData: Omit<Campaign, "id">) => {
    const newCampaign: Campaign = {
      ...campaignData,
      id: `camp_${Date.now()}`
    };
    setCampaigns(prev => [newCampaign, ...prev]);
    handleAddNewActivityLog(`Created marketing campaign: ${campaignData.name}`);
  };

  const handleAddLead = (leadData: Omit<Lead, "id" | "createdAt">) => {
    const newLead: Lead = {
      ...leadData,
      id: `lead_${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setLeadsList(prev => [newLead, ...prev]);
    handleAddNewActivityLog(`Captured new lead: ${leadData.fullName}`);
  };

  const handleUpdateLeadStatus = (leadId: string, newStatus: Lead["status"]) => {
    setLeadsList(prev => prev.map(l => l.id === leadId ? { ...l, status: newStatus } : l));
    handleAddNewActivityLog(`Updated lead ID ${leadId} status to ${newStatus}`);
  };

  const handleAddInvestor = (investorData: Omit<Investor, "id" | "payoutHistory">) => {
    const newInvestor: Investor = {
      ...investorData,
      id: `inv_${Date.now()}`,
      payoutHistory: []
    };
    setInvestorsList(prev => [newInvestor, ...prev]);
    handleAddNewActivityLog(`Enrolled new investor: ${investorData.name}`);
  };

  const handleAddPayout = (investorId: string, payoutData: { date: string; amount: number; description: string }) => {
    setInvestorsList(prev => prev.map(inv => {
      if (inv.id === investorId) {
        return {
          ...inv,
          payoutHistory: [
            ...inv.payoutHistory,
            {
              id: `payout_${Date.now()}`,
              ...payoutData
            }
          ]
        };
      }
      return inv;
    }));
    handleAddNewActivityLog(`Disbursed profit payout Rs. ${payoutData.amount.toLocaleString()} to investor ID: ${investorId}`);
    
    setFinancials(prev => ({
      ...prev,
      cashAvailable: Math.max(0, prev.cashAvailable - payoutData.amount),
      profitAccount: Math.max(0, prev.profitAccount - payoutData.amount)
    }));
  };



  // Onboarding / Simulator reset
  const handleBypassOnboarding = () => {
    // Select Danish Alfalah and set status approved
    const target = users.find(u => u.email === "devotiondrive786@gmail.com") || users[0];
    setCurrentUser(target);
    setSubscriptionStatus("Approved");
    setSubscriptionExpiryDate("2027-06-30");
    handleAddNewActivityLog("Premium Simulator bypass triggered successfully.");
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    setSubscriptionStatus("None");
    handleAddNewActivityLog("Logged out from the workspace session.");
  };

  // Billing uploads simulation
  const handleVerificationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transactionId) return;

    // Trigger user updates to pending
    if (currentUser) {
      setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, membershipStatus: "Pending" } : u));
    }
    setSubscriptionStatus("Pending");
    handleAddNewActivityLog("Uploaded JazzCash/Bank deposit receipt token proof under verifier queue.");
    alert("Proof of payment submitted for administrative check. Turn-around time is under 30 minutes!");
    
    // Clear receipt fields
    setTransactionId("");
    setScreenshotPreview(null);
    setVerificationNotes("");
  };

  const simulateScreenshotUpload = () => {
    setTransactionId("JC-PKR-" + Math.floor(100000 + Math.random() * 900000));
    setScreenshotPreview("https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?q=80&w=260&auto=format&fit=crop");
    setUploadedScreenshot("screenshot_payload_proof.png");
    setVerificationNotes("Instant online receipt confirmation.");
  };

  // Calculate active statistics
  const currentDaysLeft = currentUser ? currentUser.remainingDays : 0;

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-100 flex flex-col">
      
      {/* ==========================================
          GLOBAL RESPONSIVE NAVIGATION HEADER
          ========================================== */}
      <header className="bg-slate-950 border-b border-slate-800 shrink-0 sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo 
            size={36} 
            className="shrink-0"
            color1={branding.logoColor1}
            color2={branding.logoColor2}
            color3={branding.logoColor3}
            color4={branding.logoColor4}
            color5={branding.logoColor5}
            color6={branding.logoColor6}
          />
          <div>
            <h1 className="text-md font-black text-white tracking-widest flex items-center gap-1.5 uppercase font-mono">
              {branding.companyName} <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-black">PRO</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-semibold italic">{branding.tagline}</p>
          </div>
        </div>

        {/* CONTROLS ZONE */}
        <div className="flex items-center gap-4">
          
          {/* VIEW SWITCHER BAR */}
          <div className="hidden md:flex bg-slate-900 rounded-xl p-1 border border-slate-800">
            <button
              onClick={() => setIsMobileSimulator(false)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                !isMobileSimulator ? "bg-emerald-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-white"
              }`}
            >
              💻 Responsive SaaS Desktop View
            </button>
            <button
              onClick={() => setIsMobileSimulator(true)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                isMobileSimulator ? "bg-emerald-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-white"
              }`}
            >
              📱 Mobile Emulator View
            </button>
          </div>

          {/* NOTIFICATION CENTER */}
          <div className="relative">
            <button
              onClick={() => setShowNotificationCenter(!showNotificationCenter)}
              className="p-1.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-lg text-slate-405 hover:text-white relative cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {notifications.some(n => n.active) && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 animate-ping" />
              )}
            </button>
            
            {showNotificationCenter && (
              <div className="absolute right-0 mt-2 w-64 bg-slate-950 border border-slate-800 p-4 rounded-xl shadow-2xl z-50 space-y-3 font-sans">
                <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
                  <span className="text-[10px] uppercase font-bold text-slate-400">System Bulletins</span>
                  <button onClick={() => setNotifications(prev => prev.map(n => ({...n, active: false})))} className="text-[9px] text-emerald-400 hover:underline">Mark read</button>
                </div>
                <div className="space-y-2">
                  {notifications.map(n => (
                    <div key={n.id} className="p-2 bg-slate-900/40 rounded border border-slate-850 text-xs">
                      <div className="flex justify-between items-start">
                        <strong className="text-white block font-sans">{n.title}</strong>
                        {n.active && <span className="w-1.5 h-1.5 rounded-full bg-red-400" />}
                      </div>
                      <p className="text-[10px] text-slate-400 mt-0.5">{n.desc}</p>
                      <span className="text-[8px] text-slate-500 block mt-1">{n.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* QUICK PREMIUM STATUS */}
          {currentUser && (
            <div className="hidden lg:flex items-center gap-2 bg-slate-900 px-3 py-1 border border-slate-800 rounded-xl text-xs">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-slate-300 font-sans">
                Workspace Subscriber: <strong>{currentUser.name}</strong> • {subscriptionStatus === "Approved" ? `${currentDaysLeft}d Remaining` : "PREVIEW"}
              </span>
            </div>
          )}

          {/* ADMIN OVERRIDE BUTTON */}
          <button
            onClick={handleBypassOnboarding}
            className="text-[10px] bg-amber-500/15 text-amber-400 border border-amber-500/30 font-bold px-3 py-1.5 rounded-xl cursor-pointer hover:bg-amber-500/20"
          >
            🔑 Premium Bypass
          </button>
        </div>
      </header>

      {/* RENDER BODY FOR RECOVERY / GUEST FLOW AND COMPREHENSIVE SUITE */}
      {!currentUser ? (
        <AuthSystem 
          users={users} 
          branding={branding}
          onLoginSuccess={(user) => {
            setCurrentUser(user);
            if (user.membershipStatus === "Approved") {
              setSubscriptionStatus("Approved");
            } else if (user.membershipStatus === "Pending") {
              setSubscriptionStatus("Pending");
            } else {
              setSubscriptionStatus("None");
            }
          }} 
        />
      ) : (
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          
          {/* =========================================================================
              PRIMARY DESIGN BRANCH: (A) SIMULATED MOBILE SANDBOX VIEW
              ========================================================================= */}
          {isMobileSimulator ? (
            <div className="flex-1 overflow-y-auto bg-slate-950 p-6 flex flex-col items-center justify-center font-sans space-y-6">
              
              <div className="text-center max-w-md">
                <span className="text-emerald-500 text-[10px] font-mono tracking-widest font-black uppercase">EXPERIMENT ENVIRONMENT</span>
                <h3 className="text-lg font-black text-white mt-0.5">Mobile-first Emulation Sandbox</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Pakistan&apos;s construction managers handle site operations on cellular touchscreens. Interact with the device bezel to inspect screen loops.
                </p>
                
                <button
                  onClick={() => setIsMobileSimulator(false)}
                  className="bg-slate-900 hover:bg-slate-800 border border-slate-800 px-3.5 py-1.5 text-xs text-white rounded-xl mt-3 cursor-pointer"
                >
                  Switch to Desktop Widescreen UI
                </button>
              </div>

              {/* HIGH-FIDELITY DEVICE FRAME MOCKUP */}
              <div className="relative w-[345px] h-[710px] bg-slate-950 border-[9px] border-slate-800 rounded-[48px] shadow-2xl flex flex-col overflow-hidden">
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-4 bg-slate-800 rounded-full z-20" /> {/* Speaker cutout */}
                
                {/* Simulated Screen Inner Container */}
                <div className="flex-1 bg-slate-900 p-4 pt-8 flex flex-col justify-between overflow-y-auto">
                  <div className="w-full flex items-center justify-between border-b border-slate-800 pb-2 mb-2 font-mono text-[9px] text-slate-500">
                    <span>{branding.companyName}</span>
                    <span>12:00 PM • 3G</span>
                  </div>

                  {/* SCREEN 1: Welcome page flow */}
                  {currentScreen === "welcome" && (
                    <div className="flex-1 flex flex-col justify-between py-4 text-center">
                      <div className="space-y-4 pt-6 flex flex-col items-center">
                        <Logo 
                          size={48} 
                          className="mb-2"
                          color1={branding.logoColor1}
                          color2={branding.logoColor2}
                          color3={branding.logoColor3}
                          color4={branding.logoColor4}
                          color5={branding.logoColor5}
                          color6={branding.logoColor6}
                        />
                        <span className="text-emerald-400 text-[10px] uppercase font-bold tracking-wider">AI cfo management</span>
                        <h2 className="text-xl font-black text-white tracking-wide">{branding.tagline}</h2>
                        <p className="text-xs text-slate-400 text-center">
                          Automatic Profit First allocations, custom Pakistani cement/steel estimation rates, and smart BOQ construction intelligence.
                        </p>
                      </div>

                      <div className="space-y-2 pt-10">
                        <button onClick={() => { setCurrentScreen("signup"); }} className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-2.5 rounded-lg text-xs">
                          Sign Up Free Business Account
                        </button>
                        <button onClick={() => { setCurrentScreen("login"); }} className="w-full bg-slate-950 border border-slate-850 hover:bg-slate-800 text-white font-bold py-2.5 rounded-lg text-xs">
                          Log In to Existing Suite
                        </button>
                        <button onClick={handleBypassOnboarding} className="w-full bg-transparent text-[10px] text-emerald-400 block pt-1 hover:underline">
                          Skip direct onboarding (PRO)
                        </button>
                      </div>
                    </div>
                  )}

                  {/* SCREEN 2: SIGN UP FORM SCREEN */}
                  {currentScreen === "signup" && (
                    <div className="flex-1 flex flex-col justify-between py-2 text-xs space-y-4">
                      <div>
                        <h3 className="font-extrabold text-white text-md">Register Corporate Profile</h3>
                        <p className="text-[10.5px] text-slate-500 mt-1">Complete structural parameters.</p>
                      </div>

                      <div className="space-y-2.5">
                        <input
                          type="text"
                          placeholder="Your Name (e.g. Danish Alfalah)"
                          value={signUpName}
                          onChange={(e) => setSignUpName(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-850 p-2 text-xs rounded text-white focus:outline-none focus:border-emerald-500"
                        />
                        <input
                          type="text"
                          placeholder="Company Name (e.g. Tameer Builders)"
                          value={signUpCompany}
                          onChange={(e) => setSignUpCompany(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-850 p-2 text-xs rounded text-white focus:outline-none focus:border-emerald-500"
                        />
                        <input
                          type="email"
                          value={signUpEmail}
                          placeholder="active@tameeroprofit.com"
                          onChange={(e) => setSignUpEmail(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-850 p-2 text-xs rounded text-white focus:outline-none focus:border-emerald-500"
                        />
                        <input
                          type="text"
                          value={signUpMobile}
                          placeholder="Mobile: +92 322 8654411"
                          onChange={(e) => setSignUpMobile(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-850 p-2 text-xs rounded text-white"
                        />
                        <input
                          type="password"
                          placeholder="Secret Passphrase"
                          className="w-full bg-slate-950 border border-slate-850 p-2 text-xs rounded text-white"
                        />
                      </div>

                      <div className="space-y-2 pt-4">
                        <button onClick={() => {
                          if (!signUpName || !signUpEmail) {
                            alert("Please provide at least a username and email to continue.");
                            return;
                          }
                          const mockUser: UserProfile = {
                            id: `usr_${Date.now()}`,
                            name: signUpName,
                            companyName: signUpCompany || "Tameer Builders PK",
                            email: signUpEmail,
                            phoneNumber: signUpMobile || "+92 322 8654411",
                            status: "Active",
                            role: "User",
                            membershipStatus: "None",
                            remainingDays: 0
                          };
                          setCurrentUser(mockUser);
                          setSubscriptionStatus("None");
                          setCurrentScreen("subscription");
                        }} className="w-full bg-emerald-500 text-slate-950 font-black py-2.5 rounded-lg text-xs">
                          Create Account
                        </button>
                        <button onClick={() => setCurrentScreen("welcome")} className="w-full bg-transparent text-slate-500 text-center">Cancel</button>
                      </div>
                    </div>
                  )}

                  {/* SCREEN 3: LOGIN SCREEN */}
                  {currentScreen === "login" && (
                    <div className="flex-1 flex flex-col justify-between py-2 text-xs space-y-4">
                      <div>
                        <h3 className="font-extrabold text-white text-md">Login Workspace</h3>
                        <p className="text-[10.5px] text-slate-500">Provide company credentials.</p>
                      </div>

                      <div className="space-y-2.5">
                        <input
                          type="email"
                          placeholder="name@company.com"
                          className="w-full bg-slate-950 border border-slate-850 p-2 text-xs rounded text-white"
                        />
                        <input
                          type="password"
                          placeholder="Secret Password"
                          className="w-full bg-slate-950 border border-slate-850 p-2 text-xs rounded text-white"
                        />
                      </div>

                      <div className="space-y-2 pt-6">
                        <button onClick={() => {
                          const mockUser: UserProfile = {
                            id: `usr_login`,
                            name: "Danish Alfalah",
                            companyName: "Tameer Builders PK",
                            email: "devotiondrive786@gmail.com",
                            phoneNumber: "+92 322 8654411",
                            status: "Active",
                            role: "User",
                            membershipStatus: "Approved",
                            remainingDays: 28
                          };
                          setCurrentUser(mockUser);
                          setSubscriptionStatus("Approved");
                          setCurrentScreen("logged_in_app");
                        }} className="w-full bg-emerald-500 text-slate-950 font-bold py-2 rounded-lg text-xs">
                          Sign In
                        </button>
                        <button onClick={() => setCurrentScreen("welcome")} className="w-full bg-transparent text-slate-500 text-center">Cancel</button>
                      </div>
                    </div>
                  )}

                  {/* SCREEN 7: MEMBERSHIP SCREEN CHOOSE PLAN */}
                  {currentScreen === "subscription" && (
                    <div className="flex-1 flex flex-col justify-between py-2 text-xs space-y-3">
                      <div className="text-center font-sans space-y-1">
                        <Crown className="w-8 h-8 text-amber-500 mx-auto animate-bounce" />
                        <h3 className="font-extrabold text-white text-md">TameerOS™ AI Membership</h3>
                        <p className="text-[10px] text-slate-400">Choose your workspace enterprise tier:</p>
                      </div>

                      <div className="space-y-2">
                        {/* Plan selectors */}
                        <div 
                          onClick={() => setSelectedPlan("Premium")}
                          className={`p-2.5 rounded-lg border cursor-pointer transition-all ${selectedPlan === "Premium" ? "bg-slate-900 border-emerald-500" : "bg-slate-950 border-slate-850 hover:bg-slate-900"}`}
                        >
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-white text-[11px]">Premium Monthly</span>
                            <span className="text-emerald-400 font-extrabold text-[10px]">Rs. 100,000/mo</span>
                          </div>
                          <p className="text-[9px] text-slate-500 mt-0.5">Unlimited Projects, Inventory, CRM & AI CFO</p>
                        </div>

                        <div 
                          onClick={() => setSelectedPlan("Enterprise")}
                          className={`p-2.5 rounded-lg border cursor-pointer transition-all ${selectedPlan === "Enterprise" ? "bg-slate-900 border-amber-500" : "bg-slate-950 border-slate-850 hover:bg-slate-900"}`}
                        >
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-white text-[11px]">Enterprise Annual</span>
                            <span className="text-amber-400 font-extrabold text-[10px]">Rs. 1,000,000/yr</span>
                          </div>
                          <p className="text-[9px] text-slate-500 mt-0.5">White-label options, VIP priority support & more</p>
                        </div>
                      </div>

                      <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 text-[9.5px] text-slate-400 space-y-1">
                        <p>✅ Unlimited commercial shops, offices & plots registry</p>
                        <p>✅ Automations, Business reports & CRM</p>
                        <p>✅ Secure offline-first transaction system</p>
                      </div>

                      <div className="space-y-2">
                        <button onClick={() => { setCurrentScreen("payment_method"); }} className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-2.5 rounded-lg text-xs">
                          Proceed with {selectedPlan} Plan
                        </button>
                        <button onClick={() => { setCurrentScreen("welcome"); }} className="w-full bg-transparent text-slate-500 text-center">Logout</button>
                      </div>
                    </div>
                  )}

                  {/* SCREEN 8: PAYMENT METHOD SCREEN & TRANSFER GUIDES */}
                  {currentScreen === "payment_method" && (
                    <div className="flex-1 flex flex-col justify-between py-2 text-xs space-y-4">
                      <div>
                        <h3 className="font-extrabold text-white text-sm">Choose Payment Gateway</h3>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          Amount due: <strong className="text-white">Rs. {selectedPlan === "Premium" ? "100,000" : "1,000,000"}</strong> ({selectedPlan})
                        </p>
                      </div>

                      <div className="space-y-2.5">
                        <button onClick={() => { setSelectedPaymentMethod("JazzCash"); setCurrentScreen("payment_verification"); }} className="w-full bg-amber-500 text-slate-950 font-bold py-2 rounded text-xs">
                          Deposit via JazzCash Info
                        </button>
                        <button onClick={() => { setSelectedPaymentMethod("BankTransfer"); setCurrentScreen("payment_verification"); }} className="w-full bg-blue-600 text-white font-bold py-2 rounded text-xs">
                          Deposit via Bank Transfer Info
                        </button>
                      </div>

                      <button onClick={() => setCurrentScreen("subscription")} className="w-full bg-transparent text-slate-500 text-center">Back</button>
                    </div>
                  )}

                  {/* SCREEN 8B: TRANSFER VERIFIER DETAILS SCREEN */}
                  {currentScreen === "payment_verification" && (
                    <form onSubmit={handleVerificationSubmit} className="flex-1 flex flex-col justify-between py-1 text-xs space-y-2.5">
                      <div>
                        <h4 className="font-black text-white uppercase text-[10px]">Verification Proof upload</h4>
                        <p className="text-[9.5px] text-slate-400">Gateway: <strong className="text-emerald-400 uppercase">{selectedPaymentMethod}</strong></p>
                        <p className="text-[9.5px] text-slate-400">Amount due: <strong className="text-white">Rs. {selectedPlan === "Premium" ? "100,000" : "1,000,000"}</strong></p>
                      </div>

                      {/* Display the correct payment credentials dynamically */}
                      {selectedPaymentMethod === "JazzCash" ? (
                        <div className="bg-slate-950 border border-slate-850 p-2.5 rounded-lg text-[9px] text-slate-350 space-y-1">
                          <p className="text-center font-bold text-white uppercase tracking-wider text-[8px] text-amber-500">Fast JazzCash Mobile Wallet</p>
                          <p>Account Mobile Number:</p>
                          <p className="font-mono text-white text-center text-xs bg-slate-900 border border-slate-800 py-1 rounded">{JAZZCASH_MOBILE}</p>
                          <p className="text-[8px] text-center text-slate-500">Instant manual verification within 1 hour.</p>
                        </div>
                      ) : (
                        <div className="bg-slate-950 border border-slate-850 p-2 rounded-lg text-[9px] text-slate-350 space-y-1">
                          <p className="text-center font-bold text-white uppercase tracking-wider text-[8px] text-blue-400">Bank Alfalah Corporate Transfer</p>
                          <p className="flex justify-between"><span>Title:</span> <strong className="text-white">{ALFALAH_TITLE}</strong></p>
                          <p className="flex justify-between"><span>Account #:</span> <strong className="text-white font-mono">{ALFALAH_ACCOUNT}</strong></p>
                          <p className="text-[8px] flex justify-between"><span>IBAN:</span> <span className="text-white font-mono text-[7px] truncate">{ALFALAH_IBAN}</span></p>
                          <p className="flex justify-between text-[8px]"><span>Swift:</span> <strong className="text-white font-mono">{ALFALAH_SWIFT}</strong></p>
                        </div>
                      )}

                      <div className="space-y-1">
                        <input
                          type="text"
                          required
                          placeholder="Your Transaction ID/Reference Code"
                          value={transactionId}
                          onChange={(e) => setTransactionId(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-850 p-2 text-xs rounded text-white"
                        />
                      </div>

                      <div onClick={simulateScreenshotUpload} className="p-2 border border-dashed border-slate-800 rounded-lg text-center cursor-pointer bg-slate-950 hover:bg-slate-900">
                        <Upload className="w-4 h-4 mx-auto text-slate-500" />
                        <span className="text-[8px] text-slate-400 block mt-1">{uploadedScreenshot ? uploadedScreenshot : "Generate MOCK Screenshot"}</span>
                      </div>

                      <button type="submit" className="w-full bg-emerald-500 text-slate-950 font-black py-2 rounded-lg text-xs mt-1">
                        Upload Verification Proof
                      </button>
                    </form>
                  )}


                  {/* SCREEN 9 / APP ENTRY: COMPLETED LOGGED-IN SUITE */}
                  {currentScreen === "logged_in_app" && (
                    <div className="flex-1 flex flex-col justify-between py-1 space-y-4 text-xs">
                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 text-center space-y-1">
                        <CheckCircle2 className="w-6 h-6 text-emerald-400 mx-auto" />
                        <h4 className="font-bold text-white">Interactive App Root Active</h4>
                        <p className="text-[10px] text-slate-400">Your simulated mobile loop is finalized. Perfect!</p>
                      </div>

                      <button onClick={() => { setCurrentScreen("welcome"); }} className="w-full bg-slate-800 text-slate-300 py-2 rounded text-xs hover:text-white">
                        Restart Simulated Onboarding
                      </button>
                    </div>
                  )}

                </div>
              </div>
            </div>
          ) : (
            
            /* =========================================================================
                PRIMARY DESIGN BRANCH: (B) FULL RESPONSIVE DESKTOP CORPORATE CORE SUITE
                ========================================================================= */
            <div className="flex-grow flex flex-col lg:flex-row h-full">
              
              {/* SIDEBAR NAVIGATION PANEL */}
              <aside className="lg:w-64 bg-slate-950 border-r border-slate-850 shrink-0 flex flex-col justify-between font-sans">
                <div className="p-4 space-y-4">
                  <div className="space-y-1 px-2 pb-2">
                    <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block">Enterprise Workspace</span>
                    <h5 className="text-xs font-black text-slate-200 mt-0.5 capitalize">{currentUser?.companyName || "Tameer Developers PK"}</h5>
                  </div>

                  <nav className="space-y-1.5">
                    <button
                      onClick={() => setActiveTab("dashboard")}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                        activeTab === "dashboard" ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                      }`}
                    >
                      <LayoutDashboard className="w-4 h-4" /> Dashboard
                    </button>

                    <button
                      onClick={() => setActiveTab("projects")}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                        activeTab === "projects" ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                      }`}
                    >
                      <Briefcase className="w-4 h-4" /> Project Inventory
                    </button>

                    <button
                      onClick={() => setActiveTab("sales")}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                        activeTab === "sales" ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                      }`}
                    >
                      <DollarSign className="w-4 h-4" /> Property Sales
                    </button>

                    <button
                      onClick={() => setActiveTab("units")}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                        activeTab === "units" ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                      }`}
                    >
                      <Layers className="w-4 h-4" /> Unit Management
                    </button>

                    <button
                      onClick={() => setActiveTab("profit")}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                        activeTab === "profit" ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                      }`}
                    >
                      <Sliders className="w-4 h-4" /> Profit Allocator
                    </button>

                    <button
                      onClick={() => setActiveTab("reports")}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                        activeTab === "reports" ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                      }`}
                    >
                      <FileText className="w-4 h-4" /> Business Reports
                    </button>

                    <button
                      onClick={() => setActiveTab("tax")}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                        activeTab === "tax" ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                      }`}
                    >
                      <Shield className="w-4 h-4 text-emerald-400" /> FBR & PRA Tax Center
                    </button>

                    <button
                      onClick={() => setActiveTab("marketing")}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                        activeTab === "marketing" ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                      }`}
                    >
                      <Megaphone className="w-4 h-4" /> Marketing & Growth
                    </button>

                    <button
                      onClick={() => setActiveTab("aicfo")}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                        activeTab === "aicfo" ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                      }`}
                    >
                      <Sparkles className="w-4 h-4" /> AI CFO Advisor
                    </button>

                    <button
                      onClick={() => setActiveTab("crm")}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                        activeTab === "crm" ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                      }`}
                    >
                      <Users className="w-4 h-4" /> CRM & Leads
                    </button>

                    <button
                      onClick={() => setActiveTab("workforce")}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                        activeTab === "workforce" ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                      }`}
                    >
                      <Cpu className="w-4 h-4 text-emerald-400" /> 🤖 AI Agent Workforce
                    </button>

                    <button
                      onClick={() => setActiveTab("investors")}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                        activeTab === "investors" ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                      }`}
                    >
                      <Award className="w-4 h-4" /> Investor Management
                    </button>

                    <button
                      onClick={() => setActiveTab("admin")}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                        activeTab === "admin" ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10" : "text-slate-300 hover:bg-slate-905 hover:text-slate-100"
                      }`}
                    >
                      <Settings className="w-4 h-4 text-emerald-400" /> Admin Command Center
                    </button>
                  </nav>
                </div>

                {/* ASIDE FOOTER */}
                <div className="p-4 border-t border-slate-850 space-y-2 text-xs">
                  <div className="flex justify-between items-center text-slate-400">
                    <span className="text-[10px]">Session Status</span>
                    <span className="text-emerald-400 font-bold uppercase text-[9px]">Active</span>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-slate-305 font-bold py-2 rounded-xl border border-slate-800 text-center text-xs cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <LogOut className="w-3.5 h-3.5" /> Sign Out Session
                  </button>
                </div>
              </aside>

              {/* MAIN CONTENT VIEW CONTAINER */}
              <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 container mx-auto max-w-7xl">
                
                {/* DYNAMIC MEMBERSHIP GATE */}
                {subscriptionStatus !== "Approved" && (activeTab === "projects" || activeTab === "reports" || activeTab === "aicfo") ? (
                  <div className="bg-slate-950 border border-slate-800 p-8 rounded-[32px] text-center max-w-xl mx-auto my-12 space-y-6 animate-fade-in shadow-xl">
                    <Lock className="w-12 h-12 text-amber-500 mx-auto animate-bounce" />
                    <div className="space-y-2">
                      <h3 className="text-xl font-black text-white">Workspace Module Restricted</h3>
                      <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                        To continue managing active real estate projects, registering units, or accessing live analytical reports, activate your **TameerOS™ AI** enterprise license.
                      </p>
                    </div>

                    {/* Interactive Plan Selector Tabs */}
                    <div className="grid grid-cols-2 gap-3 max-w-md mx-auto p-1 bg-slate-900 rounded-2xl border border-slate-800">
                      <button
                        type="button"
                        onClick={() => setSelectedPlan("Premium")}
                        className={`py-2 text-[11px] font-black rounded-xl transition-all cursor-pointer ${selectedPlan === "Premium" ? "bg-emerald-500 text-slate-950 shadow" : "text-slate-400 hover:text-white"}`}
                      >
                        Premium Monthly (Rs. 100,000)
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedPlan("Enterprise")}
                        className={`py-2 text-[11px] font-black rounded-xl transition-all cursor-pointer ${selectedPlan === "Enterprise" ? "bg-amber-500 text-slate-950 shadow" : "text-slate-400 hover:text-white"}`}
                      >
                        Enterprise Annual (Rs. 1,000,000)
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-lg mx-auto">
                      {/* Gateway 1: JazzCash */}
                      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-2 relative">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-bold text-amber-500 tracking-wider">OPTION 1</span>
                          <span className="bg-amber-500/10 text-amber-500 text-[8px] font-extrabold px-1.5 py-0.5 rounded">JAZZCASH</span>
                        </div>
                        <p className="text-xs font-bold text-white">Transfer exactly Rs. {selectedPlan === "Premium" ? "100,000" : "1,000,000"} to:</p>
                        <div className="space-y-1 font-mono text-[11px] text-slate-300">
                          <p className="text-center font-bold text-emerald-400 text-sm bg-slate-950 py-1.5 rounded border border-slate-800">{JAZZCASH_MOBILE}</p>
                          <p className="text-[9px] text-slate-500 text-center font-sans">Simulate payment verification instantly.</p>
                        </div>
                      </div>

                      {/* Gateway 2: Bank Alfalah */}
                      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-2 relative">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-bold text-blue-400 tracking-wider">OPTION 2</span>
                          <span className="bg-blue-500/10 text-blue-400 text-[8px] font-extrabold px-1.5 py-0.5 rounded">BANK TRANSFER</span>
                        </div>
                        <p className="text-xs font-bold text-white">Bank Alfalah Transfer:</p>
                        <div className="space-y-1 text-[10px] text-slate-300">
                          <p className="flex justify-between"><span>Title:</span> <strong className="text-white">{ALFALAH_TITLE}</strong></p>
                          <p className="flex justify-between"><span>Account #:</span> <strong className="text-white font-mono">{ALFALAH_ACCOUNT}</strong></p>
                          <p className="flex justify-between"><span>IBAN:</span> <span className="text-white font-mono text-[9px] truncate max-w-[120px]">{ALFALAH_IBAN}</span></p>
                          <p className="flex justify-between"><span>Swift Code:</span> <strong className="text-white font-mono">{ALFALAH_SWIFT}</strong></p>
                        </div>
                      </div>
                    </div>

                    {subscriptionStatus === "Pending" ? (
                      <div className="bg-amber-500/10 border border-amber-500/20 text-amber-400 p-3 rounded-xl text-xs font-semibold max-w-md mx-auto">
                        🟡 Transaction proof is currently under review by back-office billing admins.
                      </div>
                    ) : (
                      <div className="space-y-3.5 pt-2 max-w-md mx-auto">
                        <div className="bg-slate-900 p-4 rounded-2xl border border-slate-850 space-y-3 font-sans">
                          <label className="text-[10px] uppercase font-bold text-slate-400 block tracking-widest text-center">Reference Validation Profile</label>
                          <input
                            type="text"
                            placeholder="Enter Transaction ID / Reference Serial after paying"
                            value={transactionId}
                            onChange={(e) => setTransactionId(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 px-3 py-2 text-xs text-center text-white rounded-lg focus:outline-none placeholder-slate-600 focus:border-emerald-500"
                          />
                          <button
                            onClick={handleVerificationSubmit}
                            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold py-2 px-4 rounded-xl w-full cursor-pointer transition-colors"
                          >
                            Submit Deposit Receipt Proof
                          </button>
                        </div>
                        
                        <button
                          onClick={handleBypassOnboarding}
                          className="text-xs text-slate-500 hover:text-white block mx-auto underline mt-2 transition-colors"
                        >
                          Bypass and Simulate Instant Approval (Admin PRO)
                        </button>
                      </div>
                    )}
                  </div>
                ) : (

                  <>
                    
                    {/* TAB SECTION 1: DASHBOARD OVERVIEW */}
                    {activeTab === "dashboard" && (
                      <Dashboard
                        financials={financials}
                        revenueHeads={revenueHeads}
                        projects={projectsList}
                        units={unitsList}
                        sales={salesList}
                        leads={leadsList}
                        onTriggerQuickSale={handleTriggerQuickSale}
                      />
                    )}

                    {/* TAB SECTION 2: PROJECT REGISTRY */}
                    {activeTab === "projects" && (
                      <ProjectInventory
                        projects={projectsList}
                        onCreateProject={handleCreateProject}
                      />
                    )}
                     
                    {/* TAB SECTION 3: PROPERTY SALES WORKFLOW */}
                    {activeTab === "sales" && (
                      <PropertySales
                        sales={salesList}
                        units={unitsList}
                        projects={projectsList}
                        onTriggerSale={handleAddNewSale}
                      />
                    )}
 
                    {/* TAB SECTION 4: UNIT MANAGEMENT REGISTRY */}
                    {activeTab === "units" && (
                      <UnitManagement
                        units={unitsList}
                        projects={projectsList}
                        onAddUnit={handleAddUnit}
                        onUpdateUnitStatus={handleUpdateUnitStatus}
                      />
                    )}
 
                    {/* TAB SECTION 5: REVENUE SPLITTER & PROFIT ALLOCATOR */}
                    {activeTab === "profit" && (
                      <ProfitAllocator
                        revenueHeads={revenueHeads}
                        onUpdateHeads={setRevenueHeads}
                      />
                    )}
 
                    {/* TAB SECTION 3: CONSTRUCTION COST ESTIMATOR */}
                    {/* TAB SECTION 6: BI & ANALYTICAL REPORTS */}
                    {activeTab === "reports" && (
                      <BusinessReports
                        projects={projectsList}
                        units={unitsList}
                        sales={salesList}
                        investors={investorsList}
                        revenueHeads={revenueHeads}
                        campaigns={campaigns}
                      />
                    )}

                    {activeTab === "tax" && (
                      <TaxCenter
                        projects={projectsList}
                        sales={salesList}
                        onAddActivityLog={handleAddNewActivityLog}
                        currentUserEmail={currentUser?.email || "admin@tameeros.ai"}
                      />
                    )}
 
                    {/* TAB SECTION 7: MARKETING INSIGHTS & LEADS ORIGINATION */}
                    {activeTab === "marketing" && (
                      <MarketingGrowth
                        campaigns={campaigns}
                        leads={leadsList}
                        onAddCampaign={handleAddCampaign}
                      />
                    )}
 
                    {/* TAB SECTION 8: AI CFO STRATEGIC ADVISORY */}
                    {activeTab === "aicfo" && (
                      <AICFOAdvisor
                        projects={projectsList}
                        units={unitsList}
                        sales={salesList}
                        revenueHeads={revenueHeads}
                      />
                    )}
 
                    {/* TAB SECTION 9: CUSTOMER RELATIONSHIP MANAGEMENT */}
                    {activeTab === "crm" && (
                      <CRMLeads
                        leads={leadsList}
                        onAddLead={handleAddLead}
                        onUpdateLeadStatus={handleUpdateLeadStatus}
                      />
                    )}

                    {/* TAB SECTION 12: AI AGENT WORKFORCE PLATFORM */}
                    {activeTab === "workforce" && (
                      <AIWorkforce />
                    )}
 
                    {/* TAB SECTION 10: PORTFOLIO INVESTOR MANAGEMENT */}
                    {activeTab === "investors" && (
                      <InvestorManagement
                        investors={investorsList}
                        onAddInvestor={handleAddInvestor}
                        onAddPayout={handleAddPayout}
                      />
                    )}
 
                    {/* TAB SECTION 11: SAAS ADMIN CONTROL CENTER */}
                    {activeTab === "admin" && (
                      <AdminPanel
                        users={users}
                        onUpdateUsers={setUsers}
                        materialRates={materialRates}
                        onUpdateMaterialRates={setMaterialRates}
                        laborRates={laborRates}
                        onUpdateLaborRates={setLaborRates}
                        activityLogs={activityLogs}
                        onAddActivityLog={handleAddNewActivityLog}
                        faqs={faqs}
                        onUpdateFAQs={setFaqs}
                        blogs={blogs}
                        onUpdateBlogs={setBlogs}
                        projects={projectsList}
                        revenueHeads={revenueHeads}
                        onUpdateRevenueHeads={setRevenueHeads}
                        branding={branding}
                        onUpdateBranding={setBranding}
                      />
                    )}

                  </>
                )}
                
              </main>
            </div>
          )}
          
        </div>
      )}

      {/* FOOTER BAR */}
      <footer className="bg-slate-950 border-t border-slate-850/80 py-4 px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] text-slate-500 font-mono mt-auto shrink-0">
        <div className="flex items-center gap-1.5">
          <Logo 
            size={16} 
            color1={branding.logoColor1}
            color2={branding.logoColor2}
            color3={branding.logoColor3}
            color4={branding.logoColor4}
            color5={branding.logoColor5}
            color6={branding.logoColor6}
          />
          <span>{branding.companyName} Pro • Secure Workspace</span>
        </div>
        <span>Pakistan&apos;s Smart Construction Intelligence Platform © 2026. Certified ISO-PROFIT Compliance.</span>
      </footer>
    </div>
  );
}
