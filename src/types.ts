export interface RealEstateProject {
  id: string;
  name: string;
  developerName: string;
  location: string;
  city: string;
  status: "Planning" | "Launched" | "Under Construction" | "Completed";
  totalArea: string; // e.g. "12 Kanal" or "45,000 Sq.Ft"
  launchDate: string;
  projectType: "Commercial" | "Residential";
  // Commercial specifications
  buildingName?: string;
  totalFloors?: number;
  totalShops?: number;
  totalOffices?: number;
  totalApartments?: number;
}

export interface ProjectUnit {
  id: string;
  projectId: string; // references RealEstateProject
  projectName: string; // cache project name
  unitType: "Shop" | "Office" | "Apartment" | "Plot";
  unitNumber: string; // e.g., "Shop-101", "Plot-45"
  floorNumber?: string; // commercial
  block?: string; // e.g., "A-Block", "B-Block"
  facing?: string; // e.g., "Corner", "Main Boulevard"
  corner?: boolean;
  doubleRoad?: boolean;
  parkFacing?: boolean;
  mainBoulevard?: boolean;
  commercialFacing?: boolean;
  possessionReady?: boolean;
  size: string; // e.g., "5 Marla" or "320 Sq.Ft"
  sellingRate: number; // rate per Sq.Ft or Marla
  costPrice: number;
  sellingPrice: number;
  bookingAmount: number;
  monthlyInstallment: number;
  status: "Available" | "Reserved" | "Sold";
}

export interface PropertySale {
  id: string;
  buyerName: string;
  cnic: string;
  mobileNumber: string;
  projectId: string;
  projectName: string;
  unitId: string;
  unitNumber: string;
  unitType: string;
  saleDate: string;
  salePrice: number;
  paymentPlan: string; // payment details
  allocatedAmounts?: { [headId: string]: number }; // allocated to different heads
}

export interface RevenueHead {
  id: string;
  name: string;
  percentage: number;
  balance: number;
  enabled: boolean;
  order: number;
  purpose: string;
  locked: boolean;
}

export interface Lead {
  id: string;
  fullName: string;
  mobileNumber: string;
  email: string;
  companyName?: string;
  leadSource: "Facebook" | "Google" | "YouTube" | "TikTok" | "Website" | "Referral";
  status: "New Lead" | "Interested Buyer" | "Investor" | "Follow-Up" | "Site Visit Done";
  projectNameOfInterest?: string;
  notes?: string;
  createdAt: string;
}

export interface Investor {
  id: string;
  name: string;
  investmentAmount: number;
  sharePercentage: number;
  profitShare: number;
  payoutHistory: { id: string; date: string; amount: number; description: string }[];
}

export interface Campaign {
  id: string;
  name: string;
  budget: number;
  spent: number;
  roi: number; // multiplier e.g. 3.4x
  leadsGenerated: number;
  status: "Active" | "Completed" | "Paused";
}

export interface UserProfile {
  id: string;
  name: string;
  companyName: string;
  email: string;
  phoneNumber: string;
  status: "Active" | "Suspended";
  role: "User" | "Admin";
  membershipStatus: "None" | "Pending" | "Approved" | "Rejected";
  remainingDays: number;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  userName: string;
  action: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface BrandingConfig {
  companyName: string;
  tagline: string;
  primaryColor: string; // "emerald", "sky", "terracotta", "mint", "amethyst", "custom"
  logoColor1: string;
  logoColor2: string;
  logoColor3: string;
  logoColor4: string;
  logoColor5: string;
  logoColor6: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
}

export interface AdminUser {
  email: string;
  role: "Super Admin" | "Finance Admin" | "Sales Admin" | "Marketing Admin" | "Project Admin";
}

export interface MaterialRate {
  id: string;
  name: string;
  unit: string;
  rate: number;
  lastUpdated: string;
  category?: string;
}

export interface LaborRate {
  id: string;
  role: string;
  unit: string;
  rate: number;
  lastUpdated: string;
  category?: string;
}

export interface Financials {
  revenueToday: number;
  revenueThisMonth: number;
  profitThisMonth: number;
  cashAvailable: number;
  taxAccount: number;
  marketingAccount: number;
  profitAccount: number;
  payrollAccount: number;
  operationsAccount: number;
  disciplineScore: number;
}

export interface TaxRule {
  id: string;
  name: string;
  authority: "FBR" | "PRA" | "SRB" | "KPRA" | "BRA" | "ICT";
  taxType: "CGT" | "236C" | "236K" | "ServiceTax" | "DeveloperService" | "ConstructionService" | "MarketingService" | "Consultancy" | "ProjectManagement" | "Withholding";
  province: "Punjab" | "Sindh" | "KPK" | "Balochistan" | "Islamabad";
  filerRate: number; // percentage
  nonFilerRate: number; // percentage
  effectiveFrom: string;
  isActive: boolean;
  category: "Buyer" | "Seller" | "Developer" | "Service" | "Other";
}

export interface TaxLog {
  id: string;
  timestamp: string;
  adminEmail: string;
  action: string; // e.g. "Create Rule", "Edit Rule", "Sync"
  details: string;
}

export interface ProjectTaxStats {
  projectId: string;
  projectName: string;
  totalTaxLiability: number;
  taxPaid: number;
  taxRemaining: number;
  taxForecast: number;
  complianceStatus: "Compliant" | "Watchlist" | "Risk";
}

export interface TaxNotification {
  id: string;
  title: string;
  body: string;
  timestamp: string;
  type: "RuleChange" | "Deadline" | "ComplianceRisk" | "RegulatoryUpdate";
  unread: boolean;
}

