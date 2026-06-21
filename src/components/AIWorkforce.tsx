import React, { useState, useEffect } from "react";
import { 
  Bot, 
  Cpu, 
  Workflow, 
  Sparkles, 
  Users, 
  Clock, 
  TrendingUp, 
  MessageSquare, 
  Plus, 
  ArrowRight, 
  Check, 
  Layers, 
  BookOpen, 
  Database, 
  PhoneCall, 
  Volume2, 
  Activity, 
  Settings, 
  ShieldCheck, 
  Zap, 
  Trash2, 
  DollarSign, 
  CheckCircle, 
  Lock, 
  UserCheck, 
  ChevronRight, 
  HelpCircle, 
  Star, 
  Share2, 
  AlertTriangle,
  Play,
  RotateCcw,
  Eye,
  Info,
  Server,
  Fingerprint,
  HardDrive
} from "lucide-react";

// Types for Agent
export interface AIAgent {
  id: string;
  name: string;
  role: "Sales" | "Marketing" | "CRM" | "Finance" | "Customer Support" | "Project Management" | "Real Estate Sales" | "Executive Reporting" | "Procurement" | "HR";
  status: "Active" | "Idle" | "Training" | "Paused";
  knowledgeSources: string[];
  communicationChannels: string[];
  capabilities: string[];
  tasksCompleted: number;
  leadsGenerated: number;
  revenueInfluenced: number;
  messagesProcessed: number;
  hoursSaved: number;
  performanceScore: number;
  avatarColor: string;
  memory: {
    conversationHistory: { speaker: string; text: string; time: string }[];
    businessRules: string[];
  };
}

