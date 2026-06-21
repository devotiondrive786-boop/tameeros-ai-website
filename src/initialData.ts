import { Financials, AccountAllocation, Expense, Employee, Campaign, Reminder, Goal, ChatMessage, Property, Project, MaterialRate, LaborRate, UserProfile, ActivityLog, BlogPost, FAQItem } from "./types";

export const initialFinancials: Financials = {
  revenueToday: 1200000,
  revenueThisMonth: 12500000,
  profitThisMonth: 1850000,
  cashAvailable: 4250000,
  disciplineScore: 84,
  expenseRatio: 65,
  growthScore: 78,
  taxAccount: 950000,
  marketingAccount: 620000,
  profitAccount: 1100000,
  payrollAccount: 1350000,
  operationsAccount: 1470000,
  taxYtd: 1875000,
  taxLiabilityEstimated: 2100000
};

export const initialAllocations: AccountAllocation = {
  taxPercent: 15,
  marketingPercent: 10,
  profitPercent: 10,
  payrollPercent: 25,
  operationsPercent: 40
};

export const initialExpenses: Expense[] = [
  {
    id: "exp_1",
    title: "Mughal Steel Construction Foundation Rebar Supply",
    amount: 450000,
    category: "Essential",
    account: "Operations Account",
    date: "2026-06-19",
    status: "Approved",
    vendor: "Mughal Steel Ltd"
  },
  {
    id: "exp_2",
    title: "Star Marketing Booking Agent commission",
    amount: 185000,
    category: "Growth",
    account: "Marketing Account",
    date: "2026-06-18",
    status: "Approved",
    vendor: "Star Marketing Ltd"
  },
  {
    id: "exp_3",
    title: "Luxury Leather VIP Sofa set for Site Office lobby",
    amount: 120000,
    category: "Not Required Now",
    account: "Operations Account",
    date: "2026-06-17",
    status: "Blocked",
    vendor: "Royal Elite Furniture"
  },
  {
    id: "exp_4",
    title: "High-precision Site Survey Drones & GPS mapping kit rental",
    amount: 45000,
    category: "Essential",
    account: "Operations Account",
    date: "2026-06-15",
    status: "Approved",
    vendor: "SurveyTech Pakistan"
  },
  {
    id: "exp_5",
    title: "Premium CRM software for property installment tracking",
    amount: 55000,
    category: "Not Required Now",
    account: "Operations Account",
    date: "2026-06-21",
    status: "Pending",
    vendor: "PropTech Hub"
  },
  {
    id: "exp_6",
    title: "Construction Site Labor supervisor weekly incentive bonus",
    amount: 35000,
    category: "Growth",
    account: "Payroll Account",
    date: "2026-06-20",
    status: "Approved",
    vendor: "Ali Hassan Site Supervisor"
  }
];

export const initialEmployees: Employee[] = [
  {
    id: "emp_1",
    name: "Muhammad Ahmed",
    role: "Senior Structural Engineer",
    salary: 180000,
    attendance: "98%",
    isOptimized: false
  },
  {
    id: "emp_2",
    name: "Fatima Khan",
    role: "Property Site Sales Liaison",
    salary: 65000,
    attendance: "95%",
    isOptimized: false
  },
  {
    id: "emp_3",
    name: "Zainab Bibi",
    role: "Senior Architectural Drafter",
    salary: 95000,
    attendance: "96%",
    isOptimized: false
  },
  {
    id: "emp_4",
    name: "Bilal Shakoor",
    role: "Assistant Site Supervisor",
    salary: 55000,
    attendance: "99%",
    isOptimized: false
  }
];

export const initialCampaigns: Campaign[] = [
  {
    id: "camp_1",
    name: "Metro Town Commercial Plot Bookings Ad",
    budget: 350000,
    spent: 180000,
    roi: 4.8,
    leadsGenerated: 1200,
    status: "Active"
  },
  {
    id: "camp_2",
    name: "Luxury Living Apartments Digital Launch",
    budget: 150000,
    spent: 150000,
    roi: 2.1,
    leadsGenerated: 430,
    status: "Completed"
  },
  {
    id: "camp_3",
    name: "Plaza Broker Outbound Cold-Call Campaign",
    budget: 120000,
    spent: 40000,
    roi: 0.9,
    leadsGenerated: 85,
    status: "Active"
  }
];

export const initialReminders: Reminder[] = [
  {
    id: "rem_1",
    title: "FBR Property Withholding Tax (WHT) Quarter Filing",
    dueDate: "2026-06-30",
    amount: 250000,
    completed: false
  },
  {
    id: "rem_2",
    title: "Punjab Revenue Authority (PRA) Site Construction Services Tax return",
    dueDate: "2026-06-25",
    amount: 140000,
    completed: false
  },
  {
    id: "rem_3",
    title: "LDA Plaza Commercialization NOC Annual Renewal Fee",
    dueDate: "2026-07-15",
    amount: 85000,
    completed: true
  }
];

