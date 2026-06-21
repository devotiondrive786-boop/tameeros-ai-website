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
  MaterialRate,
  LaborRate
} from "./types";

export const initialProjects: RealEstateProject[] = [
  {
    id: "proj_1",
    name: "Gulberg Heights Premium Sector",
    developerName: "Dil Nawaz Builders",
    location: "Main Boulevard Gulberg",
    city: "Lahore",
    status: "Launched",
    totalArea: "10 Kanal",
    launchDate: "2026-03-01",
    projectType: "Commercial",
    buildingName: "Gulberg Heights Tower A",
    totalFloors: 12,
    totalShops: 45,
    totalOffices: 24,
    totalApartments: 40
  },
  {
    id: "proj_2",
    name: "Margalla Vista Enclaves",
    developerName: "Margalla Developers Group",
    location: "Sector D-12, Margalla Road",
    city: "Islamabad",
    status: "Under Construction",
    totalArea: "160 Kanal",
    launchDate: "2025-11-20",
    projectType: "Residential"
  },
  {
    id: "proj_3",
    name: "Emaar Oceanfront Signature Tower",
    developerName: "Oceanfront Associates & Co.",
    location: "DHA Phase 8 Giga Marina",
    city: "Karachi",
    status: "Planning",
    totalArea: "5 Kanal",
    launchDate: "2026-09-15",
    projectType: "Commercial",
    buildingName: "Signature Marina Plaza",
    totalFloors: 25,
    totalShops: 12,
    totalOffices: 80,
    totalApartments: 50
  },
  {
    id: "proj_4",
    name: "Chenab Clocktower Landmark Valley",
    developerName: "Chenab Builders & Holdings",
    location: "Sargodha Road Interchange",
    city: "Faisalabad",
    status: "Launched",
    totalArea: "24 Kanal",
    launchDate: "2026-05-10",
    projectType: "Commercial",
    buildingName: "Chenab Executive Arcade",
    totalFloors: 8,
    totalShops: 60,
    totalOffices: 30,
    totalApartments: 20
  }
];