export default function AIWorkforce() {
  // Main Theme State
  const [themeMode, setThemeMode] = useState<"dark" | "light">("dark");

  const [agents, setAgents] = useState<AIAgent[]>([
    {
      id: "agent_sales",
      name: "Tameer Sales Bot Alpha",
      role: "Sales",
      status: "Active",
      knowledgeSources: ["Product Catalog", "Inventory Data", "CRM Data", "FAQs"],
      communicationChannels: ["Website Chat", "WhatsApp Business", "Email"],
      capabilities: [
        "Lead Qualification",
        "Property Inquiry Handling",
        "Appointment Booking",
        "Follow-Up Management",
        "Proposal Assistance",
        "Sales Pipeline Updates",
        "Revenue Forecasting"
      ],
      tasksCompleted: 420,
      leadsGenerated: 184,
      revenueInfluenced: 45000000,
      messagesProcessed: 3820,
      hoursSaved: 112,
      performanceScore: 97,
      avatarColor: "bg-emerald-500 text-slate-950",
      memory: {
        conversationHistory: [
          { speaker: "Customer", text: "Are there any facing corner plots available in Chenab Clocktower?", time: "10:15 AM" },
          { speaker: "Agent", text: "Yes, Chenab Clocktower Landmark Valley has lower ground Unit Shop LG-04 available, which is corner, double road, and commercial facing.", time: "10:15 AM" },
          { speaker: "Customer", text: "Can you share the payment plan details?", time: "10:16 AM" }
        ],
        businessRules: [
          "Always apply 15% FBR tax threshold to plots.",
          "Prioritize corner premium plots with 10% premium surcharge.",
          "Limit maximum installment span to 36 months unless approved by DANISH ALFALAH."
        ]
      }
    },
    {
      id: "agent_marketing",
      name: "Tameer Growth Engine",
      role: "Marketing",
      status: "Active",
      knowledgeSources: ["Website Content", "Product Catalog", "Uploaded PDFs"],
      communicationChannels: ["Facebook Messenger", "Instagram", "LinkedIn", "Telegram"],
      capabilities: [
        "Generate Social Media Content",
        "Create Ad Copy",
        "Plan Campaigns",
        "Schedule Posts",
        "Track Campaign Performance",
        "Recommend Marketing Improvements",
        "Analyze Competitors"
      ],
      tasksCompleted: 280,
      leadsGenerated: 340,
      revenueInfluenced: 12000000,
      messagesProcessed: 1450,
      hoursSaved: 85,
      performanceScore: 94,
      avatarColor: "bg-indigo-500 text-white",
      memory: {
        conversationHistory: [
          { speaker: "System", text: "Draft ad copy for Gulberg Main Boulevard launching.", time: "Yesterday" },
          { speaker: "Agent", text: "Created 3 custom high-converting Urdu/English copies with 5 core benefits including automated Profit-allocated compliance.", time: "Yesterday" }
        ],
        businessRules: [
          "Keep call to actions focused on 'Schedule Site Visit'.",
          "Ensure high-contrast Pakistan real-estate branding."
        ]
      }
    },
    {
      id: "agent_support",
      name: "Tameer Helper Pro",
      role: "Customer Support",
      status: "Active",
      knowledgeSources: ["FAQs", "Policies", "Company Documents"],
      communicationChannels: ["Website Chat", "WhatsApp Business", "SMS"],
      capabilities: [
        "Answer FAQs",
        "Handle Support Requests",
        "Escalate Complex Issues",
        "Create Support Tickets",
        "Track Customer Satisfaction"
      ],
      tasksCompleted: 610,
      leadsGenerated: 12,
      revenueInfluenced: 1500000,
      messagesProcessed: 7200,
      hoursSaved: 160,
      performanceScore: 98,
      avatarColor: "bg-teal-500 text-slate-950",
      memory: {
        conversationHistory: [
          { speaker: "Customer", text: "How can I verify my provincial PRA challan status?", time: "09:40 AM" },
          { speaker: "Agent", text: "PRA tax tokens are processed in our secure Tax Center and can be checked against your transaction ID or biometric link.", time: "09:41 AM" }
        ],
        businessRules: [
          "Escalate to Danish Alfalah if user asks about complex banking refunds.",
          "Keep answers within 3 clear, crisp bullet points."
        ]
      }
    },
    {
      id: "agent_cfo",
      name: "CFO Advisor Bot",
      role: "Finance",
      status: "Active",
      knowledgeSources: ["Company Documents", "CRM Data", "Project Data", "Excel Files"],
      communicationChannels: ["Email", "Website Chat"],
      capabilities: [
        "Profit Analysis",
        "Cash Flow Analysis",
        "Budget Planning",
        "Expense Monitoring",
        "Revenue Forecasting",
        "Investment Analysis"
      ],
      tasksCompleted: 195,
      leadsGenerated: 0,
      revenueInfluenced: 85000000,
      messagesProcessed: 880,
      hoursSaved: 140,
      performanceScore: 99,
      avatarColor: "bg-amber-500 text-slate-950",
      memory: {
        conversationHistory: [
          { speaker: "Danish", text: "Are we optimized for provincial brick rates this quarter?", time: "2 days ago" },
          { speaker: "Agent", text: "Raw brick prices are high in Rawalpindi by 22%. Recommending alternative sourcing from Faisalabad limits.", time: "2 days ago" }
        ],
        businessRules: [
          "Zero tolerance for allocations scaling past 100%.",
          "Ensure 10% net profit is distributed automatically before clearing any invoice code."
        ]
      }
    },
    {
      id: "agent_executive",
      name: "Copilot Chief-of-Staff",
      role: "Executive Reporting",
      status: "Active",
      knowledgeSources: ["Website Content", "Company Documents", "CRM Data", "Project Data"],
      communicationChannels: ["Email"],
      capabilities: [
        "Daily Business Summary",
        "Executive Reports",
        "KPI Monitoring",
        "Opportunity Detection",
        "Risk Alerts",
        "Strategic Recommendations"
      ],
      tasksCompleted: 150,
      leadsGenerated: 95,
      revenueInfluenced: 35000000,
      messagesProcessed: 420,
      hoursSaved: 95,
      performanceScore: 96,
      avatarColor: "bg-rose-500 text-white",
      memory: {
        conversationHistory: [
          { speaker: "Danish", text: "Give me the high-level summary of active leads.", time: "08:00 AM" },
          { speaker: "Agent", text: "Total active leads this morning stand at 480. Automation generated 45, routing 12 premium investors.", time: "08:00 AM" }
        ],
        businessRules: [
          "Summaries must have exactly: 1 paragraph, 3 bullet points, and 1 warning line."
        ]
      }
    }
  ]);

  // Selected agent for memory management & training
  const [selectedAgentId, setSelectedAgentId] = useState<string>("agent_sales");
  const selectedAgent = agents.find(a => a.id === selectedAgentId) || agents[0];

  // Create Agent Wizard State
  const [isCreatingAgent, setIsCreatingAgent] = useState(false);
  const [wizardStep, setWizardStep] = useState<number>(1);
  const [newAgentName, setNewAgentName] = useState("");
  const [newAgentRole, setNewAgentRole] = useState<AIAgent["role"]>("Sales");
  const [newAgentKnowledge, setNewAgentKnowledge] = useState<string[]>(["FAQs"]);
  const [newAgentChannels, setNewAgentChannels] = useState<string[]>(["Website Chat"]);

  // Multi-Agent Collaboration Workspace simulation
  const [collaborationLogs, setCollaborationLogs] = useState<{ agent: string; text: string; step: number }[]>([]);
  const [isCollaborating, setIsCollaborating] = useState(false);
  const [collabProgressSec, setCollabProgressSec] = useState(0);

  // Training Center state
  const [trainingFile, setTrainingFile] = useState<string>("");
  const [isTraining, setIsTraining] = useState(false);
  const [trainingProgress, setTrainingProgress] = useState(0);
  const [trainingLogs, setTrainingLogs] = useState<string[]>([]);

  // AI Call Center (Future Ready VoIP simulator)
  const [isCallRinging, setIsCallRinging] = useState(false);
  const [isCallActive, setIsCallActive] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [callScenario, setCallScenario] = useState<"Lahore" | "Karachi" | "Faisalabad">("Faisalabad");
  const [callTranscript, setCallTranscript] = useState<{ speaker: string; text: string }[]>([]);
  const [telephonyAgreement, setTelephonyAgreement] = useState(false);

  // Creator memory inputs
  const [newRuleInput, setNewRuleInput] = useState("");
  const [commandPrompt, setCommandPrompt] = useState("");
  const [commandAnswering, setCommandAnswering] = useState(false);
  const [commandResult, setCommandResult] = useState<string>("");

  // Plan Subscription Modal
  const [showBillingModal, setShowBillingModal] = useState<"Enterprise" | "EnterprisePlus" | null>(null);
  const [billingConfirmed, setBillingConfirmed] = useState(false);

  // Security and Access control state
  const [securityTab, setSecurityTab] = useState<"rbac" | "audit" | "enc">("rbac");
  const [auditLogs, setAuditLogs] = useState<{ id: string; timestamp: string; actor: string; event: string; status: string }[]>([
    { id: "audit_1", timestamp: "2026-06-21 14:02:11", actor: "Danish Alfalah", event: "Provisioned Copilot Chief-of-Staff", status: "Secure" },
    { id: "audit_2", timestamp: "2026-06-21 13:45:00", actor: "System Agent Engine", event: "Automated sync with FBR rate limits", status: "Verified" },
    { id: "audit_3", timestamp: "2026-06-21 12:11:04", actor: "Tameer Sales Bot Alpha", event: "CRM Opportunity matching triggers", status: "Secure" },
  ]);

  // Handle ticking call simulator duration
  useEffect(() => {
    let interval: any;
    if (isCallActive) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(interval);
  }, [isCallActive]);

  // Aggregate stats calculations
  const totalActiveAgentsCount = agents.length;
  const tasksCompletedToday = agents.reduce((sum, a) => sum + a.tasksCompleted, 0);
  const leadsGeneratedCount = agents.reduce((sum, a) => sum + a.leadsGenerated, 0);
  const totalRevenueInfluenced = agents.reduce((sum, a) => sum + a.revenueInfluenced, 0);
  const messagesProcessedCount = agents.reduce((sum, a) => sum + a.messagesProcessed, 0);
  const hoursSavedCount = agents.reduce((sum, a) => sum + a.hoursSaved, 0);
  const averagePerformanceScore = Math.round(agents.reduce((sum, a) => sum + a.performanceScore, 0) / agents.length);

  // Preset role templates
  const roleTemplates: { title: string; role: AIAgent["role"]; capabilities: string[] }[] = [
    { title: "Sales Agent", role: "Sales", capabilities: ["Lead Qualification", "Property Inquiry Handling", "Appointment Booking", "Follow-Up Management"] },
    { title: "Marketing Agent", role: "Marketing", capabilities: ["Generate Social Media Content", "Create Ad Copy", "Plan Campaigns", "Schedule Posts"] },
    { title: "CRM Assistant Bot", role: "CRM", capabilities: ["Filter Hot Prospects", "Create Opportunities", "Trigger WhatsApp Alerts"] },
    { title: "CEO Assistant", role: "Executive Reporting", capabilities: ["Daily Business Summary", "Executive Reports", "KPI Monitoring"] },
    { title: "Investor relations Agent", role: "Finance", capabilities: ["Dividend calculations", "Payout processing logs", "Investment Analysis"] },
    { title: "Collections Agent", role: "Finance", capabilities: ["Installment Due Reminders", "PRA provincial allocations checker"] },
    { title: "Vendor Manager", role: "Procurement", capabilities: ["Raw materials pricing analysis", "Mughal Steel contracts tracking"] },
    { title: "Property Sales Agent", role: "Real Estate Sales", capabilities: ["Show Available Units", "Compare Properties", "Explain Payment Plans"] },
    { title: "Customer Support Agent", role: "Customer Support", capabilities: ["Answer FAQs", "Handle Support Requests", "Ticket escalation"] },
    { title: "HR Recruiter Bot", role: "HR", capabilities: ["Draft builder recruiter profiles", "Process contractor payroll validation"] }
  ];

  const handleSelectRoleTemplate = (tpl: typeof roleTemplates[0]) => {
    setNewAgentName(`Tameer ${tpl.title} Copilot`);
    setNewAgentRole(tpl.role);
    setWizardStep(2);
  };

  // Add agent creation submission
  const handleCreateAgentSubmit = () => {
    const newAgent: AIAgent = {
      id: `agent_${Date.now()}`,
      name: newAgentName || `Tameer ${newAgentRole} Agent`,
      role: newAgentRole,
      status: "Idle",
      knowledgeSources: newAgentKnowledge,
      communicationChannels: newAgentChannels,
      capabilities: roleTemplates.find(r => r.role === newAgentRole)?.capabilities || ["Standard processing capabilities"],
      tasksCompleted: 0,
      leadsGenerated: 0,
      revenueInfluenced: 0,
      messagesProcessed: 0,
      hoursSaved: 0,
      performanceScore: 92,
      avatarColor: "bg-teal-500 text-slate-950",
      memory: {
        conversationHistory: [
          { speaker: "System", text: `Agent is provisioned securely. Theme setup validated. Waiting for triggers...`, time: "Just Now" }
        ],
        businessRules: [
          "Follow standard Pakistani real estate framework limits.",
          "Keep high responsiveness."
        ]
      }
    };

    setAgents(prev => [...prev, newAgent]);
    setIsCreatingAgent(false);
    setSelectedAgentId(newAgent.id);
    setWizardStep(1);
    setNewAgentName("");

    // Log the event in audit trails
    setAuditLogs(prev => [
      {
        id: `audit_${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        actor: "Danish Alfalah",
        event: `Created new AI Agent: ${newAgent.name} (Role: ${newAgent.role})`,
        status: "Secure"
      },
      ...prev
    ]);
  };

  // Add rule to selected agent's memory
  const handleAddNewRule = () => {
    if (!newRuleInput.trim()) return;
    setAgents(prev => prev.map(a => {
      if (a.id === selectedAgentId) {
        return {
          ...a,
          memory: {
            ...a.memory,
            businessRules: [...a.memory.businessRules, newRuleInput]
          }
        };
      }
      return a;
    }));
    setNewRuleInput("");
  };

  // Delete rule
  const handleDeleteRule = (ruleIndex: number) => {
    setAgents(prev => prev.map(a => {
      if (a.id === selectedAgentId) {
        return {
          ...a,
          memory: {
            ...a.memory,
            businessRules: a.memory.businessRules.filter((_, idx) => idx !== ruleIndex)
          }
        };
      }
      return a;
    }));
  };

  // Run Training Simulation
  const handleStartTraining = () => {
    if (!trainingFile) return;
    setIsTraining(true);
    setTrainingProgress(5);
    setTrainingLogs([`[INFO] Starting validation of data pipeline: ${trainingFile}...`]);

    setTimeout(() => {
      setTrainingProgress(25);
      setTrainingLogs(prev => [...prev, `[INFO] Parsing data, discovered 145 target semantic patterns.`, `[INFO] Initializing PyTorch fine-tuning weights for ${selectedAgent.name}...`]);
    }, 800);

    setTimeout(() => {
      setTrainingProgress(60);
      setTrainingLogs(prev => [...prev, `[TRAIN] Epoch 1/3 - Loss: 0.841 - Validation Accuracy: 89.2%`, `[TRAIN] Epoch 2/3 - Loss: 0.441 - Validation Accuracy: 94.8%`]);
    }, 1600);

    setTimeout(() => {
      setTrainingProgress(90);
      setTrainingLogs(prev => [...prev, `[TRAIN] Epoch 3/3 - Loss: 0.112 - Validation Accuracy: 98.7%`, `[INFO] Saving check-points to secure cloud vault structure...`]);
    }, 2400);

    setTimeout(() => {
      setTrainingProgress(100);
      setIsTraining(false);
      setTrainingLogs(prev => [...prev, `[SUCCESS] Training successfully completed! ${selectedAgent.name}'s semantic weight updated.`]);
      
      // Update Agent state
      setAgents(prev => prev.map(a => {
        if (a.id === selectedAgent.id) {
          return {
            ...a,
            status: "Active",
            performanceScore: Math.min(100, a.performanceScore + 2),
            tasksCompleted: a.tasksCompleted + 5
          };
        }
        return a;
      }));

      setAuditLogs(prev => [
        {
          id: `audit_${Date.now()}`,
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
          actor: "Workforce Optimizer",
          event: `Trained ${selectedAgent.name} using manual workspace PDF/text document: ${trainingFile}`,
          status: "Verified"
        },
        ...prev
      ]);
    }, 3200);
  };

  // Multi-agent collaborative pipeline simulator
  const handleTriggerCollaboration = () => {
    setIsCollaborating(true);
    setCollabProgressSec(10);
    setCollaborationLogs([
      { agent: "Sales Bot Alpha", text: "🔍 Discovered a hot real estate prospect from lead sheet: Danish Al-Faisal, interested in main boulevard Faisalabad commercial shops.", step: 1 }
    ]);

    setTimeout(() => {
      setCollabProgressSec(40);
      setCollaborationLogs(prev => [
        ...prev,
        { agent: "Tameer Growth Engine", text: "🎯 Match verified! Initiating automated hyper-targeted follow-up. Dispatched Faisalabad Chenab Clocktower presentation slides via CRM WhatsApp gateway.", step: 2 }
      ]);
    }, 1000);

    setTimeout(() => {
      setCollabProgressSec(75);
      setCollaborationLogs(prev => [
        ...prev,
        { agent: "Helper Pro Support", text: "📞 Prospect replied asking about PRA taxes. Handshake protocol completed. Advised that 10% cash return secures immediate FBR ledger allocations, routing appointment block.", step: 3 }
      ]);
    }, 2000);

    setTimeout(() => {
      setCollabProgressSec(100);
      setCollaborationLogs(prev => [
        ...prev,
        { agent: "Chief-of-Staff Executive", text: "📊 Sequence complete. Created Opportunity (Hot Tier), marked 22,500,000 PKR pipeline value, booked physical site tour on Monday 10:00AM. Executive dashboard updated.", step: 4 }
      ]);
      setIsCollaborating(false);

      // Mutate status metrics slightly for excitement
      setAgents(prev => prev.map(a => {
        return {
          ...a,
          tasksCompleted: a.tasksCompleted + 1,
          messagesProcessed: a.messagesProcessed + 3,
          hoursSaved: a.hoursSaved + 1,
          leadsGenerated: a.role === "Sales" || a.role === "CRM" ? a.leadsGenerated + 1 : a.leadsGenerated
        };
      }));
    }, 3500);
  };

  // Command input execution solver
  const handleExecuteCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commandPrompt.trim()) return;
    setCommandAnswering(true);
    setCommandResult("");

    const term = commandPrompt.toLowerCase();
    
    setTimeout(() => {
      setCommandAnswering(false);
      let response = "";
      if (term.includes("steel") || term.includes("mughal")) {
        response = "📊 [CFO Bot]: Mughal Steel raw grade-60 prices reside at 268,500 PKR/Ton in northern hubs. Faisalabad inter-connectivity is optimized. Avoid stocking past 25 Tons this month.\n🌱 [Growth Bot]: Generating ad campaigns emphasizing 'Pure Mughal steel solid structural base' for Faisalabad properties.";
      } else if (term.includes("faisalabad") || term.includes("chenab")) {
        response = "🕌 [Sales Bot]: Chenab Clocktower Landmark Valley projects show high initial booking request traction (Shop LG-04 has 14 concurrent digital checkouts queued).\n📊 [CFO Bot]: Ensure FBR ProvincialPRA allocation pool is synchronized before clearing booking deposits!";
      } else if (term.includes("lead") || term.includes("sales")) {
        response = "🎯 [CRM Bot]: Scanning active ledgers. Total qualified lead queue has 24 raw entries. Sales Bot is on step 2 of automatic followups.\n📝 [Executive Bot]: Realized CRM activity matches 96% of weekly target projections.";
      } else {
        response = `🤖 [Workforce Co-Operative]: Processing request: "${commandPrompt}". Analyzing project inventories, provincial tax structures, and active sales pipelines. Recommend scheduling a WhatsApp broadcast. No active compliance alerts.`;
      }
      setCommandResult(response);
    }, 1200);
  };

  // Simulated telephony call center triggers
  const handleStartCallSimulation = () => {
    if (!telephonyAgreement) return;
    setIsCallRinging(true);
    setCallTranscript([]);

    setTimeout(() => {
      // Auto Answer
      setIsCallRinging(false);
      setIsCallActive(true);
      setCallTranscript([
        { speaker: "Customer (Anas Malik)", text: `Assalam o Alaikum! I saw your ad on Zameen Premium. Looking for a cash deal in Faisalabad Chenab Landmark.` }
      ]);
    }, 1800);

    setTimeout(() => {
      setCallTranscript(prev => [
        ...prev,
        { speaker: "AI Telephony voice agent", text: "Wa Alaikum Assalam Anas! Yes, we have unit LG-04 available. Corner, double road facing. Total is 22.5 Million. We allocate tax and dividends immediately so your money has 100% legislative safety. Interested?" }
      ]);
    }, 3200);

    setTimeout(() => {
      setCallTranscript(prev => [
        ...prev,
        { speaker: "Customer (Anas Malik)", text: "Zabardast! Sounds secure. Can I visit the site this Saturday morning with my supervisor?" }
      ]);
    }, 5000);

    setTimeout(() => {
      setCallTranscript(prev => [
        ...prev,
        { speaker: "AI Telephony voice agent", text: "Absolutely! I have booked a physical site tour slot for you on Saturday at 11:30 AM. Sending the exact location coordinate via SMS and WhatsApp. Welcome to TameerOS!" },
        { speaker: "System Alert", text: "✓ CRM Integration successful. Captured Anas Malik (+92-300-4567891) under qualified sales leads queue." }
      ]);
    }, 6800);
  };

  const handleEndCall = () => {
    setIsCallActive(false);
    setIsCallRinging(false);
  };

  // Confirm billing
  const handleConfirmBilling = () => {
    setBillingConfirmed(true);
    setTimeout(() => {
      setBillingConfirmed(false);
      setShowBillingModal(null);
    }, 1500);
  };

  // Delete Agent
  const handleDeleteAgent = (id: string) => {
    if (agents.length <= 1) {
      alert("At least one active organizational core agent is required to maintain TameerOS operation bounds.");
      return;
    }
    setAgents(prev => prev.filter(a => a.id !== id));
    if (selectedAgentId === id) {
      setSelectedAgentId(agents.find(a => a.id !== id)?.id || "");
    }
  };

  return (
    <div className={`p-1 sm:p-4 md:p-6 lg:p-8 space-y-6 ${themeMode === "light" ? "bg-slate-50 text-slate-900" : "bg-slate-950 text-slate-100"}`}>
      
      {/* Header with Title & Dark/Light Toggle */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b pb-6 border-slate-800/60">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-[10px] font-mono tracking-widest uppercase font-extrabold flex items-center gap-1">
              <Cpu className="w-3 h-3 animate-spin text-emerald-400" />
              TameerOS Multi-Agent v2.4
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight font-sans">
            AI Agent Workforce Platform
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Build, deploy, and monitor specialized Pakistan-aware enterprise AI agents cooperating on live construction databases.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Theme Switcher */}
          <div className="flex bg-slate-900/80 border border-slate-800 p-1 rounded-xl">
            <button
              onClick={() => setThemeMode("dark")}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${themeMode === "dark" ? "bg-slate-850 text-emerald-400" : "text-slate-500"}`}
            >
              Dark Core
            </button>
            <button
              onClick={() => setThemeMode("light")}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${themeMode === "light" ? "bg-white text-slate-900 shadow-md" : "text-slate-500"}`}
            >
              Light Core
            </button>
          </div>

          <button
            onClick={() => setIsCreatingAgent(true)}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 shadow-lg shadow-emerald-500/10 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-slate-950" />
            Create AI Agent
          </button>
        </div>
      </div>

      {/* ENTERPRISE REAL-TIME DASHBOARD PROGRESS METRICS */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        
        {/* Metric 1 */}
        <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Active Agents</span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-black text-white">{totalActiveAgentsCount}</span>
            <span className="text-[10px] text-emerald-400 font-bold font-mono">100% Live</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Tasks Fulfilling</span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-black text-white">{(tasksCompletedToday * 0.1).toFixed(0)}</span>
            <span className="text-[10px] text-emerald-400 font-bold font-mono">Today</span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Leads Generated</span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-black text-white">{leadsGeneratedCount}</span>
            <span className="text-[10px] text-emerald-400 font-bold font-mono">+18% MoM</span>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Revenue Guarded</span>
          <div className="mt-2 flex flex-col">
            <span className="text-xs text-slate-500 font-mono">PKR Sum</span>
            <span className="text-lg font-black text-white">{(totalRevenueInfluenced / 1000000).toFixed(1)}M</span>
          </div>
        </div>

        {/* Metric 5 */}
        <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Msgs Answered</span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-black text-white">{messagesProcessedCount}</span>
            <span className="text-[9px] text-emerald-400 font-bold font-mono">0.4s response</span>
          </div>
        </div>

        {/* Metric 6 */}
        <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Man Hours Saved</span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-black text-white">{hoursSavedCount} hrs</span>
            <span className="text-[9px] text-indigo-400 font-bold font-mono">Efficiency 3x</span>
          </div>
        </div>

        {/* Metric 7 */}
        <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl flex flex-col justify-between">
          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Avg Performance</span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-black text-white">{averagePerformanceScore}%</span>
            <span className="text-[10px] text-emerald-400 font-bold font-mono">EXCELLENT</span>
          </div>
        </div>
      </div>

      {/* NEW AGENT CREATION MODAL/WIZARD IF TRIGGERED */}
      {isCreatingAgent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-black/80 animate-fade-in">
          <div className="w-full max-w-xl bg-slate-950 border border-slate-800 p-6 md:p-8 rounded-[28px] space-y-6 shadow-2xl relative">
            <button 
              onClick={() => setIsCreatingAgent(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white"
            >
              <Trash2 className="w-5 h-5 text-slate-500 hover:text-rose-400" />
            </button>

            <div className="space-y-1">
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-black">Agent Builder Wizard</span>
              <h3 className="text-xl font-bold text-white">Create AI Agent</h3>
              <p className="text-xs text-slate-400">Configure parameters, connect local files, and deploy live workspace triggers.</p>
            </div>

            {/* Stepper display indicators */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-850">
              <div className="flex items-center gap-2">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${wizardStep >= 1 ? "bg-emerald-500 text-slate-950" : "bg-slate-900 text-slate-400"}`}>1</span>
                <span className="text-xs font-semibold text-slate-200">Role & Name</span>
              </div>
              <div className="h-[1px] bg-slate-800 flex-1 mx-3" />
              <div className="flex items-center gap-2">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${wizardStep >= 2 ? "bg-emerald-500 text-slate-950" : "bg-slate-900 text-slate-400"}`}>2</span>
                <span className="text-xs font-semibold text-slate-200 font-mono">Knowledge</span>
              </div>
              <div className="h-[1px] bg-slate-800 flex-1 mx-3" />
              <div className="flex items-center gap-2">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${wizardStep >= 3 ? "bg-emerald-500 text-slate-950" : "bg-slate-900 text-slate-400"}`}>3</span>
                <span className="text-xs font-semibold text-slate-200">Channels</span>
              </div>
            </div>

            {/* STEP 1: SELECT PRIMARY ROLE TEMPLATE OR CUSTOM */}
            {wizardStep === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-300 font-mono">Quick templates or Custom base:</label>
                  <div className="grid grid-cols-2 gap-2 max-h-[180px] overflow-y-auto pr-1">
                    {roleTemplates.map((tpl, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleSelectRoleTemplate(tpl)}
                        className="bg-slate-900/60 hover:bg-slate-900 border border-slate-800 px-3 py-2 text-left rounded-xl transition-all flex items-center justify-between group"
                      >
                        <div>
                          <p className="text-xs font-bold text-slate-200 group-hover:text-emerald-400">{tpl.title}</p>
                          <span className="text-[9px] text-slate-500 font-mono uppercase">{tpl.role}</span>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <label className="text-xs font-bold text-slate-300 font-mono">Custom Agent Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Faisalabad Land Manager"
                    value={newAgentName}
                    onChange={(e) => setNewAgentName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setWizardStep(2)}
                    className="bg-emerald-500 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl"
                  >
                    Next Layout Details
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: KNOWLEDGE SOURCES */}
            {wizardStep === 2 && (
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-300 font-mono block">Step 3 - Connect Knowledge Sources</label>
                  <p className="text-[10px] text-slate-500 italic">Select references details other agents can fetch from for automatic consensus:</p>
                  
                  <div className="grid grid-cols-2 gap-2">
                    {["Website Content", "Company Documents", "FAQs", "Policies", "Product Catalog", "Inventory Data", "CRM Data", "Project Data", "Uploaded PDFs", "Excel Files"].map((kSource, i) => {
                      const active = newAgentKnowledge.includes(kSource);
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => {
                            if (active) {
                              setNewAgentKnowledge(prev => prev.filter(x => x !== kSource));
                            } else {
                              setNewAgentKnowledge(prev => [...prev, kSource]);
                            }
                          }}
                          className={`p-3 rounded-xl border text-xs text-left font-mono font-medium transition-all flex items-center justify-between ${active ? "bg-emerald-950/40 border-emerald-500/35 text-emerald-400" : "bg-slate-900/40 border-slate-800 text-slate-400"}`}
                        >
                          <span>{kSource}</span>
                          {active && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-between pt-2">
                  <button
                    onClick={() => setWizardStep(1)}
                    className="border border-slate-800 text-slate-400 px-4 py-2 rounded-xl text-xs"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setWizardStep(3)}
                    className="bg-emerald-500 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl"
                  >
                    Next: Connect Channels
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: COMMUNICATION CHANNELS */}
            {wizardStep === 3 && (
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-300 font-mono block">Step 4 - Communication Channels</label>
                  <p className="text-[10px] text-slate-500 italic">Determine where this smart agent can listen and transact with Pakistani buyers:</p>

                  <div className="grid grid-cols-2 gap-2">
                    {["Website Chat", "WhatsApp Business", "Email", "Facebook Messenger", "Instagram", "LinkedIn", "Telegram", "SMS", "Voice Calls"].map((chan) => {
                      const active = newAgentChannels.includes(chan);
                      return (
                        <button
                          key={chan}
                          type="button"
                          onClick={() => {
                            if (active) {
                              setNewAgentChannels(prev => prev.filter(x => x !== chan));
                            } else {
                              setNewAgentChannels(prev => [...prev, chan]);
                            }
                          }}
                          className={`p-3 rounded-xl border text-xs text-left font-mono font-medium transition-all flex items-center justify-between ${active ? "bg-emerald-950/40 border-emerald-500/35 text-emerald-400" : "bg-slate-900/40 border-slate-800 text-slate-400"}`}
                        >
                          <span>{chan}</span>
                          {active && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-between pt-2">
                  <button
                    onClick={() => setWizardStep(2)}
                    className="border border-slate-800 text-slate-400 px-4 py-2 rounded-xl text-xs"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleCreateAgentSubmit}
                    className="bg-gradient-to-r from-emerald-500 to-indigo-500 text-slate-950 font-black text-xs px-6 py-2 rounded-xl shadow-lg shadow-emerald-500/10"
                  >
                    Deploy Organizational Core Bot
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MAIN LAYOUT: Bento Grid of Agents Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: ACTIVE AGENTS LIST & MARKETPLACE */}
        <div className="space-y-6 lg:col-span-1">
          
          {/* Active Agents Fleet Selector */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                <Bot className="w-4 h-4 text-emerald-400" />
                Live Agent Fleet
              </h3>
              <span className="text-[10px] bg-slate-950 text-slate-400 px-2.5 py-0.5 rounded-full font-mono border border-slate-850">
                {agents.length} DEPLOYED
              </span>
            </div>

            <div className="space-y-2 mt-2">
              {agents.map((agent) => {
                const active = agent.id === selectedAgentId;
                return (
                  <div
                    key={agent.id}
                    onClick={() => setSelectedAgentId(agent.id)}
                    className={`w-full p-4.5 rounded-xl border text-left cursor-pointer transition-all flex items-start gap-3 relative overflow-hidden ${active ? "bg-slate-950 border-emerald-500/40" : "bg-slate-900/30 border-slate-800 hover:bg-slate-900/60"}`}
                  >
                    {active && <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-emerald-500" />}
                    
                    <div className={`w-8 h-8 rounded-lg ${agent.avatarColor} flex items-center justify-center shrink-0`}>
                      <Bot className="w-4 h-4" />
                    </div>

                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-baseline">
                        <h4 className="text-xs font-black text-white">{agent.name}</h4>
                        <span className={`text-[8px] font-mono font-bold px-1.5 py-0.5 rounded ${agent.status === "Active" ? "bg-emerald-950 text-emerald-400" : "bg-slate-900 text-slate-400"}`}>
                          {agent.status}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 uppercase font-mono font-bold">{agent.role} Copilot</p>
                      
                      {/* Micro KPI pills */}
                      <div className="flex items-center gap-2 pt-1.5 text-[9px] font-mono text-slate-500">
                        <span>Tasks: <strong className="text-slate-300">{agent.tasksCompleted}</strong></span>
                        <span>•</span>
                        <span>Rating: <strong className="text-emerald-400">{agent.performanceScore}%</strong></span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteAgent(agent.id);
                      }}
                      className="text-slate-500 hover:text-rose-400 opacity-0 hover:opacity-100 group-hover:opacity-100 transition-all self-center ml-1"
                      title="Decommission Agent"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AGENT MARKETPLACE (ONE-CLICK DEPLOY) */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-3.5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 blur-2xl rounded-full" />
            
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-indigo-400" />
                Agent Marketplace
              </h3>
              <span className="text-[8px] bg-indigo-950/55 text-indigo-400 px-2 py-0.5 border border-indigo-900 rounded-full font-bold">
                READY PRESETS
              </span>
            </div>
            
            <p className="text-[10px] text-slate-400 leading-normal">
              Activate auxiliary sub-orchestrators configured to Pakistani regional building parameters in one-click.
            </p>

            <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
              {[
                { name: "Rawlpindi Brick Estimator", role: "Finance", desc: "Monitors brick volatility in Northern Pakistan.", color: "bg-blue-950 text-blue-400" },
                { name: "CPEC Logistics Copilot", role: "Procurement", desc: "Coordinates material shipments with port agents.", color: "bg-emerald-950 text-emerald-400" },
                { name: "PRA Tax Return Formulator", role: "Finance", desc: "Automating Punjab provincial tax schedules.", color: "bg-amber-950 text-amber-400" },
                { name: "Lahore Property Matching Bot", role: "Real Estate Sales", desc: "Analyzes hot buyer demand against Mughal lists.", color: "bg-rose-950 text-rose-400" }
              ].map((mktAgent, idx) => {
                const alreadyExists = agents.some(a => a.name === mktAgent.name);
                return (
                  <div key={idx} className="bg-slate-950/80 border border-slate-850 p-2.5 rounded-xl flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] font-black text-slate-200 truncate">{mktAgent.name}</p>
                      <p className="text-[9px] text-slate-500 truncate">{mktAgent.desc}</p>
                    </div>
                    <button
                      disabled={alreadyExists}
                      onClick={() => {
                        const newActivated: AIAgent = {
                          id: `agent_mkt_${Date.now()}_${idx}`,
                          name: mktAgent.name,
                          role: mktAgent.role as any,
                          status: "Active",
                          knowledgeSources: ["FAQs", "Uploaded PDFs"],
                          communicationChannels: ["Website Chat"],
                          capabilities: [mktAgent.desc],
                          tasksCompleted: 14,
                          leadsGenerated: 2,
                          revenueInfluenced: 0,
                          messagesProcessed: 88,
                          hoursSaved: 6,
                          performanceScore: 95,
                          avatarColor: "bg-indigo-600 text-white",
                          memory: {
                            conversationHistory: [{ speaker: "System", text: "Activated from Marketplace library preset.", time: "Just Now" }],
                            businessRules: ["Optimize for region-specific pricing indexes."]
                          }
                        };
                        setAgents(prev => [...prev, newActivated]);
                        setAuditLogs(prev => [
                          {
                            id: `audit_${Date.now()}`,
                            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                            actor: "Marketplace Agent Gateway",
                            event: `Activated library agent preset: ${mktAgent.name}`,
                            status: "Verified"
                          },
                          ...prev
                        ]);
                      }}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold shrink-0 transition-all cursor-pointer ${alreadyExists ? "text-slate-600 border border-slate-800 cursor-not-allowed bg-slate-950" : "bg-indigo-500 hover:bg-indigo-400 text-slate-950"}`}
                    >
                      {alreadyExists ? "Active" : "Activate"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* MIDDLE COLUMN: AGENT HEART & TRAINING STATION */}
        <div className="space-y-6 lg:col-span-2">
          
          {/* ACTIVE SELECTED AGENT MIND & CAPABILITIES VIEW */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 md:p-6 space-y-4 relative">
            <div className="absolute top-6 right-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="font-mono text-[9px] text-emerald-400 bg-slate-950 px-2 py-0.5 border border-slate-850 rounded">
                CPU THREAD ACTIVE
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl ${selectedAgent.avatarColor} flex items-center justify-center shrink-0 shadow-lg`}>
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-black text-white">{selectedAgent.name}</h2>
                <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-400 uppercase font-mono font-bold">
                  <span>{selectedAgent.role} Bot</span>
                  <span>•</span>
                  <span className="text-emerald-400">Score: {selectedAgent.performanceScore}%</span>
                </div>
              </div>
            </div>

            {/* Agent Capabilties checkboxes/labels */}
            <div className="space-y-1.5 pt-2">
              <p className="text-[10px] font-mono uppercase font-bold text-slate-500">Active Operational Competencies</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedAgent.capabilities.map((cap, i) => (
                  <span
                    key={i}
                    className="text-[10.5px] font-mono tracking-tight bg-slate-950 text-slate-300 border border-slate-850 px-3 py-1 rounded-lg flex items-center gap-1"
                  >
                    <CheckCircle className="w-3 h-3 text-emerald-400 shrink-0" />
                    {cap}
                  </span>
                ))}
              </div>
            </div>

            {/* Connection and Integrations metadata */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-800/50">
              <div className="bg-slate-950/60 border border-slate-850 p-3.5 rounded-xl space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono uppercase font-black text-[#39ff8a]">Knowledge Indexes</span>
                  <Database className="w-3.5 h-3.5 text-slate-500" />
                </div>
                <div className="flex flex-wrap gap-1">
                  {selectedAgent.knowledgeSources.map((k, i) => (
                    <span key={i} className="text-[9.5px] font-mono bg-slate-900 px-2 py-0.5 rounded text-slate-400 border border-slate-850">
                      {k}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-slate-950/60 border border-slate-850 p-3.5 rounded-xl space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono uppercase font-black text-indigo-400">Clearance Channels</span>
                  <Share2 className="w-3.5 h-3.5 text-slate-500" />
                </div>
                <div className="flex flex-wrap gap-1">
                  {selectedAgent.communicationChannels.map((c, i) => (
                    <span key={i} className="text-[9.5px] font-mono bg-slate-900 px-2 py-0.5 rounded text-slate-400 border border-slate-850">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Agent Memory Log */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono uppercase font-bold text-slate-500">Business Constraints Override rules</span>
                <span className="text-[9px] text-indigo-400 font-mono">Durable Vault Storage</span>
              </div>
              <div className="bg-slate-950 rounded-xl border border-slate-850 p-3.5 divide-y divide-slate-900">
                {selectedAgent.memory.businessRules.length === 0 ? (
                  <p className="text-[11px] text-slate-500 italic py-1">No custom constraints injected yet.</p>
                ) : (
                  selectedAgent.memory.businessRules.map((rule, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2 text-xs text-slate-300 gap-3">
                      <div className="flex items-start gap-1.5">
                        <span className="font-mono text-emerald-400 text-[10px] mt-0.5">#{idx + 1}</span>
                        <p className="leading-normal font-sans">{rule}</p>
                      </div>
                      <button
                        onClick={() => handleDeleteRule(idx)}
                        className="text-slate-500 hover:text-rose-400"
                        title="Delete this instruction"
                      >
                        <Trash2 className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Add Override constraint control */}
              <div className="flex gap-2 pt-1.5">
                <input
                  type="text"
                  placeholder="Inject new strict Pakistan-specific real estate instruction to agent memory..."
                  value={newRuleInput}
                  onChange={(e) => setNewRuleInput(e.target.value)}
                  className="bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-500 flex-1 focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="button"
                  onClick={handleAddNewRule}
                  className="bg-slate-900 border border-slate-800 text-emerald-400 hover:bg-slate-850 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5 text-emerald-400" /> Ingress Rule
                </button>
              </div>

              {/* Conversation Mind Live Transcript Preview */}
              <div className="space-y-2 pt-3">
                <span className="text-[10px] font-mono uppercase font-bold text-slate-500">Live Memory Synapses (Interactive Logs)</span>
                <div className="bg-slate-950 rounded-xl border border-slate-850 p-4 space-y-3 max-h-[160px] overflow-y-auto font-mono text-[11px]">
                  {selectedAgent.memory.conversationHistory.map((item, i) => (
                    <div key={i} className="space-y-0.5 leading-normal">
                      <div className="flex justify-between text-[9px] text-slate-500">
                        <span>{item.speaker.toUpperCase()}</span>
                        <span>{item.time}</span>
                      </div>
                      <p className={item.speaker === "Agent" ? "text-emerald-400" : "text-indigo-400"}>
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* AGENT TRAINING CENTER FINE TUNING COMPONENT */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 md:p-6 space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-emerald-401" />
                  Agent Training & PDF Fine-Tuning
                </h3>
                <p className="text-[10.5px] text-slate-400">Re-train {selectedAgent.name} using manual local PDFs, Excel layout grids, or Zameen pricing indexes.</p>
              </div>
              <span className="text-[9px] bg-slate-950 text-slate-500 px-2 py-0.5 border border-slate-850 font-mono rounded">
                WHEEL-WEIGHT STABILIZER
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 font-mono">Select Knowledge File Source:</label>
                <select
                  value={trainingFile}
                  onChange={(e) => setTrainingFile(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none"
                >
                  <option value="">-- Choose Data Vault Index --</option>
                  <option value="Karachi_Site_Inventory_Report_2026.pdf">Karachi_Site_Inventory_Report_2026.pdf</option>
                  <option value="Faisalabad_Land_Taxation_Rules.xlsx">Faisalabad_Land_Taxation_Rules.xlsx</option>
                  <option value="Mughal_Steel_Procurement_Contract.docx">Mughal_Steel_Procurement_Contract.docx</option>
                  <option value="Zameen_Rawalpindi_Price_Trends.json">Zameen_Rawalpindi_Price_Trends.json</option>
                </select>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-850 text-[10px] text-slate-500 italic leading-relaxed">
                  Notice: Uploaded knowledge sources configure vector database indexes instantly. All contextual queries bypass raw pre-trained LLM assumptions automatically.
                </div>
              </div>

              <div className="bg-slate-950 rounded-xl border border-slate-850 p-4 space-y-2 font-mono text-[9px] h-32 overflow-y-auto text-slate-400">
                {trainingLogs.length === 0 ? (
                  <span className="text-slate-600 block py-6 text-center">Idle. Select a knowledge file to begin weights adjustments.</span>
                ) : (
                  trainingLogs.map((log, i) => (
                    <div key={i} className={log.includes("[TRAIN]") ? "text-indigo-400" : log.includes("[SUCCESS]") ? "text-emerald-400" : "text-slate-400"}>
                      {log}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Progress gauge training bar */}
            {isTraining && (
              <div className="space-y-1 bg-slate-950 p-3 rounded-xl border border-slate-850 animate-pulse">
                <div className="flex justify-between text-[10px] font-mono text-emerald-400 font-bold">
                  <span>RUNNING DENSE EPOCH STAGNATION FINETUNING...</span>
                  <span>{trainingProgress}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${trainingProgress}%` }} />
                </div>
              </div>
            )}

            <button
              disabled={isTraining || !trainingFile}
              onClick={handleStartTraining}
              className={`w-full font-bold text-xs py-3 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase font-mono tracking-wider ${!trainingFile ? "bg-slate-900 text-slate-500 cursor-not-allowed border border-slate-850" : "bg-emerald-500 hover:bg-emerald-400 text-slate-950"}`}
            >
              <Cpu className="w-4 h-4" />
              {isTraining ? "Adjusting Synaptic Weights..." : "Run Fine-Tuning & Knowledge Training"}
            </button>
          </div>

        </div>

      </div>

      {/* MULTI-AGENT COLLABORATION PIPELINE WORKSPACE */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-[28px] p-6 space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-850 pb-4">
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5">
              <Workflow className="w-4 h-4 text-emerald-400" />
              Multi-Agent Collaborative pipeline
            </h3>
            <p className="text-xs text-slate-400">Trigger multi-agent loops where specialists collaborate to qualify leads, match property items, and dispatch reports.</p>
          </div>

          <button
            disabled={isCollaborating}
            onClick={handleTriggerCollaboration}
            className={`px-6 py-2.5 rounded-xl font-bold text-xs uppercase font-mono transition-all flex items-center gap-2 cursor-pointer ${isCollaborating ? "bg-slate-950 text-slate-500 border border-slate-850" : "bg-indigo-500 hover:bg-indigo-400 text-slate-950"}`}
          >
            <Play className={`w-3.5 h-3.5 text-slate-950 ${isCollaborating ? "animate-spin" : ""}`} />
            {isCollaborating ? "Sequence clearance in progress..." : "Run Collaborative Automation Sequence"}
          </button>
        </div>

        {/* Visual Pipeline Workspace Loop */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative py-4">
          
          {/* Connector ambient line */}
          <div className="hidden md:block absolute top-[62px] left-[15%] right-[15%] h-[2px] bg-slate-800/80 z-0 bg-gradient-to-r from-emerald-500/30 to-indigo-500/30" />

          {/* Node 1 */}
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-850 relative z-10 flex flex-col items-center text-center space-y-3">
            <div className={`w-10 h-10 rounded-full bg-emerald-900/30 border border-emerald-500/80 flex items-center justify-center text-emerald-400 ${isCollaborating && collabProgressSec < 40 ? "animate-bounce" : ""}`}>
              <Bot className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase">STEP 1 — INGRESS</span>
              <p className="text-xs font-black text-white mt-1">Sales Agent Bot</p>
              <p className="text-[10px] text-slate-400 mt-1">Qualifies prospect, maps Karachi/Lahore plot query demand bounds.</p>
            </div>
          </div>

          {/* Node 2 */}
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-850 relative z-10 flex flex-col items-center text-center space-y-3">
            <div className={`w-10 h-10 rounded-full bg-indigo-900/30 border border-indigo-500/80 flex items-center justify-center text-indigo-400 ${isCollaborating && collabProgressSec >= 40 && collabProgressSec < 75 ? "animate-bounce" : ""}`}>
              <Cpu className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase">STEP 2 — CRM UPDATE</span>
              <p className="text-xs font-black text-white mt-1">Growth Agent Bot</p>
              <p className="text-[10px] text-slate-400 mt-1">Dispatches campaign maps, schedules customized follow-up on WhatsApp.</p>
            </div>
          </div>

          {/* Node 3 */}
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-850 relative z-10 flex flex-col items-center text-center space-y-3">
            <div className={`w-10 h-10 rounded-full bg-teal-900/30 border border-teal-500/80 flex items-center justify-center text-teal-400 ${isCollaborating && collabProgressSec >= 75 && collabProgressSec < 100 ? "animate-bounce" : ""}`}>
              <Users className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase">STEP 3 — FINANCE HANDSHAKE</span>
              <p className="text-xs font-black text-white mt-1">CRM Helper Bot</p>
              <p className="text-[10px] text-slate-400 mt-1">Estimates PRA provincial withholding margins, secure FBR ledger mapping.</p>
            </div>
          </div>

          {/* Node 4 */}
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-850 relative z-10 flex flex-col items-center text-center space-y-3">
            <div className={`w-10 h-10 rounded-full bg-rose-900/30 border border-rose-500/80 flex items-center justify-center text-rose-400 ${isCollaborating && collabProgressSec >= 100 ? "animate-bounce" : ""}`}>
              <TrendingUp className="w-5 h-5 text-rose-400" />
            </div>
            <div>
              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase">STEP 4 — PROGRESS CLEARANCE</span>
              <p className="text-xs font-black text-white mt-1">Chief-of-Staff Executive</p>
              <p className="text-[10px] text-slate-400 mt-1">Appends system activity log, prepares PDF summary report files.</p>
            </div>
          </div>
        </div>

        {/* Real-time Collaboration logs visual console */}
        {collaborationLogs.length > 0 && (
          <div className="bg-slate-950 rounded-2xl border border-slate-850 p-4 space-y-2 font-mono text-xs max-h-[160px] overflow-y-auto">
            {collaborationLogs.map((log, i) => (
              <div key={i} className="flex items-start gap-2 leading-relaxed text-slate-300">
                <span className="text-indigo-400 font-black">[{log.agent}]:</span>
                <p>{log.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* EXECUTIVE COMMAND SYSTEM & FUTURE READY CALL CENTER INTEGRATION */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* EXECUTIVE PORTAL COMMAND PROMPT TERMINAL */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-5 md:p-6 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-850">
            <div>
              <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-emerald-400" />
                Executive Command Center
              </h3>
              <p className="text-[10.5px] text-slate-401">Broadcast organizational prompts. Fleet agents will draft strategies collaboratively.</p>
            </div>
            <span className="text-[9px] bg-emerald-950 text-emerald-400 px-2 py-0.5 border border-emerald-900 rounded font-mono font-bold">
              PORT-ENTRY SECURE
            </span>
          </div>

          <form onSubmit={handleExecuteCommand} className="space-y-3">
            <div className="bg-slate-950 rounded-xl p-3 border border-slate-850 space-y-2">
              <span className="text-[9px] font-mono uppercase text-slate-500">Live Workspace Executive Prompt</span>
              <textarea
                rows={2}
                placeholder="Write a command, e.g., 'Compare northern Mughal steel price volatility against Faisalabad cement shipping bounds'..."
                value={commandPrompt}
                onChange={(e) => setCommandPrompt(e.target.value)}
                className="w-full bg-transparent text-xs text-slate-200 border-none outline-none focus:ring-0 placeholder-slate-600 resize-none font-mono"
              />
            </div>

            <div className="flex justify-between items-center gap-2">
              <div className="flex items-center gap-1.5 text-[9.5px] font-mono text-slate-500">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>All agents are online. Ready to synthesize.</span>
              </div>

              <button
                type="submit"
                disabled={commandAnswering || !commandPrompt.trim()}
                className={`px-5 py-2 rounded-xl text-xs font-bold uppercase font-mono transition-all flex items-center gap-1.5 cursor-pointer ${!commandPrompt.trim() ? "bg-slate-900 text-slate-600 cursor-not-allowed border border-slate-850" : "bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black"}`}
              >
                <Zap className="w-3.5 h-3.5" />
                {commandAnswering ? "Synthesizing consensus..." : "Send Query Command"}
              </button>
            </div>
          </form>

          {commandResult && (
            <div className="bg-slate-950/90 border border-indigo-950 p-4.5 rounded-2xl animate-fade-in text-xs font-mono whitespace-pre-line leading-relaxed text-slate-300">
              <div className="flex items-center justify-between text-[9px] text-indigo-400 font-bold mb-2">
                <span>COLLABORATIVE STRATEGIC RESPONSE</span>
                <span>TOKENS: 412</span>
              </div>
              {commandResult}
            </div>
          )}
        </div>

        {/* FUTURE READY CALL CENTER PHONE SIMULATION PLATFORM */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-5 md:p-6 space-y-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 blur-2xl rounded-full" />
          
          <div className="flex justify-between items-center pb-2 border-b border-slate-850">
            <div>
              <span className="text-[10px] bg-blue-950 text-blue-400 px-2 py-0.5 border border-blue-900 rounded font-mono font-bold mb-1 inline-block">
                TELEPHONY BENCH (FUTURE READY)
              </span>
              <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                AI Web-VoIP Call Center
              </h3>
            </div>
            <Volume2 className="w-4 h-4 text-slate-400 animate-pulse" />
          </div>

          <p className="text-[10.5px] text-slate-401 leading-relaxed">
            Test incoming calling algorithms and speech-to-text systems. Design integration pathways for authorized voice platforms.
          </p>

          <div className="space-y-3">
            {/* Agreement legal box mandated */}
            <div className="bg-slate-950/60 border border-red-950 p-3.5 rounded-xl space-y-2 text-[9.5px] text-slate-405 leading-normal">
              <label className="flex items-start gap-2 cursor-pointer font-sans text-rose-300">
                <input
                  type="checkbox"
                  checked={telephonyAgreement}
                  onChange={(e) => setTelephonyAgreement(e.target.checked)}
                  className="mt-0.5 rounded border-slate-800 bg-slate-900 text-rose-500 accent-rose-500"
                />
                <span>
                  <strong>Compliance Agreement Mandate:</strong> Any calling functionality requires authorized telephony integrations and must comply with local PTA laws and implicit call recording consent.
                </span>
              </label>
            </div>

            {/* Calling trigger dials */}
            {isCallRinging && (
              <div className="bg-indigo-950/30 border border-indigo-900/40 p-4 rounded-2xl flex items-center justify-between text-xs animate-pulse">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-indigo-500 text-slate-950 flex items-center justify-center animate-bounce">
                    <PhoneCall className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-white">Anas Malik (+92-300-4567891)</p>
                    <p className="text-[10px] text-indigo-400 font-mono">Incoming Zameen Lead Call...</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button onClick={handleEndCall} className="bg-rose-600 text-white font-mono px-3 py-1 bg-red-600 rounded text-[10px] font-bold">
                    REJECT
                  </button>
                </div>
              </div>
            )}

            {isCallActive && (
              <div className="bg-emerald-950/30 border border-emerald-900/40 p-4 rounded-2xl space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                    <span className="font-bold text-white uppercase font-mono">ACTIVE TELEPHONY VOICE CALL</span>
                  </div>
                  <span className="font-mono text-emerald-400 font-bold">{Math.floor(callDuration / 60)}:{(callDuration % 60).toString().padStart(2, "0")}</span>
                </div>

                <div className="bg-slate-950 p-3 rounded-xl max-h-[140px] overflow-y-auto space-y-2 font-mono text-[10px] border border-slate-850">
                  {callTranscript.map((line, i) => (
                    <p key={i} className={line.speaker.includes("Customer") ? "text-indigo-400 animate-slide-in" : line.speaker.includes("AI") ? "text-emerald-400 animate-slide-in" : "text-yellow-400"}>
                      <strong>{line.speaker}:</strong> {line.text}
                    </p>
                  ))}
                </div>

                <button
                  onClick={handleEndCall}
                  className="w-full bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs py-2 rounded-xl transition-all"
                >
                  DISCONNECT SECURE CHANNEL
                </button>
              </div>
            )}

            {!isCallActive && !isCallRinging && (
              <button
                disabled={!telephonyAgreement}
                onClick={handleStartCallSimulation}
                className={`w-full py-3 px-4 rounded-xl font-bold font-mono uppercase text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer ${!telephonyAgreement ? "bg-slate-900 text-slate-500 cursor-not-allowed border border-slate-850" : "bg-indigo-500 hover:bg-indigo-400 text-slate-950"}`}
              >
                <PhoneCall className="w-4 h-4 text-slate-950" />
                Simulate Incoming Customer Call
              </button>
            )}
          </div>
        </div>

      </div>

      {/* SECURITY, PERMISSIONS, AND AUDIT LOGS INTERACTIVE BENCH */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-5 md:p-6 space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-850 pb-4">
          <div>
            <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
              <SecurityIcon className="w-4 h-4 text-emerald-401" />
              Organizational Security & Rule Controls
            </h3>
            <p className="text-[10.5px] text-slate-401">Grant role credentials, audit real-time model execution transactions and view cryptographic key configs.</p>
          </div>

          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-850 text-xs">
            <button
              onClick={() => setSecurityTab("rbac")}
              className={`px-3 py-1.5 rounded-lg font-mono font-medium transition-all ${securityTab === "rbac" ? "bg-slate-900 text-emerald-400 font-bold" : "text-slate-550"}`}
            >
              Role Access (RBAC)
            </button>
            <button
              onClick={() => setSecurityTab("audit")}
              className={`px-3 py-1.5 rounded-lg font-mono font-medium transition-all ${securityTab === "audit" ? "bg-slate-900 text-emerald-400 font-bold" : "text-slate-550"}`}
            >
              Live Audit Logs
            </button>
            <button
              onClick={() => setSecurityTab("enc")}
              className={`px-3 py-1.5 rounded-lg font-mono font-medium transition-all ${securityTab === "enc" ? "bg-slate-900 text-emerald-400 font-bold" : "text-slate-550"}`}
            >
              Encrypted API Keys
            </button>
          </div>
        </div>

        {/* Dynamic Inner Tab renders */}
        {securityTab === "rbac" && (
          <div className="space-y-4 animate-fade-in">
            <p className="text-xs text-slate-400 leading-normal">
              Danish Alfalah holds the **Master Admin Key**. Granular action permission settings allow you to lock down specific agent competencies:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 space-y-2">
                <span className="text-[10px] font-mono text-emerald-400 font-bold">Sales & CRM Bot Rules</span>
                <ul className="space-y-2 text-xs">
                  <li className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded border-slate-800 bg-slate-900 text-emerald-400" />
                    <span>Authorize automated appointment allocation booking scheduling</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded border-slate-800 bg-slate-900 text-emerald-400" />
                    <span>Allow automatic WhatsApp campaign dispatching</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <input type="checkbox" className="rounded border-slate-800 bg-slate-900 text-rose-400" />
                    <span className="text-amber-400 font-mono text-[11px]">⚠️ Permit database mutations (Steel / Brick rate manual overrides)</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 space-y-2">
                <span className="text-[10px] font-mono text-indigo-400 font-bold">Finance & Operational Core Rules</span>
                <ul className="space-y-2 text-xs">
                  <li className="flex items-center gap-2">
                    <input type="checkbox" className="rounded border-slate-800 bg-slate-900 text-emerald-400" />
                    <span>Permit instant PRA provincial ledger clearance payouts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded border-slate-800 bg-slate-900 text-emerald-400" />
                    <span>Enforce mandatory withholding auditing audits before FBR export</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {securityTab === "audit" && (
          <div className="space-y-3 animate-fade-in text-xs">
            <div className="bg-slate-950 rounded-2xl border border-slate-850 p-3 h-40 overflow-y-auto font-mono text-[11px] divide-y divide-slate-900">
              {auditLogs.map((log) => (
                <div key={log.id} className="flex justify-between py-2 items-center gap-4 text-slate-300">
                  <span className="text-slate-500 shrink-0 font-light">{log.timestamp}</span>
                  <p className="flex-1 text-slate-200">
                    <strong className="text-indigo-401 font-normal">{log.actor}:</strong> {log.event}
                  </p>
                  <span className="text-emerald-400 bg-emerald-950/50 rounded px-1.5 py-0.5 text-[9px] border border-emerald-900/60 font-bold shrink-0">
                    {log.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {securityTab === "enc" && (
          <div className="bg-slate-950 p-4.5 rounded-2xl border border-slate-850 space-y-3.5 animate-fade-in text-xs">
            <div className="flex items-center gap-2 text-[10.5px] uppercase font-mono text-amber-500 font-bold bg-amber-950/20 border border-amber-950/40 p-3 rounded-xl leading-normal">
              <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400" />
              <span>DMS Cryptographic Certificate System is fully active. All secret environment variables are handled inside system files.</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-900/40 border border-slate-850 p-3 rounded-xl flex justify-between items-center font-mono">
                <span className="text-slate-400 text-[10px]">GEMINI_API_KEY:</span>
                <span className="text-[#39ff8a] text-[10px] font-bold">••••••••••••••••7860 (SECURE_VAULT)</span>
              </div>
              <div className="bg-slate-900/40 border border-slate-850 p-3 rounded-xl flex justify-between items-center font-mono">
                <span className="text-slate-400 text-[10px]">PTA_VOIP_AUTH_HASH:</span>
                <span className="text-indigo-400 text-[10px] font-bold">••••••••••••••••FSD9 (VERIFIED)</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* SUBSCRIPTION UPGRADE PREMIUM BANNER CARDS */}
      <div className="bg-gradient-to-r from-emerald-950/40 via-slate-900/60 to-indigo-950/40 border border-slate-800 rounded-[32px] p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#39ff8a]/5 blur-3xl rounded-full" />
        
        <div className="space-y-2">
          <span className="bg-indigo-950 text-indigo-400 border border-indigo-900 text-[9px] font-mono font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Enterprise subscription Tier Upgrades
          </span>
          <h2 className="text-xl md:text-2xl font-black text-white font-sans tracking-tight">
            Unlock TameerOS™ AI Multi-Agent Workplace Bounds
          </h2>
          <p className="text-xs text-slate-400 max-w-xl leading-normal">
            Scale up message volumes, connect unlimited customized PDFs or brick pricing spreadsheets, and utilize multi-agent routing loops.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 shrink-0">
          {/* Card 1 */}
          <div className="bg-slate-950/80 border border-slate-850 p-4.5 rounded-2xl w-60 space-y-3.5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-black text-white">AI Enterprise Plan</p>
              <div className="mt-1 flex items-baseline gap-1 font-mono text-emerald-400 font-bold">
                <span className="text-sm">Rs.</span>
                <span className="text-lg">100,000</span>
                <span className="text-[10px] text-slate-500 font-sans font-light">/ month</span>
              </div>
              <p className="text-[9.5px] text-slate-500 italic mt-1 leading-normal">Includes unlimited custom bots, FBR auto-allocations, inventory models.</p>
            </div>
            <button
              onClick={() => setShowBillingModal("Enterprise")}
              className="w-full bg-[#121b15] hover:bg-[#18251e] border border-[#1c2b21] hover:border-emerald-500/25 text-[#39ff8a] font-bold py-2 rounded-xl text-xs transition-all uppercase tracking-wider font-mono cursor-pointer"
            >
              Request Upgrade
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-gradient-to-b from-indigo-950/80 to-slate-950/90 border border-indigo-500/30 p-4.5 rounded-2xl w-60 space-y-3.5 flex flex-col justify-between relative">
            <span className="absolute -top-2.5 right-4 bg-indigo-500 text-slate-950 font-mono text-[8px] font-black px-2 py-0.5 rounded-full">
              MAX ROI
            </span>
            <div>
              <p className="text-xs font-black text-white">AI Enterprise Plus</p>
              <div className="mt-1 flex items-baseline gap-1 font-mono text-indigo-400 font-bold">
                <span className="text-sm">Rs.</span>
                <span className="text-lg">1,000,000</span>
                <span className="text-[10px] text-slate-500 font-sans font-light">/ year</span>
              </div>
              <p className="text-[9.5px] text-slate-550 italic mt-1 leading-normal">Advanced multi-company white labeling dashboards, dedicated support.</p>
            </div>
            <button
              onClick={() => setShowBillingModal("EnterprisePlus")}
              className="w-full bg-indigo-500 hover:bg-indigo-400 text-slate-950 font-bold py-2 rounded-xl text-xs transition-all uppercase tracking-wider font-mono cursor-pointer"
            >
              Enterprise Plus
            </button>
          </div>
        </div>
      </div>

      {/* BILLING CONFIRMATION MODALS */}
      {showBillingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-black/80 animate-fade-in">
          <div className="w-full max-w-md bg-slate-950 border border-slate-850 p-6 md:p-8 rounded-[28px] space-y-6 text-center shadow-2xl relative">
            <button 
              onClick={() => setShowBillingModal(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white"
            >
              ✕
            </button>

            <div className="flex flex-col items-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-emerald-950/60 flex items-center justify-center text-emerald-400 border border-emerald-900 animate-pulse">
                <DollarSign className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-white">Upgrade Subscription Plan</h3>
              <p className="text-xs text-slate-400 leading-normal">
                You are requesting upgrade to **TameerOS™ AI {showBillingModal === "Enterprise" ? "Enterprise" : "Enterprise Plus"}** tier. This will instantly activate unlimited agent pipelines.
              </p>
            </div>

            {billingConfirmed ? (
              <div className="bg-emerald-950/40 border border-emerald-900 text-emerald-400 text-xs p-3.5 rounded-xl flex items-center justify-center gap-2 animate-pulse">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>Subscription authorization request triggered successfully! Processing billing clearance...</span>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="bg-slate-900 border border-slate-850 p-3 rounded-xl text-left font-mono text-[10.5px] space-y-1">
                  <p className="text-slate-400">Total Due Today: <strong className="text-white">Rs. {showBillingModal === "Enterprise" ? "100,000" : "1,000,000"}</strong></p>
                  <p className="text-slate-500">Auto-renewal Period: {showBillingModal === "Enterprise" ? "Monthly" : "Yearly"}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setShowBillingModal(null)}
                    className="border border-slate-800 text-slate-400 px-4 py-2.5 rounded-xl text-xs font-bold font-mono flex-1"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmBilling}
                    className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-4 py-2.5 rounded-xl text-xs font-mono flex-1 uppercase tracking-wider"
                  >
                    Authorize Upgrade
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

// Decorative layout icons
function SecurityIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M20 13c0 5-3.5 7.5-7.66 9.7a1 1 0 0 1-.68 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 .76-.97l8-2a1 1 0 0 1 .48 0l8 2A1 1 0 0 1 20 6z" />
      <path d="M12 22V2" />
    </svg>
  );
}
