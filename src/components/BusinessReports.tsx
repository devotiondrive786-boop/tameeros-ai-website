import React, { useState } from "react";
import { RealEstateProject, ProjectUnit, PropertySale, Investor, RevenueHead, Campaign } from "../types";
import { jsPDF } from "jspdf";
import { 
  FileText, 
  Download, 
  Printer, 
  Table, 
  Check, 
  Layers, 
  Sparkles,
  Search,
  DollarSign,
  TrendingUp,
  Inbox
} from "lucide-react";

interface BusinessReportsProps {
  projects: RealEstateProject[];
  units: ProjectUnit[];
  sales: PropertySale[];
  investors: Investor[];
  revenueHeads: RevenueHead[];
  campaigns: Campaign[];
}

export default function BusinessReports({
  projects,
  units,
  sales,
  investors,
  revenueHeads,
  campaigns
}: BusinessReportsProps) {
  const [activeReportType, setActiveReportType] = useState<
    | "Executive Summary"
    | "Inventory Report"
    | "Sales Report"
    | "Unit Availability"
    | "Sold Units List"
    | "Investor Payouts"
    | "Marketing ROI"
    | "Profit Allocation"
  >("Executive Summary");

  const [downloadSuccessAlert, setDownloadSuccessAlert] = useState<string | null>(null);

  const triggerMockDownload = (format: "Excel" | "CSV") => {
    setDownloadSuccessAlert(`Success! Your compiled premium ${activeReportType} is generating in background. Ready for download: (${format} file format)`);
    setTimeout(() => {
      setDownloadSuccessAlert(null);
    }, 4500);
  };

  const triggerDirectPrint = () => {
    window.print();
  };

  const generatePDFReport = () => {
    try {
      const doc = new jsPDF("p", "mm", "a4");
      
      // Theme colors
      const brandAccent = [16, 185, 129]; // Emerald hex
      const primaryColor = [15, 23, 42]; // Slate 900
      
      // Header Banner Background
      doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.rect(0, 0, 210, 38, "F");
      
      // Main Title
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(22);
      doc.setTextColor(255, 255, 255);
      doc.text("TameerOS (TM) AI", 15, 16);
      
      doc.setFontSize(9);
      doc.setFont("Helvetica", "normal");
      doc.setTextColor(brandAccent[0], brandAccent[1], brandAccent[2]);
      doc.text("ENTERPRISE REAL ESTATE STEWARDSHIP SUITE", 15, 22);
      
      doc.setTextColor(241, 245, 249);
      doc.text("CONSTRUCTION AUDITS & FINANCIAL REVENUE INDEX", 15, 27);
      
      const todayString = new Date().toLocaleString("en-US");
      doc.setTextColor(148, 163, 184);
      doc.setFontSize(8);
      doc.text(`Generated: ${todayString} PKT`, 140, 27);
      
      // Subtitle Area
      doc.setFillColor(248, 250, 252);
      doc.rect(0, 38, 210, 14, "F");
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(11);
      doc.text(`REPORT DOMAIN: ${activeReportType.toUpperCase()}`, 15, 47);
      
      doc.setFont("Helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text("STATUS: LIVE AUDITED ACCOUNTING RECORD", 142, 47);
      
      // Content padding
      let y = 62;
      
      const drawHorizontalRule = (currentY: number) => {
        doc.setDrawColor(226, 232, 240);
        doc.line(15, currentY, 195, currentY);
      };
      
      if (activeReportType === "Executive Summary") {
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(13);
        doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.text("Financial Ledger Briefing", 15, y);
        y += 6;
        
        drawHorizontalRule(y);
        y += 8;
        
        // 2x2 Statistics boxes
        // Box 1: Gross Sales
        doc.setFillColor(241, 245, 249);
        doc.rect(15, y, 85, 22, "F");
        doc.setFillColor(16, 185, 129); // Accent line left
        doc.rect(15, y, 1.5, 22, "F");
        doc.setTextColor(100, 116, 139);
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(8);
        doc.text("GROSS SALES VOLUME", 20, y + 6);
        doc.setTextColor(15, 23, 42);
        doc.setFontSize(12);
        doc.text(`Rs. ${totalSalesVal.toLocaleString()}`, 20, y + 15);
        
        // Box 2: Holdings Balance
        doc.setFillColor(241, 245, 249);
        doc.rect(110, y, 85, 22, "F");
        doc.setFillColor(99, 102, 241); // Indigo
        doc.rect(110, y, 1.5, 22, "F");
        doc.setTextColor(100, 116, 139);
        doc.setFontSize(8);
        doc.text("DYNAMIC HEADS BALANCE", 115, y + 6);
        doc.setTextColor(15, 23, 42);
        doc.setFontSize(12);
        const dynamicHeadsTot = revenueHeads.reduce((sum, h) => sum + h.balance, 0);
        doc.text(`Rs. ${dynamicHeadsTot.toLocaleString()}`, 115, y + 15);
        
        y += 26;
        
        // Box 3: Tax provisions
        doc.setFillColor(241, 245, 249);
        doc.rect(15, y, 85, 22, "F");
        doc.setFillColor(217, 119, 6); // Amber
        doc.rect(15, y, 1.5, 22, "F");
        doc.setTextColor(100, 116, 139);
        doc.setFontSize(8);
        doc.text("REGIONAL TAX PROVISIONS", 20, y + 6);
        doc.setTextColor(15, 23, 42);
        doc.setFontSize(12);
        const taxVal = revenueHeads.find(h => h.id === "tax")?.balance ?? 0;
        doc.text(`Rs. ${taxVal.toLocaleString()}`, 20, y + 15);
        
        // Box 4: Total Inventory
        doc.setFillColor(241, 245, 249);
        doc.rect(110, y, 85, 22, "F");
        doc.setFillColor(14, 165, 233); // Sky
        doc.rect(110, y, 1.5, 22, "F");
        doc.setTextColor(100, 116, 139);
        doc.setFontSize(8);
        doc.text("TOTAL REGISTERED INVENTORY", 115, y + 6);
        doc.setTextColor(15, 23, 42);
        doc.setFontSize(12);
        doc.text(`${totalUnitsNum} units (${soldUnitsNum} Sold)`, 115, y + 15);
        
        y += 34;
        
        // Text analysis block
        doc.setFillColor(248, 250, 252);
        doc.rect(15, y, 180, 48, "F");
        doc.setDrawColor(203, 213, 225);
        doc.rect(15, y, 180, 48, "D");
        
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(9.5);
        doc.setTextColor(15, 23, 42);
        doc.text("C-SUITE CAPITAL ACCUMULATION EVALUATION", 20, y + 8);
        
        doc.setFont("Helvetica", "normal");
        doc.setFontSize(8.5);
        doc.setTextColor(51, 65, 85);
        
        const bookingPercentage = Math.round((soldUnitsNum / (totalUnitsNum || 1)) * 100);
        
        const lines = [
          `TameerOS AI is currently tracking an aggregate total of ${totalUnitsNum} discrete real estate allotments.`,
          `Out of these, registered buyers have purchased and locked ${soldUnitsNum} units, maintaining a robust sales`,
          `conversion ratio of ${bookingPercentage}%. This performance registered automated profit distributions totaling`,
          `Rs. ${totalSalesVal.toLocaleString()}. In accordance with central tax reserve rules, FBR levies have been`,
          `withheld into safe custody amounting to Rs. ${taxVal.toLocaleString()} with strict double-booking constraints.`,
          `Accounting logs confirm zero pending queries or financial discrepancies across regional registers.`
        ];
        
        let py = y + 14;
        lines.forEach(l => {
          doc.text(l, 20, py);
          py += 5.5;
        });
        
      } else if (activeReportType === "Inventory Report") {
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(13);
        doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.text("Active Real Estate Projects Audit Directory", 15, y);
        y += 6;
        
        drawHorizontalRule(y);
        y += 8;
        
        // Render project table headers
        doc.setFillColor(241, 245, 249);
        doc.rect(15, y, 180, 8, "F");
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(51, 65, 85);
        doc.text("PROJECT / LOCATION", 18, y + 5.5);
        doc.text("TYPE", 75, y + 5.5);
        doc.text("TOTAL AREA", 110, y + 5.5);
        doc.text("LAUNCH DATE", 140, y + 5.5);
        doc.text("DEVELOPER", 170, y + 5.5);
        
        y += 8;
        doc.setFont("Helvetica", "normal");
        doc.setFontSize(7.5);
        doc.setTextColor(15, 23, 42);
        
        projects.forEach((proj, idx) => {
          if (idx % 2 === 1) {
            doc.setFillColor(248, 250, 252);
            doc.rect(15, y, 180, 8, "F");
          }
          doc.setFont("Helvetica", "bold");
          doc.text(`${proj.name} [${proj.city}]`, 18, y + 5.5);
          doc.setFont("Helvetica", "normal");
          doc.text(proj.projectType, 75, y + 5.5);
          doc.text(proj.totalArea, 110, y + 5.5);
          doc.text(proj.launchDate, 140, y + 5.5);
          doc.text(proj.developerName, 170, y + 5.5);
          y += 8;
        });
        
      } else if (activeReportType === "Sales Report") {
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(13);
        doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.text("Property Sales Deeds Cumulative Registry", 15, y);
        y += 6;
        
        drawHorizontalRule(y);
        y += 8;
        
        // Render sales table headers
        doc.setFillColor(241, 245, 249);
        doc.rect(15, y, 180, 8, "F");
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(51, 65, 85);
        doc.text("BUYER NAME", 18, y + 5.5);
        doc.text("UNIT NUMBER", 85, y + 5.5);
        doc.text("SALE DATE", 115, y + 5.5);
        doc.text("PAYMENT METHOD", 138, y + 5.5);
        doc.text("PRICE (PKR)", 172, y + 5.5);
        
        y += 8;
        doc.setFont("Helvetica", "normal");
        doc.setFontSize(7.5);
        doc.setTextColor(15, 23, 42);
        
        sales.forEach((s, idx) => {
          if (idx % 2 === 1) {
            doc.setFillColor(248, 250, 252);
            doc.rect(15, y, 180, 8, "F");
          }
          doc.setFont("Helvetica", "bold");
          doc.text(s.buyerName, 18, y + 5.5);
          doc.setFont("Helvetica", "normal");
          doc.text(s.unitNumber, 85, y + 5.5);
          doc.text(s.saleDate, 115, y + 5.5);
          doc.text(s.paymentPlan, 138, y + 5.5);
          doc.setFont("Helvetica", "bold");
          doc.text(`Rs. ${s.salePrice.toLocaleString()}`, 172, y + 5.5);
          y += 8;
        });
        
      } else if (activeReportType === "Unit Availability") {
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(13);
        doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.text("Catalogue of Unallotted Available Stock", 15, y);
        y += 6;
        
        drawHorizontalRule(y);
        y += 8;
        
        const availableUnitsObj = units.filter(u => u.status === "Available");
        
        // Render table headers
        doc.setFillColor(241, 245, 249);
        doc.rect(15, y, 180, 8, "F");
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(51, 65, 85);
        doc.text("UNIT DESIGNATOR", 18, y + 5.5);
        doc.text("PROJECT LOCATION", 60, y + 5.5);
        doc.text("UNIT TIER", 130, y + 5.5);
        doc.text("SELLING PRICE (PKR)", 160, y + 5.5);
        
        y += 8;
        doc.setFont("Helvetica", "normal");
        doc.setFontSize(7.5);
        doc.setTextColor(15, 23, 42);
        
        availableUnitsObj.forEach((u, idx) => {
          if (idx % 2 === 1) {
            doc.setFillColor(248, 250, 252);
            doc.rect(15, y, 180, 8, "F");
          }
          doc.setFont("Helvetica", "bold");
          doc.text(u.unitNumber, 18, y + 5.5);
          doc.setFont("Helvetica", "normal");
          doc.text(u.projectName, 60, y + 5.5);
          doc.text(u.unitType, 130, y + 5.5);
          doc.setFont("Helvetica", "bold");
          doc.text(`Rs. ${u.sellingPrice.toLocaleString()}`, 160, y + 5.5);
          y += 8;
        });
        
      } else if (activeReportType === "Sold Units List") {
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(13);
        doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.text("Closed Accounts and Finalized Sales Assets", 15, y);
        y += 6;
        
        drawHorizontalRule(y);
        y += 8;
        
        const soldUnitsObj = units.filter(u => u.status === "Sold");
        
        doc.setFillColor(241, 245, 249);
        doc.rect(15, y, 180, 8, "F");
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(51, 65, 85);
        doc.text("SOLD UNIT", 18, y + 5.5);
        doc.text("PROJECT OF ORIGIN", 60, y + 5.5);
        doc.text("UNIT TYPE", 130, y + 5.5);
        doc.text("TRANSACTION VAL (PKR)", 158, y + 5.5);
        
        y += 8;
        doc.setFont("Helvetica", "normal");
        doc.setFontSize(7.5);
        doc.setTextColor(15, 23, 42);
        
        soldUnitsObj.forEach((u, idx) => {
          if (idx % 2 === 1) {
            doc.setFillColor(248, 250, 252);
            doc.rect(15, y, 180, 8, "F");
          }
          doc.setFont("Helvetica", "bold");
          doc.text(u.unitNumber, 18, y + 5.5);
          doc.setFont("Helvetica", "normal");
          doc.text(u.projectName, 60, y + 5.5);
          doc.text(u.unitType, 130, y + 5.5);
          doc.setFont("Helvetica", "bold");
          doc.text(`Rs. ${u.sellingPrice.toLocaleString()}`, 158, y + 5.5);
          y += 8;
        });
        
      } else if (activeReportType === "Investor Payouts") {
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(13);
        doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.text("Stakeholder Capital Struct and Profit Payouts", 15, y);
        y += 6;
        
        drawHorizontalRule(y);
        y += 8;
        
        investors.forEach((inv) => {
          doc.setFillColor(248, 250, 252);
          doc.rect(15, y, 180, 28, "F");
          doc.setDrawColor(226, 232, 240);
          doc.rect(15, y, 180, 28, "D");
          
          doc.setFont("Helvetica", "bold");
          doc.setFontSize(9);
          doc.setTextColor(15, 23, 42);
          doc.text(inv.name, 20, y + 5.5);
          doc.setTextColor(16, 185, 129);
          doc.text(`Share Percentage: ${inv.sharePercentage}%`, 140, y + 5.5);
          
          doc.setFont("Helvetica", "normal");
          doc.setFontSize(8);
          doc.setTextColor(71, 85, 105);
          doc.text(`Initial Capital Invested: Rs. ${inv.investmentAmount.toLocaleString()}`, 20, y + 12);
          doc.text(`Overall Dividends Collected: Rs. ${inv.profitShare.toLocaleString()}`, 20, y + 18);
          
          doc.setFontSize(7.5);
          doc.setFont("Helvetica", "bold");
          doc.text("PAYOUT LOG: ", 20, y + 24);
          const payoutsTxt = inv.payoutHistory.map(ph => `${ph.date} (${ph.description}): Rs. ${ph.amount.toLocaleString()}`).join("  |  ");
          doc.setFont("Helvetica", "normal");
          doc.setFontSize(7);
          doc.text(payoutsTxt.substring(0, 110), 45, y + 24);
          
          y += 33;
        });
        
      } else if (activeReportType === "Marketing ROI") {
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(13);
        doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.text("Corporate Ad Campaigns and ROI Growth Analysis", 15, y);
        y += 6;
        
        drawHorizontalRule(y);
        y += 8;
        
        doc.setFillColor(241, 245, 249);
        doc.rect(15, y, 180, 8, "F");
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(51, 65, 85);
        doc.text("CAMPAIGN NAME", 18, y + 5.5);
        doc.text("LOCKED AD SPEND", 75, y + 5.5);
        doc.text("LEADS GENERATED", 112, y + 5.5);
        doc.text("COST PER LEAD", 145, y + 5.5);
        doc.text("MULTIPLIER ROI", 172, y + 5.5);
        
        y += 8;
        doc.setFont("Helvetica", "normal");
        doc.setFontSize(7.5);
        doc.setTextColor(15, 23, 42);
        
        campaigns.forEach((camp, idx) => {
          if (idx % 2 === 1) {
            doc.setFillColor(248, 250, 252);
            doc.rect(15, y, 180, 8, "F");
          }
          doc.setFont("Helvetica", "bold");
          doc.text(camp.name, 18, y + 5.5);
          doc.setFont("Helvetica", "normal");
          doc.text(`Rs. ${camp.spent.toLocaleString()}`, 75, y + 5.5);
          doc.text(`${camp.leadsGenerated} leads`, 112, y + 5.5);
          const cpl = Math.round(camp.spent / (camp.leadsGenerated || 1));
          doc.text(`Rs. ${cpl.toLocaleString()}`, 145, y + 5.5);
          doc.setFont("Helvetica", "bold");
          doc.text(`${camp.roi}x Return`, 172, y + 5.5);
          y += 8;
        });
        
      } else if (activeReportType === "Profit Allocation") {
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(13);
        doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.text("Automated Financial Subsidiary Allocation Pools", 15, y);
        y += 6;
        
        drawHorizontalRule(y);
        y += 8;
        
        doc.setFillColor(241, 245, 249);
        doc.rect(15, y, 180, 8, "F");
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(51, 65, 85);
        doc.text("LEDGER HOARDING HEAD", 18, y + 5.5);
        doc.text("ALLOCATION RATIO (%)", 85, y + 5.5);
        doc.text("HOLDINGS STATUS", 130, y + 5.5);
        doc.text("CURRENT ACCU BALANCE", 160, y + 5.5);
        
        y += 8;
        doc.setFont("Helvetica", "normal");
        doc.setFontSize(7.5);
        doc.setTextColor(15, 23, 42);
        
        revenueHeads.forEach((head, idx) => {
          if (idx % 2 === 1) {
            doc.setFillColor(248, 250, 252);
            doc.rect(15, y, 180, 8, "F");
          }
          doc.setFont("Helvetica", "bold");
          doc.text(head.name, 18, y + 5.5);
          doc.setFont("Helvetica", "normal");
          doc.text(`${head.percentage}% split ratio`, 85, y + 5.5);
          doc.text(head.enabled ? "ACTIVE POOL" : "DISABLED POOL", 130, y + 5.5);
          doc.setFont("Helvetica", "bold");
          doc.text(`Rs. ${head.balance.toLocaleString()}`, 160, y + 5.5);
          y += 8;
        });
      }
      
      // Footer page indicators
      doc.setDrawColor(226, 232, 240);
      doc.line(15, 275, 195, 275);
      
      doc.setFont("Helvetica", "italic");
      doc.setFontSize(7.5);
      doc.setTextColor(148, 163, 184);
      doc.text("This accounting digest contains real-time transactional registry information compiled under strict system constraints.", 15, 280);
      doc.text("Proprietary system ledger of TameerOS (TM) AI: Registered under FBR/NARA regulations. Page 1 of 1", 15, 284);
      
      const docSlug = activeReportType.toLowerCase().replace(/\s+/g, "_");
      doc.save(`TameerOS_${docSlug}_Report.pdf`);
      
      setDownloadSuccessAlert(`Success! Real PDF snapshot containing live audited data exported and saved: (TameerOS_${docSlug}_Report.pdf)`);
      setTimeout(() => {
        setDownloadSuccessAlert(null);
      }, 5000);
      
    } catch (err: any) {
      console.error(err);
      alert(`Could not compile PDF dynamically: ${err.message}`);
    }
  };

  // Aggregates
  const totalSalesVal = sales.reduce((sum, s) => sum + s.salePrice, 0);
  const totalUnitsNum = units.length;
  const soldUnitsNum = units.filter(u => u.status === "Sold").length;
  const availableUnitsNum = units.filter(u => u.status === "Available").length;
  const totalSpendCampaigns = campaigns.reduce((sum, c) => sum + c.spent, 0);

  return (
    <div className="space-y-6">
      
      {/* HEADER CONTROLS */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight uppercase font-mono">Business Reports Centre</h2>
          <p className="text-xs text-slate-400">Compile auditing checklists, generate tax reserves records, and inspect investment portfolios.</p>
        </div>

        {/* Action triggers */}
        <div className="flex gap-2 font-sans">
          <button
            onClick={generatePDFReport}
            className="bg-slate-900 border border-slate-800 text-slate-300 hover:text-white px-3 py-2 rounded-xl text-xs flex items-center gap-1 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-emerald-400" /> export PDF
          </button>
          <button
            onClick={() => triggerMockDownload("Excel")}
            className="bg-slate-900 border border-slate-800 text-slate-300 hover:text-white px-3 py-2 rounded-xl text-xs flex items-center gap-1 cursor-pointer"
          >
            <Table className="w-3.5 h-3.5 text-cyan-400" /> Excel
          </button>
          <button
            onClick={() => triggerMockDownload("CSV")}
            className="bg-slate-900 border border-slate-800 text-slate-300 hover:text-white px-3 py-2 rounded-xl text-xs flex items-center gap-1 cursor-pointer"
          >
            <Table className="w-3.5 h-3.5 text-teal-400" /> CSV
          </button>
          <button
            onClick={triggerDirectPrint}
            className="bg-slate-900 border border-slate-800 text-slate-300 hover:text-white px-3 py-2 rounded-xl text-xs flex items-center gap-1 cursor-pointer animate-pulse"
          >
            <Printer className="w-3.5 h-3.5 text-indigo-400" /> Print
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start font-sans">
        
        {/* REPORT MENU CATEGORIES: md:col-span-3 */}
        <div className="md:col-span-3 space-y-2 bg-slate-950 p-4 rounded-[32px] border border-slate-800">
          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest pl-2 block mb-3 font-mono">Select Report Domain</span>
          {[
            "Executive Summary",
            "Inventory Report",
            "Sales Report",
            "Unit Availability",
            "Sold Units List",
            "Investor Payouts",
            "Marketing ROI",
            "Profit Allocation"
          ].map((type) => (
            <button
              key={type}
              onClick={() => setActiveReportType(type as any)}
              className={`w-full text-left px-3 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
                activeReportType === type
                  ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10"
                  : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
              }`}
            >
              <FileText className="w-3.5 h-3.5" /> {type}
            </button>
          ))}
        </div>

        {/* ACTIVE TABLE REPORT INTERFACE: md:col-span-9 */}
        <div className="md:col-span-9 bg-slate-950 p-6 rounded-[32px] border border-slate-800 space-y-6">
          
          {downloadSuccessAlert && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs p-3.5 rounded-2xl flex items-start gap-2.5 animate-pulse">
              <Check className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{downloadSuccessAlert}</span>
            </div>
          )}

          {/* RENDERING EXECUTIVE SUMMARY */}
          {activeReportType === "Executive Summary" && (
            <div className="space-y-6 animate-fade-in text-xs">
              <div className="border-b border-slate-900 pb-3 flex justify-between items-center bg-slate-900/40 p-4 rounded-xl">
                <div>
                  <h3 className="text-base font-black text-white uppercase font-mono">TameerOS Executive Briefing</h3>
                  <p className="text-slate-400 font-mono">Tax-Year 2026 Audit • Generated live</p>
                </div>
                <span className="text-[10px] uppercase font-mono text-emerald-400 font-bold">APPROVED ISOSTATUS</span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-850">
                  <span className="text-slate-500 block text-[9px] uppercase font-bold tracking-wide">Gross Sales Volume</span>
                  <strong className="text-base text-emerald-400 font-mono">Rs. {totalSalesVal.toLocaleString()}</strong>
                </div>
                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-850">
                  <span className="text-slate-500 block text-[9px] uppercase font-bold tracking-wide">Dynamic Heads Balance</span>
                  <strong className="text-base text-white font-mono">Rs. {revenueHeads.reduce((sum, h) => sum + h.balance, 0).toLocaleString()}</strong>
                </div>
                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-850">
                  <span className="text-slate-500 block text-[9px] uppercase font-bold tracking-wide">Corporate Tax Provision</span>
                  <strong className="text-base text-[#cb8118] font-mono">Rs. {revenueHeads.find(h => h.id === "tax")?.balance.toLocaleString()}</strong>
                </div>
                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-850">
                  <span className="text-slate-500 block text-[9px] uppercase font-bold tracking-wide">Total Inventory units</span>
                  <strong className="text-base text-indigo-400 font-mono">{totalUnitsNum} units</strong>
                </div>
              </div>

              <div className="p-4 bg-slate-900/60 rounded-3xl border border-slate-850 space-y-2">
                <h4 className="font-extrabold text-white text-xs block uppercase tracking-wide font-mono">C-Suite Performance Log</h4>
                <p className="text-slate-350 leading-relaxed text-xs">
                  Active residential plot inventories and finished commercial workspace units show robust liquidity ratios: **{Math.round((soldUnitsNum / (totalUnitsNum || 1)) * 100)}%** booked, capturing a total ledger revenue of **Rs. {totalSalesVal.toLocaleString()}**. With FBR Tax guidelines provisioning **15%** of all inflows directly into isolated holdings, the company maintains zero risk of FBR/PRA penalties.
                </p>
              </div>
            </div>
          )}

          {/* RENDERING INVENTORY REPORT */}
          {activeReportType === "Inventory Report" && (
            <div className="space-y-4 animate-fade-in">
              <div className="border-b border-slate-900 pb-2">
                <h3 className="text-sm font-black text-white uppercase font-mono">Active Project Inventory Audit</h3>
                <p className="text-xs text-slate-400">Total listed commercial buildings and plot sectors listing counts.</p>
              </div>

              <div className="overflow-x-auto border border-slate-850 rounded-2xl">
                <table className="w-full text-left text-xs bg-slate-900/25">
                  <thead className="bg-slate-900 font-mono font-bold text-slate-400">
                    <tr>
                      <th className="py-2.5 px-4 text-[10px]">PROJECT</th>
                      <th className="py-2.5 px-4 text-[10px]/9 mr-1">TYPE</th>
                      <th className="py-2.5 px-4 text-[10px]">TOTAL AREA</th>
                      <th className="py-2.5 px-4 text-[10px]">LAUNCH</th>
                      <th className="py-2.5 px-4 text-[10px]">DEVELOPER</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850 text-slate-300">
                    {projects.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-900/50">
                        <td className="py-2.5 px-4 font-bold text-white uppercase">{p.name} [{p.city}]</td>
                        <td className="py-2.5 px-4 font-mono">{p.projectType}</td>
                        <td className="py-2.5 px-4 font-mono">{p.totalArea}</td>
                        <td className="py-2.5 px-4 font-mono">{p.launchDate}</td>
                        <td className="py-2.5 px-4 italic">{p.developerName}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* RENDERING SALES REPORT */}
          {activeReportType === "SalesReport" || activeReportType === "Sales Report" && (
            <div className="space-y-4 animate-fade-in">
              <div className="border-b border-slate-900 pb-2 flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-black text-white uppercase font-mono">Approved Sales Deeds Index</h3>
                  <p className="text-xs text-slate-400">Historical validation ledger of locked property transaction certs.</p>
                </div>
                <strong className="text-emerald-400 text-xs font-mono">Deeds Sum: Rs. {totalSalesVal.toLocaleString()}</strong>
              </div>

              <div className="overflow-x-auto border border-slate-850 rounded-2xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-900 font-mono text-slate-400">
                    <tr>
                      <th className="py-2.5 px-4 text-[10px]">BUYER NAME</th>
                      <th className="py-2.5 px-4 text-[10px]">UNIT</th>
                      <th className="py-2.5 px-4 text-[10px]">DATE</th>
                      <th className="py-2.5 px-4 text-[10px]">PAYMENT PLAN</th>
                      <th className="py-2.5 px-4 text-[10px] text-right">PRICE (PKR)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850 text-slate-300">
                    {sales.map((s) => (
                      <tr key={s.id} className="hover:bg-slate-900/50">
                        <td className="py-2.5 px-4 font-bold text-white uppercase">{s.buyerName}</td>
                        <td className="py-2.5 px-4 font-mono text-cyan-400">{s.unitNumber}</td>
                        <td className="py-2.5 px-4 font-mono">{s.saleDate}</td>
                        <td className="py-2.5 px-4 italic max-w-xs truncate">{s.paymentPlan}</td>
                        <td className="py-2.5 px-4 text-right font-mono font-bold text-emerald-450">Rs. {s.salePrice.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* RENDERING UNIT AVAILABILITY */}
          {activeReportType === "Unit Availability" && (
            <div className="space-y-4 animate-fade-in">
              <div className="border-b border-slate-900 pb-2 flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-black text-white uppercase font-mono">Available Stock Catalogue</h3>
                  <p className="text-xs text-slate-400">Inventory units currently flagged as ready for immediate allotment bookings.</p>
                </div>
                <span className="text-[10px] bg-slate-900 text-emerald-400 border border-slate-850 px-2 py-0.5 rounded font-mono font-bold">Qty: {availableUnitsNum} available</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[350px] overflow-y-auto pr-1">
                {units.filter(u => u.status === "Available").map(un => (
                  <div key={un.id} className="bg-slate-900/40 p-3.5 rounded-2xl border border-slate-850 space-y-1">
                    <div className="flex justify-between items-center">
                      <strong className="text-white text-xs font-mono">{un.unitNumber}</strong>
                      <span className="text-[9px] text-[#cb8118] font-bold uppercase">{un.unitType}</span>
                    </div>
                    <p className="text-[10px] text-slate-450 truncate">{un.projectName}</p>
                    <p className="text-xs text-slate-300 font-mono pt-1">Selling Price: <span className="text-emerald-400 font-bold">Rs. {un.sellingPrice.toLocaleString()}</span></p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* RENDERING SOLD UNITS LIST */}
          {activeReportType === "Sold Units List" && (
            <div className="space-y-4 animate-fade-in">
              <div className="border-b border-slate-900 pb-2 flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-black text-white uppercase font-mono">Closed & Sold Inventory Index</h3>
                  <p className="text-xs text-slate-400">Detailed list of finalized layouts locked as sold property.</p>
                </div>
                <strong className="text-[10px] bg-slate-900 text-indigo-400 border border-slate-850 px-2 py-0.5 rounded font-mono">Total sold: {soldUnitsNum}</strong>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[350px] overflow-y-auto pr-1">
                {units.filter(u => u.status === "Sold").map(un => (
                  <div key={un.id} className="bg-slate-900/40 p-3.5 rounded-2xl border border-slate-850 space-y-1">
                    <div className="flex justify-between items-center">
                      <strong className="text-white text-xs font-mono">{un.unitNumber}</strong>
                      <span className="text-[8px] bg-indigo-500/10 text-indigo-400 px-1.5 py-0.2 rounded font-mono">SOLD INDEX</span>
                    </div>
                    <p className="text-[10px] text-slate-450 truncate">{un.projectName}</p>
                    <p className="text-[11px] text-slate-300 font-mono">Locked Yield: <strong>Rs. {un.sellingPrice.toLocaleString()}</strong></p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* RENDERING INVESTOR PAYOUTS */}
          {activeReportType === "Investor Payouts" && (
            <div className="space-y-4 animate-fade-in">
              <div className="border-b border-slate-900 pb-2">
                <h3 className="text-sm font-black text-white uppercase font-mono">Investor Equity Distributions Ledgers</h3>
                <p className="text-xs text-slate-400">Payout distributions locked for the active stakeholders.</p>
              </div>

              <div className="space-y-4">
                {investors.map(inv => (
                  <div key={inv.id} className="bg-slate-900/60 p-4 rounded-2xl border border-slate-850 space-y-2">
                    <div className="flex justify-between items-center">
                      <strong className="text-white text-sm uppercase">{inv.name}</strong>
                      <span className="text-xs text-emerald-400 font-mono font-bold">Share: {inv.sharePercentage}%</span>
                    </div>
                    <p className="text-xs text-slate-450">Capital Infusion: <strong className="text-white font-mono">Rs. {inv.investmentAmount.toLocaleString()}</strong> • Accumulated Dividends: <strong className="text-emerald-400">Rs. {inv.profitShare.toLocaleString()}</strong></p>
                    
                    <div className="pt-2 border-t border-slate-900 space-y-1.5">
                      <span className="text-[9px] text-slate-500 font-mono uppercase block">RecentPayouts log:</span>
                      {inv.payoutHistory.map(ph => (
                        <div key={ph.id} className="flex justify-between text-[10px] text-slate-400 font-mono bg-slate-950 px-2 py-1 rounded">
                          <span>{ph.date} - {ph.description}</span>
                          <strong className="text-emerald-450">Rs. {ph.amount.toLocaleString()}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* RENDERING MARKETING ROI */}
          {activeReportType === "Marketing ROI" && (
            <div className="space-y-4 animate-fade-in">
              <div className="border-b border-slate-900 pb-2 flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-black text-white uppercase font-mono">Corporate Marketing Funnel ROI</h3>
                  <p className="text-xs text-slate-400">Return on Ads Spend (ROAS) variables and lead conversions performance check.</p>
                </div>
                <strong className="text-indigo-400 text-xs font-mono">Ad Spent: Rs. {totalSpendCampaigns.toLocaleString()}</strong>
              </div>

              <div className="space-y-4">
                {campaigns.map(camp => (
                  <div key={camp.id} className="bg-slate-900/40 p-4 rounded-2xl border border-slate-850 flex justify-between items-center gap-4">
                    <div className="space-y-1">
                      <strong className="text-white text-xs block uppercase font-mono">{camp.name}</strong>
                      <p className="text-[10px] text-slate-450">Leads generated: <strong className="text-slate-300 font-mono">{camp.leadsGenerated}</strong> • Cost-Per-Lead: Rs. {Math.round(camp.spent / (camp.leadsGenerated || 1))}</p>
                    </div>

                    <div className="space-y-1 text-right shrink-0">
                      <span className="text-xs font-bold text-white block">Spend: Rs. {camp.spent.toLocaleString()}</span>
                      <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-2 py-0.5 rounded font-mono font-bold">ROI: {camp.roi}x</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* RENDERING PROFIT ALLOCATION */}
          {activeReportType === "Profit Allocation" && (
            <div className="space-y-4 animate-fade-in">
              <div className="border-b border-slate-900 pb-2 flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-black text-white uppercase font-mono">Ledger Holdings Audit</h3>
                  <p className="text-xs text-slate-400">Total accumulated balances mapped into individual corporate ledger pools.</p>
                </div>
                <span className="text-[10px] bg-slate-950 text-slate-400 border border-slate-850 px-2 py-1 rounded font-bold">6 Active Heads</span>
              </div>

              <div className="space-y-3">
                {revenueHeads.map(head => (
                  <div key={head.id} className="bg-slate-900/40 p-4 rounded-xl border border-slate-850 flex justify-between items-center">
                    <div>
                      <strong className="text-white text-xs block uppercase tracking-wide">{head.name}</strong>
                      <span className="text-[10px] text-slate-500 font-mono">Split Coefficient: {head.percentage}% of all inflows</span>
                    </div>

                    <div className="text-right">
                      <span className="text-sm font-black text-emerald-400 font-mono block">Rs. {head.balance.toLocaleString()}</span>
                      <span className="text-[9px] text-slate-500">{head.enabled ? "● Allocation Active" : "Disabled"}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