export const initialUnits: ProjectUnit[] = [
  // Commercial units for Gulberg Heights (proj_1)
  {
    id: "unit_1_1",
    projectId: "proj_1",
    projectName: "Gulberg Heights Premium Sector",
    unitType: "Shop",
    unitNumber: "Shop G-12",
    floorNumber: "Ground Floor",
    block: "Block A",
    facing: "Main Boulevard Facing",
    corner: true,
    doubleRoad: false,
    parkFacing: false,
    mainBoulevard: true,
    commercialFacing: true,
    possessionReady: false,
    size: "350 Sq.Ft",
    sellingRate: 45000,
    costPrice: 9000000,
    sellingPrice: 15750000,
    bookingAmount: 1575000,
    monthlyInstallment: 150000,
    status: "Available"
  },
  {
    id: "unit_1_2",
    projectId: "proj_1",
    projectName: "Gulberg Heights Premium Sector",
    unitType: "Shop",
    unitNumber: "Shop F-08",
    floorNumber: "1st Floor",
    block: "Block B",
    facing: "Atrium Corner",
    corner: true,
    doubleRoad: false,
    parkFacing: false,
    mainBoulevard: false,
    commercialFacing: true,
    possessionReady: false,
    size: "280 Sq.Ft",
    sellingRate: 35000,
    costPrice: 6000000,
    sellingPrice: 9800000,
    bookingAmount: 1000000,
    monthlyInstallment: 100000,
    status: "Sold"
  },
  {
    id: "unit_1_3",
    projectId: "proj_1",
    projectName: "Gulberg Heights Premium Sector",
    unitType: "Office",
    unitNumber: "Office 302",
    floorNumber: "3rd Floor",
    block: "Block B",
    facing: "Margalla Mountain View",
    corner: false,
    doubleRoad: false,
    parkFacing: false,
    mainBoulevard: true,
    commercialFacing: true,
    possessionReady: false,
    size: "850 Sq.Ft",
    sellingRate: 20050,
    costPrice: 11000000,
    sellingPrice: 17042500,
    bookingAmount: 2500000,
    monthlyInstallment: 200000,
    status: "Reserved"
  },
  {
    id: "unit_1_4",
    projectId: "proj_1",
    projectName: "Gulberg Heights Premium Sector",
    unitType: "Apartment",
    unitNumber: "Apt 805",
    floorNumber: "8th Floor",
    block: "Block A",
    facing: "Sunset Facing",
    corner: false,
    doubleRoad: false,
    parkFacing: true,
    mainBoulevard: false,
    commercialFacing: false,
    possessionReady: false,
    size: "1200 Sq.Ft",
    sellingRate: 18000,
    costPrice: 14000000,
    sellingPrice: 21600000,
    bookingAmount: 3000000,
    monthlyInstallment: 250000,
    status: "Available"
  },

  // Residential units for Margalla Vista Enclaves (proj_2)
  {
    id: "unit_2_1",
    projectId: "proj_2",
    projectName: "Margalla Vista Enclaves",
    unitType: "Plot",
    unitNumber: "Plot 145",
    block: "A-Block",
    facing: "Park Facing Corner",
    corner: true,
    doubleRoad: true,
    parkFacing: true,
    mainBoulevard: true,
    commercialFacing: false,
    possessionReady: true,
    size: "10 Marla",
    sellingRate: 1800000,
    costPrice: 12000000,
    sellingPrice: 18000000,
    bookingAmount: 1800000,
    monthlyInstallment: 180000,
    status: "Sold"
  },
  {
    id: "unit_2_2",
    projectId: "proj_2",
    projectName: "Margalla Vista Enclaves",
    unitType: "Plot",
    unitNumber: "Plot 2029",
    block: "C-Block",
    facing: "Standard East-Bay",
    corner: false,
    doubleRoad: false,
    parkFacing: false,
    mainBoulevard: false,
    commercialFacing: false,
    possessionReady: false,
    size: "5 Marla",
    sellingRate: 1500000,
    costPrice: 5000000,
    sellingPrice: 7500000,
    bookingAmount: 750000,
    monthlyInstallment: 75000,
    status: "Available"
  },
  {
    id: "unit_4_1",
    projectId: "proj_4",
    projectName: "Chenab Clocktower Landmark Valley",
    unitType: "Shop",
    unitNumber: "Shop LG-04",
    floorNumber: "Lower Ground",
    block: "Block A",
    facing: "Sargodha Road Interchange main view",
    corner: true,
    doubleRoad: true,
    parkFacing: false,
    mainBoulevard: true,
    commercialFacing: true,
    possessionReady: false,
    size: "450 Sq.Ft",
    sellingRate: 50000,
    costPrice: 12000000,
    sellingPrice: 22500000,
    bookingAmount: 2250000,
    monthlyInstallment: 225000,
    status: "Available"
  }
];

export const initialSales: PropertySale[] = [
  {
    id: "sale_1",
    buyerName: "Brigadier (R) Tariq Mahmood",
    cnic: "37405-1928371-5",
    mobileNumber: "+92 300 8554411",
    projectId: "proj_1",
    projectName: "Gulberg Heights Premium Sector",
    unitId: "unit_1_2",
    unitNumber: "Shop F-08",
    unitType: "Shop",
    saleDate: "2026-06-15",
    salePrice: 9800000,
    paymentPlan: "Monthly Installments Plan (36 Months)"
  },
  {
    id: "sale_2",
    buyerName: "Dr. Ayesha Siddiqui",
    cnic: "35201-9081234-2",
    mobileNumber: "+92 321 4455822",
    projectId: "proj_2",
    projectName: "Margalla Vista Enclaves",
    unitId: "unit_2_1",
    unitNumber: "Plot 145",
    unitType: "Plot",
    saleDate: "2026-06-19",
    salePrice: 18000000,
    paymentPlan: "Lump Sum 100% Cash Transfer"
  }
];