export const initialGoals: Goal = {
  revenueGoal: 20000000,
  profitGoal: 3000000,
  expenseLimit: 13000000,
  savingsGoal: 2500000
};

export const initialChatHistory: ChatMessage[] = [
  {
    id: "chat_1",
    role: "assistant",
    content: "Assalam-o-Alaikum! Welcome to your **TameerOS Losses Into Profits AI CFO Advisor** tailored for Real Estate development and construction cashflows.\n\nI have scanned your project ledger. Your **Financial Discipline Score** is **84/100**. This is strong, but you have a deficit of Rs. 110,000 in your FBR Property Tax Reserve.\n\nAsk me anything about your site operations, booking commission ROIs, or concrete vendor budgets!",
    timestamp: "10:00 AM"
  }
];

export const initialProperties: Property[] = [
  {
    id: "prop_1",
    name: "Centaurus Residencia, Islamabad",
    type: "Apartment",
    unitNumber: "Suite 508-B",
    acquisitionCost: 18500000,
    monthlyRent: 145000,
    monthlyMaintenance: 18500,
    status: "Rented",
    tenantName: "Brig. (R) Tariq Mahmood"
  },
  {
    id: "prop_2",
    name: "Emaar Canyon Views, Karachi",
    type: "Villa",
    unitNumber: "Villa 24-C",
    acquisitionCost: 42000000,
    monthlyRent: 320000,
    monthlyMaintenance: 35000,
    status: "Rented",
    tenantName: "Dr. Ayesha Siddiqui"
  },
  {
    id: "prop_3",
    name: "Giga Mall Extension Plaza, DHA Ph 2 Islamabad",
    type: "Retail",
    unitNumber: "Shop G-12",
    acquisitionCost: 15000000,
    monthlyRent: 110000,
    monthlyMaintenance: 12000,
    status: "Vacant"
  },
  {
    id: "prop_4",
    name: "Gulberg Heights Office Suite, Lahore",
    type: "Commercial",
    unitNumber: "Office 302",
    acquisitionCost: 22500000,
    monthlyRent: 180000,
    monthlyMaintenance: 20000,
    status: "Under Maintenance"
  }
];

export const initialProjects: Project[] = [
  {
    id: "proj_1",
    name: "Murree Hills Resort Enclave",
    clientName: "Al-Bari Developers & Co.",
    location: "Kashmir Point, Murree",
    type: "Architecture",
    sellingPrice: 45000000,
    estimatedCost: 32000000,
    profitMargin: 28.8,
    startDate: "2026-01-15",
    completionDate: "2027-06-30",
    status: "Active",
    currentExpenses: 12400000,
    actualProfit: 3500000,
    cashFlow: 18200000
  },
  {
    id: "proj_2",
    name: "Bahria Town Commercial Sector",
    clientName: "Siddique Trade Center",
    location: "Phase 8, Rawalpindi",
    type: "Construction",
    sellingPrice: 85000000,
    estimatedCost: 65000000,
    profitMargin: 23.5,
    startDate: "2025-08-10",
    completionDate: "2026-12-15",
    status: "Active",
    currentExpenses: 45000000,
    actualProfit: 8000000,
    cashFlow: 22000000
  },
  {
    id: "proj_3",
    name: "DHA Phase 6 Residential Block",
    clientName: "Brig. (R) Jawad Naeem",
    location: "DHA Phase 6, Lahore",
    type: "Residential",
    sellingPrice: 28000000,
    estimatedCost: 21000000,
    profitMargin: 25.0,
    startDate: "2026-03-01",
    completionDate: "2026-11-20",
    status: "Active",
    currentExpenses: 4800000,
    actualProfit: 1200000,
    cashFlow: 15000000
  }
];

export const initialMaterialRates: MaterialRate[] = [
  { id: "mat_1", name: "Cement (Mughal / Falcon)", category: "Structures", unit: "per Bag", rate: 1450, lastUpdated: "2026-06-21" },
  { id: "mat_2", name: "Grade 60 Steel Rebar (Amreli / Mughal)", category: "Structures", unit: "per Ton", rate: 265000, lastUpdated: "2026-06-21" },
  { id: "mat_3", name: "Ravi Sand (Fine-Grade concrete)", category: "Structures", unit: "per Truck (Trolley)", rate: 18000, lastUpdated: "2026-06-20" },
  { id: "mat_4", name: "Crushed Stone (Sargodha / Margalla)", category: "Structures", unit: "per Truck (Trolley)", rate: 32000, lastUpdated: "2026-06-19" },
  { id: "mat_5", name: "A-Grade Red Clay Bricks", category: "Structures", unit: "per 1,000 Bricks", rate: 14000, lastUpdated: "2026-06-21" },
  { id: "mat_6", name: "Premium Interior Emulsion Paint", category: "Finishes", unit: "per Drum", rate: 24500, lastUpdated: "2026-06-18" },
  { id: "mat_7", name: "Porcelain Floor Tiles (60x60 cm)", category: "Finishes", unit: "per Box", rate: 3800, lastUpdated: "2026-06-20" },
  { id: "mat_8", name: "Copper Wiring (Pakistan Cables)", category: "Services", unit: "per Coil", rate: 16500, lastUpdated: "2026-06-21" },
  { id: "mat_9", name: "PPRC Plumbing Pipes (Beta/Popular)", category: "Services", unit: "per Length", rate: 1250, lastUpdated: "2026-06-19" }
];

