import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, MessageSquare, Trash2, ArrowRight, User, ShieldAlert, Cpu } from "lucide-react";
import { ChatMessage, Financials } from "../types";

interface AICFOAssistantProps {
  financials: Financials;
}

export default function AICFOAssistant({ financials }: AICFOAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Assalam-o-Alaikum! Welcome to your **TameerOS Losses Into Profits AI CFO**. I have full context of your building installment schedules, construction material budgets, broker commissions, and FBR withholding obligations.\n\nAsk me anything like:\n* *\"Where are my site construction costs leaking money?\"*\n* *\"How can I push project margins from 14.8% to 25%?\"*\n* *\"Should I hire an additional site supervisor based on our wages ceiling?\"*\n* *\"What site operational admin tasks can we automate using AI to cut payroll?\"*",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    "Why is my project profit margin 14.8%?",
    "Where is the highest construction material overspend?",
    "How to allocate Rs. 150,000 installment booking?",
    "How to reduce developer wage overhead using AI?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    if (!textToSend) {
      setInput("");
    }

    const newUserMessage: ChatMessage = {
      id: `usr_${Date.now()}`,
      role: "user",
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [...messages, newUserMessage].map(m => ({
            role: m.role,
            content: m.content
          })),
          financials,
        }),
      });

      const data = await response.json();
      
      const assistantMessage: ChatMessage = {
        id: `ast_${Date.now()}`,
        role: "assistant",
        content: data.text || "I was unable to retrieve a response from the AI CFO. Please ensure your configuration is correct and try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (e) {
      console.error(e);
      const errorMessage: ChatMessage = {
        id: `err_${Date.now()}`,
        role: "assistant",
        content: "⚠️ **System Communication Issue:** Failed to connect with backend. Your dev server might be loading or the API key is unavailable. Double-check your secrets in the AI Studio Settings panel.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    if (confirm("Reset chat history?")) {
      setMessages([
        {
          id: "welcome-reset",
          role: "assistant",
          content: "Chat history cleared. How can your business achieve Profit First today?",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  };

  return (
    <div id="ai-cfo-panel" className="bg-slate-900 text-slate-100 rounded-xl border border-slate-800 shadow-xl overflow-hidden flex flex-col h-[520px]">
      {/* Header */}
      <div className="bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center shadow-md shadow-emerald-500/20">
            <Cpu className="w-4 h-4 text-slate-950" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm tracking-tight text-white">AI CFO Assistant</span>
              <span className="px-1.5 py-0.5 rounded text-[9px] bg-emerald-950 text-emerald-400 font-semibold uppercase tracking-wider">
                Live Advisor
              </span>
            </div>
            <p className="text-[10px] text-slate-400">Powered by Gemini 3.5 Flash • Real-time Financial Analysis</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={clearChat}
            title="Clear Chat Histroy"
            className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-slate-800/80 rounded transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-800">
        {messages.map((m) => (
          <div key={m.id} className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            {m.role !== "user" && (
              <div className="w-7 h-7 rounded-md bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 self-start mt-0.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              </div>
            )}
            <div className="flex flex-col max-w-[85%]">
              <div
                className={`p-3.5 rounded-xl text-xs leading-relaxed ${
                  m.role === "user"
                    ? "bg-emerald-600 text-white rounded-br-none shadow-md shadow-emerald-600/10"
                    : "bg-slate-800/60 border border-slate-800 text-slate-200 rounded-bl-none prose prose-invert prose-headings:text-white prose-p:my-1 prose-ul:my-1 prose-li:my-0.5"
                }`}
              >
                {/* Parse basic bolding and bullet list syntax from markdown manually for rich layout */}
                <div className="whitespace-pre-line">
                  {m.content.split("\n").map((line, i) => {
                    // Check for key/value bullet
                    if (line.startsWith("* **") || line.startsWith("- **")) {
                      const sections = line.split("**");
                      return (
                        <div key={i} className="flex gap-1.5 items-start my-1 text-slate-300">
                          <span className="mt-1 text-emerald-400 select-none">•</span>
                          <div>
                            {sections.map((part, idx) => (
                              <span key={idx} className={idx % 2 === 1 ? "font-bold text-white text-[12px]" : ""}>
                                {part.replace(/^[*-\s]+/, "")}
                              </span>
                            ))}
                          </div>
                        </div>
                      );
                    }
                    if (line.startsWith("* ") || line.startsWith("- ")) {
                      return (
                        <div key={i} className="flex gap-1.5 items-start my-1 text-slate-300">
                          <span className="mt-1 text-emerald-400 select-none">•</span>
                          <span>{line.substring(2)}</span>
                        </div>
                      );
                    }
                    if (line.includes("**")) {
                      const sections = line.split("**");
                      return (
                        <p key={i} className="my-1">
                          {sections.map((part, idx) => (
                            <span key={idx} className={idx % 2 === 1 ? "font-bold text-white text-[12px]" : ""}>
                              {part}
                            </span>
                          ))}
                        </p>
                      );
                    }
                    return line ? <p key={i} className="my-1">{line}</p> : <div key={i} className="h-2"></div>;
                  })}
                </div>
              </div>
              <span className={`text-[9px] text-slate-500 mt-1 ${m.role === "user" ? "self-end" : "self-start"}`}>
                {m.timestamp}
              </span>
            </div>
            {m.role === "user" && (
              <div className="w-7 h-7 rounded-md bg-slate-700 flex items-center justify-center shrink-0 self-start mt-0.5 border border-slate-600">
                <User className="w-3.5 h-3.5 text-slate-300" />
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="flex gap-3 justify-start">
            <div className="w-7 h-7 rounded-md bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 self-start mt-0.5 animate-pulse">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-spin" />
            </div>
            <div className="bg-slate-800/60 p-3.5 rounded-xl rounded-bl-none text-xs text-slate-300 max-w-[85%] border border-slate-800 flex items-center gap-2">
              <span className="h-2 w-2 bg-emerald-500 rounded-full animate-bounce"></span>
              <span className="h-2 w-2 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="h-2 w-2 bg-emerald-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              <span className="ml-1 text-slate-400 italic">Formulating Profit-First strategies...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions */}
      <div className="px-4 py-2 bg-slate-950 border-t border-slate-800/80 overflow-x-auto whitespace-nowrap scrollbar-none flex gap-2">
        {suggestedQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            disabled={loading}
            className="inline-flex items-center text-[11px] bg-slate-900 hover:bg-slate-800 hover:text-white text-slate-300 px-2.5 py-1 rounded-full border border-slate-800 transition-all select-none cursor-pointer"
          >
            {q}
            <ArrowRight className="w-2.5 h-2.5 ml-1 text-slate-500 group-hover:text-emerald-400" />
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 bg-slate-950 border-t border-slate-800 flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask AI CFO: 'Why did my profit drop?' or 'Should I freeze marketing budget?'"
          disabled={loading}
          className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="p-2 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 disabled:hover:bg-emerald-500 text-slate-950 rounded-lg transition-colors font-medium flex items-center justify-center shrink-0"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