export const initialRevenueHeads: RevenueHead[] = [
  { id: "tax", name: "Tax & FBR Levies", percentage: 15, balance: 4170000, enabled: true, order: 1, purpose: "FBR Withholding and regional PRA tax liabilities.", locked: true },
  { id: "marketing", name: "Marketing & Growth Fund", percentage: 10, balance: 2780000, enabled: true, order: 2, purpose: "Facebook/TikTok ad spend and customer retention.", locked: false },
  { id: "agents", name: "Agents & Commissions", percentage: 10, balance: 2780000, enabled: true, order: 3, purpose: "Realtor commissions and referral payouts.", locked: false },
  { id: "profit", name: "Equity Profit Lock", percentage: 10, balance: 2780000, enabled: true, order: 4, purpose: "Firm net earnings and locked reserve equity.", locked: true },
  { id: "labor", name: "Wages & Site Labor", percentage: 20, balance: 5560000, enabled: true, order: 5, purpose: "On-site raw construction workers and engineering wages.", locked: false },
  { id: "materials", name: "Materials & Land Recovery", percentage: 35, balance: 9730000, enabled: true, order: 6, purpose: "Cement/steel inventory buybacks and plot purchase costs.", locked: false }
];

export const initialLeads: Lead[] = [
  {
    id: "lead_1",
    fullName: "Chaudhary Muhammad Rizwan",
    mobileNumber: "+92 300 5551122",
    email: "rizwan@gulberggroup.pk",
    companyName: "Rizwan & Sons Traders",
    leadSource: "Facebook",
    status: "Interested Buyer",
    projectNameOfInterest: "Gulberg Heights Premium Sector",
    notes: "Requires a ground-floor corner shop for cash-and-carry retail.",
    createdAt: "2026-06-20"
  },
  {
    id: "lead_2",
    fullName: "Mian Shafi Ahmed",
    mobileNumber: "+92 322 8882299",
    email: "mian.shafi@alshafitex.com",
    leadSource: "Referral",
    status: "Investor",
    projectNameOfInterest: "Emaar Oceanfront Signature Tower",
    notes: "Interested in co-partnering on 5 full floors of layout space.",
    createdAt: "2026-06-18"
  },
  {
    id: "lead_3",
    fullName: "Zoya Bilal Siddique",
    mobileNumber: "+92 333 4102931",
    email: "zoyabsl@outlook.com",
    leadSource: "TikTok",
    status: "New Lead",
    projectNameOfInterest: "Margalla Vista Enclaves",
    notes: "Called regarding 10 Marla Plot availability schedules.",
    createdAt: "2026-06-21"
  }
];

export const initialInvestors: Investor[] = [
  {
    id: "inv_1",
    name: "Al-Bari Investment Syndicate",
    investmentAmount: 50000000,
    sharePercentage: 25,
    profitShare: 12500000,
    payoutHistory: [
      { id: "po_1_1", date: "2026-04-10", amount: 4000000, description: "Q1 Pro-rata Gulberg Tower Distribution" },
      { id: "po_1_2", date: "2026-06-15", amount: 5000000, description: "Milestone B Booking Lock Dividend" }
    ]
  },
  {
    id: "inv_2",
    name: "Malik Shahrukh (DHA Capital)",
    investmentAmount: 30000000,
    sharePercentage: 15,
    profitShare: 4500000,
    payoutHistory: [
      { id: "po_2_1", date: "2026-05-18", amount: 2500005, description: "Initial Booking Close Cash payout" }
    ]
  }
];

export const initialCampaigns: Campaign[] = [
  { id: "camp_1", name: "Gulberg Heights Ground Floor Booking Ads", budget: 500000, spent: 380000, roi: 5.4, leadsGenerated: 850, status: "Active" },
  { id: "camp_2", name: "Margalla Vista Plot Commercialization TikTok campaign", budget: 300000, spent: 300000, roi: 3.2, leadsGenerated: 1200, status: "Completed" },
  { id: "camp_3", name: "Oceanfront Luxury Marina Flats Booking Funnel", budget: 800000, spent: 150000, roi: 1.8, leadsGenerated: 240, status: "Active" }
];