export const initialLaborRates: LaborRate[] = [
  { id: "lab_1", role: "Mason (Raj-Mistry)", category: "Masonry", unit: "per Day", rate: 2200 },
  { id: "lab_2", role: "Unskilled Worker (Mazdoor)", category: "Masonry", unit: "per Day", rate: 1200 },
  { id: "lab_3", role: "Licensed Electrician", category: "Electrical", unit: "per Day", rate: 2500 },
  { id: "lab_4", role: "Plumbing Contractor", category: "Plumbing", unit: "per Day", rate: 2400 },
  { id: "lab_5", role: "Tile Fixer Specialist", category: "Finishing", unit: "per Sq.Ft", rate: 65 },
  { id: "lab_6", role: "Plaster & Paint Crew", category: "Finishing", unit: "per Sq.Ft", rate: 45 }
];

export const initialUsers: UserProfile[] = [
  { id: "usr_1", name: "Danish Alfalah", companyName: "Tameer Developers Ltd", email: "devotiondrive786@gmail.com", phoneNumber: "+92 300 1234567", status: "Active", role: "User", membershipStatus: "Approved", remainingDays: 28 },
  { id: "usr_2", name: "Zubair Siddique", companyName: "Siddique Trade Associates", email: "zubair@siddiquebuilds.com", phoneNumber: "+92 321 5566778", status: "Active", role: "User", membershipStatus: "Pending", remainingDays: 0 },
  { id: "usr_3", name: "Jawad Naeem", companyName: "Naeem Homes & Contractors", email: "jawad@naeemhomes.pk", phoneNumber: "+92 312 9900112", status: "Active", role: "User", membershipStatus: "Approved", remainingDays: 14 },
  { id: "usr_4", name: "Kamran Shah", companyName: "Margalla Vista Enclaves", email: "kamran@margallavista.com", phoneNumber: "+92 333 4445556", status: "Suspended", role: "User", membershipStatus: "Rejected", remainingDays: 0 }
];

export const initialActivityLogs: ActivityLog[] = [
  { id: "log_1", timestamp: "10:42 AM", userName: "Danish Alfalah", action: "Created project 'Murree Hills Resort Enclave'" },
  { id: "log_2", timestamp: "11:15 AM", userName: "Danish Alfalah", action: "Generated 5M Marla Grey Structure BOQ Report" },
  { id: "log_3", timestamp: "12:02 PM", userName: "System", action: "Processed recurring Profit First 10% auto-split allocation" },
  { id: "log_4", timestamp: "02:30 PM", userName: "Danish Alfalah", action: "Updated Live Material Rate: Steel rebar" },
  { id: "log_5", timestamp: "03:10 PM", userName: "Zubair Siddique", action: "Uploaded JazzCash payment receipt Rs. 10,000 for verification" }
];

export const initialBlogPosts: BlogPost[] = [
  { id: "post_1", title: "Navigating Steel Price Volatility in Pakistan", excerpt: "How developers are locking in rates and optimizing structure structural specs.", content: "Inside the Pak-Steel ecosystem, daily fluctuations can erode up to 12% of structural profitability. We explore forward purchase contracts and how TameerOS help manage these margins...", date: "2026-06-15", author: "CFO Advisor" },
  { id: "post_2", title: "Why the Profit First Method Beats Conventional Cost-Plus Contracts", excerpt: "Conventional builders allocate after spending. TameerOS teaches you to isolate your profit first.", content: "If you spend first and count the leftovers, you will always run at a deficit. Standard construction models are notoriously leaky. Isolating 10% first alters project priority list completely...", date: "2026-06-10", author: "Accounting Team" }
];

export const initialFAQs: FAQItem[] = [
  { id: "faq_1", question: "How does TameerOS™ AI calculate FBR Property Tax witholding?", answer: "TameerOS™ AI assesses your project type (Residential vs Commercial) and client status, applying the active withholding guidelines in our live database, and prompts an automatic 15% allocation reserve inside your specialized Tax holding account instantly." },
  { id: "faq_2", question: "Can I manage projects in cities other than Lahore or Islamabad?", answer: "Yes! You can specify any regional locations. The construction calculator supports regional material coefficients and transport rate modifiers for all major urban and remote hubs in Pakistan." },
  { id: "faq_3", question: "What is the premium Rs. 10,000 subscription verification duration?", answer: "Standard reviews of your direct JazzCash or Bank Transfer transaction screenshot occur within 30 minutes. You can also simulate approval instantly using our Admin controller panel." }
];


