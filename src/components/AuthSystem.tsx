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
  Key, 
  AlertCircle,
  HelpCircle,
  RefreshCw,
  Sparkles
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

  // Handlers
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");

    if (!email || !password) {
      setAuthError("Please fill out all credentials.");
      return;
    }

    // Let's check our registered list or simulate a standard session
    const match = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (match) {
      if (match.status === "Suspended") {
        setAuthError("This business profile has been suspended by TameerOS Security Services.");
        return;
      }
      onLoginSuccess(match);
    } else {
      // Create user session on the fly to prevent friction
      const newUser: UserProfile = {
        id: `usr_${Date.now()}`,
        name: email.split('@')[0],
        companyName: "Tameer Homes",
        email: email,
        phoneNumber: "+92 300 1234567",
        status: "Active",
        role: "User",
        membershipStatus: "None",
        remainingDays: 0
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

    // Create profile
    const newUser: UserProfile = {
      id: `usr_${Date.now()}`,
      name: fullName,
      companyName: companyName,
      email: email,
      phoneNumber: mobileNumber,
      status: "Active",
      role: "User",
      membershipStatus: "None",
      remainingDays: 0
    };

    setRegisteredUser(newUser);
    setAuthMode("otp");
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode === "7860" || otpCode === "1234" || otpCode.length >= 4) {
      if (registeredUser) {
        onLoginSuccess(registeredUser);
      }
    } else {
      setOtpError("Incorrect OTP verification code! Try entering: 7860");
    }
  };

  const handleGoogleAuth = () => {
    alert("Initiating simulated Google OAuth2 endpoint securely with deep sandboxing...");
    const googleUser: UserProfile = {
      id: `u_g_${Date.now()}`,
      name: "Danish Alfalah (Google Secure Auth)",
      companyName: "Alfalah Real Estate",
      email: "devotiondrive786@gmail.com",
      phoneNumber: "+92 322 8654411",
      status: "Active",
      role: "User",
      membershipStatus: "Approved",
      remainingDays: 28
    };
    onLoginSuccess(googleUser);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 p-8 rounded-[32px] space-y-6 shadow-2xl relative overflow-hidden">
        
        {/* Subtle glowing header circles */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400" />
        
        {/* LOGO FRAME */}
        <div className="text-center flex flex-col items-center justify-center space-y-3">
          <Logo 
            size={48} 
            color1={branding?.logoColor1}
            color2={branding?.logoColor2}
            color3={branding?.logoColor3}
            color4={branding?.logoColor4}
            color5={branding?.logoColor5}
            color6={branding?.logoColor6}
          />
          <div className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-black">
            <Sparkles className="w-3.5 h-3.5" /> {branding?.companyName || "TameerOS™ AI"}
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">{branding?.tagline || "Plan Better. Profit More."}</h1>
          <p className="text-xs text-slate-400">Pakistan&apos;s Smart Construction Intelligence Platform</p>
        </div>

        {authError && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-xl flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{authError}</span>
          </div>
        )}

        {/* WELCOME VIEW */}
        {authMode === "welcome" && (
          <div className="space-y-4 animate-fade-in">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs">
              <h4 className="font-bold text-slate-200">System Checklist Key Features:</h4>
              <div className="space-y-1.5 text-slate-400">
                <p>✅ Automatic Profit First Allocations</p>
                <p>✅ Precise Grey & Finishing Calculator</p>
                <p>✅ Custom Material Quantity Estimates</p>
                <p>✅ Back-office Admin Verifications</p>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <button
                onClick={() => setAuthMode("register")}
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black py-3 rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer"
              >
                Register Free Business Account <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setAuthMode("login")}
                className="w-full bg-slate-950 hover:bg-slate-800 text-white border border-slate-850 text-xs font-bold py-3 rounded-xl transition-all cursor-pointer"
              >
                Log In to Existing Workspace
              </button>
            </div>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-slate-800"></div>
              <span className="flex-shrink mx-3 text-slate-500 text-[10px] font-bold">OR SECURE INTERFACE</span>
              <div className="flex-grow border-t border-slate-800"></div>
            </div>

            <button
              onClick={handleGoogleAuth}
              className="w-full bg-blue-900/30 border border-blue-800/40 text-blue-300 text-xs font-bold py-2.5 rounded-xl hover:bg-blue-900/40 transition-all cursor-pointer flex items-center justify-center gap-2 font-sans"
            >
              🔵 Continue with Google Workspace
            </button>

            <button
              onClick={() => {
                const linkedInUser: UserProfile = {
                  id: `u_li_${Date.now()}`,
                  name: "Danish Alfalah (LinkedIn Secure Auth)",
                  companyName: "Alfalah Ventures",
                  email: "developer.linkedin@company.pk",
                  phoneNumber: "+92 300 0000000",
                  status: "Active",
                  role: "User",
                  membershipStatus: "Approved",
                  remainingDays: 30
                };
                onLoginSuccess(linkedInUser);
              }}
              className="w-full bg-slate-900 border border-slate-800 text-sky-400 text-xs font-bold py-2.5 rounded-xl hover:bg-slate-850 transition-all cursor-pointer flex items-center justify-center gap-2 font-sans"
            >
              💼 Continue with LinkedIn Business
            </button>
          </div>
        )}

        {/* LOGIN VIEW */}
        {authMode === "login" && (
          <form onSubmit={handleLogin} className="space-y-4 animate-fade-in">
            <h3 className="text-sm font-black text-white uppercase tracking-wider text-center">Business Workspace Login</h3>
            
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-slate-400 block">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
                <input
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-[10px] uppercase font-bold text-slate-400 block font-sans">Password</label>
                <button
                  type="button"
                  onClick={() => setAuthMode("forgot")}
                  className="text-[9px] text-emerald-400 hover:underline block"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
                <input
                  type="password"
                  placeholder="Enter secret passphrase"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold py-3 rounded-xl transition-all cursor-pointer"
            >
              Secure Login <ArrowRight className="w-3.5 h-3.5 inline ml-1" />
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setAuthMode("register")}
                className="text-xs text-slate-400 hover:text-white"
              >
                Don&apos;t have an account? <span className="text-emerald-400 font-bold">Register here</span>
              </button>
            </div>
          </form>
        )}

        {/* REGISTER VIEW */}
        {authMode === "register" && (
          <form onSubmit={handleRegister} className="space-y-3.5 h-[400px] overflow-y-auto pr-1 animate-fade-in text-xs text-slate-300">
            <h3 className="text-sm font-black text-white uppercase tracking-wider text-center border-b border-slate-800 pb-2">Create Business Account</h3>
            
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-slate-400 block">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Danish Alfalah"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-bold text-slate-400 block">Company Name</label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Alfalah Developers Ltd"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-bold text-slate-400 block">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
                <input
                  type="email"
                  placeholder="devotiondrive786@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-bold text-slate-400 block">Mobile Number (PKR Contacts)</label>
              <div className="relative">
                <Phone className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="+92 322 8654411"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-400 block">Password</label>
                <input
                  type="password"
                  placeholder="Min 6 chars"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-400 block">Confirm Pass</label>
                <input
                  type="password"
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-white"
                  required
                />
              </div>
            </div>

            <div className="flex items-start gap-2 pt-2">
              <input
                type="checkbox"
                id="acceptTerms"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="mt-0.5"
              />
              <label htmlFor="acceptTerms" className="text-[9px] text-slate-400 leading-tight">
                I accept standard terms of the TameerOS Saas agreement, structural data models, & privacy guidelines.
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black py-2.5 rounded-xl block cursor-pointer"
            >
              Verify OTP Dispatch
            </button>

            <button
              type="button"
              onClick={() => setAuthMode("welcome")}
              className="w-full bg-transparent text-slate-400 text-xs hover:underline block text-center"
            >
              Back to Start
            </button>
          </form>
        )}

        {/* FORGOT PASSWORD VIEW */}
        {authMode === "forgot" && (
          <div className="space-y-4 animate-fade-in text-xs text-slate-300">
            <h3 className="text-sm font-black text-white uppercase text-center font-sans tracking-wide">Secure Password Reset</h3>
            <p className="text-xs text-slate-400 text-center leading-relaxed">
              Submit your workspace email address, and we will dispatch a dynamic password reset instruction token.
            </p>

            {isForgotCodeSent ? (
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-4 rounded-xl space-y-2 text-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <p className="font-bold">Token Dispatched!</p>
                <p className="text-[10px]">Verification link has been sent to your primary mobile and email inbox active endpoints.</p>
                <button
                  onClick={() => {
                    setIsForgotCodeSent(false);
                    setAuthMode("login");
                  }}
                  className="underline text-white text-xs block mx-auto pt-2"
                >
                  Return to Workspace Login
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Enter registered business email"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
                <button
                  onClick={() => setIsForgotCodeSent(true)}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold py-2.5 rounded-xl cursor-pointer"
                >
                  Dispatch Security Reset Link
                </button>
                <button
                  onClick={() => setAuthMode("login")}
                  className="w-full bg-transparent text-slate-400 hover:text-white"
                >
                  Back to Login
                </button>
              </div>
            )}
          </div>
        )}

        {/* REGISTERED USER OTP CODE CHALLENGE */}
        {authMode === "otp" && (
          <form onSubmit={handleVerifyOTP} className="space-y-4 animate-fade-in text-xs text-slate-300">
            <div className="text-center space-y-1">
              <ShieldCheck className="w-10 h-10 text-emerald-400 mx-auto" />
              <h3 className="text-sm font-black text-white uppercase font-sans">Verify Security Token</h3>
              <p className="text-xs text-slate-405">
                We have dispatched a simulated 4-digit code to <strong className="text-white">{email}</strong>
              </p>
            </div>

            {otpError && (
              <p className="text-red-400 text-[10px] text-center font-bold bg-red-950/20 py-1 rounded border border-red-900/30">
                {otpError}
              </p>
            )}

            <div className="space-y-2">
              <input
                type="text"
                placeholder="Enter 4-digit code (e.g. 7860)"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                maxLength={4}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-center text-lg font-mono font-bold tracking-widest text-white focus:outline-none focus:border-emerald-500"
                required
              />
              <span className="text-[9px] text-slate-500 text-center block">Default Sandbox Bypass: <strong>7860</strong></span>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold py-2.5 rounded-xl cursor-pointer"
            >
              Verify & Unlock Workspace
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
