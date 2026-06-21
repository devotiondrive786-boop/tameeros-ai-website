import React, { useState } from "react";
import {
  initialFinancials,
  initialAllocations,
  initialExpenses,
  initialEmployees,
  initialCampaigns,
  initialReminders,
  initialGoals,
  initialProperties,
  initialProjects,
  initialMaterialRates,
  initialLaborRates,
  initialUsers,
  initialActivityLogs,
  initialBlogPosts,
  initialFAQs
} from "./initialData";
import { 
  Financials, 
  AccountAllocation, 
  Expense, 
  Employee, 
  Campaign, 
  Reminder, 
  Goal, 
  Property, 
  Project,
  MaterialRate,
  LaborRate,
  UserProfile,
  ActivityLog,
  BlogPost,
  FAQItem,
  RevenueHead,
  BrandingConfig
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
  Bell
} from "lucide-react";

// Import custom subcomponents
import Dashboard from "./components/Dashboard";
import AccountManagement from "./components/AccountManagement";
import ExpenseApproval from "./components/ExpenseApproval";
import LeakDetection from "./components/LeakDetection";
import GoalsTargets from "./components/GoalsTargets";
import AICFOAssistant from "./components/AICFOAssistant";
import ConstructionCostIntelligence from "./components/ConstructionCostIntelligence";
import AdminPanel from "./components/AdminPanel";
import AuthSystem from "./components/AuthSystem";
import ReportsModule from "./components/ReportsModule";
import Logo from "./components/Logo";
import MarketingFundModule from "./components/MarketingFundModule";

