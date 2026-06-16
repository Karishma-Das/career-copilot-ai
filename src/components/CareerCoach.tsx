import React, { useState, useEffect, useRef } from "react";
import { Send, MessageSquare, Sparkles, User, ShieldAlert, Bot, HelpCircle, ArrowRight } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  createdAt: string;
}

interface CareerCoachProps {
  activeBlueprint: any;
  theme: "dark" | "light";
  userId: string;
}

export default function CareerCoach({ activeBlueprint, theme, userId }: CareerCoachProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputVal, setInputVal] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Default helpful conversation starters depending on target blueprint
  const DEFAULT_STARTERS = activeBlueprint 
    ? [
        `How do I bridge the gap in ${activeBlueprint.missingSkills[0] || "Advanced Systems"}?`,
        `Am I ready for a interview as a ${activeBlueprint.role}?`,
        `What certifications validate my skill in ${activeBlueprint.recommendedTechnologies[0]?.name || "Docker"}?`,
        `How should I structure my learning hours per week?`
      ]
    : [
        "What are the highest-paying tech roles today?",
        "How do I prepare for a technical interview?",
        "How should I organize my GitHub portfolio?",
        "FAANG vs high-growth startups: which is better?"
      ];

  // Load chat history from local state service or fallback key
  useEffect(() => {
    const roomId = `room_${userId}_${activeBlueprint?.role || "general"}`.replace(/\s+/g, "_");
    const saved = localStorage.getItem(`co_pilot_chat_${roomId}`);
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (Array.isArray(data.messages)) {
          setMessages(data.messages);
        }
      } catch (err) {}
    } else {
      // Setup initial welcoming counselor message
      const initialMessage: ChatMessage = {
        role: "assistant",
        text: `Hello there! I am your AI Career Co-pilot Mentor. I've analyzed your profile details targeting **${activeBlueprint?.role || "Tech roles"}** at **${activeBlueprint?.targetCompanyType || "SaaS products"}**.\n\nAsk me anything: how to master specific technical topics, mock whiteboard questions, resume enhancements, or salary negotiations!`,
        createdAt: new Date().toISOString()
      };
      setMessages([initialMessage]);
    }
  }, [userId, activeBlueprint]);

  // Sync scroll on message update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isSending) return;
    
    setErrorMessage("");
    const userMsg: ChatMessage = {
      role: "user",
      text: textToSend,
      createdAt: new Date().toISOString()
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInputVal("");
    setIsSending(true);

    try {
      const response = await fetch("/api/chat-mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: messages,
          blueprint: activeBlueprint
        })
      });

      if (!response.ok) {
        throw new Error("Our consulting network is busy. Please try asking again.");
      }

      const resData = await response.json();
      const botMsg: ChatMessage = {
        role: "assistant",
        text: resData.text,
        createdAt: new Date().toISOString()
      };

      const finalMessages = [...nextMessages, botMsg];
      setMessages(finalMessages);

      // Persist conversation
      const roomId = `room_${userId}_${activeBlueprint?.role || "general"}`.replace(/\s+/g, "_");
      localStorage.setItem(`co_pilot_chat_${roomId}`, JSON.stringify({
        id: roomId,
        userId,
        messages: finalMessages,
        updatedAt: new Date().toISOString()
      }));

    } catch (err: any) {
      setErrorMessage(err.message || "Something went wrong. Let me retry.");
    } finally {
      setIsSending(false);
    }
  };

  const handleClearChat = () => {
    if (window.confirm("Are you sure you want to clear your conversation with Career Mentor?")) {
      const roomId = `room_${userId}_${activeBlueprint?.role || "general"}`.replace(/\s+/g, "_");
      localStorage.removeItem(`co_pilot_chat_${roomId}`);
      const fallback: ChatMessage = {
        role: "assistant",
        text: `History cleared. I'm ready to start fresh! What career direction are we working on now?`,
        createdAt: new Date().toISOString()
      };
      setMessages([fallback]);
    }
  };

  return (
    <div id="career-coach" className="flex flex-col h-[650px] rounded-3xl border overflow-hidden bg-white dark:bg-slate-950/20 border-slate-200 dark:border-slate-800 shadow-xl">
      {/* Bot Chat Header */}
      <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/55">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500">
            <Bot className="w-5.5 h-5.5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Co-pilot AI Mentor</h3>
              <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-indigo-500/10 text-[9px] text-indigo-500 uppercase tracking-widest font-mono font-black">
                <Sparkles className="w-2.5 h-2.5" /> active
              </div>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">Technical Career Advisor & Recruiter</p>
          </div>
        </div>

        <button
          onClick={handleClearChat}
          className="text-[10.5px] px-2.5 py-1 text-slate-400 hover:text-red-500 font-bold hover:bg-red-500/10 rounded-lg transition-all"
        >
          Reset Session
        </button>
      </div>

      {/* Messages body */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg, index) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={index}
              className={`flex items-start gap-3.5 max-w-[85%] ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"}`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                isUser ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-900 text-indigo-400 border border-slate-200 dark:border-slate-850"
              }`}>
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className={`p-4 rounded-2xl text-xs md:text-[12.5px] leading-relaxed relative ${
                isUser 
                  ? "bg-indigo-600 text-white rounded-tr-none shadow-sm"
                  : "bg-slate-55 border border-slate-200 dark:border-slate-850 bg-slate-100/45 dark:bg-slate-900/40 rounded-tl-none text-slate-700 dark:text-slate-300 shadow-inner"
              }`}>
                <div className="markdown-body">
                  <ReactMarkdown>{msg.text}</ReactMarkdown>
                </div>
                <span className="block text-[8.5px] text-slate-400 dark:text-slate-500 tracking-wider font-mono mt-2 text-right">
                  {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          );
        })}

        {isSending && (
          <div className="flex items-start gap-3.5 max-w-[80%] mr-auto">
            <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-indigo-400 animate-pulse border border-slate-200 dark:border-slate-850">
              <Bot className="w-4 h-4 animate-bounce" />
            </div>
            <div className="p-4 bg-slate-105 border border-slate-100 dark:border-slate-850 rounded-2xl rounded-tl-none bg-slate-50/50 dark:bg-slate-900/20 text-slate-400 text-xs italic flex items-center gap-2">
              <span className="inline-flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0ms" }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "150ms" }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "300ms" }}></span>
              </span>
              Mentor is reviewing your blueprint context...
            </div>
          </div>
        )}

        {errorMessage && (
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex gap-2 text-xs text-amber-500 max-w-sm mr-auto">
            <ShieldAlert className="w-4.5 h-4.5 shrink-0" />
            <p className="font-semibold">{errorMessage}</p>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Preset helpers panel */}
      {messages.length < 5 && (
        <div className="px-6 py-3 border-t bg-slate-50/40 dark:bg-slate-900/10 border-slate-200 dark:border-slate-850 space-y-1.5">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider font-mono flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5" /> Recommended Quick Inquiries:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {DEFAULT_STARTERS.map((s, index) => (
              <button
                key={index}
                onClick={() => handleSend(s)}
                className="text-[11px] px-3 py-1 font-semibold rounded-lg border text-indigo-600 dark:text-indigo-400 hover:text-white hover:bg-indigo-600 border-indigo-100 dark:border-slate-800 hover:border-indigo-600 dark:hover:border-indigo-600 transition-all flex items-center gap-1 cursor-pointer bg-white dark:bg-slate-950/40"
              >
                {s} <ArrowRight className="w-3 h-3 text-indigo-400 dark:text-indigo-500" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input panel */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(inputVal);
        }}
        className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex gap-2.5 items-center"
      >
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Ask a technical or strategic question about your blueprint roadmap..."
          disabled={isSending}
          className="flex-1 px-4 py-2.5 rounded-xl border text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800"
        />
        <button
          type="submit"
          disabled={!inputVal.trim() || isSending}
          className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-slate-850 dark:disabled:text-slate-600 transition-all font-bold cursor-pointer shrink-0"
        >
          <Send className="w-4.5 h-4.5" />
        </button>
      </form>
    </div>
  );
}
