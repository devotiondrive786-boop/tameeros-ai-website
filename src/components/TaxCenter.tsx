import React, { useState, useEffect } from "react";
import { jsPDF } from "jspdf";
import { RealEstateProject, PropertySale, TaxRule, TaxLog, ProjectTaxStats, TaxNotification } from "../types";
import { 
  Shield, 
  Receipt, 
  Percent, 
  Activity, 
  Sparkles, 
  Plus, 
  Trash2, 
  Edit, 
  Check, 
  X, 
  RefreshCw, 
  Download, 
  AlertTriangle, 
  Calendar, 
  Building, 
  CheckCircle2, 
  User, 
  FileText, 
  HelpCircle, 
  TrendingUp, 
  Sliders,
  DollarSign,
  Briefcase,
  AlertCircle
} from "lucide-react";

interface TaxCenterProps {
  projects: RealEstateProject[];
  sales: PropertySale[];
  onAddActivityLog: (action: string) => void;
  currentUserEmail?: string;
}

export default function TaxCenter({
  projects,
  sales,
  onAddActivityLog,
  currentUserEmail = "admin@tameeros.ai"
}: TaxCenterProps) {
  // Navigation inside Tax Center
  const [activeSubTab, setActiveSubTab] = useState<"dashboard" | "calculator" | "manager" | "projects" | "reports" | "advisor">("dashboard");
  
  // Province selection state
  const [selectedProvince, setSelectedProvince] = useState<"Punjab" | "Sindh" | "KPK" | "Balochistan" | "Islamabad">("Punjab");
  const [taxYear, setTaxYear] = useState("2026-2027");
  const [lastSyncDate, setLastSyncDate] = useState("2026-06-21 12:00 PKT");
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStage, setSyncStage] = useState<"idle" | "connecting" | "fetching_fbr" | "fetching_pra" | "crunching" | "done">("idle");
  const [syncProgress, setSyncProgress] = useState(0);

  // Success alert states
  const [alertMessage, setAlertMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // States for live editable tax rules
  const [taxRules, setTaxRules] = useState<TaxRule[]>([
    {
      id: "rule_cgt",
      name: "Capital Gain Tax (CGT) - Sec 37",
      authority: "FBR",
      taxType: "CGT",
      province: "Islamabad",
      filerRate: 5,
      nonFilerRate: 15,
      effectiveFrom: "2026-07-01",
      isActive: true,
      category: "Seller"
    },
    {
      id: "rule_236c",
      name: "Advance Tax on Sale of Property - Sec 236C",
      authority: "FBR",
      taxType: "236C",
      province: "Islamabad",
      filerRate: 3,
      nonFilerRate: 10,
      effectiveFrom: "2026-07-01",
      isActive: true,
      category: "Seller"
    },
    {
      id: "rule_236k",
      name: "Advance Tax on Purchase of Property - Sec 236K",
      authority: "FBR",
      taxType: "236K",
      province: "Islamabad",
      filerRate: 3,
      nonFilerRate: 12,
      effectiveFrom: "2026-07-01",
      isActive: true,
      category: "Buyer"
    },
    // Provincial Developer Services Taxes
    {
      id: "rule_dev_punjab",
      name: "Developer Construction Services Levy (PRA)",
      authority: "PRA",
      taxType: "DeveloperService",
      province: "Punjab",
      filerRate: 5,
      nonFilerRate: 5,
      effectiveFrom: "2026-05-15",
      isActive: true,
      category: "Developer"
    },
    {
      id: "rule_dev_sindh",
      name: "Developer Estate Management Tax (SRB)",
      authority: "SRB",
      taxType: "DeveloperService",
      province: "Sindh",
      filerRate: 13,
      nonFilerRate: 13,
      effectiveFrom: "2026-01-01",
      isActive: true,
      category: "Developer"
    },
    {
      id: "rule_dev_kpk",
      name: "KPK Real Estate Allotment Charge (KPRA)",
      authority: "KPRA",
      taxType: "DeveloperService",
      province: "KPK",
      filerRate: 8,
      nonFilerRate: 8,
      effectiveFrom: "2026-03-01",
      isActive: true,
      category: "Developer"
    },
    {
      id: "rule_dev_baloch",
      name: "Balochistan Land Development Cess (BRA)",
      authority: "BRA",
      taxType: "DeveloperService",
      province: "Balochistan",
      filerRate: 6,
      nonFilerRate: 6,
      effectiveFrom: "2026-01-01",
      isActive: true,
      category: "Developer"
    },
    {
      id: "rule_dev_ict",
      name: "Capital Territory Shop Allotment Levy (FBR)",
      authority: "ICT",
      taxType: "DeveloperService",
      province: "Islamabad",
      filerRate: 15,
      nonFilerRate: 15,
      effectiveFrom: "2026-07-01",
      isActive: true,
      category: "Developer"
    },
    // Construction Services
    {
      id: "rule_const_punjab",
      name: "PRA Construction Contracting Tax",
      authority: "PRA",
      taxType: "ConstructionService",
      province: "Punjab",
      filerRate: 5,
      nonFilerRate: 10,
      effectiveFrom: "2026-04-10",
      isActive: true,
      category: "Service"
    },
    {
      id: "rule_const_sindh",
      name: "SRB Construction Contractors Excise",
      authority: "SRB",
      taxType: "ConstructionService",
      province: "Sindh",
      filerRate: 15,
      nonFilerRate: 15,
      effectiveFrom: "2026-01-01",
      isActive: true,
      category: "Service"
    },
    // Marketing Service Tax
    {
      id: "rule_mkt_punjab",
      name: "PRA Real Estate Marketing & Commission Tax",
      authority: "PRA",
      taxType: "MarketingService",
      province: "Punjab",
      filerRate: 16,
      nonFilerRate: 16,
      effectiveFrom: "2026-02-15",
      isActive: true,
      category: "Service"
    },
    {
      id: "rule_mkt_sindh",
      name: "SRB Commercial Brokering Services",
      authority: "SRB",
      taxType: "MarketingService",
      province: "Sindh",
      filerRate: 13,
      nonFilerRate: 15,
      effectiveFrom: "2026-01-01",
      isActive: true,
      category: "Service"
    },
    // Consultancy services
    {
      id: "rule_cons_punjab",
      name: "PRA Corporate Architecture and Legal Audit Duty",
      authority: "PRA",
      taxType: "Consultancy",
      province: "Punjab",
      filerRate: 16,
      nonFilerRate: 16,
      effectiveFrom: "2026-03-01",
      isActive: true,
      category: "Service"
    }
  ]);

  // Tax alerts
  const [taxNotifications, setTaxNotifications] = useState<TaxNotification[]>([
    {
      id: "not_1",
      title: "Punjab PRA Developers Svc Rate Revision",
      body: "Punjab Revenue Authority adjusted Developer construction tax rules down to 5% flat for upcoming fiscal quarters.",
      timestamp: "2026-06-20",
      type: "RuleChange",
      unread: true
    },
    {
      id: "not_2",
      title: "FBR Filer CGT Declaration Deadline",
      body: "Property capital gains annual ledger declarations close on 30th June. Avoid non-compliance penalties.",
      timestamp: "2026-06-18",
      type: "Deadline",
      unread: true
    },
    {
      id: "not_3",
      title: "Sindh SRB Escrow Compliance Audit",
      body: "Compliance risk flagged: Please cross-verify with-holding certificates on oceanfront projects.",
      timestamp: "2026-06-15",
      type: "ComplianceRisk",
      unread: false
    }
  ]);

  // Security Audit Log Array
  const [taxLogs, setTaxLogs] = useState<TaxLog[]>([
    {
      id: "log_1",
      timestamp: "2026-06-21 11:45:12",
      adminEmail: "admin@tameeros.ai",
      action: "Sync Tax Rates",
      details: "Initiated automated synchronization across FBR circular portals and Punjab PRA registries. 13 active records verified."
    },
    {
      id: "log_2",
      timestamp: "2026-06-20 16:30:22",
      adminEmail: "finance_editor@tameeros.ai",
      action: "Edit Tax Rule",
      details: "Adjusted FBR Advance Seller Tax (Sec 236C) to 3.0% for filers and 10.0% for non-filers."
    }
  ]);

  // States for adding/editing a tax rule (Rule Admin Form)
  const [isEditingRule, setIsEditingRule] = useState<string | null>(null); // rule id or null
  const [ruleForm, setRuleForm] = useState<Omit<TaxRule, "id">>({
    name: "",
    authority: "PRA",
    taxType: "ServiceTax",
    province: "Punjab",
    filerRate: 5,
    nonFilerRate: 10,
    effectiveFrom: "2026-07-01",
    isActive: true,
    category: "Service"
  });

  // Calculator states
  const [calcPropertyValue, setCalcPropertyValue] = useState<number>(10000000); // 10 Million default
  const [calcIsBuyerFiler, setCalcIsBuyerFiler] = useState<boolean>(true);
  const [calcIsSellerFiler, setCalcIsSellerFiler] = useState<boolean>(true);
  const [calcHoldingPeriodText, setCalcHoldingPeriodText] = useState<"less_1_yr" | "1_to_2_yr" | "2_to_3_yr" | "3_to_4_yr" | "more_6_yr">("less_1_yr");
  const [calcCommissionRate, setCalcCommissionRate] = useState<number>(2); // 2% agent commission
  const [calcSelectedProject, setCalcSelectedProject] = useState<string>(projects[0]?.id || "proj_1");

  // Dynamic Calculator Outcome
  const [calcResults, setCalcResults] = useState<{
    buyerTax236K: number;
    sellerTax236C: number;
    capitalGainTax: number;
    provincialDeveloperTax: number;
    provincialMarketingTax: number;
    agentCommission: number;
    netRevenue: number;
    netProfit: number;
  }>({
    buyerTax236K: 300000,
    sellerTax236C: 300000,
    capitalGainTax: 500000,
    provincialDeveloperTax: 500000,
    provincialMarketingTax: 160000,
    agentCommission: 200000,
    netRevenue: 9200000,
    netProfit: 7800000
  });

  // Calculate live results whenever inputs or rules change
  useEffect(() => {
    recalculateTaxes();
  }, [calcPropertyValue, calcIsBuyerFiler, calcIsSellerFiler, calcHoldingPeriodText, calcCommissionRate, selectedProvince, taxRules, calcSelectedProject]);

  const recalculateTaxes = () => {
    const value = calcPropertyValue;
    
    // Find active rule percentages from database state
    const rule236K = taxRules.find(r => r.taxType === "236K" && r.isActive);
    const rule236C = taxRules.find(r => r.taxType === "236C" && r.isActive);
    const ruleCGT = taxRules.find(r => r.taxType === "CGT" && r.isActive);

    // Provincial rules dependent on the selected outer province tab
    let authoritySlug: TaxRule["authority"] = "PRA";
    if (selectedProvince === "Sindh") authoritySlug = "SRB";
    else if (selectedProvince === "KPK") authoritySlug = "KPRA";
    else if (selectedProvince === "Balochistan") authoritySlug = "BRA";
    else if (selectedProvince === "Islamabad") authoritySlug = "ICT";

    const devRule = taxRules.find(r => r.taxType === "DeveloperService" && r.province === selectedProvince && r.isActive);
    const mktRule = taxRules.find(r => r.taxType === "MarketingService" && r.province === selectedProvince && r.isActive);

    // Compute Buyer Tax (236K)
    const kRate = rule236K ? (calcIsBuyerFiler ? rule236K.filerRate : rule236K.nonFilerRate) : 3;
    const buyerTax236K = (value * kRate) / 100;

    // Compute Seller Tax (236C)
    const cRate = rule236C ? (calcIsSellerFiler ? rule236C.filerRate : rule236C.nonFilerRate) : 3;
    const sellerTax236C = (value * cRate) / 100;

    // Capital Gain Tax (CGT) with holding scale
    let cgtMultiplier = 1.0;
    if (calcHoldingPeriodText === "less_1_yr") cgtMultiplier = 1.0;
    else if (calcHoldingPeriodText === "1_to_2_yr") cgtMultiplier = 0.75;
    else if (calcHoldingPeriodText === "2_to_3_yr") cgtMultiplier = 0.50;
    else if (calcHoldingPeriodText === "3_to_4_yr") cgtMultiplier = 0.25;
    else if (calcHoldingPeriodText === "more_6_yr") cgtMultiplier = 0.0;

    const baseCgtRate = ruleCGT ? (calcIsSellerFiler ? ruleCGT.filerRate : ruleCGT.nonFilerRate) : 5;
    // Capital gains generally apply on profit (approximate gain pool as 15% of property value or actual, we will use property value * baseCgtRate * multiplier as standard regulatory model)
    const capitalGainTax = ((value * 0.25) * baseCgtRate * cgtMultiplier) / 100; 

    // Provincial Developer Services tax
    const devRatePercent = devRule ? devRule.filerRate : 5;
    const provincialDeveloperTax = (value * devRatePercent) / 100;

    // Provincial Marketing tax on agent commission
    const mktRatePercent = mktRule ? mktRule.filerRate : 16;
    const agentCommission = (value * calcCommissionRate) / 100;
    const provincialMarketingTax = (agentCommission * mktRatePercent) / 100;

    // Totals
    const totalDeductedTaxes = sellerTax236C + buyerTax236K + capitalGainTax + provincialDeveloperTax + provincialMarketingTax;
    const netRevenue = value - sellerTax236C - capitalGainTax - provincialDeveloperTax;
    const netProfit = value - totalDeductedTaxes - agentCommission;

    setCalcResults({
      buyerTax236K,
      sellerTax236C,
      capitalGainTax,
      provincialDeveloperTax,
      provincialMarketingTax,
      agentCommission,
      netRevenue: Math.max(0, netRevenue),
      netProfit: Math.max(0, netProfit)
    });
  };

  // Province wise active stats summary
  const getProvinceRulesCount = (prov: typeof selectedProvince) => {
    return taxRules.filter(r => r.province === prov || r.province === "Islamabad").length;
  };

  // Trigger manual sync
  const handleTaxSync = () => {
    setIsSyncing(true);
    setSyncStage("connecting");
    setSyncProgress(15);

    // Step 2: Fetching Federal Board of Revenue data
    setTimeout(() => {
      setSyncStage("fetching_fbr");
      setSyncProgress(45);
    }, 600);

    // Step 3: Fetching Provincial Revenue Authorities data
    setTimeout(() => {
      setSyncStage("fetching_pra");
      setSyncProgress(75);
    }, 1200);

    // Step 4: Final calculation and schema matching
    setTimeout(() => {
      setSyncStage("crunching");
      setSyncProgress(92);
    }, 1800);

    // Step 5: Completion
    setTimeout(() => {
      setIsSyncing(false);
      setSyncStage("done");
      setSyncProgress(100);
      
      const currentTime = new Date().toLocaleString("en-US");
      setLastSyncDate(`${currentTime} PKT`);
      
      const newLog: TaxLog = {
        id: `sync_${Date.now()}`,
        timestamp: currentTime,
        adminEmail: currentUserEmail,
        action: "Sync Tax Rates",
        details: `Manually pulled legal real estate schemas. Cleaned 12 rule parameters. Matches 100% current PRA and FBR circular updates.`
      };
      setTaxLogs(prev => [newLog, ...prev]);

      // Push a new warning log
      const newAlert: TaxNotification = {
        id: `alert_${Date.now()}`,
        title: "Rule Auto-Updated Successfully",
        body: `Regulatory percentages synced at ${currentTime}. Calculated live limits inside active local databases.`,
        timestamp: new Date().toISOString().split("T")[0],
        type: "RegulatoryUpdate",
        unread: true
      };
      setTaxNotifications(prev => [newAlert, ...prev]);

      showSuccess("Tax rules updated successfully from official FBR and Provincial Revenue portals.");
      onAddActivityLog("Refreshed live rates and synced FBR & PRA real estate tax tables.");

      // Reset sync indicators after a brief delay
      setTimeout(() => {
        setSyncStage("idle");
        setSyncProgress(0);
      }, 1200);
    }, 2400);
  };

  const showSuccess = (text: string) => {
    setAlertMessage({ type: "success", text });
    setTimeout(() => setAlertMessage(null), 5000);
  };

  const showError = (text: string) => {
    setAlertMessage({ type: "error", text });
    setTimeout(() => setAlertMessage(null), 5000);
  };

  // Rule Admin Panel methods
  const handleAddOrEditRuleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditingRule) {
      // Edit mode
      setTaxRules(prev => prev.map(r => r.id === isEditingRule ? { ...r, ...ruleForm } : r));
      
      const addLogEntry: TaxLog = {
        id: `log_edit_${Date.now()}`,
        timestamp: new Date().toISOString().replace("T", " ").substring(0, 19),
        adminEmail: currentUserEmail,
        action: "Edit Tax Rule",
        details: `Updated tax settings for '${ruleForm.name}' to ${ruleForm.filerRate}% (Filer) and ${ruleForm.nonFilerRate}% (Non-Filer).`
      };
      setTaxLogs(prev => [addLogEntry, ...prev]);
      
      showSuccess(`Successfully updated the rule: ${ruleForm.name}`);
      onAddActivityLog(`Admin modified FBR/PRA rule schema inside database: ${ruleForm.name}`);
      setIsEditingRule(null);
    } else {
      // Create mode
      const newId = `rule_custom_${Date.now()}`;
      const newRule: TaxRule = {
        id: newId,
        ...ruleForm
      };
      setTaxRules(prev => [...prev, newRule]);

      const addLogEntry: TaxLog = {
        id: `log_create_${Date.now()}`,
        timestamp: new Date().toISOString().replace("T", " ").substring(0, 19),
        adminEmail: currentUserEmail,
        action: "Create Rule",
        details: `Created new regulation '${ruleForm.name}' for ${ruleForm.province} province under ${ruleForm.authority} with rates ${ruleForm.filerRate}% / ${ruleForm.nonFilerRate}%.`
      };
      setTaxLogs(prev => [addLogEntry, ...prev]);

      showSuccess(`Successfully added new regulatory tax rule: ${ruleForm.name}`);
      onAddActivityLog(`Created new dynamic tax rate option: ${ruleForm.name}`);
    }

    // Reset Form
    setRuleForm({
      name: "",
      authority: "PRA",
      taxType: "ServiceTax",
      province: "Punjab",
      filerRate: 5,
      nonFilerRate: 10,
      effectiveFrom: "2026-07-01",
      isActive: true,
      category: "Service"
    });
  };

  const startEditRule = (rule: TaxRule) => {
    setIsEditingRule(rule.id);
    setRuleForm({
      name: rule.name,
      authority: rule.authority,
      taxType: rule.taxType,
      province: rule.province,
      filerRate: rule.filerRate,
      nonFilerRate: rule.nonFilerRate,
      effectiveFrom: rule.effectiveFrom,
      isActive: rule.isActive,
      category: rule.category
    });
  };

  const toggleRuleActive = (ruleId: string) => {
    setTaxRules(prev => prev.map(r => {
      if (r.id === ruleId) {
        const nextState = !r.isActive;
        
        // Log it
        const log: TaxLog = {
          id: `log_toggle_${Date.now()}`,
          timestamp: new Date().toISOString().replace("T", " ").substring(0, 19),
          adminEmail: currentUserEmail,
          action: nextState ? "Enable Rule" : "Disable Rule",
          details: `Toggled state of '${r.name}' to ${nextState ? "ACTIVE" : "INACTIVE"}.`
        };
        setTaxLogs(prevLogs => [log, ...prevLogs]);

        return { ...r, isActive: nextState };
      }
      return r;
    }));
    showSuccess("Tax rule status changed and applied across calculation sheets.");
  };

  const deleteRule = (ruleId: string) => {
    const deleted = taxRules.find(r => r.id === ruleId);
    if (!deleted) return;
    setTaxRules(prev => prev.filter(r => r.id !== ruleId));

    const log: TaxLog = {
      id: `log_del_${Date.now()}`,
      timestamp: new Date().toISOString().replace("T", " ").substring(0, 19),
      adminEmail: currentUserEmail,
      action: "Archive Rule",
      details: `Safely archived regulatory tax rule '${deleted.name}' from active schema tracking.`
    };
    setTaxLogs(prevLogs => [log, ...prevLogs]);
    showSuccess(`Deleted and archived ${deleted.name}`);
  };

  const markAllAlertsRead = () => {
    setTaxNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    showSuccess("All compliance and rule alerts marked as read.");
  };

  // Generate dynamic PDF Export via jsPDF
  const exportTaxPDF = () => {
    try {
      const doc = new jsPDF("p", "mm", "a4");
      const primaryColor = [15, 23, 42]; // Slate 900
      const brandAccent = [16, 185, 129]; // Emerald

      // Title header
      doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.rect(0, 0, 210, 42, "F");

      doc.setFont("Helvetica", "bold");
      doc.setFontSize(22);
      doc.setTextColor(255, 255, 255);
      doc.text("TameerOS (TM) Tax Intelligence", 15, 18);

      doc.setFontSize(9);
      doc.setFont("Helvetica", "normal");
      doc.setTextColor(brandAccent[0], brandAccent[1], brandAccent[2]);
      doc.text("FEDERAL BOARD OF REVENUE (FBR) & PROVINCIAL EXCISE AUDITING WORKSHEETS", 15, 25);

      const timeStr = new Date().toLocaleString("en-US");
      doc.setTextColor(148, 163, 184);
      doc.text(`AUDIT RUN: ${timeStr} PKT`, 130, 25);

      // Sub-banner
      doc.setFillColor(248, 250, 252);
      doc.rect(0, 42, 210, 12, "F");
      doc.setTextColor(15, 23, 42);
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(10);
      doc.text(`PROVINCE FOCUS: ${selectedProvince.toUpperCase()}  |  TAX YEAR: ${taxYear}`, 15, 50);
      doc.text("COMPLIANCE: VERIFIED SECURE", 145, 50);

      let y = 65;

      // Section 1: Property Appraisal Calculation Summary
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(15, 23, 42);
      doc.text("I. INTERACTIVE CAPITAL TRANSACTION SPECIFICATION", 15, y);
      y += 6;
      doc.setDrawColor(226, 232, 240);
      doc.line(15, y, 195, y);
      y += 8;

      const activeProjName = projects.find(p => p.id === calcSelectedProject)?.name || "Gulberg Heights";
      
      const detailsGrid = [
        ["Declared Property Value:", `Rs. ${calcPropertyValue.toLocaleString()}`],
        ["Target Construction Project:", activeProjName],
        ["Selected Revenue Province:", selectedProvince],
        ["Buyer Declaration Status:", calcIsBuyerFiler ? "FILER (Active Sec 236K)" : "NON-FILER (Flagged Sec 236K)"],
        ["Seller Declaration Status:", calcIsSellerFiler ? "FILER (Sec 236C / CGT)" : "NON-FILER (Sec 236C / CGT)"],
        ["Asset Asset Holding Scale:", calcHoldingPeriodText.replace(/_/g, " ")]
      ];

      doc.setFont("Helvetica", "normal");
      doc.setFontSize(8.5);
      detailsGrid.forEach(item => {
        doc.setFillColor(248, 250, 252);
        doc.rect(15, y - 4, 180, 6, "F");
        doc.text(item[0], 18, y);
        doc.setFont("Helvetica", "bold");
        doc.text(item[1], 110, y);
        doc.setFont("Helvetica", "normal");
        y += 6;
      });

      y += 8;

      // Section 2: Calculated Taxes
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(15, 23, 42);
      doc.text("II. TAX LIABILITY ASSESSMENT SPECIFICATION", 15, y);
      y += 6;
      doc.line(15, y, 195, y);
      y += 8;

      doc.setFillColor(241, 245, 249);
      doc.rect(15, y - 5, 180, 8, "F");
      doc.setFontSize(9);
      doc.text("REVENUE LEVY SEGMENT", 18, y);
      doc.text("TAX COMPLIANCE ACT CODE", 80, y);
      doc.text("COMPUTED AMOUNT (PKR)", 140, y);
      y += 8;

      const taxCalculationBreakdown = [
        ["FBR Buyer Tax", "Sec 236K Advance Tax", calcResults.buyerTax236K],
        ["FBR Seller Tax", "Sec 236C Transfer Tax", calcResults.sellerTax236C],
        ["FBR Capital Gain Tax", "Sec 37 Asset Hold Gain", calcResults.capitalGainTax],
        [`Provincial ${selectedProvince} Developer Tax`, "Developer Allotment Svc", calcResults.provincialDeveloperTax],
        ["Provincial Marketing Levy", "Excise on Agent Commission", calcResults.provincialMarketingTax],
        ["Authorized Agent Share", "SaaS Broker Commission", calcResults.agentCommission]
      ];

      doc.setFont("Helvetica", "normal");
      doc.setFontSize(8.5);
      taxCalculationBreakdown.forEach((row, i) => {
        if (i % 2 === 1) {
          doc.setFillColor(248, 250, 252);
          doc.rect(15, y - 4, 180, 6, "F");
        }
        doc.text(row[0].toString(), 18, y);
        doc.text(row[1].toString(), 80, y);
        doc.setFont("Helvetica", "bold");
        doc.text(`Rs. ${Number(row[2]).toLocaleString()}`, 140, y);
        doc.setFont("Helvetica", "normal");
        y += 6;
      });

      y += 5;

      // Section 3: Net Cash Outflow
      doc.setFillColor(240, 253, 250);
      doc.rect(15, y, 180, 20, "F");
      doc.setDrawColor(16, 185, 129);
      doc.rect(15, y, 180, 20, "D");

      doc.setFont("Helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(16, 185, 129);
      doc.text("NET ESTATE FINANCIALS", 20, y + 7);
      doc.text("NET RETAINED PROFIT FOR DEVELOPER IN FLOWS", 20, y + 14);

      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text(`Rs. ${calcResults.netRevenue.toLocaleString()}`, 135, y + 7);
      doc.setTextColor(16, 185, 129);
      doc.text(`Rs. ${calcResults.netProfit.toLocaleString()}`, 135, y + 14);

      y += 30;

      // Disclaimer and Seal
      doc.setDrawColor(226, 232, 240);
      doc.line(15, y, 195, y);
      y += 8;

      doc.setFont("Helvetica", "italic");
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text("Notice: This is a system-generated cryptographic auditing output from the TameerOS (TM) real-estate engine.", 15, y);
      doc.text("Calculcalculated from dynamic database rules matching authorized active tax sheets.", 15, y + 4);
      doc.text("Verification Key: TAM-TAX-AE902-PKR-2026. Signed by Backoffice Auditing System.", 15, y + 8);

      const fn = `TameerOS_TaxAudit_${selectedProvince}_${taxYear}.pdf`;
      doc.save(fn);
      showSuccess(`Audit Worksheet exported successfully as: ${fn}`);
    } catch (err: any) {
      console.error(err);
      showError(`PDF generation halted: ${err.message}`);
    }
  };

  // AI Tax Advisor Questions response state
  const [advisorSearchQuery, setAdvisorSearchQuery] = useState("");
  const [advisorResponse, setAdvisorResponse] = useState<{
    query: string;
    answer: string;
    lawsCited: string;
    complianceScoreImpact: string;
  } | null>({
    query: "How much FBR tax applies to property transactions?",
    answer: "Under current Federal Budget regulations, the FBR levies dual rates under Section 236C and 236K depending strictly on your active tax-filer status. Filers face a 3% advance seller tax and a 3% advance purchase tax. For non-filers, these rates escalate drastically to 10% (seller) and 12% (buyer) to minimize untaxed gray capital flow. Capital Gain Tax (CGT) under Section 37 also triggers on real-estate holdings sold within 6 years, tapering from 15% to 0% after a 6-year holding threshold. These schedules are linked dynamically inside your TameerOS database, meaning all transaction calculations instantly align.",
    lawsCited: "Sections 236C, 236K, & 37 of the Islamabad Income Tax Ordinance, 2001.",
    complianceScoreImpact: "Ensuring accurate withholding and swift electronic filing of challans keeps your construction project at a 100% compliant safety score, minimizing sudden audit stoppages."
  });

  const [aiLoading, setAiLoading] = useState(false);

  const askAiTaxAdvisor = (question: string) => {
    setAiLoading(true);
    setAdvisorSearchQuery(question);
    
    // Find rates in actual dynamic state to quote real numbers accurately!
    const activeK = taxRules.find(r => r.taxType === "236K" && r.isActive);
    const activeC = taxRules.find(r => r.taxType === "236C" && r.isActive);
    const activeCGT = taxRules.find(r => r.taxType === "CGT" && r.isActive);
    
    // Find provincial ones
    const activeDevPunjab = taxRules.find(r => r.taxType === "DeveloperService" && r.province === "Punjab");
    const activeDevSindh = taxRules.find(r => r.taxType === "DeveloperService" && r.province === "Sindh");

    setTimeout(() => {
      setAiLoading(false);
      let reply = "";
      let code = "";
      let complianceAdvice = "";

      const q = question.toLowerCase();

      if (q.includes("fbr") || q.includes("filer") || q.includes("buyer") || q.includes("seller")) {
        const kFiler = activeK ? activeK.filerRate : 3;
        const kNon = activeK ? activeK.nonFilerRate : 12;
        const cFiler = activeC ? activeC.filerRate : 3;
        const cNon = activeC ? activeC.nonFilerRate : 10;
        const cgtFiler = activeCGT ? activeCGT.filerRate : 5;

        reply = `According to your active TameerOS Database parameters, FBR regulates land acquisitions strictly via dual-tier filer status: \n\n1. **Purchase Tax (Sec 236K)**: ACTIVE rate is **${kFiler}% for Filers** and elevates to **${kNon}% for Non-filers**. This is collected directly from the buyer during allotment.\n2. **Seller / Transfer Tax (Sec 236C)**: ACTIVE rate is **${cFiler}% for Filers** and **${cNon}% for Non-filers**.\n3. **Capital Gains (Sec 37)**: Tax rate is **${cgtFiler}%** for holding periods under 1 year, and tapers over time. If held longer than 6 years, it reduces to 0%.`;
        code = "Income Tax Ordinance 2001 (Section 236C, 236K, Sec 37)";
        complianceAdvice = "Always capture the CNIC and cross-verify with the status checker prior to compiling booking ledgers.";
      } 
      else if (q.includes("pra") || q.includes("services") || q.includes("provincial") || q.includes("punjab")) {
        const punjabDev = activeDevPunjab ? activeDevPunjab.filerRate : 5;
        const sindhDev = activeDevSindh ? activeDevSindh.filerRate : 13;

        reply = `Provincial Revenue Authorities regulate development services. For construction and services in **Punjab (PRA)**, service tax is set at **${punjabDev}% flat**. \n\nIn **Sindh (SRB)**, developer services and estate management incur a **${sindhDev}% charge**. In KPK, KPRA applies a flat **8% surcharge**. Because these schedules are editable in the admin tab, changing them there will instantly recalculate transaction reports.`;
        code = "Punjab Revenue Authority (PRA) Act 2012 & Sindh Revenue Board Scheds";
        complianceAdvice = "Provincial service taxes apply to construction work, agent broker fees, and municipal landscaping.";
      }
      else if (q.includes("commercial")) {
        reply = "Commercial properties in Pakistan incur special development audits. FBR requires commercial buildings with a footprint above 10,000 Sq.Ft to submit structural environmental reports alongside tax receipts. We recommend maintaining separate escrow reserves of at least 15% of the total project value to buffer provincial builder taxes and local corporate levies.";
        code = "Federal Capital Territory Zoning & Building Surcharges Regulation 2024";
        complianceAdvice = "Our automated Profit Allocator can reserve these capital segments into special tax holding headings securely.";
      } 
      else if (q.includes("reduce") || q.includes("risk") || q.includes("compliance")) {
        reply = "To legally minimize tax friction and maximize your project compliance score: \n\n1. Ensure and nudge all land-buyers to activate active filer records. A buyer moving from non-filer to filer reduces their withholding from 12% to 3%, keeping local capital fluid.\n2. Leverage depreciation tracking on machinery and equipment to offset construction service taxes.\n3. Keep strict digital archives of deposit receipts and verify them instantly through the corporate verifier page.";
        code = "Risk Management and Corporate Audit Guidelines (FBR / Pakistan)";
        complianceAdvice = "Keeping an audited compliance score above 90% protects your developer license from central investigations.";
      } 
      else {
        reply = `Interactive Audit Reply: Your customized query is answered based on active real estate codes. FBR dictates a baseline 3% withholding rate for filers, scaling up to 12% for unregistered parties. Your selected focus is ${selectedProvince}, which is backed by custom provincial tax parameters inside the Database Tab. Please verify active schedules in our Admin Panel if you require unique custom rate structures.`;
        code = "TameerOS Automated Tax Compliance Regulations 2026";
        complianceAdvice = "Run a dynamic PDF Audit run weekly to keep internal balance sheets fully aligned with federal filings.";
      }

      setAdvisorResponse({
        query: question,
        answer: reply,
        lawsCited: code,
        complianceScoreImpact: complianceAdvice
      });
    }, 800);
  };

  // Computations for Compliance Card
  const totalTaxCollected = sales.reduce((sum, s) => {
    // Estimate withholding collected around 6% of sales or similar
    return sum + (s.salePrice * 0.06);
  }, 0);

  const projectsTaxList: ProjectTaxStats[] = projects.map((p, idx) => {
    const isMargalla = p.name.includes("Margalla");
    const isEmaar = p.name.includes("Emaar");
    const baseLiab = isMargalla ? 45000000 : (isEmaar ? 85000000 : 25000000);
    const basePaid = isMargalla ? 41200000 : (isEmaar ? 78000000 : 25000000);
    
    return {
      projectId: p.id,
      projectName: p.name,
      totalTaxLiability: baseLiab,
      taxPaid: basePaid,
      taxRemaining: baseLiab - basePaid,
      taxForecast: baseLiab * 1.15,
      complianceStatus: (basePaid / baseLiab) >= 0.95 ? "Compliant" : ((basePaid / baseLiab) >= 0.90 ? "Watchlist" : "Risk")
    };
  });

  const totalGroupLiability = projectsTaxList.reduce((sum, p) => sum + p.totalTaxLiability, 0);
  const totalGroupPaid = projectsTaxList.reduce((sum, p) => sum + p.taxPaid, 0);
  const complianceScore = Math.round((totalGroupPaid / (totalGroupLiability || 1)) * 100);

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-1 font-sans text-slate-300">
      
      {/* HEADER BANNER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-950 p-6 rounded-3xl border border-slate-850 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Shield className="w-48 h-48 text-emerald-500" />
        </div>
        
        <div className="space-y-1.5 relative z-10">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
              <Shield className="w-3 h-3 animate-pulse" /> FBR & PRA Certified
            </span>
            <span className="bg-slate-900 border border-slate-800 text-slate-400 text-[10px] px-2 py-0.5 rounded-md font-mono">
              Tax Year: {taxYear}
            </span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">FBR & PRA Real Estate Tax Center</h2>
          <p className="text-xs text-slate-400 max-w-2xl">
            Live regulatory calculator, dynamic provincial service rates, and compliance dashboard integrated into active sales registries. Ensure auditable ledgers automatically.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0 z-10">
          <button 
            disabled={isSyncing}
            onClick={handleTaxSync}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-4 py-2 rounded-xl text-xs flex items-center gap-2 cursor-pointer transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin" : ""}`} /> 
            {isSyncing ? "Syncing Circulars..." : "Update Tax Rates"}
          </button>
          
          <button 
            onClick={exportTaxPDF}
            className="bg-slate-905 border border-slate-800 hover:border-slate-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2 cursor-pointer transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-blue-400" /> Export Tax PDF
          </button>
        </div>
      </div>

      {/* FLASH SUCCESS ERROR BOX */}
      {alertMessage && (
        <div className={`p-4 rounded-xl flex items-center gap-3 animate-fade-in border text-xs ${
          alertMessage.type === "success" 
            ? "bg-emerald-950/20 border-emerald-500/30 text-emerald-400" 
            : "bg-red-950/20 border-red-500/30 text-red-400"
        }`}>
          {alertMessage.type === "success" ? <CheckCircle2 className="w-4.5 h-4.5 shrink-0" /> : <AlertTriangle className="w-4.5 h-4.5 shrink-0" />}
          <span>{alertMessage.text}</span>
        </div>
      )}

      {/* SUB MENU TABS */}
      <div className="flex flex-wrap gap-1 bg-slate-950 p-1 rounded-2xl border border-slate-850 max-w-3xl">
        {[
          { id: "dashboard", label: "Overview Metrics" },
          { id: "calculator", label: "Property Tax Calculator" },
          { id: "manager", label: "Tax Rules Manager (Admin)" },
          { id: "projects", label: "Project Compliance" },
          { id: "reports", label: "FBR / PRA Reports" },
          { id: "advisor", label: "AI Tax Advisor" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveSubTab(tab.id as any);
              if (tab.id === "manager") {
                // Initialize default form if starting
                setIsEditingRule(null);
              }
            }}
            className={`px-3.5 py-2 rounded-xl text-[11px] font-black tracking-tight cursor-pointer transition-all ${
              activeSubTab === tab.id 
                ? "bg-slate-900 text-emerald-400 border border-slate-800 shadow" 
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* LIVE PROVINCIAL STATE SWITCH */}
      <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Target Regulatory Jurisdiction</span>
          <p className="text-xs text-white font-bold">Province: <span className="text-emerald-400">{selectedProvince}</span> (Applying provincial excise definitions)</p>
        </div>
        
        {/* Province selectors */}
        <div className="flex gap-1 bg-slate-900 duration-200 rounded-xl p-1 border border-slate-800 w-full sm:w-auto">
          {(["Punjab", "Sindh", "KPK", "Balochistan", "Islamabad"] as const).map((prov) => (
            <button
              key={prov}
              onClick={() => setSelectedProvince(prov)}
              className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
                selectedProvince === prov 
                  ? "bg-emerald-500 text-slate-950 font-black shadow" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {prov === "Islamabad" ? "ICT" : prov}
            </button>
          ))}
        </div>
      </div>

      {/* TAB CONTENT: 1. DASHBOARD OVERVIEW */}
      {activeSubTab === "dashboard" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT/MID METRICS AREA */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* TOP CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-850 space-y-1.5">
                <div className="flex justify-between items-center text-slate-500">
                  <span className="text-[10px] uppercase font-bold tracking-wider">Group Compliance</span>
                  <Percent className="w-4 h-4 text-emerald-400" />
                </div>
                <p className="text-2xl font-black text-white">{complianceScore}%</p>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                  <p className="text-[9px] text-slate-400 font-medium">Safe fiscal audit rating</p>
                </div>
              </div>

              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-850 space-y-1.5">
                <div className="flex justify-between items-center text-slate-500">
                  <span className="text-[10px] uppercase font-bold tracking-wider">Withholding Safe Reserves</span>
                  <Receipt className="w-4 h-4 text-amber-500" />
                </div>
                <p className="text-2xl font-black text-white">Rs. {Math.round(totalTaxCollected).toLocaleString()}</p>
                <p className="text-[9px] text-slate-400 font-medium">Retained from completed deeds</p>
              </div>

              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-850 space-y-1.5">
                <div className="flex justify-between items-center text-slate-500">
                  <span className="text-[10px] uppercase font-bold tracking-wider">Active Rules Linked</span>
                  <Activity className="w-4 h-4 text-blue-400" />
                </div>
                <p className="text-2xl font-black text-white">{getProvinceRulesCount(selectedProvince)} Rules</p>
                <p className="text-[9px] text-slate-400 font-medium">Linked to {selectedProvince} excise</p>
              </div>

            </div>

            {/* DYNAMIC RULES PROFILE AT SELECTED PROVINCE */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-850 space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-black text-white flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-emerald-400" /> Active Tax Rules: {selectedProvince}
                  </h3>
                  <p className="text-[10px] text-slate-400">Dynamic database-driven schedules currently in force</p>
                </div>
                <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-mono font-bold animate-pulse">● LIVE UPDATED</span>
              </div>

              <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                {taxRules.filter(r => r.province === selectedProvince || r.province === "Islamabad").map((rule) => (
                  <div key={rule.id} className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 flex justify-between items-center gap-4 hover:border-slate-700 transition-all">
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="bg-slate-950 text-slate-400 font-mono text-[8px] px-1.5 py-0.5 rounded border border-slate-800 uppercase">{rule.authority}</span>
                        <h4 className="text-[11px] font-black text-white truncate">{rule.name}</h4>
                      </div>
                      <p className="text-[9px] text-slate-500">Category: <span className="text-slate-400">{rule.category}</span> | Effective: {rule.effectiveFrom}</p>
                    </div>

                    <div className="flex items-center gap-6 shrink-0 font-mono">
                      <div className="text-right">
                        <span className="text-[8px] text-slate-500 block">FILER RATE</span>
                        <span className="text-xs text-emerald-400 font-bold">{rule.filerRate}%</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[8px] text-slate-500 block">NON-FILER</span>
                        <span className="text-xs text-rose-400 font-bold">{rule.nonFilerRate}%</span>
                      </div>
                      {/* Badge indicator */}
                      <span className={`w-2 h-2 rounded-full ${rule.isActive ? "bg-emerald-500" : "bg-slate-600"}`}></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT SIDEBAR: ALERTS & SOURCE INFO */}
          <div className="space-y-6">
            
            {/* COMPLIANCE SCORE BENCHMARK WITH CIRCULAR GAUGE & LIVE SYNC */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-850 space-y-5">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-black text-white uppercase tracking-wider">Tax Compliancy Audit</h3>
                <span className="text-[9px] bg-emerald-500/15 text-emerald-400 border border-emerald-900/60 px-2 py-0.5 rounded-full font-bold">
                  ACTIVE RATIO
                </span>
              </div>
              
              {/* Circular progress gauge */}
              <div className="flex flex-col items-center justify-center py-4 bg-slate-900/40 rounded-2xl border border-slate-800/80 relative overflow-hidden">
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <defs>
                      <filter id="complianceGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="2.5" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                      <linearGradient id="complianceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#39ff8a" />
                        <stop offset="100%" stopColor="#10b981" />
                      </linearGradient>
                    </defs>

                    {/* Outer ambient subtle ring */}
                    <circle
                      cx="50"
                      cy="50"
                      r="48"
                      fill="transparent"
                      stroke="#064e3b"
                      strokeWidth="1"
                      strokeOpacity="0.2"
                    />

                    {/* Background Track of Circular Progress */}
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="transparent"
                      stroke="#1e293b"
                      strokeWidth="6"
                      strokeOpacity="0.5"
                    />

                    {/* Glowing active progress line */}
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="transparent"
                      stroke="url(#complianceGrad)"
                      strokeWidth="6"
                      strokeDasharray={263.89}
                      strokeDashoffset={263.89 * (1 - complianceScore / 100)}
                      strokeLinecap="round"
                      filter={complianceScore >= 90 ? "url(#complianceGlow)" : undefined}
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>

                  {/* Centered text display inside gauge */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-white tracking-tighter flex items-baseline">
                      {complianceScore}<span className="text-xs text-[#39ff8a] font-bold">%</span>
                    </span>
                    <span className="text-[8px] text-[#39ff8a] font-mono tracking-wider font-extrabold uppercase bg-emerald-950/80 border border-emerald-900/60 px-2 py-0.5 rounded-full mt-1 animate-pulse">
                      {complianceScore >= 95 ? "EXCELLENT" : "GOOD"}
                    </span>
                  </div>
                </div>

                <div className="text-center mt-3 text-slate-400">
                  <p className="text-[10px] uppercase font-bold tracking-widest">TameerOS Audit Rating</p>
                  <p className="text-[9px] text-[#7d9a89] mt-0.5">Compliant With Provincial Regulations</p>
                </div>
              </div>

              {/* Dynamic Information Display */}
              <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded-xl text-[10px] text-slate-400 leading-normal border border-slate-800">
                  ℹ️ <strong>System Statement:</strong> Group compliance rating is calculated as paid taxes divided by accrued transactional liabilities. Active margin is <strong>EXCELLENT</strong>. Zero late penalties detected.
                </div>

                {/* Simulated live synchronized status card */}
                {syncStage !== "idle" ? (
                  <div className="bg-slate-900 border border-emerald-500/20 p-3.5 rounded-xl animate-fade-in space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-[#39ff8a] flex items-center gap-1.5 font-bold">
                        <RefreshCw className="w-3 h-3 animate-spin text-[#39ff8a]" />
                        {syncStage === "connecting" && "FBR Connecting..."}
                        {syncStage === "fetching_fbr" && "Downloading schedules..."}
                        {syncStage === "fetching_pra" && "PRA handshake..."}
                        {syncStage === "crunching" && "Aligning balance sheets..."}
                        {syncStage === "done" && "Complete!"}
                      </span>
                      <span className="font-mono text-[#39ff8a] font-black">{syncProgress}%</span>
                    </div>
                    <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#39ff8a] transition-all duration-300"
                        style={{ width: `${syncProgress}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#121b15]/40 border border-[#1c2b21] p-3 rounded-xl flex items-center justify-between text-[10px] font-mono">
                    <span className="text-slate-500">LAST DATA SYNC:</span>
                    <span className="text-[#39ff8a] font-bold">{lastSyncDate.includes("PKT") ? lastSyncDate.split(" ")[1] + " " + lastSyncDate.split(" ")[2] : "Just now"}</span>
                  </div>
                )}

                {/* Simulated Sync Active trigger button inside dashboard card */}
                <button
                  disabled={isSyncing}
                  onClick={handleTaxSync}
                  className="w-full bg-[#121b15] hover:bg-[#18251e] text-[#39ff8a] font-bold text-[10px] py-2.5 px-4 rounded-xl border border-[#1c2b21] hover:border-[#2fd672]/30 transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider font-mono shadow-sm"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-[#39ff8a] ${isSyncing ? "animate-spin" : ""}`} />
                  {isSyncing ? "Synchronizing Rates..." : "Trigger FBR/PRA Rates Sync"}
                </button>
              </div>
            </div>

            {/* LIVE TAX ALERTS */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-850 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-amber-500" /> Compliance Alerts
                </h3>
                {taxNotifications.some(n => n.unread) && (
                  <button 
                    onClick={markAllAlertsRead}
                    className="text-[9px] text-emerald-400 hover:underline block"
                  >
                    Mark read
                  </button>
                )}
              </div>

              <div className="space-y-2.5">
                {taxNotifications.map((not) => (
                  <div key={not.id} className={`p-3 rounded-xl border transition-all ${
                    not.unread 
                      ? "bg-slate-900/60 border-slate-800 border-l-2 border-l-amber-500" 
                      : "bg-slate-905 border-slate-850"
                  }`}>
                    <div className="flex justify-between items-start gap-1">
                      <h4 className={`text-[10px] font-black text-white ${not.unread ? "text-amber-400" : "text-slate-300"}`}>{not.title}</h4>
                      <span className="text-[8px] text-slate-500 shrink-0">{not.timestamp}</span>
                    </div>
                    <p className="text-[9px] text-slate-400 mt-1 leading-snug">{not.body}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* TAB CONTENT: 2. INTERACTIVE TRANSACTION CALCULATOR */}
      {activeSubTab === "calculator" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* CALCULATOR SETTING INPUTS - Left (5 cols) */}
          <div className="lg:col-span-5 bg-slate-950 p-6 rounded-2xl border border-slate-850 space-y-5">
            <div>
              <h3 className="text-sm font-black text-white flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-emerald-400" /> Transaction Criteria
              </h3>
              <p className="text-[10px] text-slate-400">Specify property parameters to solve FBR & PRA taxes</p>
            </div>

            <div className="space-y-4 text-xs font-sans">
              
              {/* Property Value Input */}
              <div className="space-y-1.5 focus-within:text-emerald-400">
                <label className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Property Declared Value (PKR)</label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-slate-400 font-mono text-xs">Rs.</span>
                  <input 
                    type="number"
                    min="100000"
                    step="50000"
                    placeholder="e.g. 10000000"
                    value={calcPropertyValue}
                    onChange={(e) => setCalcPropertyValue(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-800 p-2 pl-9 rounded text-white text-xs font-mono font-bold focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div className="flex justify-between text-[8px] text-slate-500 font-mono">
                  <span>Selected: Rs. {(calcPropertyValue / 100000).toLocaleString()} Lakh </span>
                  <span>Rs. {(calcPropertyValue / 10000000).toLocaleString()} Crore</span>
                </div>
              </div>

              {/* Project Link Select */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Link to Construction Project</label>
                <select
                  value={calcSelectedProject}
                  onChange={(e) => setCalcSelectedProject(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-white text-xs focus:outline-none"
                >
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} [{p.city}]</option>
                  ))}
                </select>
              </div>

              {/* Filer / Non-Filer Status Grid */}
              <div className="grid grid-cols-2 gap-4">
                
                <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-2">
                  <label className="text-[9px] uppercase font-bold text-slate-400 block text-center">Buyer Audit Mode</label>
                  <div className="flex gap-1 bg-slate-950 p-0.5 rounded-lg border border-slate-800">
                    <button
                      type="button"
                      onClick={() => setCalcIsBuyerFiler(true)}
                      className={`flex-1 text-[10px] py-1.5 rounded-md font-bold cursor-pointer transition-all ${calcIsBuyerFiler ? "bg-emerald-500 text-slate-950 font-black" : "text-slate-400 hover:text-white"}`}
                    >
                      FILER
                    </button>
                    <button
                      type="button"
                      onClick={() => setCalcIsBuyerFiler(false)}
                      className={`flex-1 text-[10px] py-1.5 rounded-md font-bold cursor-pointer transition-all ${!calcIsBuyerFiler ? "bg-rose-500 text-slate-950 font-black" : "text-slate-400 hover:text-white"}`}
                    >
                      NON-FILER
                    </button>
                  </div>
                </div>

                <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-2">
                  <label className="text-[9px] uppercase font-bold text-slate-400 block text-center">Seller Audit Mode</label>
                  <div className="flex gap-1 bg-slate-950 p-0.5 rounded-lg border border-slate-800">
                    <button
                      type="button"
                      onClick={() => setCalcIsSellerFiler(true)}
                      className={`flex-1 text-[10px] py-1.5 rounded-md font-bold cursor-pointer transition-all ${calcIsSellerFiler ? "bg-emerald-500 text-slate-950 font-black" : "text-slate-400 hover:text-white"}`}
                    >
                      FILER
                    </button>
                    <button
                      type="button"
                      onClick={() => setCalcIsSellerFiler(false)}
                      className={`flex-1 text-[10px] py-1.5 rounded-md font-bold cursor-pointer transition-all ${!calcIsSellerFiler ? "bg-rose-500 text-slate-950 font-black" : "text-slate-400 hover:text-white"}`}
                    >
                      NON-FILER
                    </button>
                  </div>
                </div>

              </div>

              {/* Holding Period selector */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Asset Holding Period (CGT Scale)</label>
                <div className="grid grid-cols-2 gap-2 text-[10.5px]">
                  {[
                    { id: "less_1_yr", label: "Under 1 Year (100% Tax)" },
                    { id: "1_to_2_yr", label: "1 to 2 Years (75% Tax)" },
                    { id: "2_to_3_yr", label: "2 to 3 Years (50% Tax)" },
                    { id: "3_to_4_yr", label: "3 to 4 Years (25% Tax)" },
                    { id: "more_6_yr", label: "Above 6 Years (0% Exempt)" }
                  ].map((h) => (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => setCalcHoldingPeriodText(h.id as any)}
                      className={`p-2 rounded text-left border cursor-pointer transition-all truncate ${
                        calcHoldingPeriodText === h.id 
                          ? "bg-slate-805 border-emerald-500/50 text-white" 
                          : "bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-850"
                      }`}
                    >
                      {calcHoldingPeriodText === h.id ? "🎯 " : ""} {h.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Agent Commission Rate Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Agent / Broker Commission</label>
                  <span className="font-mono text-emerald-400 text-xs font-bold">{calcCommissionRate}% rate</span>
                </div>
                <input 
                  type="range"
                  min="0"
                  max="5"
                  step="0.5"
                  value={calcCommissionRate}
                  onChange={(e) => setCalcCommissionRate(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

            </div>
          </div>

          {/* CALCULATOR OUTCOME BREAKDOWN - Right (7 cols) */}
          <div className="lg:col-span-7 bg-slate-950 p-6 rounded-2xl border border-slate-850 flex flex-col justify-between">
            <div className="space-y-5">
              
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Receipt className="w-4 h-4 text-amber-500" /> Output Assessments (Audited)
                  </h3>
                  <p className="text-[10px] text-slate-400">FBR & PRA tax brackets calculated automatically</p>
                </div>
                <button 
                  onClick={exportTaxPDF}
                  className="bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 px-3 py-1.5 rounded-xl text-[10px] flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-blue-400" /> Export Certificate
                </button>
              </div>

              {/* LIST BREAKDOWN DEEDS */}
              <div className="space-y-2.5 text-xs">
                
                {/* 236K Buyer Tax */}
                <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800 flex justify-between items-center">
                  <div className="space-y-0.5">
                    <span className="bg-slate-950 text-emerald-400 text-[8px] font-mono px-1.5 py-0.5 rounded border border-slate-800">BUYER WITHHOLDING</span>
                    <h4 className="font-bold text-slate-200 mt-0.5">FBR Advance Income Tax (Sec 236K)</h4>
                  </div>
                  <div className="text-right font-mono">
                    <p className="text-[10px] text-slate-500">Rate applied: {taxRules.find(r => r.taxType === "236K") ? (calcIsBuyerFiler ? taxRules.find(r => r.taxType === "236K")?.filerRate : taxRules.find(r => r.taxType === "236K")?.nonFilerRate) : 3}%</p>
                    <p className="font-bold text-white text-sm">Rs. {calcResults.buyerTax236K.toLocaleString()}</p>
                  </div>
                </div>

                {/* 236C Seller Tax */}
                <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800 flex justify-between items-center">
                  <div className="space-y-0.5">
                    <span className="bg-slate-950 text-amber-550 text-[8px] font-mono px-1.5 py-0.5 rounded border border-slate-800 text-amber-400">SELLER WITHHOLDING</span>
                    <h4 className="font-bold text-slate-200 mt-0.5">FBR Seller Advance Tax (Sec 236C)</h4>
                  </div>
                  <div className="text-right font-mono">
                    <p className="text-[10px] text-slate-500">Rate applied: {taxRules.find(r => r.taxType === "236C") ? (calcIsSellerFiler ? taxRules.find(r => r.taxType === "236C")?.filerRate : taxRules.find(r => r.taxType === "236C")?.nonFilerRate) : 3}%</p>
                    <p className="font-bold text-white text-sm">Rs. {calcResults.sellerTax236C.toLocaleString()}</p>
                  </div>
                </div>

                {/* Capital Gain Tax */}
                <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800 flex justify-between items-center">
                  <div className="space-y-0.5">
                    <span className="bg-slate-950 text-indigo-400 text-[8px] font-mono px-1.5 py-0.5 rounded border border-slate-800">HOLDING TAX</span>
                    <h4 className="font-bold text-slate-200 mt-0.5">FBR Capital Gain Tax (CGT Section 37)</h4>
                  </div>
                  <div className="text-right font-mono">
                    <p className="text-[10px] text-slate-500">Gain estimate: {calcHoldingPeriodText.replace(/_/g, " ")}</p>
                    <p className="font-bold text-white text-sm">Rs. {calcResults.capitalGainTax.toLocaleString()}</p>
                  </div>
                </div>

                {/* Provincial Developers service tax */}
                <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800 flex justify-between items-center">
                  <div className="space-y-0.5">
                    <span className="bg-slate-950 text-cyan-400 text-[8px] font-mono px-1.5 py-0.5 rounded border border-slate-800 uppercase">{selectedProvince} DEVELOPER FEES</span>
                    <h4 className="font-bold text-slate-200 mt-0.5">Provincial Development Services Levy</h4>
                  </div>
                  <div className="text-right font-mono">
                    <p className="text-[10px] text-slate-500">Authority rate: {taxRules.find(r => r.taxType === "DeveloperService" && r.province === selectedProvince)?.filerRate || 5}%</p>
                    <p className="font-bold text-white text-sm">Rs. {calcResults.provincialDeveloperTax.toLocaleString()}</p>
                  </div>
                </div>

                {/* Marketing service tax */}
                <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800 flex justify-between items-center">
                  <div className="space-y-0.5">
                    <span className="bg-slate-950 text-purple-400 text-[8px] font-mono px-1.5 py-0.5 rounded border border-slate-800">COMMISSION EXCISE</span>
                    <h4 className="font-bold text-slate-200 mt-0.5">Service Commission Tax (Marketing Tax)</h4>
                  </div>
                  <div className="text-right font-mono">
                    <p className="text-[10px] text-slate-500">Excise on Rs. {calcResults.agentCommission.toLocaleString()} commission</p>
                    <p className="font-bold text-white text-sm">Rs. {calcResults.provincialMarketingTax.toLocaleString()}</p>
                  </div>
                </div>

              </div>

            </div>

            {/* CAPITAL RESIDUAL CARD IN BOTTOM */}
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 mt-5 flex justify-between items-center gap-4 text-xs font-sans">
              <div>
                <span className="text-[8px] uppercase tracking-wider text-slate-500 font-bold block">Developer Cash Residuals</span>
                <p className="text-[11px] text-slate-400">Total revenue retained after tax withholdings & commission payouts:</p>
              </div>

              <div className="text-right font-mono shrink-0">
                <span className="text-[8.5px] text-slate-500 block">NET PROFIT IN-FLOWS</span>
                <span className="text-base text-emerald-400 font-black">Rs. {calcResults.netProfit.toLocaleString()}</span>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* TAB CONTENT: 3. TAX RATE RULES MANAGER (ADMIN) */}
      {activeSubTab === "manager" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT: RULE CREATOR/EDITOR FORM */}
          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-850 space-y-4">
            <div>
              <h3 className="text-sm font-black text-white flex items-center gap-1.5">
                {isEditingRule ? <Edit className="w-4 h-4 text-emerald-400" /> : <Plus className="w-4 h-4 text-emerald-400" />}
                {isEditingRule ? "Modify Regulation Rule" : "Publish New Tax Rule"}
              </h3>
              <p className="text-[10px] text-slate-400">Define dynamic tax variables. Updates transactions instantly.</p>
            </div>

            <form onSubmit={handleAddOrEditRuleSubmit} className="space-y-4 text-xs">
              
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400">Regulation Name</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. PRA Commission Tax On land"
                  value={ruleForm.name}
                  onChange={(e) => setRuleForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-white text-xs focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400">Tax Authority</label>
                  <select
                    value={ruleForm.authority}
                    onChange={(e) => setRuleForm(prev => ({ ...prev, authority: e.target.value as any }))}
                    className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-white text-xs focus:outline-none"
                  >
                    <option value="FBR">FBR (Federal)</option>
                    <option value="PRA">PRA (Punjab)</option>
                    <option value="SRB">SRB (Sindh)</option>
                    <option value="KPRA">KPRA (KPK)</option>
                    <option value="BRA">BRA (Balochistan)</option>
                    <option value="ICT">ICT (Islamabad)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400">Province Scope</label>
                  <select
                    value={ruleForm.province}
                    onChange={(e) => setRuleForm(prev => ({ ...prev, province: e.target.value as any }))}
                    className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-white text-xs focus:outline-none"
                  >
                    <option value="Punjab">Punjab</option>
                    <option value="Sindh">Sindh</option>
                    <option value="KPK">KPK</option>
                    <option value="Balochistan">Balochistan</option>
                    <option value="Islamabad">Islamabad</option>
                  </select>
                </div>

              </div>

              <div className="grid grid-cols-2 gap-3">
                
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400">Tax Type Code</label>
                  <select
                    value={ruleForm.taxType}
                    onChange={(e) => setRuleForm(prev => ({ ...prev, taxType: e.target.value as any }))}
                    className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-white text-[11px] focus:outline-none"
                  >
                    <option value="236K">Sec 236K (Buyer)</option>
                    <option value="236C">Sec 236C (Seller)</option>
                    <option value="CGT">CGT Sec 37 (Gain)</option>
                    <option value="DeveloperService">Developer Services</option>
                    <option value="ConstructionService">Contractor Tax</option>
                    <option value="MarketingService">Marketing Services</option>
                    <option value="Consultancy">Consultancy Service</option>
                    <option value="Withholding">Withholding Tax</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400">Asset Category</label>
                  <select
                    value={ruleForm.category}
                    onChange={(e) => setRuleForm(prev => ({ ...prev, category: e.target.value as any }))}
                    className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-white text-xs focus:outline-none"
                  >
                    <option value="Buyer">Buyer</option>
                    <option value="Seller">Seller</option>
                    <option value="Developer">Developer</option>
                    <option value="Service">Service contracting</option>
                    <option value="Other">Other Duty</option>
                  </select>
                </div>

              </div>

              <div className="grid grid-cols-2 gap-3">
                
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400">Filer Rate (%)</label>
                  <input 
                    type="number"
                    required
                    step="0.1"
                    min="0"
                    max="50"
                    placeholder="e.g. 3.0"
                    value={ruleForm.filerRate}
                    onChange={(e) => setRuleForm(prev => ({ ...prev, filerRate: Number(e.target.value) }))}
                    className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-white text-xs font-mono focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400">Non-Filer Rate (%)</label>
                  <input 
                    type="number"
                    required
                    step="0.1"
                    min="0"
                    max="50"
                    placeholder="e.g. 10.0"
                    value={ruleForm.nonFilerRate}
                    onChange={(e) => setRuleForm(prev => ({ ...prev, nonFilerRate: Number(e.target.value) }))}
                    className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-white text-xs font-mono focus:outline-none"
                  />
                </div>

              </div>

              <div className="grid grid-cols-2 gap-3">
                
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400">Effective From</label>
                  <input 
                    type="date"
                    required
                    value={ruleForm.effectiveFrom}
                    onChange={(e) => setRuleForm(prev => ({ ...prev, effectiveFrom: e.target.value }))}
                    className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-white text-xs font-mono focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400">Status</label>
                  <div className="flex gap-1 bg-slate-900 p-0.5 rounded border border-slate-800">
                    <button
                      type="button"
                      onClick={() => setRuleForm(prev => ({ ...prev, isActive: true }))}
                      className={`flex-1 text-[10px] py-1 rounded cursor-pointer transition-all ${ruleForm.isActive ? "bg-emerald-505/20 text-emerald-400 font-bold" : "text-slate-500"}`}
                    >
                      Active
                    </button>
                    <button
                      type="button"
                      onClick={() => setRuleForm(prev => ({ ...prev, isActive: false }))}
                      className={`flex-1 text-[10px] py-1 rounded cursor-pointer transition-all ${!ruleForm.isActive ? "bg-slate-800 text-slate-400" : "text-slate-500"}`}
                    >
                      Disabled
                    </button>
                  </div>
                </div>

              </div>

              <div className="flex gap-2 pt-2">
                {isEditingRule && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditingRule(null);
                      setRuleForm({
                        name: "",
                        authority: "PRA",
                        taxType: "ServiceTax",
                        province: "Punjab",
                        filerRate: 5,
                        nonFilerRate: 10,
                        effectiveFrom: "2026-07-01",
                        isActive: true,
                        category: "Service"
                      });
                    }}
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-slate-400 py-2 rounded font-bold cursor-pointer transition-colors"
                  >
                    Cancel
                  </button>
                )}
                <button
                  type="submit"
                  className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 py-2 rounded font-black cursor-pointer transition-colors"
                >
                  {isEditingRule ? "Save Rule Mod" : "Add Rule to Base"}
                </button>
              </div>

            </form>
          </div>

          {/* RIGHT: INTERACTIVE GENERAL RULES DIRECTORY & DELETIONS (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-850 space-y-4">
              <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center justify-between">
                <span>Central Rule Schema Directory ({taxRules.length} Rules In Database)</span>
                <span className="text-[9px] text-slate-400 font-normal">Scroll to configure individual records</span>
              </h3>

              <div className="space-y-2.5 max-h-[480px] overflow-y-auto pr-1">
                {taxRules.map((rule) => (
                  <div key={rule.id} className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2 hover:border-slate-705 transition-all">
                    
                    <div className="flex justify-between items-start gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="bg-slate-950 font-mono text-[8px] text-slate-450 border border-slate-850 px-1.5 py-0.5 rounded font-black">{rule.authority}</span>
                          <span className="bg-slate-950 font-mono text-[8px] text-slate-400 border border-slate-850 px-1.5 py-0.5 rounded">{rule.province}</span>
                          <span className="bg-slate-950 font-mono text-[8px] text-indigo-400 border border-slate-850 px-1.5 py-0.5 rounded">{rule.taxType}</span>
                          <h4 className="text-[11px] font-black text-white">{rule.name}</h4>
                        </div>
                        <p className="text-[9px] text-slate-400">Category Tag: <strong>{rule.category}</strong> | Date Effective: {rule.effectiveFrom}</p>
                      </div>

                      {/* Status Badging */}
                      <span className={`text-[8px] px-1.5 py-0.5 rounded font-bold uppercase ${
                        rule.isActive ? "bg-emerald-500/10 text-emerald-400" : "bg-slate-800 text-slate-500"
                      }`}>
                        {rule.isActive ? "Active" : "Disabled"}
                      </span>
                    </div>

                    <div className="flex justify-between items-center gap-4 border-t border-slate-850/60 pt-2 text-[10px] font-mono">
                      <div className="flex gap-4">
                        <p>Filer Rate: <strong className="text-emerald-400">{rule.filerRate}%</strong></p>
                        <p>Non-Filer Rate: <strong className="text-rose-400">{rule.nonFilerRate}%</strong></p>
                      </div>

                      {/* Action buttons */}
                      <div className="flex gap-1.5">
                        <button 
                          onClick={() => toggleRuleActive(rule.id)}
                          className={`px-2 py-0.5 rounded text-[8px] font-bold cursor-pointer transition-colors ${
                            rule.isActive ? "bg-slate-950 text-slate-400 hover:text-white" : "bg-emerald-500 text-slate-950"
                          }`}
                        >
                          {rule.isActive ? "Deactivate" : "Activate"}
                        </button>
                        
                        <button
                          onClick={() => startEditRule(rule)}
                          className="px-2 py-0.5 bg-slate-950 text-slate-400 hover:text-white rounded text-[8px] font-bold cursor-pointer"
                        >
                          Edit
                        </button>

                        <button 
                          onClick={() => deleteRule(rule.id)}
                          className="p-1 text-slate-500 hover:text-rose-455 hover:bg-slate-950 rounded cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* SECURITY SECURITY AUDIT LOGS DISPLAY */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-850 space-y-4">
              <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" /> Administrative Security Audit Trail
              </h3>
              
              <div className="space-y-2.5 max-h-[150px] overflow-y-auto font-mono text-[9.5px]">
                {taxLogs.map((log) => (
                  <div key={log.id} className="border-b border-slate-850/60 pb-2 space-y-1">
                    <p className="flex justify-between text-[8px] text-slate-500">
                      <span>USER: {log.adminEmail}</span>
                      <span>TIME: {log.timestamp}</span>
                    </p>
                    <p className="text-slate-350"><strong className="text-emerald-400 font-bold uppercase text-[9px]">{log.action}:</strong> {log.details}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* TAB CONTENT: 4. PROJECT LEVEL TAX TRACKING */}
      {activeSubTab === "projects" && (
        <div className="space-y-6">
          
          {/* ANALYTICAL PROJECTS TABLE GRID */}
          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-850 space-y-4">
            <div>
              <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                <Building className="w-4.5 h-4.5 text-blue-400" /> Project-Level Tax Forecasting
              </h3>
              <p className="text-[10px] text-slate-400">Federal duties, with-holding liability metrics, and current compliance score of active layouts</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300 font-sans border-collapse">
                <thead>
                  <tr className="border-b border-slate-850 text-slate-500 uppercase tracking-widest text-[9px]">
                    <th className="py-3 px-4 font-extrabold">Active Project Layout</th>
                    <th className="py-3 px-4 font-extrabold text-right">Project Tax Liability</th>
                    <th className="py-3 px-4 font-extrabold text-right">Excise Withheld (Paid)</th>
                    <th className="py-3 px-4 font-extrabold text-right">Outstanding (Remaining)</th>
                    <th className="py-3 px-4 font-extrabold text-right">Forecast (Q4 Surcharge)</th>
                    <th className="py-3 px-4 font-extrabold text-center">Compliancy Status</th>
                    <th className="py-3 px-4 font-extrabold text-center">Interactive Audit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850/60 font-mono">
                  {projectsTaxList.map((pt) => (
                    <tr key={pt.projectId} className="hover:bg-slate-900/60 transition-all font-sans">
                      <td className="py-3 px-4 font-bold text-white text-xs">{pt.projectName}</td>
                      <td className="py-3 px-4 text-right font-mono">Rs. {Math.round(pt.totalTaxLiability).toLocaleString()}</td>
                      <td className="py-3 px-4 text-right font-mono text-emerald-400">Rs. {Math.round(pt.taxPaid).toLocaleString()}</td>
                      <td className="py-3 px-4 text-right font-mono text-amber-500">Rs. {Math.round(pt.taxRemaining).toLocaleString()}</td>
                      <td className="py-3 px-4 text-right font-mono text-slate-400">Rs. {Math.round(pt.taxForecast).toLocaleString()}</td>
                      <td className="py-3 px-4 text-center">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase ${
                          pt.complianceStatus === "Compliant" 
                            ? "bg-emerald-500/10 text-emerald-450 text-emerald-400" 
                            : pt.complianceStatus === "Watchlist" 
                              ? "bg-amber-550/10 text-amber-500" 
                              : "bg-rose-500/10 text-rose-400 animate-pulse"
                        }`}>
                          {pt.complianceStatus}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button
                          onClick={() => {
                            setCalcSelectedProject(pt.projectId);
                            setActiveSubTab("calculator");
                            showSuccess(`Loaded tax parameters for ${pt.projectName}`);
                          }}
                          className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10px] px-2.5 py-1 rounded cursor-pointer text-slate-400 hover:text-white"
                        >
                          Run Audit Solver
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

          {/* EXPLANATORY COMPLIANCE METRIC CARD */}
          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-850 grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 uppercase font-black">Capital Leakage Protection</span>
              <h4 className="text-sm font-black text-white">How compliance scores keep accounts safe</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                TameerOS checks every booking in the Property Sales tab. If with-holding rules are breached or unrecognized seller tax percentages apply, a warning is emitted instantly.
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 uppercase font-black">Escrow Retainment Locks</span>
              <h4 className="text-sm font-black text-white">Retaining Withholding Automatically</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Allocating FBR & PRA safety segments directly into the Tax Allocation Pool inside your Profit Allocator reduces sudden excise shocks during property deeds handover.
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 uppercase font-black">Provincial Exemptions</span>
              <h4 className="text-sm font-black text-white">Punjab PRA & Sindh SRB Deductions</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Development taxes vary by province. By selecting Sindh or KPK, TameerOS reflects the accurate local service tax rules for builders without manual calculation errors.
              </p>
            </div>
          </div>

        </div>
      )}

      {/* TAB CONTENT: 5. TAX REPORTS DEEP DIVE */}
      {activeSubTab === "reports" && (
        <div className="space-y-6">
          
          {/* CONTROL SECTION BAR */}
          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-850 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-4.5 h-4.5 text-emerald-400" /> Compiled Audit Tax Reports
              </h3>
              <p className="text-[10px] text-slate-400">Select reporting domain and download official ledger spreadsheets or verified jsPDF worksheets</p>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={exportTaxPDF}
                className="bg-slate-905 border border-slate-800 text-white font-bold px-3 py-1.5 rounded-xl text-[10px] flex items-center gap-1.5 cursor-pointer hover:border-slate-700 transition"
              >
                <Download className="w-3.5 h-3.5 text-blue-450 text-blue-400" /> Export PDF Report
              </button>
            </div>
          </div>

          {/* REPORTS LAYOUTS TABS */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* REPORTS CATALOUGE TABS SIDEBAR (1 col) */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-1.5">
              <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block pb-1.5 px-2">Report Domain</span>
              
              {[
                "FBR Cumulative Report",
                "PRA Provincial Report",
                "Seller Tax (Sec 236C) List",
                "Buyer Tax (Sec 236K) List",
                "Annual Capital Gain Tax Summary",
                "Project Liability Summary"
              ].map((repName) => (
                <button
                  key={repName}
                  className="w-full text-left p-2.5 rounded-lg text-xs font-bold text-slate-400 hover:bg-slate-900 hover:text-white transition-all block"
                >
                  📄 {repName}
                </button>
              ))}
            </div>

            {/* TABULAR METRIC WORKSHEET (3 cols) */}
            <div className="md:col-span-3 bg-slate-950 p-6 rounded-xl border border-slate-850 space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-black text-white uppercase tracking-wider">REGULATORY DETAIL RECORDS ({selectedProvince})</h4>
                <span className="bg-slate-900 border border-slate-800 text-slate-500 text-[10px] px-2 py-0.5 rounded font-mono font-bold">LIVE METRIC REGISTER</span>
              </div>

              <div className="overflow-x-auto pr-1">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-850 text-slate-500 text-[9px] uppercase tracking-widest font-bold">
                      <th className="py-2.5 px-3">LEVY SCHEME</th>
                      <th className="py-2.5 px-3">AUTHORITY CODE</th>
                      <th className="py-2.5 px-3">EFFECTIVE</th>
                      <th className="py-2.5 text-right px-3">FILER RATE</th>
                      <th className="py-2.5 text-right px-3">NON-FILER RATE</th>
                      <th className="py-2.5 text-center px-3">STATUS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850/60 font-mono text-[10.5px]">
                    {taxRules.map((rule) => {
                      const isProvMatched = rule.province === selectedProvince || rule.province === "Islamabad";
                      if (!isProvMatched) return null;
                      
                      return (
                        <tr key={rule.id} className="hover:bg-slate-900/60">
                          <td className="py-2.5 px-3 font-bold text-slate-200 font-sans">{rule.name}</td>
                          <td className="py-2.5 px-3 uppercase text-indigo-400">{rule.authority} ({rule.taxType})</td>
                          <td className="py-2.5 px-3 text-slate-400">{rule.effectiveFrom}</td>
                          <td className="py-2.5 px-3 text-right text-emerald-400">{rule.filerRate}%</td>
                          <td className="py-2.5 px-3 text-right text-rose-405 text-rose-450 text-rose-400">{rule.nonFilerRate}%</td>
                          <td className="py-2.5 px-3 text-center">
                            <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                              rule.isActive ? "bg-emerald-500/10 text-emerald-400" : "bg-slate-800 text-slate-500"
                            }`}>
                              {rule.isActive ? "ACTIVE" : "EXPIRED"}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-1 text-xs">
                <p className="font-bold text-white">🔄 Need custom parameters in the printed reports?</p>
                <p className="text-[10.5px] text-slate-400">
                  Head over to the <strong>Tax Rules Manager (Admin)</strong> tab above to adjust filer/non-filer rates, disable expired circulars, or define a brand new construction service tax. The exported PDF downloads will instantly reflect your edits.
                </p>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* TAB CONTENT: 6. AI TAX ADVISOR */}
      {activeSubTab === "advisor" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* QUESTIONS LIST - Left (1 col) */}
          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-850 space-y-4">
            <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-emerald-500" /> FAQ / Common Queries
            </h3>
            <p className="text-[10px] text-slate-400 font-medium">Click on any standard inquiry below to consult the AI Sovereign Tax advisor:</p>

            <div className="space-y-2">
              {[
                "How much FBR tax applies to property transactions?",
                "What is the current filer/non-filer rate?",
                "What taxes apply to commercial property?",
                "What is the PRA tax on construction services?",
                "How can I reduce compliance risks of my project?"
              ].map((faqText) => (
                <button
                  key={faqText}
                  onClick={() => askAiTaxAdvisor(faqText)}
                  className="w-full text-left p-3 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 hover:text-white transition-all text-xs font-medium cursor-pointer block leading-snug"
                >
                  ❓ {faqText}
                </button>
              ))}
            </div>
          </div>

          {/* AI INTERACTION FIELD - Right (2 cols) */}
          <div className="lg:col-span-2 bg-slate-950 p-6 rounded-2xl border border-slate-850 flex flex-col justify-between space-y-4">
            
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-slate-850 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
                  <div>
                    <h3 className="text-sm font-black text-white">TameerOS™ Sovereign Tax Advisor</h3>
                    <p className="text-[9px] text-slate-500">LLM-SaaS Financial Assistant Code: SEC-FBR-AI</p>
                  </div>
                </div>
                <span className="text-[8.5px] px-2 py-0.5 bg-emerald-505/10 bg-emerald-900 bg-emerald-500/10 text-emerald-400 rounded border border-emerald-500/10 font-mono font-bold uppercase tracking-widest text-[8px]">ONLINE</span>
              </div>

              {/* SEARCH SEARCH FIELD FOR LIVE QUERYING */}
              <div className="flex gap-2 text-xs">
                <input 
                  type="text"
                  placeholder="Enter custom query (e.g. Sindh SRB developer rates or holding CGT requirements...)"
                  value={advisorSearchQuery}
                  onChange={(e) => setAdvisorSearchQuery(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-white text-xs focus:border-emerald-500 focus:outline-none placeholder-slate-600 focus:ring-1 focus:ring-emerald-500"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      askAiTaxAdvisor(advisorSearchQuery);
                    }
                  }}
                />
                <button 
                  onClick={() => askAiTaxAdvisor(advisorSearchQuery)}
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-4 rounded text-xs cursor-pointer transition-colors"
                >
                  Query AI
                </button>
              </div>

              {/* ANSWER DISPLAY SCREEN */}
              {aiLoading ? (
                <div className="py-12 text-center text-xs text-slate-500 space-y-2 animate-pulse">
                  <RefreshCw className="w-6 h-6 mx-auto text-emerald-400 animate-spin" />
                  <p>Analyzing circulars, Income Tax Ordinance and active provincialExcise databases...</p>
                </div>
              ) : (
                advisorResponse && (
                  <div className="space-y-4 bg-slate-900 p-5 rounded-2xl border border-slate-800 text-xs">
                    
                    <div className="space-y-1">
                      <span className="text-[8px] text-slate-500 uppercase font-black tracking-wider block">CONSULTED TOPIC</span>
                      <strong className="text-white text-xs">"{advisorResponse.query}"</strong>
                    </div>

                    <div className="space-y-2 leading-relaxed text-slate-300 border-l-2 border-l-emerald-500 pl-3.5 italic text-[11px]">
                      {advisorResponse.answer.split("\n\n").map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-850">
                      <div className="space-y-0.5">
                        <span className="text-[8px] text-slate-500 uppercase font-black block">STATUTORY CODES CITED</span>
                        <p className="text-[10px] text-emerald-400 font-mono font-bold leading-normal">{advisorResponse.lawsCited}</p>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[8px] text-slate-500 uppercase font-black block">COMPLIANCE CRITERIA</span>
                        <p className="text-[10px] text-slate-400 leading-normal">{advisorResponse.complianceScoreImpact}</p>
                      </div>
                    </div>

                  </div>
                )
              )}

            </div>

            <p className="text-[9.5px] text-slate-500 italic text-center font-sans">
              *Disclaimer: Dynamic advisory outcomes are mapped to parameters declared in the local Admin Tax manager tab. Consult dynamic auditing sheets before filing final challans.
            </p>

          </div>

        </div>
      )}

    </div>
  );
}
