"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Sparkles, Bot, User, CheckCircle2, PhoneCall } from "lucide-react";

interface Message {
  role: "assistant" | "user";
  text: string;
  leadCaptured?: boolean;
}

export function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Namaste & Welcome to Little Ray Interio! ✨ I am your virtual design guide. I can help with our 45-day guaranteed delivery, state-aware cost brackets (starting ₹1,100/sqft), or book your free 3D consultation right here. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();
    const newMessages: Message[] = [...messages, { role: "user", text: userText }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText, history: newMessages }),
      });

      const data = await res.json();
      if (data.ok && data.reply) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", text: data.reply, leadCaptured: data.leadCaptured },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", text: "I apologize, I am experiencing a brief connection glitch. Please feel free to try our interactive Price Calculator or click 'Book Consultation' at the top right!" },
        ]);
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "I apologize, I am experiencing network hiccups. Please try reaching our design desk directly at +91 40 4850 9900." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickQuestion = (question: string) => {
    setInput(question);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen ? (
        <div className="w-[90vw] sm:w-[380px] h-[520px] rounded-3xl bg-[#FDFBF7] shadow-2xl border border-amber-900/15 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-amber-950 p-4 text-amber-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-serif font-bold flex items-center gap-1.5 text-white">
                  Little Ray AI Assistant
                  <Sparkles className="h-3.5 w-3.5 text-amber-400 fill-amber-400 animate-pulse" />
                </h4>
                <p className="text-[11px] text-amber-200/80 flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 inline-block animate-ping" />
                  Online • 45-Day Turnaround Specialist
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full p-1.5 text-stone-300 hover:bg-white/10 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-stone-50/50">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-2.5 ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.role === "assistant" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-800 text-white shadow-sm mt-1">
                    <Bot className="h-4 w-4" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-amber-800 text-white rounded-br-none shadow-sm"
                      : "bg-white text-stone-800 rounded-bl-none border border-stone-200/80 shadow-sm"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{m.text}</p>
                  {m.leadCaptured && (
                    <div className="mt-2 pt-2 border-t border-emerald-100 flex items-center gap-1.5 text-emerald-700 font-semibold text-xs">
                      <CheckCircle2 className="h-4 w-4" />
                      Lead Assigned to City Designer!
                    </div>
                  )}
                </div>
                {m.role === "user" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-800 text-stone-200 shadow-sm mt-1">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex gap-2.5 items-center">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-800 text-white shadow-sm">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="rounded-2xl rounded-bl-none bg-white px-4 py-3 border border-stone-200 shadow-sm flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-amber-700 animate-bounce" />
                  <span className="h-2 w-2 rounded-full bg-amber-700 animate-bounce [animation-delay:0.2s]" />
                  <span className="h-2 w-2 rounded-full bg-amber-700 animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-2 bg-stone-100/80 border-t border-stone-200/80 flex gap-1.5 overflow-x-auto no-scrollbar">
            <button
              onClick={() => handleQuickQuestion("What are your cost brackets per sqft?")}
              className="whitespace-nowrap rounded-full bg-white border border-stone-300 px-3 py-1 text-[11px] font-medium text-stone-700 hover:border-amber-600 hover:text-amber-800 transition-colors shadow-2xs"
            >
              💰 Price Tiers
            </button>
            <button
              onClick={() => handleQuickQuestion("Tell me about your 45-day delivery guarantee")}
              className="whitespace-nowrap rounded-full bg-white border border-stone-300 px-3 py-1 text-[11px] font-medium text-stone-700 hover:border-amber-600 hover:text-amber-800 transition-colors shadow-2xs"
            >
              ⚡ 45-Day Timeline
            </button>
            <button
              onClick={() => handleQuickQuestion("Where are your experience centers located across states?")}
              className="whitespace-nowrap rounded-full bg-white border border-stone-300 px-3 py-1 text-[11px] font-medium text-stone-700 hover:border-amber-600 hover:text-amber-800 transition-colors shadow-2xs"
            >
              📍 State Roadmap
            </button>
            <button
              onClick={() => handleQuickQuestion("I want to book a free 3D design consultation")}
              className="whitespace-nowrap rounded-full bg-white border border-stone-300 px-3 py-1 text-[11px] font-medium text-stone-700 hover:border-amber-600 hover:text-amber-800 transition-colors shadow-2xs"
            >
              📅 Book Consultation
            </button>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t border-stone-200 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything or share your phone to book..."
              className="flex-1 rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-xs text-stone-800 focus:border-amber-700 focus:outline-none focus:bg-white transition-all"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-800 text-white shadow-md hover:bg-amber-900 disabled:opacity-40 transition-all"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-3 rounded-full bg-gradient-to-r from-stone-900 via-amber-950 to-stone-900 p-4 text-amber-100 shadow-[0_12px_36px_rgba(120,53,15,0.4)] hover:shadow-[0_16px_40px_rgba(120,53,15,0.6)] hover:scale-105 transition-all duration-300 border border-amber-500/30"
        >
          <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-amber-500 border-2 border-stone-900"></span>
          </span>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500/20 text-amber-300">
            <Bot className="h-5 w-5" />
          </div>
          <div className="text-left pr-2 hidden sm:block">
            <div className="text-xs font-serif font-bold text-white flex items-center gap-1">
              Little Ray AI Assistant
              <Sparkles className="h-3 w-3 text-amber-400 fill-amber-400" />
            </div>
            <div className="text-[10px] text-amber-200/90 font-sans">Ask about 45-day modular interiors</div>
          </div>
        </button>
      )}
    </div>
  );
}