export const initialUsers: UserProfile[] = [
  { id: "usr_1", name: "Danish Alfalah", companyName: "Dil Nawaz Builders", email: "devotiondrive786@gmail.com", phoneNumber: "+92 322 8654411", status: "Active", role: "User", membershipStatus: "Approved", remainingDays: 360 },
  { id: "usr_2", name: "Mian Dil Nawaz", companyName: "TameerOS Enterprise Group", email: "dilnawaz@tameeros.pk", phoneNumber: "+92 322 8654411", status: "Active", role: "Admin", membershipStatus: "Approved", remainingDays: 999 }
];

export const initialActivityLogs: ActivityLog[] = [
  { id: "log_1", timestamp: "10:14 AM", userName: "Admin System", action: "Pristine Real Estate suite initialized under Corporate TameerOS Branding." },
  { id: "log_2", timestamp: "11:22 AM", userName: "Danish Alfalah", action: "Sold Shop F-08 inside Gulberg Heights Premium Sector. Received Rs. 9,800,000." },
  { id: "log_3", timestamp: "12:05 PM", userName: "System Engine", action: "Automatically split 15% (Rs. 1,470,000) into FBR Tax Reserve and 10% Profit Lock." }
];

export const initialBlogPosts: BlogPost[] = [
  { id: "p1", title: "Why Real Estate Tokenization is Scaling up in Punjab", excerpt: "Mian Dil Nawaz writes on modern white-label proptech fractionalized systems.", content: "Tokenized layouts allow small-scale investors to claim micro-equity in high-ticket commercial properties, guaranteeing automated profit allocations...", date: "2026-06-18", author: "Mian Dil Nawaz" }
];

export const initialFAQs: FAQItem[] = [
  { id: "q1", question: "How does the Auto Profit Allocator work with property sales?", answer: "When any Commercial Shop, Office, Apartment, or Residential Plot status changes to 'SOLD', our transaction system triggers an immediate split of the total sale value across active corporate ledger heads (Tax 15%, Marketing 10%, Agents 10%, Profit 10%, Wages 20%, Materials 35%) completely automatically." }
];

export const initialMaterialRates: MaterialRate[] = [
  { id: "mat_1", name: "Grade-60 Deformed Steel Rebars", unit: "Metric Ton (Ton)", rate: 265000, lastUpdated: "2026-06-21", category: "Structural Steel" },
  { id: "mat_2", name: "Premium Ordinary Portland Cement (OPC)", unit: "50kg Bag", rate: 1480, lastUpdated: "2026-06-21", category: "Cement/Binding" },
  { id: "mat_3", name: "Premium Fine Coarse Sand", unit: "Cubic Feet (CFT)", rate: 105, lastUpdated: "2026-06-20", category: "Aggregates" },
  { id: "mat_4", name: "Margalla Half-Inch Crushed Aggregate", unit: "Cubic Feet (CFT)", rate: 140, lastUpdated: "2026-06-20", category: "Aggregates" },
  { id: "mat_5", name: "Best Quality First-Class Kiln Clay Bricks", unit: "Per 1,000 Bricks", rate: 16000, lastUpdated: "2026-06-21", category: "Masonry Walls" }
];

export const initialLaborRates: LaborRate[] = [
  { id: "lab_1", role: "Specialist Structural Mason (Raj)", unit: "Per Day", rate: 2500, lastUpdated: "2026-06-21", category: "Skilled Labor" },
  { id: "lab_2", role: "Grade-A Steel Fixer Carpenter", unit: "Per Day", rate: 2200, lastUpdated: "2026-06-21", category: "Skilled Labor" },
  { id: "lab_3", role: "Civil Project Coordinator Supervisor", unit: "Per Month Contract", rate: 85000, lastUpdated: "2026-06-18", category: "Project Admin" },
  { id: "lab_4", role: "General Labors/Helpers Team", unit: "Per Day", rate: 1300, lastUpdated: "2026-06-21", category: "Unskilled Helpers" }
];

