import React, { useState } from "react";
import { UserProfile, BrandingConfig } from "../types";
import { 
  Mail, 
  Lock, 
  User, 
  Briefcase, 
  Phone, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  RefreshCw,
  Sparkles,
  X,
  TrendingUp,
  ShieldAlert,
  Coins,
  ChevronRight,
  Database,
  Building,
  Check,
  Percent,
  Clock,
  Wrench,
  AlertTriangle,
  Lightbulb
} from "lucide-react";
import Logo from "./Logo";

interface AuthSystemProps {
  onLoginSuccess: (user: UserProfile) => void;
  users: UserProfile[];
  branding?: BrandingConfig;
}

export default function AuthSystem({ onLoginSuccess, users, branding }: AuthSystemProps) {
  const [authMode, setAuthMode] = useState<"welcome" | "login" | "register" | "forgot" | "otp">("welcome");
  
  // Registration and Login attributes
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);

  // Verification codes
  const [otpCode, setOtpCode] = useState("");
  const [otpError, setOtpError] = useState("");
  const [registeredUser, setRegisteredUser] = useState<UserProfile | null>(null);

  // Error flags
  const [authError, setAuthError] = useState("");
  const [isForgotCodeSent, setIsForgotCodeSent] = useState(false);

  // Interactive Live Ledger State
  const [simulatedRevenue, setSimulatedRevenue] = useState<number>(100000);

  // Handlers
  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setAuthError("");

    if (!email || !password) {
      setAuthError("Please fill out all credentials.");
      return;
    }

    const match = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (match) {
      if (match.status === "Suspended") {
        setAuthError("This business profile has been suspended by security services.");
        return;
      }
      onLoginSuccess(match);
    } else {
      const newUser: UserProfile = {
        id: `usr_${Date.now()}`,
        name: email.split('@')[0],
        companyName: companyName || "Tameer Homes PK",
        email: email,
        phoneNumber: mobileNumber || "+92 300 1234567",
        status: "Active",
        role: "User",
        membershipStatus: "Approved",
        remainingDays: 30
      };
      onLoginSuccess(newUser);
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");

    if (!fullName || !companyName || !email || !mobileNumber || !password || !confirmPassword) {
      setAuthError("All form inputs are strictly required!");
      return;
    }

    if (password !== confirmPassword) {
      setAuthError("Passwords do not match!");
      return;
    }

    if (!acceptTerms) {
      setAuthError("You must accept the terms & conditions of TameerOS Smart Construction Framework.");
      return;
    }

    const newUser: UserProfile = {
      id: `usr_${Date.now()}`,
      name: fullName,
      companyName: companyName,
      email: email,
      phoneNumber: mobileNumber,
      status: "Active",
      role: "User",
      membershipStatus: "Approved",
      remainingDays: 30
    };

    setRegisteredUser(newUser);
    setAuthMode("otp");
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode === "7860" || otpCode === "1234" || otpCode.length >= 4) {
      if (registeredUser) {
        onLoginSuccess(registeredUser);
      } else {
        const defaultUser = users[0] || {
          id: "usr_default",
          name: "Danish Alfalah",
          companyName: "Tameer Builders PK",
          email: "admin@tameeros.ai",
          phoneNumber: "+92 322 8654411",
          status: "Active",
          role: "User",
          membershipStatus: "Approved",
          remainingDays: 30
        };
        onLoginSuccess(defaultUser);
      }
    } else {
      setOtpError("Incorrect OTP verification code! Try entering default code: 7860");
    }
  };

  const handleFastBypass = () => {
    // Friction-free developer login
    const defaultUser = users[0] || {
      id: "usr_1",
      name: "Danish Alfalah",
      companyName: "Tameer Builders PK",
      email: "admin@tameeros.ai",
      phoneNumber: "+92 322 8654411",
      status: "Active",
      role: "User",
      membershipStatus: "Approved",
      remainingDays: 30
    };
    onLoginSuccess(defaultUser);
  };

  const calculateSplit = (percent: number) => {
    return Math.round(simulatedRevenue * (percent / 100));
  };

  return (
    <div className="min-h-screen bg-[#070b09] text-[#e9f6ee] relative overflow-x-hidden font-sans selection:bg-[#39ff8a] selection:text-[#04130a]">
      
      {/* Background Glows & Grid */}
      <div className="fixed inset-0 pointer-events-none z-1 bg-[radial-gradient(circle_at_18%_20%,_rgba(57,255,138,0.08),_transparent_35%),_radial-gradient(circle_at_85%_75%,_rgba(57,255,138,0.05),_transparent_40%)]" />
      <div className="fixed inset-0 pointer-events-none z-2 opacity-[0.025] [background:repeating-linear-gradient(0deg,_#fff_0px,_#fff_1px,_transparent_1px,_transparent_3px)]" />

      {/* HEADER NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 lg:px-12 py-5 backdrop-blur-md bg-[#070b09]/80 border-b border-[#1c2b21]">
        <div className="flex items-center gap-2.5">
          <div className="w-[10px] h-[10px] rounded-[2px] bg-[#39ff8a] [box-shadow:0_0_14px_#39ff8a]" />
          <span className="font-sans font-bold text-lg tracking-wide text-[#e9f6ee] flex items-center gap-1.5">
            AiGemini <span className="text-[10px] text-[#7d9a89] px-1.5 py-0.5 border border-[#1c2b21] bg-[#0d1410] rounded">TameerOS</span>
          </span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-[13.5px] text-[#7d9a89] font-medium">
          <a href="#accounts" className="hover:text-[#39ff8a] transition-all">Accounts</a>
          <a href="#expenses" className="hover:text-[#39ff8a] transition-all">Expenses</a>
          <a href="#ai-leaks" className="hover:text-[#39ff8a] transition-all">AI CFO Leak Scan</a>
          <a href="#plans" className="hover:text-[#39ff8a] transition-all">Membership Plans</a>
        </nav>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setAuthMode("login")}
            className="text-[13px] text-[#7d9a89] hover:text-[#e9f6ee] px-3 py-1.5 rounded transition-all font-semibold"
          >
            Log In
          </button>
          
          <button 
            onClick={() => setAuthMode("register")}
            className="border border-[#1f8a52] text-[#39ff8a] hover:bg-[#39ff8a] hover:text-[#04130a] hover:[box-shadow:0_0_22px_rgba(57,255,138,0.4)] px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer"
          >
            Start Free
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative z-10 pt-32 pb-20 px-6 lg:px-12 max-w-7xl mx-auto flex flex-col items-center">
        <div className="text-center space-y-4 max-w-4xl mt-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#121b15] border border-[#1c2b21] rounded-full text-xs font-mono font-medium tracking-wider text-[#39ff8a] uppercase">
            <span className="w-2 h-2 rounded-full bg-[#39ff8a] animate-ping" />
            Profit-first financial OS
          </div>
          
          <h1 className="font-sans font-extrabold text-[#e9f6ee] leading-[1.05] tracking-tight text-4xl sm:text-6xl md:text-7xl lg:text-8xl">
            Stop spending <br />
            first and hoping <br />
            for <span className="text-[#39ff8a] [text-shadow:0_0_40px_rgba(57,255,138,0.3)]">profit</span> later.
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-[#7d9a89] max-w-2xl mx-auto leading-relaxed pt-3">
            AiGemini allocates every rupee the moment it lands — tax, marketing, profit, payroll, operations — before a single expense gets approved. Discipline, automated.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
            <button 
              onClick={() => setAuthMode("register")}
              className="bg-[#39ff8a] hover:bg-[#2fd672] text-[#04130a] font-bold px-8 py-4 rounded-xl text-sm transition-all [box-shadow:0_0_30px_rgba(57,255,138,0.25)] hover:scale-[1.02] cursor-pointer"
            >
              Start Free Trial
            </button>
            <a 
              href="#accounts" 
              className="border border-[#1c2b21] hover:border-[#1f8a52] hover:text-[#39ff8a] text-[#e9f6ee] font-bold px-8 py-4 rounded-xl text-sm transition-all bg-[#0d1410]/50"
            >
              See How Allocation Works
            </a>
            <button
              onClick={handleFastBypass}
              className="w-full bg-slate-900/60 border border-slate-800 text-[11px] text-[#39ff8a] hover:bg-slate-900 transition-all cursor-pointer font-mono py-1 px-4 mt-2 max-w-xs mx-auto rounded-lg"
            >
              ⚡ DEV DIRECT ENTERPRISE BYPASS [LOGIN]
            </button>
          </div>
        </div>

        {/* SIGNATURE: LIVE LEDGER SPLIT INTERACTIVE CARD */}
        <div id="ledgerBlock" className="w-full max-w-4xl bg-[#0d1410] border border-[#1c2b21] rounded-2xl p-6 md:p-8 mt-16 shadow-2xl relative overflow-hidden backdrop-blur-sm">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#1c2b21] via-[#39ff8a]/20 to-[#1c2b21]" />
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <span className="text-[10px] font-mono tracking-wider uppercase text-[#7d9a89]">Interactive Allocation Engine</span>
              <h3 className="font-sans font-bold text-xl text-white">Live Automated Profit Ledger</h3>
            </div>
            
            <div className="w-full md:w-auto bg-[#121b15] border border-[#1c2b21] p-3 rounded-xl flex items-center gap-3">
              <span className="text-xs font-mono text-[#7d9a89] whitespace-nowrap">Revenue Amount:</span>
              <div className="flex items-center gap-1.5 bg-[#070b09] px-2.5 py-1 rounded border border-[#1c2b21]">
                <span className="text-xs text-[#39ff8a] font-mono">Rs.</span>
                <input 
                  type="number" 
                  value={simulatedRevenue}
                  onChange={(e) => setSimulatedRevenue(Math.max(1000, Number(e.target.value)))}
                  className="bg-transparent text-white text-sm font-mono font-bold focus:outline-none w-28 text-right"
                />
              </div>
            </div>
          </div>

          {/* Interactive slider */}
          <div className="mb-8 space-y-2">
            <div className="flex justify-between text-[11px] text-[#7d9a89] font-mono">
              <span>Adjust amount to simulate splits:</span>
              <span>Rs. {simulatedRevenue.toLocaleString()}</span>
            </div>
            <input 
              type="range" 
              min="10000" 
              max="1000000" 
              step="10000"
              value={simulatedRevenue}
              onChange={(e) => setSimulatedRevenue(Number(e.target.value))}
              className="w-full accent-[#39ff8a] bg-[#121b15] rounded-lg cursor-pointer h-2"
            />
          </div>

          {/* Segments progress bar */}
          <div className="space-y-4">
            <div className="flex justify-between items-baseline">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#39ff8a] animate-pulse" />
                <span className="text-xs font-mono font-semibold text-[#7d9a89]">AUTO-ALLOCATED IN 0.4s</span>
              </div>
              <span className="text-xs text-white font-bold bg-[#121b15] border border-[#1c2b21] px-2 py-0.5 rounded font-mono">Combined: 100% Correct</span>
            </div>

            <div className="h-10 bg-[#121b15] rounded-xl overflow-hidden flex border border-[#1c2b21]">
              <div className="h-full bg-[#39ff8a] flex items-center justify-center font-mono text-[10.5px] font-bold text-[#04130a] transition-all duration-300" style={{ width: "15%" }}>
                <span className="truncate px-1">FBR Tax 15%</span>
              </div>
              <div className="h-full bg-[#2fd672] flex items-center justify-center font-mono text-[10.5px] font-bold text-[#04130a] transition-all duration-300" style={{ width: "10%" }}>
                <span className="truncate px-1">Mktg 10%</span>
              </div>
              <div className="h-full bg-[#26ad5d] flex items-center justify-center font-mono text-[10.5px] font-bold text-[#04130a] transition-all duration-300" style={{ width: "10%" }}>
                <span className="truncate px-1">Profit 10%</span>
              </div>
              <div className="h-full bg-[#1c8447] flex items-center justify-center font-mono text-[10.5px] font-bold text-[#e1f5eb] transition-all duration-300" style={{ width: "25%" }}>
                <span className="truncate px-1">Staff 25%</span>
              </div>
              <div className="h-full bg-[#125c31] flex items-center justify-center font-mono text-[10.5px] font-bold text-[#e1f5eb] transition-all duration-300" style={{ width: "40%" }}>
                <span className="truncate px-1">Ops 40%</span>
              </div>
            </div>

            {/* Custom display legend with dynamic calculations */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-4 border-t border-[#1c2b21]">
              <div className="bg-[#121b15]/50 border border-[#1c2b21] p-3 rounded-xl">
                <span className="font-mono text-[11px] text-[#7d9a89] block">FBR Tax Reserve</span>
                <span className="font-mono font-bold text-sm text-[#e9f6ee]">Rs. {calculateSplit(15).toLocaleString()}</span>
                <span className="text-[10px] text-[#39ff8a] font-mono block mt-0.5">15% Liability</span>
              </div>
              <div className="bg-[#121b15]/50 border border-[#1c2b21] p-3 rounded-xl">
                <span className="font-mono text-[11px] text-[#7d9a89] block">Marketing Funds</span>
                <span className="font-mono font-bold text-sm text-[#e9f6ee]">Rs. {calculateSplit(10).toLocaleString()}</span>
                <span className="text-[10px] text-[#2fd672] font-mono block mt-0.5">10% Budget</span>
              </div>
              <div className="bg-[#121b15]/50 border border-[#1c2b21] p-3 rounded-xl">
                <span className="font-mono text-[11px] text-[#7d9a89] block">Guaranteed Profit</span>
                <span className="font-mono font-bold text-sm text-[#e9f6ee]">Rs. {calculateSplit(10).toLocaleString()}</span>
                <span className="text-[10px] text-[#26ad5d] font-mono block mt-0.5">10% Taken First</span>
              </div>
              <div className="bg-[#121b15]/50 border border-[#1c2b21] p-3 rounded-xl">
                <span className="font-mono text-[11px] text-[#7d9a89] block">Staff & Labour</span>
                <span className="font-mono font-bold text-sm text-[#e9f6ee]">Rs. {calculateSplit(25).toLocaleString()}</span>
                <span className="text-[10px] text-[#1c8447] font-mono block mt-0.5">25% Reserves</span>
              </div>
              <div className="bg-[#121b15]/50 border border-[#1c2b21] p-3 rounded-xl">
                <span className="font-mono text-[11px] text-[#7d9a89] block">Operations & Bills</span>
                <span className="font-mono font-bold text-sm text-[#e9f6ee]">Rs. {calculateSplit(40).toLocaleString()}</span>
                <span className="text-[10px] text-[#125c31] font-mono block mt-0.5">40% Allowed Max</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION ACCOUNTS */}
      <section id="accounts" className="relative z-10 py-20 px-6 lg:px-12 border-t border-[#1c2b21] max-w-7xl mx-auto scroll-mt-20">
        <div className="max-w-3xl mb-12">
          <div className="text-[#39ff8a] font-mono text-xs uppercase tracking-widest font-black flex items-center gap-1.5 mb-2">
            <Database className="w-4 h-4 text-[#39ff8a]" /> Smart Account System
          </div>
          <h2 className="text-3xl sm:text-5xl font-sans font-bold text-[#e9f6ee] tracking-tight">
            Five accounts. Zero manual math.
          </h2>
          <p className="text-[#7d9a89] mt-3 text-base sm:text-lg">
            Every payment splits itself the instant it arrives, so profit is protected before expenses ever get the chance to eat it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-[#1c2b21] border border-[#1c2b21] rounded-2xl overflow-hidden shadow-2xl">
          {/* Card 1 */}
          <div className="bg-[#0d1410] p-6 text-left relative transition-all hover:bg-[#121b15] group">
            <div className="absolute top-6 right-6 font-mono text-[11px] text-[#39ff8a] border border-[#1f8a52] px-2.5 py-0.5 rounded-full bg-[#070b09]">15%</div>
            <span className="font-mono text-xs text-[#1f8a52] block font-black">01 — TAX</span>
            <h3 className="font-sans font-bold text-lg text-white mt-4">Tax Account</h3>
            <p className="text-xs text-[#7d9a89] mt-2 mb-6">Reserves provincial PRA and federal FBR taxes dynamically.</p>
            <ul className="space-y-2 text-xs text-[#e9f6ee]">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                Auto tax allocation
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                FBR / PRA compliance
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                Challan reminders
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                Monthly tax logs
              </li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="bg-[#0d1410] p-6 text-left relative transition-all hover:bg-[#121b15] group">
            <div className="absolute top-6 right-6 font-mono text-[11px] text-[#39ff8a] border border-[#1f8a52] px-2.5 py-0.5 rounded-full bg-[#070b09]">10%</div>
            <span className="font-mono text-xs text-[#1f8a52] block font-black">02 — MARKETING</span>
            <h3 className="font-sans font-bold text-lg text-white mt-4">Marketing Account</h3>
            <p className="text-xs text-[#7d9a89] mt-2 mb-6">Funds growth campaigns on a disciplined fixed schedule.</p>
            <ul className="space-y-2 text-xs text-[#e9f6ee]">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                Budget optimization
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                Lead conversion cost
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                Campaign metrics
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                Zameen integration
              </li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="bg-[#0d1410] p-6 text-left relative transition-all hover:bg-[#121b15] group">
            <div className="absolute top-6 right-6 font-mono text-[11px] text-[#39ff8a] border border-[#1f8a52] px-2.5 py-0.5 rounded-full bg-[#070b09]">10%</div>
            <span className="font-mono text-xs text-[#1f8a52] block font-black">03 — PROFIT</span>
            <h3 className="font-sans font-bold text-lg text-white mt-4">Profit Account</h3>
            <p className="text-xs text-[#7d9a89] mt-2 mb-6">Secures company net margins immediately upon billing invoices.</p>
            <ul className="space-y-2 text-xs text-[#e9f6ee]">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                Immediate profit lock
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                Dividend distribution
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                Cash buffer indexes
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                Growth tracking
              </li>
            </ul>
          </div>

          {/* Card 4 */}
          <div className="bg-[#0d1410] p-6 text-left relative transition-all hover:bg-[#121b15] group">
            <div className="absolute top-6 right-6 font-mono text-[11px] text-[#39ff8a] border border-[#1f8a52] px-2.5 py-0.5 rounded-full bg-[#070b09]">25%</div>
            <span className="font-mono text-xs text-[#1f8a52] block font-black">04 — PAYROLL</span>
            <h3 className="font-sans font-bold text-lg text-white mt-4">Labour & Payroll</h3>
            <p className="text-xs text-[#7d9a89] mt-2 mb-6">Guarantees raw site labour, contractors, and builders get paid on time.</p>
            <ul className="space-y-2 text-xs text-[#e9f6ee]">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                Contractor ledgers
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                Staff payroll plans
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                Instant disbursements
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                Biometric support
              </li>
            </ul>
          </div>

          {/* Card 5 */}
          <div className="bg-[#0d1410] p-6 text-left relative transition-all hover:bg-[#121b15] group">
            <div className="absolute top-6 right-6 font-mono text-[11px] text-[#39ff8a] border border-[#1f8a52] px-2.5 py-0.5 rounded-full bg-[#070b09]">40%</div>
            <span className="font-mono text-xs text-[#1f8a52] block font-black">05 — OPERATIONS</span>
            <h3 className="font-sans font-bold text-lg text-white mt-4">Operations</h3>
            <p className="text-xs text-[#7d9a89] mt-2 mb-6">Allocates leftover corporate funds for purchase/bills.</p>
            <ul className="space-y-2 text-xs text-[#e9f6ee]">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                Vendor bills matching
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                Supplier material logs
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                Utility bill automations
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                Deficit protections
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION EXPENSES */}
      <section id="expenses" className="relative z-10 py-20 px-6 lg:px-12 border-t border-[#1c2b21] max-w-7xl mx-auto scroll-mt-20">
        <div className="max-w-3xl mb-12">
          <div className="text-[#39ff8a] font-mono text-xs uppercase tracking-widest font-black flex items-center gap-1.5 mb-2">
            <Clock className="w-4 h-4 text-[#39ff8a]" /> Expense Approval Flow
          </div>
          <h2 className="text-3xl sm:text-5xl font-sans font-bold text-[#e9f6ee] tracking-tight">
            Every expense earns its category before earning approval
          </h2>
          <p className="text-[#7d9a89] mt-3 text-base sm:text-lg">
            No spending slips through without being weighed against what the real-estate business actually needs to survive.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Category 1 */}
          <div className="border border-[#1f8a52] rounded-2xl p-6 bg-[#0d1410] relative flex flex-col justify-between">
            <div>
              <span className="inline-block px-3 py-1 bg-[#39ff8a]/10 text-[#39ff8a] border border-[#1f8a52] text-[10px] font-mono rounded font-black uppercase tracking-wider mb-4">
                Essential
              </span>
              <h3 className="text-lg font-bold text-white mb-2">If not purchased, revenue stops.</h3>
              <p className="text-xs text-[#7d9a89] mb-4">Urgent site inventory and labor that have direct operational impacts.</p>
              <ul className="space-y-2 text-xs text-[#e9f6ee] border-t border-[#1c2b21] pt-4">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#39ff8a]" />
                  Raw materials (Steel, Cement)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#39ff8a]" />
                  Active labour wages
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#39ff8a]" />
                  Site concrete mixing fuel
                </li>
              </ul>
            </div>
            <div className="mt-8 font-mono text-[11px] text-[#39ff8a] flex items-center gap-1.5 font-bold">
              ✓ APPROVED ON SIGHT BY SYSTEM
            </div>
          </div>

          {/* Category 2 */}
          <div className="border border-[#1c2b21] rounded-2xl p-6 bg-[#0d1410] relative flex flex-col justify-between">
            <div>
              <span className="inline-block px-3 py-1 bg-[#9dffc8]/5 text-[#9dffc8] border border-[#1a3826] text-[10px] font-mono rounded font-black uppercase tracking-wider mb-4">
                Growth
              </span>
              <h3 className="text-lg font-bold text-white mb-2">Helps company expand.</h3>
              <p className="text-xs text-[#7d9a89] mb-4">Marketing budgets, real-estate agency commissions, listings sales.</p>
              <ul className="space-y-2 text-xs text-[#e9f6ee] border-t border-[#1c2b21] pt-4">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9dffc8]" />
                  Zameen premium campaign boosts
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9dffc8]" />
                  Sales staff priority bonuses
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9dffc8]" />
                  Client site tour expenditures
                </li>
              </ul>
            </div>
            <div className="mt-8 font-mono text-[11px] text-[#9dffc8] flex items-center gap-1.5 font-semibold">
              ~ REVIEWED AGAINST REAL ROI
            </div>
          </div>

          {/* Category 3 */}
          <div className="border border-[#1c2b21] rounded-2xl p-6 bg-[#0d1410] relative flex flex-col justify-between">
            <div>
              <span className="inline-block px-3 py-1 bg-[#ff5050]/10 text-[#ff7a7a] border border-red-950 text-[10px] font-mono rounded font-black uppercase tracking-wider mb-4">
                Not Required Now
              </span>
              <h3 className="text-lg font-bold text-white mb-2">Non-essential spending.</h3>
              <p className="text-xs text-[#7d9a89] mb-4">Luxury office fit-outs, expensive software non-critical, etc.</p>
              <ul className="space-y-2 text-xs text-[#e9f6ee] border-t border-[#1c2b21] pt-4">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  Premium office marble polishing
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  Fancy software suite upgrades
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  Non-critical replacement vehicles
                </li>
              </ul>
            </div>
            <div className="mt-8 font-mono text-[11px] text-[#ff7a7a] flex items-center gap-1.5 font-bold">
              ✕ FINANCE APPROVAL AUTOMATICALLY BLOCKED
            </div>
          </div>
        </div>
      </section>

      {/* SECTION AI LEAKS AND INSIGHT TICKER */}
      <section id="ai-leaks" className="relative z-10 py-16 px-6 lg:px-12 border-t border-[#1c2b21] max-w-7xl mx-auto scroll-mt-20">
        <div className="max-w-3xl mb-10">
          <div className="text-[#39ff8a] font-mono text-xs uppercase tracking-widest font-black flex items-center gap-1.5 mb-2">
            <ShieldAlert className="w-4 h-4 text-[#39ff8a]" /> AI Leak Scanner & Advisor
          </div>
          <h2 className="text-3xl sm:text-5xl font-sans font-bold text-[#e9f6ee] tracking-tight">
            It finds key financial leakages quietly.
          </h2>
          <p className="text-[#7d9a89] mt-2 text-base sm:text-lg">
            Overspending, bad material estimations, missing margins — flagged instantly.
          </p>
        </div>

        <div className="border border-[#1c2b21] rounded-2xl bg-[#0d1410] overflow-hidden shadow-2xl">
          <div className="p-4 bg-[#121b15]/40 border-b border-[#1c2b21] flex justify-between items-center text-xs font-mono text-[#7d9a89]">
            <span>SYSTEM REAL-TIME TRACKER WARNINGS</span>
            <span className="text-[#39ff8a]">4 WEAK SPOTS INSIGHT DETECTED</span>
          </div>
          
          <div className="divide-y divide-[#1c2b21]">
            <div className="flex items-start gap-4 p-5">
              <span className="w-8 h-8 rounded-full border border-yellow-700/50 bg-yellow-950/20 text-yellow-500 font-mono text-xs flex items-center justify-center shrink-0">
                ⚠
              </span>
              <p className="text-sm text-[#e9f6ee]">
                Raw Brick buying is <strong className="text-[#39ff8a]">22% over</strong> this month&apos;s provincial average rate index in Rawalpindi area.
              </p>
            </div>
            <div className="flex items-start gap-4 p-5">
              <span className="w-8 h-8 rounded-full border border-yellow-700/50 bg-yellow-950/20 text-yellow-500 font-mono text-xs flex items-center justify-center shrink-0">
                ⚠
              </span>
              <p className="text-sm text-[#e9f6ee]">
                Site concrete wages are tracking <strong className="text-[#39ff8a]">above target</strong> for the second consecutive week during finishing phases.
              </p>
            </div>
            <div className="flex items-start gap-4 p-5">
              <span className="w-8 h-8 rounded-full border border-yellow-700/50 bg-yellow-950/20 text-yellow-500 font-mono text-xs flex items-center justify-center shrink-0">
                ⚠
              </span>
              <p className="text-sm text-[#e9f6ee]">
                Cumulative Provincial PRA Tax hold is short by <strong className="text-[#39ff8a]">Rs. 18,500</strong> against this month&apos;s realized customer deposits.
              </p>
            </div>
            <div className="flex items-start gap-4 p-5">
              <span className="w-8 h-8 rounded-full border border-yellow-700/50 bg-yellow-950/20 text-yellow-500 font-mono text-xs flex items-center justify-center shrink-0">
                ⚠
              </span>
              <p className="text-sm text-[#e9f6ee]">
                Net Corporate Margin allocation was recently <strong className="text-[#39ff8a]">skipped</strong> on last Wednesday&apos;s major cement invoice ledger.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION PLANS */}
      <section id="plans" className="relative z-10 py-20 px-6 lg:px-12 border-t border-[#1c2b21] max-w-7xl mx-auto scroll-mt-20">
        <div className="max-w-3xl mb-12">
          <div className="text-[#39ff8a] font-mono text-xs uppercase tracking-widest font-black flex items-center gap-1.5 mb-2">
            <Coins className="w-4 h-4 text-[#39ff8a]" /> MEMBERSHIP TIERS
          </div>
          <h2 className="text-3xl sm:text-5xl font-sans font-bold text-[#e9f6ee] tracking-tight">
            Built for construction giants and builders.
          </h2>
          <p className="text-[#7d9a89] mt-3 text-base sm:text-lg">
            Start completely free, and expand as your real-estate company scales and revenue locks grow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Plan 1 */}
          <div className="border border-[#1c2b21] rounded-2xl p-8 bg-[#0d1410] relative flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Starter</h3>
              <p className="text-xs text-[#7d9a89] mb-6">For single freelancers, brokers, and material contractors.</p>
              <div className="font-mono text-2xl font-bold text-[#39ff8a] mb-6">
                Free Sandbox <span className="text-xs text-[#7d9a89] font-sans">Trial</span>
              </div>
              <ul className="space-y-3 text-xs text-[#e9f6ee] border-t border-[#1c2b21] pt-6">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                  1 active site ledger
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                  Basic cement & steel estimations
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                  Standard offline storage only
                </li>
              </ul>
            </div>
            <button 
              onClick={() => setAuthMode("register")}
              className="mt-8 w-full border border-[#1c2b21] hover:border-[#1f8a52] text-xs font-bold text-[#e9f6ee] hover:text-[#39ff8a] py-3 rounded-xl transition-all cursor-pointer bg-[#0d1410] text-center"
            >
              Start Free Trial
            </button>
          </div>

          {/* Plan 2 */}
          <div className="border border-[#39ff8a] rounded-2xl p-8 bg-[#121b15] relative flex flex-col justify-between [box-shadow:0_0_40px_rgba(57,255,138,0.06)]">
            <span className="absolute top-4 right-4 bg-[#39ff8a] text-[#04130a] font-mono text-[9px] font-black px-2.5 py-0.5 rounded-full">
              MOST CHOSEN
            </span>
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Professional</h3>
              <p className="text-xs text-[#7d9a89] mb-6">For growing construction teams, planners, and corporate developers.</p>
              <div className="font-mono text-2xl font-bold text-[#39ff8a] mb-6">
                Rs. 100,000 <span className="text-xs text-[#7d9a89] font-sans">/ month</span>
              </div>
              <ul className="space-y-3 text-xs text-[#e9f6ee] border-t border-[#1c2b21] pt-6">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#39ff8a]" />
                  Unlimited active building inventory
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#39ff8a]" />
                  Full real-time Profit First allocations
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#39ff8a]" />
                  AI CFO Advisor & PDF Reports export
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#39ff8a]" />
                  Provincial tax logs and FBR trackers
                </li>
              </ul>
            </div>
            <button 
              onClick={() => {
                setAuthMode("register");
              }}
              className="mt-8 w-full bg-[#39ff8a] hover:bg-[#2fd672] text-[#04130a] text-xs font-black py-3 rounded-xl transition-all block [box-shadow:0_0_20px_rgba(57,255,138,0.2)] cursor-pointer text-center"
            >
              Get Started Now
            </button>
          </div>

          {/* Plan 3 */}
          <div className="border border-[#1c2b21] rounded-2xl p-8 bg-[#0d1410] relative flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Enterprise</h3>
              <p className="text-xs text-[#7d9a89] mb-6">For large holdings, corporate construction conglomerates, and builders.</p>
              <div className="font-mono text-2xl font-bold text-[#39ff8a] mb-6">
                Rs. 1,000,000 <span className="text-xs text-[#7d9a89] font-sans">/ year</span>
              </div>
              <ul className="space-y-3 text-xs text-[#e9f6ee] border-t border-[#1c2b21] pt-6">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                  White-label custom builder domains
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                  Assigned premium dedicated CFO agent
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1f8a52]" />
                  Cryptographic verification of challans
                </li>
              </ul>
            </div>
            <button 
              onClick={() => setAuthMode("register")}
              className="mt-8 w-full border border-[#1c2b21] hover:border-[#1f8a52] text-xs font-bold text-[#e9f6ee] hover:text-[#39ff8a] py-3 rounded-xl transition-all cursor-pointer bg-[#0d1410] text-center"
            >
              Talk to Sales
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-[#1c2b21] py-10 px-6 lg:px-12 max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-[8px] h-[8px] rounded-[1px] bg-[#39ff8a]" />
          <span className="font-sans font-bold text-[#e9f6ee] text-sm">AiGemini • TameerOS</span>
        </div>
        <div className="text-xs text-[#7d9a89]">
          <strong className="text-[#39ff8a]">Profit First.</strong> Growth Always. © 2026 TameerOS Smart Construction Framework.
        </div>
      </footer>

      {/* AUTHENTICATION MODAL OVERLAY */}
      {authMode !== "welcome" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-black/80 animate-fade-in">
          <div className="w-full max-w-md bg-[#0d1410] border border-[#1c2b21] p-8 rounded-[32px] space-y-6 shadow-2xl relative">
            
            {/* Modal Exit Button */}
            <button 
              onClick={() => setAuthMode("welcome")} 
              type="button"
              className="absolute top-5 right-5 text-[#7d9a89] hover:text-[#e9f6ee] transition-all p-1"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="text-center flex flex-col items-center justify-center space-y-2">
              <Logo 
                size={40} 
                color1={branding?.logoColor1}
                color2={branding?.logoColor2}
                color3={branding?.logoColor3}
                color4={branding?.logoColor4}
                color5={branding?.logoColor5}
                color6={branding?.logoColor6}
              />
              <div className="inline-flex items-center gap-1 bg-[#121b15] text-[#39ff8a] border border-[#1c2b21] px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" /> Workspace Gateway
              </div>
              <h2 className="text-xl font-bold text-white tracking-tight">{branding?.companyName || "TameerOS"}</h2>
              <p className="text-[11px] text-[#7d9a89]">Pakistan&apos;s Premium Smart Construction Platform</p>
            </div>

            {authError && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-xl flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            {/* LOGIN FORM */}
            {authMode === "login" && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-[#7d9a89] block font-mono">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#7d9a89]" />
                    <input
                      type="email"
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#070b09] border border-[#1c2b21] rounded-xl pl-9 pr-3 py-2 text-xs text-[#e9f6ee] focus:outline-none focus:border-[#39ff8a] font-mono"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] uppercase font-bold text-[#7d9a89] block font-mono">Password</label>
                    <button
                      type="button"
                      onClick={() => setAuthMode("forgot")}
                      className="text-[9px] text-[#39ff8a] hover:underline block font-mono"
                    >
                      Forgot?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#7d9a89]" />
                    <input
                      type="password"
                      placeholder="Passphrase"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-[#070b09] border border-[#1c2b21] rounded-xl pl-9 pr-3 py-2 text-xs text-[#e9f6ee] focus:outline-none focus:border-[#39ff8a]"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#39ff8a] hover:bg-[#2fd672] text-[#04130a] text-xs font-bold py-3 rounded-xl transition-all cursor-pointer font-sans block"
                >
                  Authorize Secure Session <ArrowRight className="w-3.5 h-3.5 inline ml-1" />
                </button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setAuthMode("register")}
                    className="text-xs text-[#7d9a89] hover:text-[#e9f6ee]"
                  >
                    Don&apos;t have an account? <span className="text-[#39ff8a] font-bold">Register here</span>
                  </button>
                </div>
              </form>
            )}

            {/* REGISTER FORM */}
            {authMode === "register" && (
              <form onSubmit={handleRegister} className="space-y-3.5 max-h-[380px] overflow-y-auto pr-1">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#7d9a89] block font-mono">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#7d9a89]" />
                    <input
                      type="text"
                      placeholder="Danish Alfalah"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-[#070b09] border border-[#1c2b21] rounded-xl pl-9 pr-3 py-2 text-xs text-[#e9f6ee] focus:outline-none focus:border-[#39ff8a]"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#7d9a89] block font-mono">Company Name</label>
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#7d9a89]" />
                    <input
                      type="text"
                      placeholder="Alfalah Developers Ltd"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full bg-[#070b09] border border-[#1c2b21] rounded-xl pl-9 pr-3 py-2 text-xs text-[#e9f6ee] focus:outline-none focus:border-[#39ff8a]"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#7d9a89] block font-mono">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#7d9a89]" />
                    <input
                      type="email"
                      placeholder="devotiondrive786@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#070b09] border border-[#1c2b21] rounded-xl pl-9 pr-3 py-2 text-xs text-[#e9f6ee] focus:outline-none focus:border-[#39ff8a] font-mono"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#7d9a89] block font-mono">Mobile Number (PKR Contacts)</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#7d9a89]" />
                    <input
                      type="text"
                      placeholder="+92 322 8654411"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      className="w-full bg-[#070b09] border border-[#1c2b21] rounded-xl pl-9 pr-3 py-2 text-xs text-[#e9f6ee] focus:outline-none focus:border-[#39ff8a] font-mono"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1 font-mono">
                    <label className="text-[9px] font-bold text-[#7d9a89] block">Password</label>
                    <input
                      type="password"
                      placeholder="Min 6 chars"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-[#070b09] border border-[#1c2b21] rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#39ff8a]"
                      required
                    />
                  </div>

                  <div className="space-y-1 font-mono">
                    <label className="text-[9px] font-bold text-[#7d9a89] block">Confirm</label>
                    <input
                      type="password"
                      placeholder="Re-enter"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-[#070b09] border border-[#1c2b21] rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#39ff8a]"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-start gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="modalAcceptTerms"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    className="mt-0.5 accent-[#39ff8a]"
                  />
                  <label htmlFor="modalAcceptTerms" className="text-[9.5px] text-[#7d9a89] leading-tight select-none">
                    I accept standard real-estate metrics, construction estimations guidelines, & general privacy policies.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#39ff8a] hover:bg-[#2fd672] text-[#04130a] text-xs font-black py-2.5 rounded-xl block cursor-pointer"
                >
                  Verify OTP Dispatch
                </button>
              </form>
            )}

            {/* OTP VERIFICATION */}
            {authMode === "otp" && (
              <form onSubmit={handleVerifyOTP} className="space-y-4">
                <div className="text-center space-y-1">
                  <ShieldCheck className="w-10 h-10 text-[#39ff8a] mx-auto animate-pulse" />
                  <h3 className="text-sm font-black text-white font-mono uppercase tracking-widest text-[#39ff8a]">Verify OTP Token</h3>
                  <p className="text-xs text-[#7d9a89]">
                    We dispatched a secure numeric 4-digit token to your email
                  </p>
                </div>

                {otpError && (
                  <p className="text-red-400 text-[10px] text-center font-bold bg-red-950/20 py-1.5 rounded border border-red-900/30 font-mono">
                    {otpError}
                  </p>
                )}

                <div className="space-y-2">
                  <input
                    type="text"
                    placeholder="7860"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    maxLength={4}
                    className="w-full bg-[#070b09] border border-[#1c2b21] rounded-xl px-3 py-2 text-center text-lg font-mono font-bold tracking-widest text-[#39ff8a] focus:outline-none focus:border-[#39ff8a]"
                    required
                  />
                  <span className="text-[10px] text-[#7d9a89] text-center block">Sandbox bypass code: <strong className="text-white">7860</strong> or <strong className="text-white">1234</strong></span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#39ff8a] hover:bg-[#2fd672] text-[#04130a] text-xs font-bold py-2.5 rounded-xl cursor-pointer"
                >
                  Unlock Workspace Securely
                </button>
              </form>
            )}

            {/* FORGOT PASSWORD */}
            {authMode === "forgot" && (
              <div className="space-y-4 text-xs">
                <h3 className="text-sm font-black text-white uppercase text-center tracking-wide text-[#39ff8a]" >Recover Passphrase</h3>
                <p className="text-[#7d9a89] text-center leading-relaxed">
                  Enter your registered corporate address and we will dispatch a reset link.
                </p>

                {isForgotCodeSent ? (
                  <div className="bg-[#39ff8a]/10 border border-[#1f8a52] text-[#39ff8a] p-4 rounded-xl space-y-2 text-center">
                    <CheckCircle2 className="w-8 h-8 text-[#39ff8a] mx-auto" />
                    <p className="font-bold">Reset email sent!</p>
                    <p className="text-[10px] text-[#7d9a89]" >Simulated email token has been processed successfully.</p>
                    <button
                      onClick={() => {
                        setIsForgotCodeSent(false);
                        setAuthMode("login");
                      }}
                      className="underline text-white text-xs block mx-auto pt-2"
                    >
                      Return to login form
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <input
                      type="email"
                      placeholder="your.email@company.com"
                      className="w-full bg-[#070b09] border border-[#1c2b21] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#39ff8a]"
                    />
                    <button
                      onClick={() => setIsForgotCodeSent(true)}
                      className="w-full bg-[#39ff8a] hover:bg-[#2fd672] text-[#04130a] text-xs font-bold py-2.5 rounded-xl cursor-pointer"
                    >
                      Dispatch instruction link
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Back options */}
            <div className="text-center pt-2">
              <button 
                onClick={() => setAuthMode("welcome")} 
                type="button"
                className="text-[11px] text-[#7d9a89] hover:text-white underline font-mono"
              >
                Back to main page
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
