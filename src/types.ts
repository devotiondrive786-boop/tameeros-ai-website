export interface Financials {
  revenueToday: number;
  revenueThisMonth: number;
  profitThisMonth: number;
  cashAvailable: number;
  disciplineScore: number;
  expenseRatio: number;
  growthScore: number;
  taxAccount: number;
  marketingAccount: number;
  profitAccount: number;
  payrollAccount: number;
  operationsAccount: number;
  taxYtd: number;
  taxLiabilityEstimated: number;
}

export interface AccountAllocation {
  taxPercent: number;
  marketingPercent: number;
  profitPercent: number;
  payrollPercent: number;
  operationsPercent: number;
}

export interface RevenueHead {
  id: string;
  name: string;
  percentage: number;
  balance: number;
  enabled: boolean;
  order: number;
  purpose: string;
}

export type ExpenseCategory = "Essential" | "Growth" | "Not Required Now";

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  account: string;
  date: string;
  status: "Approved" | "Blocked" | "Pending";
  vendor?: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  salary: number;
  attendance: string; // "98%"
  isOptimized?: boolean;
}

export interface Campaign {
  id: string;
  name: string;
  budget: number;
  spent: number;
  roi: number; // e.g. 2.4 (2.4x)
  leadsGenerated: number;
  status: "Active" | "Completed" | "Paused";
}

export interface Reminder {
  id: string;
  title: string;
  dueDate: string;
  amount: number;
  completed: boolean;
}

export interface Goal {
  revenueGoal: number;
  profitGoal: number;
  expenseLimit: number;
  savingsGoal: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface Leak {
  id: string;
  title: string;
  description: string;
  severity: "warning" | "danger";
  account: string;
  amountStr: string;
  action: string;
}

export interface Property {
  id: string;
  name: string;
  type: "Residential" | "Commercial" | "Apartment" | "Villa" | "Retail";
  unitNumber: string;
  acquisitionCost: number;
  monthlyRent: number;
  monthlyMaintenance: number;
  status: "Rented" | "Vacant" | "Under Maintenance" | "Sold Out";
  tenantName?: string;
}

export interface WorkforceSuggestion {
  id: string;
  task: string;
  role: string;
  automationPath: string;
  potentialSavingStr: string;
  feasibility: "High" | "Medium" | "Low";
}

export interface Project {
  id: string;
  name: string;
  clientName: string;
  location: string;
  type: "Residential" | "Commercial" | "Industrial" | "Interior Design" | "Architecture" | "Construction";
  sellingPrice: number;
  estimatedCost: number;
  profitMargin: number; // calculated or inputted
  startDate: string;
  completionDate: string;
  status: "Active" | "Completed" | "On Hold";
  currentExpenses: number;
  actualProfit: number;
  cashFlow: number;
}

export interface MaterialRate {
  id: string;
  name: string;
  category: "Structures" | "Finishes" | "Services";
  unit: string;
  rate: number;
  lastUpdated: string;
}

export interface LaborRate {
  id: string;
  role: string;
  category: "Masonry" | "Electrical" | "Plumbing" | "Finishing";
  unit: string;
  rate: number;
}

export interface BOQItem {
  id: string;
  category: string;
  description: string;
  unit: string;
  quantity: number;
  rate: number;
  amount: number;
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
  primaryColor: string; // e.g. "emerald", "sky", "terracotta", "custom"
  logoColor1: string; // orange grad start
  logoColor2: string; // orange grad end
  logoColor3: string; // red grad start
  logoColor4: string; // red grad end
  logoColor5: string; // blue grad start
  logoColor6: string; // blue grad end
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
}