export default function App() {
  // --- Global States ---
  const [financials, setFinancials] = useState<Financials>({ ...initialFinancials });
  const [allocations, setAllocations] = useState<AccountAllocation>({ ...initialAllocations });
  const [expenses, setExpenses] = useState<Expense[]>([...initialExpenses]);
  const [employees, setEmployees] = useState<Employee[]>([...initialEmployees]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([...initialCampaigns]);
  const [reminders, setReminders] = useState<Reminder[]>([...initialReminders]);
  const [goals, setGoals] = useState<Goal>({ ...initialGoals });
  const [properties, setProperties] = useState<Property[]>([...initialProperties]);

  // Dynamic system-wide revenue heads
  const [revenueHeads, setRevenueHeads] = useState<RevenueHead[]>([
    { id: "tax", name: "Tax & FBR Levies", percentage: 15, balance: 1500000, enabled: true, order: 1, purpose: "PRA, SRB and withholding levies provision." },
    { id: "marketing", name: "Marketing & Growth Fund", percentage: 10, balance: 1000000, enabled: true, order: 2, purpose: "Lead generation, digital campaigns, SEO and social growth campaigns." },
    { id: "agents", name: "Agents & Commissions", percentage: 10, balance: 1000000, enabled: true, order: 3, purpose: "Broker fee rewards, sales team overrides and commission payouts." },
    { id: "profit", name: "Equity Profit Lock", percentage: 10, balance: 1000000, enabled: true, order: 4, purpose: "Day-one locked investor margins and corporate equity profit reserve." },
    { id: "labor", name: "Wages & Site Labor", percentage: 20, balance: 2000000, enabled: true, order: 5, purpose: "Site daily labormen rewards, masonry wages and supervisor allowances." },
    { id: "materials", name: "Materials & Land Recovery", percentage: 35, balance: 3500000, enabled: true, order: 6, purpose: "Bricks, steel load orders, concrete bags and land purchase recovery." }
  ]);
  
  // Custom Material, Labor, Logging, and User Directory states
  const [materialRates, setMaterialRates] = useState<MaterialRate[]>([...initialMaterialRates]);
  const [laborRates, setLaborRates] = useState<LaborRate[]>([...initialLaborRates]);
  const [users, setUsers] = useState<UserProfile[]>([...initialUsers]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([...initialActivityLogs]);
  const [blogs, setBlogs] = useState<BlogPost[]>([...initialBlogPosts]);
  const [faqs, setFaqs] = useState<FAQItem[]>([...initialFAQs]);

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

  // Project Management states
  const [projectsList, setProjectsList] = useState<Project[]>([...initialProjects]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(initialProjects[0]);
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
  const [projType, setProjType] = useState<Project["type"]>("Residential");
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
  const [activeTab, setActiveTab] = useState<"dashboard" | "projects" | "cost" | "accounts" | "reports" | "aicfo" | "admin">(
    "dashboard"
  );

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

  const handleUpdateAllocations = (allocationsData: AccountAllocation) => {
    setAllocations(allocationsData);
    handleAddNewActivityLog("Updated Profit First accounts allocation percentages.");
  };

  const handleOptimizeEmployee = (empId: string) => {
    setEmployees(prev => prev.map(e => e.id === empId ? { ...e, isOptimized: true, salary: Math.round(e.salary * 0.85) } : e));
    handleAddNewActivityLog(`Optimized salary and roles for structural team supervisor with ID: ${empId}`);
  };

  const handleToggleReminder = (remId: string) => {
    setReminders(prev => prev.map(r => r.id === remId ? { ...r, completed: !r.completed } : r));
    handleAddNewActivityLog(`Completed compliance checklist task: ${remId}`);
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

  // Project managers actions
  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projName || !projClient || !projSellingPrice || !projEstimatedCost) {
      alert("All fields are required to submit.");
      return;
    }

    const price = parseFloat(projSellingPrice) || 0;
    const estCost = parseFloat(projEstimatedCost) || 0;
    const margin = parseFloat(((price - estCost) / price * 100).toFixed(1)) || 0;

    const projectData: Project = {
      id: editingProjectId || `proj_${Date.now()}`,
      name: projName,
      clientName: projClient,
      location: projLocation || "Lahore, Pakistan",
      type: projType,
      sellingPrice: price,
      estimatedCost: estCost,
      profitMargin: margin,
      startDate: projStartDate,
      completionDate: projCompletionDate,
      status: "Active",
      currentExpenses: 0,
      actualProfit: 0,
      cashFlow: price
    };

    if (editingProjectId) {
      setProjectsList(prev => prev.map(p => p.id === editingProjectId ? { ...p, ...projectData } : p));
      setSelectedProject(projectData);
      setEditingProjectId(null);
      handleAddNewActivityLog(`Modified project details for: ${projName}`);
    } else {
      setProjectsList(prev => [projectData, ...prev]);
      setSelectedProject(projectData);
      handleAddNewActivityLog(`Created project: ${projName} with ${projCoveredArea} sqft covered area.`);
      
      // Send notification
      const newNotif = {
        id: `not_${Date.now()}`,
        title: "Project Registered",
        desc: `"${projName}" registered in Pakistan structural registry.`,
        time: "Just now",
        active: true
      };
      setNotifications(prev => [newNotif, ...prev]);
    }

    // Reset
    setProjName("");
    setProjClient("");
    setProjLocation("");
    setProjType("Residential");
    setProjCoveredArea(3000);
    setProjFloors(2);
    setProjSellingPrice("");
    setProjEstimatedCost("");
    setIsCreatingProject(false);
  };

  const handleEditProjectClick = (p: Project) => {
    setEditingProjectId(p.id);
    setProjName(p.name);
    setProjClient(p.clientName);
    setProjLocation(p.location);
    setProjType(p.type);
    setProjSellingPrice(p.sellingPrice.toString());
    setProjEstimatedCost(p.estimatedCost.toString());
    setProjStartDate(p.startDate);
    setProjCompletionDate(p.completionDate);
    setIsCreatingProject(true);
  };

  const handleDeleteProject = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete "${name}"?`)) {
      setProjectsList(prev => prev.filter(p => p.id !== id));
      if (selectedProject?.id === id) {
        setSelectedProject(null);
      }
      handleAddNewActivityLog(`Deleted project ledger file: ${name}`);
    }
  };

  const handleDuplicateProject = (p: Project) => {
    const duplicated: Project = {
      ...p,
      id: `proj_${Date.now()}`,
      name: `${p.name} (Copy)`,
      startDate: new Date().toISOString().split('T')[0]
    };
    setProjectsList(prev => [duplicated, ...prev]);
    handleAddNewActivityLog(`Duplicated Project structure: ${p.name}`);
  };

  const handleArchiveProject = (id: string, name: string) => {
    setProjectsList(prev => prev.map(p => {
      if (p.id === id) {
        const nextStatus = p.status === "On Hold" ? "Active" : "On Hold";
        handleAddNewActivityLog(`Toggled archive state on: ${name}`);
        return { ...p, status: nextStatus };
      }
      return p;
    }));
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

  // Helper to add mock expense from calculation page
  const handleAddProjectCostExpense = (amount: number, desc: string) => {
    const newExp: Expense = {
      id: `exp_${Date.now()}`,
      title: desc,
      amount: amount,
      category: "Essential",
      account: "Operations Account",
      date: new Date().toISOString().split('T')[0],
      status: "Approved",
      vendor: "Estimated Construction Budget Allocation"
    };
    setExpenses(prev => [newExp, ...prev]);

    // Debit cashAvailable slightly to show transaction flow
    setFinancials(prev => ({
      ...prev,
      cashAvailable: Math.max(0, prev.cashAvailable - amount)
    }));

    handleAddNewActivityLog(`Linked construction calculator estimate (Rs. ${amount.toLocaleString()}) to active ledger.`);
  };

  // Filters projects
  const filteredProjects = projectsList.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(projectSearch.toLowerCase()) || 
                          p.clientName.toLowerCase().includes(projectSearch.toLowerCase()) ||
                          p.location.toLowerCase().includes(projectSearch.toLowerCase());
    const matchesFilter = projectTypeFilter === "All" || p.type === projectTypeFilter;
    const matchesArchivedState = projectArchiveStatus === "active" ? p.status !== "On Hold" : p.status === "On Hold";

    return matchesSearch && matchesFilter && matchesArchivedState;
  });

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
                    <div className="flex-1 flex flex-col justify-between py-2 text-xs space-y-4">
                      <div className="text-center font-sans space-y-1">
                        <Crown className="w-8 h-8 text-amber-500 mx-auto animate-bounce" />
                        <h3 className="font-extrabold text-white text-md">TameerOS Premium Membership</h3>
                        <p className="text-[10px] text-emerald-400 font-bold">Rs. 10,000 / month flat rate</p>
                      </div>

                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 text-[10px] text-slate-400 space-y-1">
                        <p>✅ Unlimited Projects ledger storage</p>
                        <p>✅ Custom BOQs quantity outputs</p>
                        <p>✅ 30-day corporate verification cycle</p>
                        <p>✅ 24/7 AI CFO advisory chat logs</p>
                      </div>

                      <div className="space-y-2">
                        <button onClick={() => { setCurrentScreen("payment_method"); }} className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-2.5 rounded-lg text-xs">
                          Proceed to Payment Screen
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
                        <p className="text-[10px] text-slate-400 mt-0.5">Deposit exactly Rs. 10,000.</p>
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
                    <form onSubmit={handleVerificationSubmit} className="flex-1 flex flex-col justify-between py-1 text-xs space-y-3">
                      <div>
                        <h4 className="font-black text-white uppercase text-[10px]">Verification Proof upload</h4>
                        <p className="text-[9.5px] text-slate-500">Gateway: <strong className="text-emerald-400 uppercase">{selectedPaymentMethod}</strong></p>
                      </div>

                      <div className="space-y-1">
                        <input
                          type="text"
                          required
                          placeholder="Your Transaction ID (JC8654411_PK)"
                          value={transactionId}
                          onChange={(e) => setTransactionId(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-850 p-2 text-xs rounded text-white"
                        />
                      </div>

                      <div onClick={simulateScreenshotUpload} className="p-3 border border-dashed border-slate-800 rounded-lg text-center cursor-pointer bg-slate-950 hover:bg-slate-900">
                        <Upload className="w-4 h-4 mx-auto text-slate-500" />
                        <span className="text-[8px] text-slate-400 block mt-1">{uploadedScreenshot ? uploadedScreenshot : "Generate MOCK Screenshot"}</span>
                      </div>

                      <button type="submit" className="w-full bg-emerald-500 text-slate-950 font-black py-2 rounded-lg text-xs mt-2">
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
                      <LayoutDashboard className="w-4 h-4" /> Multi-Unit Portfolio
                    </button>

                    <button
                      onClick={() => setActiveTab("projects")}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                        activeTab === "projects" ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                      }`}
                    >
                      <Briefcase className="w-4 h-4" /> Real-time Projects
                    </button>

                    <button
                      onClick={() => setActiveTab("cost")}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                        activeTab === "cost" ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                      }`}
                    >
                      <Layers className="w-4 h-4" /> Cost & BOQ Engine
                    </button>

                    <button
                      onClick={() => setActiveTab("accounts")}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                        activeTab === "accounts" ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                      }`}
                    >
                      <Wallet className="w-4 h-4" /> Profit Allocator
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
                      onClick={() => setActiveTab("aicfo")}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                        activeTab === "aicfo" ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                      }`}
                    >
                      <MessageSquare className="w-4 h-4" /> AI CFO Advisor
                    </button>

                    <button
                      onClick={() => setActiveTab("marketing")}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                        activeTab === "marketing" ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                      }`}
                    >
                      <Megaphone className="w-4 h-4 text-sky-450" /> Marketing & Growth
                    </button>

                    <button
                      onClick={() => setActiveTab("admin")}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                        activeTab === "admin" ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10" : "text-slate-300 hover:bg-slate-905 hover:text-slate-100"
                      }`}
                    >
                      <Settings className="w-4 h-4 text-emerald-400" /> Admin Command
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
                  <div className="bg-slate-950 border border-slate-800 p-8 rounded-[32px] text-center max-w-md mx-auto my-12 space-y-5 animate-fade-in shadow-xl">
                    <Lock className="w-12 h-12 text-amber-500 mx-auto animate-bounce" />
                    <div className="space-y-2">
                      <h3 className="text-lg font-black text-white">Full-Suite Module Restricted</h3>
                      <p className="text-xs text-slate-450 leading-relaxed">
                        To continue managing active construction projects, downloading financial P&L spreadsheets, or consulting the live AI CFO, subscribe to Premium Workspace.
                      </p>
                    </div>

                    <div className="bg-slate-900 p-4 rounded-2xl space-y-1.5 text-xs text-left border border-slate-800 font-sans">
                      <p>✨ Flat Rate: <strong>Rs. 10,000 / month</strong></p>
                      <p>🚀 Unlock unlimited calculation exports & BOQs</p>
                      <p>🏦 Verification channel: JazzCash (+92 322 8654411)</p>
                    </div>

                    {subscriptionStatus === "Pending" ? (
                      <div className="bg-amber-500/10 border border-amber-500/20 text-amber-400 p-3 rounded-xl text-xs font-semibold">
                        🟡 Receipt proof is currently under review by back-office!
                      </div>
                    ) : (
                      <div className="space-y-3.5 pt-2">
                        <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 space-y-3 font-sans">
                          <label className="text-[10px] uppercase font-bold text-slate-400 block tracking-widest text-center">Fast JazzCash Direct Deposit</label>
                          <p className="text-xs text-center text-white">Transfer exactly Rs. 10,000 to JazzCash mobile: <strong className="text-emerald-400 text-sm block mt-0.5">+92 322 8654411</strong></p>
                          
                          <input
                            type="text"
                            placeholder="Enter Transaction ID after paying"
                            value={transactionId}
                            onChange={(e) => setTransactionId(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 px-3 py-2 text-xs text-white rounded-lg focus:outline-none"
                          />
                          <button
                            onClick={handleVerificationSubmit}
                            className="bg-emerald-500 hover:bg-emerald-450 text-slate-950 text-xs font-bold py-2 px-4 rounded-xl w-full cursor-pointer mt-1"
                          >
                            Submit Proof of Payment
                          </button>
                        </div>
                        
                        <button
                          onClick={handleBypassOnboarding}
                          className="text-xs text-slate-500 hover:text-white block mx-auto underline mt-2"
                        >
                          Bypass and Simulate Instant Approval (PRO)
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    
                    {/* TAB SECTION 1: DETAILED MULTI-UNIT PORTFOLIO */}
                    {activeTab === "dashboard" && (
                      <div className="space-y-6">
                        
                        {/* FIRST BENTO ROW: BUSINESS HIGHLIGHTS */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                          <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 flex items-center justify-between">
                            <div>
                              <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider font-mono">TOTAL ACTIVE PROJECTS</span>
                              <h4 className="text-2xl font-black text-white font-mono mt-1">{projectsList.filter(p => p.status === "Active").length}</h4>
                            </div>
                            <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-2xl flex items-center justify-center">
                              <Building className="w-5 h-5" />
                            </div>
                          </div>

                          <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 flex items-center justify-between">
                            <div>
                              <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">TOTAL INFLOW REVENUES</span>
                              <h4 className="text-2xl font-black text-emerald-400 font-mono mt-1">Rs. {financials.revenueThisMonth.toLocaleString()}</h4>
                            </div>
                            <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-2xl flex items-center justify-center">
                              <DollarSign className="w-5 h-5" />
                            </div>
                          </div>

                          <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 flex items-center justify-between">
                            <div>
                              <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider font-mono">LOCKED NET MARGIN</span>
                              <h4 className="text-2xl font-black text-white font-mono mt-1">Rs. {financials.profitThisMonth.toLocaleString()}</h4>
                            </div>
                            <div className="w-10 h-10 bg-indigo-500/10 text-indigo-400 rounded-2xl flex items-center justify-center">
                              <TrendingUp className="w-5 h-5" />
                            </div>
                          </div>

                          <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 flex items-center justify-between">
                            <div>
                              <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">DISCIPLINE SCORE</span>
                              <h4 className="text-2xl font-black text-white font-mono mt-1">{financials.disciplineScore}%</h4>
                            </div>
                            <div className="w-10 h-10 bg-purple-500/10 text-purple-400 rounded-2xl flex items-center justify-center">
                              <Award className="w-5 h-5" />
                            </div>
                          </div>
                        </div>

                        {/* RENDER EMBEDDED DASHBOARD WORKSPACE */}
                        <div className="bg-slate-950 p-1 rounded-[32px] border border-slate-800/80 shadow-xl">
                          <Dashboard
                            financials={financials}
                            allocations={allocations}
                            onReceiveRevenue={handleReceiveRevenue}
                            onUpdateAllocations={handleUpdateAllocations}
                            properties={properties}
                            onUpdateProperties={setProperties}
                            revenueHeads={revenueHeads}
                            onTriggerPropertySale={handleTriggerPropertySale}
                          />
                        </div>
                      </div>
                    )}

                    {/* TAB SECTION 2: COMPREHENSIVE PROJECT MANAGEMENT */}
                    {activeTab === "projects" && (
                      <div className="space-y-6">
                        
                        {/* HEADING SECTION */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-950 p-6 rounded-3xl border border-slate-800">
                          <div>
                            <span className="text-emerald-500 text-[10px] uppercase font-bold tracking-widest flex items-center gap-1 font-mono">
                              <Briefcase className="w-3.5 h-3.5" /> MODULE 4: REAL-TIME PROJECTS LEDGER
                            </span>
                            <h2 className="text-2xl font-black text-white mt-1">Projects & Layouts Registry</h2>
                            <p className="text-xs text-slate-400 mt-0.5">Initialize, edit details, duplicate properties structures, and track profit margin percentages.</p>
                          </div>

                          <button
                            onClick={() => {
                              setEditingProjectId(null);
                              // Reset form
                              setProjName("");
                              setProjClient("");
                              setProjLocation("");
                              setIsCreatingProject(!isCreatingProject);
                            }}
                            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black py-2.5 px-4 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-lg shadow-emerald-500/10 transition-all"
                          >
                            {isCreatingProject ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                            {isCreatingProject ? "Cancel Form" : "Create New Project"}
                          </button>
                        </div>

                        {/* CONDITIONAL ADD/EDIT PROJECTS FORM */}
                        {isCreatingProject && (
                          <form onSubmit={handleSaveProject} className="bg-slate-950 p-6 border border-slate-800 rounded-3xl space-y-4 animate-slide-up text-xs text-slate-300">
                            <h3 className="text-sm font-black text-center text-white border-b border-slate-850 pb-2">
                              {editingProjectId ? "Modify Active Project Parameters" : "Register New Construction Venture"}
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div className="space-y-1">
                                <label className="font-bold text-slate-400 block">Project Name (Required)</label>
                                <input
                                  type="text"
                                  required
                                  value={projName}
                                  onChange={(e) => setProjName(e.target.value)}
                                  placeholder="e.g. Centaurus Sector B"
                                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-600 focus:outline-none"
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="font-bold text-slate-400 block">Client name (Required)</label>
                                <input
                                  type="text"
                                  required
                                  value={projClient}
                                  onChange={(e) => setProjClient(e.target.value)}
                                  placeholder="e.g. Al-Bari Developers"
                                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-600 focus:outline-none"
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="font-bold text-slate-400 block">Geographic Location (PKR Region)</label>
                                <input
                                  type="text"
                                  value={projLocation}
                                  onChange={(e) => setProjLocation(e.target.value)}
                                  placeholder="e.g. کشمیر پوائنٹ، مری"
                                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-600"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                              <div className="space-y-1">
                                <label className="font-bold text-slate-400 block">Project Category Type</label>
                                <select
                                  value={projType}
                                  onChange={(e) => setProjType(e.target.value as any)}
                                  className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2 text-white"
                                >
                                  <option value="Residential">Residential Villa/House</option>
                                  <option value="Commercial">Commercial Commercial Building</option>
                                  <option value="Industrial">Industrial Factory/Warehouse</option>
                                  <option value="Interior Design">Interior Design Design Mock</option>
                                  <option value="Architecture">Architecture Architectural CAD</option>
                                  <option value="Construction">Construction Masonry Contract</option>
                                </select>
                              </div>

                              <div className="space-y-1">
                                <label className="font-bold text-slate-400 block">Covered Area (Sq.Ft)</label>
                                <input
                                  type="number"
                                  value={projCoveredArea}
                                  onChange={(e) => setProjCoveredArea(Math.max(1, Number(e.target.value)))}
                                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono"
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="font-bold text-slate-400 block">Number of Floors</label>
                                <input
                                  type="number"
                                  value={projFloors}
                                  onChange={(e) => setProjFloors(Math.max(1, Number(e.target.value)))}
                                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono"
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="font-bold text-slate-400 block">Expected Selling Price (PKR)</label>
                                <input
                                  type="number"
                                  required
                                  value={projSellingPrice}
                                  onChange={(e) => setProjSellingPrice(e.target.value)}
                                  placeholder="45000000"
                                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div className="space-y-1">
                                <label className="font-bold text-slate-400 block">Estimated Cost Budget (PKR)</label>
                                <input
                                  type="number"
                                  required
                                  value={projEstimatedCost}
                                  onChange={(e) => setProjEstimatedCost(e.target.value)}
                                  placeholder="32000000"
                                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono"
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="font-bold text-slate-400 block font-sans">Project Start Date</label>
                                <input
                                  type="date"
                                  value={projStartDate}
                                  onChange={(e) => setProjStartDate(e.target.value)}
                                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono"
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="font-bold text-slate-400 block font-sans">Project Expected Completion Date</label>
                                <input
                                  type="date"
                                  value={projCompletionDate}
                                  onChange={(e) => setProjCompletionDate(e.target.value)}
                                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono"
                                />
                              </div>
                            </div>

                            <button
                              type="submit"
                              className="w-full bg-emerald-500 hover:bg-emerald-450 text-slate-950 font-black py-3 rounded-xl block cursor-pointer"
                            >
                              Sync Project to Ledgers File
                            </button>
                          </form>
                        )}

                        {/* LIST FILTERS & ACTIONS FOR PROJECTS */}
                        <div className="flex flex-col md:flex-row gap-3 items-center">
                          <div className="flex-1 flex gap-2 w-full">
                            <input
                              type="text"
                              placeholder="Search registered venture name, clients..."
                              value={projectSearch}
                              onChange={(e) => setProjectSearch(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                            />
                          </div>

                          <div className="flex gap-2 shrink-0 w-full md:w-auto">
                            <select
                              value={projectTypeFilter}
                              onChange={(e) => setProjectTypeFilter(e.target.value)}
                              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                            >
                              <option value="All">All Categories</option>
                              <option value="Residential">Residential</option>
                              <option value="Commercial">Commercial</option>
                              <option value="Industrial">Industrial</option>
                              <option value="Architecture">Architecture</option>
                            </select>

                            <button
                              onClick={() => setProjectArchiveStatus(projectArchiveStatus === "active" ? "archived" : "active")}
                              className="bg-slate-950 hover:bg-slate-900 border border-slate-800 text-xs px-3 py-2 rounded-xl text-slate-300 flex items-center gap-1.5"
                            >
                              <Archive className="w-4 h-4" />
                              {projectArchiveStatus === "active" ? "View Archive" : "View Active"}
                            </button>
                          </div>
                        </div>

                        {/* PROJECTS GRID CARD DISPLAY */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {filteredProjects.map((p) => (
                            <div key={p.id} className="bg-slate-950 rounded-3xl p-6 border border-slate-800/80 hover:border-slate-700 transition-all flex flex-col justify-between space-y-4">
                              <div className="space-y-2">
                                <div className="flex justify-between items-start">
                                  <span className="px-2.5 py-0.5 rounded-full text-[9px] font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 tracking-wider">
                                    {p.type}
                                  </span>
                                  <span className={`text-[10px] font-bold ${
                                    p.status === "Completed" ? "text-blue-400" : p.status === "On Hold" ? "text-slate-505" : "text-emerald-400 animate-pulse"
                                  }`}>
                                    ● {p.status}
                                  </span>
                                </div>
                                
                                <h4 className="font-extrabold text-white text-md tracking-tight leading-snug">{p.name}</h4>
                                <p className="text-xs text-slate-400">Client: <strong className="text-slate-200">{p.clientName}</strong></p>
                                <span className="text-[10px] text-slate-500 flex items-center gap-1">
                                  <MapPin className="w-3.5 h-3.5" /> {p.location}
                                </span>
                              </div>

                              <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-850 space-y-2 font-sans">
                                <div className="flex justify-between text-[11px]">
                                  <span className="text-slate-400">Total Valuation Budget</span>
                                  <span className="font-bold text-white font-mono">Rs. {p.sellingPrice.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-[11px]">
                                  <span className="text-slate-405">Expected Structural Margin</span>
                                  <span className="font-bold text-emerald-400 font-mono">{p.profitMargin}% MTD</span>
                                </div>
                                <div className="border-t border-slate-800 pt-1.5 mt-1.5 flex justify-between text-[10px] text-slate-500">
                                  <span>Start: {p.startDate}</span>
                                  <span>End: {p.completionDate}</span>
                                </div>
                              </div>

                              {/* ACTIONS ON CARDS */}
                              <div className="flex gap-1 pt-1 justify-end border-t border-slate-850 mt-2">
                                <button
                                  onClick={() => handleDuplicateProject(p)}
                                  className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors"
                                  title="Duplicate Scheme"
                                >
                                  <Copy className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleArchiveProject(p.id, p.name)}
                                  className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors"
                                  title={p.status === "On Hold" ? "Activate Unit" : "Archive Unit"}
                                >
                                  <Archive className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleEditProjectClick(p)}
                                  className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors"
                                  title="Edit Ledger params"
                                >
                                  <Settings className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteProject(p.id, p.name)}
                                  className="p-1.5 hover:bg-slate-800 rounded text-red-450 hover:text-red-400"
                                  title="Delete Permanent ledger"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}

                          {filteredProjects.length === 0 && (
                            <div className="col-span-3 text-center p-12 bg-slate-950 rounded-[32px] border border-slate-800 text-slate-500 italic text-xs">
                              No matching projects cataloged in active directories. Register one now!
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* TAB SECTION 3: CONSTRUCTION COST ESTIMATOR */}
                    {activeTab === "cost" && (
                      <ConstructionCostIntelligence 
                        materialRates={materialRates}
                        laborRates={laborRates}
                        activeProject={selectedProject}
                        onAddProjectCostExpense={handleAddProjectCostExpense}
                      />
                    )}

                    {/* TAB SECTION 4: REAL-TIME ACCOUNTS ALLOCATOR */}
                    {activeTab === "accounts" && (
                      <div className="space-y-6">
                        <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800">
                          <span className="text-emerald-500 text-[10px] uppercase font-bold tracking-widest block font-mono">MODULE 5: REAL-TIME ACCOUNTS</span>
                          <h2 className="text-2xl font-black text-white mt-0.5">Automated Profit Allocator</h2>
                          <p className="text-xs text-slate-400 mt-0.5">Simulate recurring inflows allocation percentages securely relative to corporate targets.</p>
                        </div>

                        <div className="bg-slate-950 p-1 rounded-[32px] border border-slate-800/80 shadow-xl">
                          <AccountManagement
                            financials={financials}
                            allocations={allocations}
                            employees={employees}
                            campaigns={campaigns}
                            reminders={reminders}
                            onUpdateAllocations={handleUpdateAllocations}
                            onOptimizeEmployee={handleOptimizeEmployee}
                            onToggleReminder={handleToggleReminder}
                          />
                        </div>
                      </div>
                    )}

                    {/* TAB SECTION 5: MODULAR BUSINESS REPORTS */}
                    {activeTab === "reports" && (
                      <ReportsModule
                        financials={financials}
                        employees={employees}
                        campaigns={campaigns}
                        expenses={expenses}
                        projects={projectsList}
                        materialRates={materialRates}
                        laborRates={laborRates}
                      />
                    )}

                    {/* TAB SECTION 6: AI CFO ADVISORY INQUIRIES */}
                    {activeTab === "aicfo" && (
                      <div className="space-y-6">
                        <div className="bg-slate-950 p-6 rounded-3xl border border-slate-850">
                          <span className="text-emerald-500 text-[10px] uppercase font-bold block font-mono tracking-widest">MODULE 7: AI CONSTRUCTION INTELLIGENCE</span>
                          <h2 className="text-2xl font-black text-white mt-0.5 font-sans">AI Construction Advisor Chat</h2>
                          <p className="text-xs text-slate-400 mt-1">Directly consult our specialized neural engine for concrete estimations, structural logistics, and profit locks advice.</p>
                        </div>
                        
                        <AICFOAssistant financials={financials} />
                      </div>
                    )}

                    {/* TAB SECTION 7: INTEGRATED MARKETING & GROWTH FUND TRACKER */}
                    {activeTab === "marketing" && (
                      <MarketingFundModule
                        campaigns={campaigns}
                        onUpdateCampaigns={setCampaigns}
                        marketingFundHead={revenueHeads.find(h => h.id === "marketing") || {
                          id: "marketing",
                          name: "Marketing & Growth Fund",
                          percentage: 10,
                          balance: 1000000,
                          enabled: true,
                          order: 2,
                          purpose: ""
                        }}
                        onUpdateFundBalance={(diffAmt) => {
                          setRevenueHeads(prev => prev.map(h => {
                            if (h.id === "marketing") {
                              return { ...h, balance: Math.max(0, h.balance + diffAmt) };
                            }
                            return h;
                          }));
                        }}
                      />
                    )}

                    {/* TAB SECTION 8: BACK-OFFICE OPERATION CONTROLS */}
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
