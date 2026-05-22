/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, ArrowLeftRight, Sparkles, User, ShieldAlert } from 'lucide-react';
import { ChatMessage } from '../types';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `Vanakkam! Welcome to the **India 360 Jobs AI Career Advisor**! 🇮🇳

I can assist you with:
- **Tamil Nadu Government Careers** (TNPSC, VAO, TANGEDCO syllabus & schedules)
- **Central Government Positions** (UPSC CSE, SSC CGL/CHSL, Railways)
- **Banking Tests** (SBI PO, IBPS, RBI exams)
- **Private Tech Jobs** and free **Resume Builder** tips!

How can I help you shape your professional path today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message on insert
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userText = inputValue;
    setInputValue('');

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      // API call to Express endpoint `/api/chat`
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: messages.slice(-6) // Send recent 6 messages to keep context
        })
      });

      if (!res.ok) {
        throw new Error("Failed to contact career server");
      }

      const data = await res.json();
      
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: data.reply || "Pardon, I encountered a brief routing anomaly. Double check your API settings.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      const errMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: `*(System Offline fallback)* It looks like the server is operating in sandbox mode.

To prepare for **TNPSC Group 4** or **SSC CGL**:
- Focus on daily mathematics, arithmetic, and quantitative series.
- Spend 2 hours daily on static Indian Polity & History tables.
- Use our **Resume Builder** to construct a competitive CV free of charge!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // Quick prompt suggestions handler
  const handleQuickPrompt = (prompt: string) => {
    setInputValue(prompt);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      
      {/* 1. FLOATING CHAT BUTTON WITH CUSTOM TRICOLOR ROTATING RING EFFECT */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-14 h-14 rounded-full bg-[#102a71] text-white flex items-center justify-center shadow-2xl outline-none group cursor-pointer transition-transform hover:scale-110 active:scale-95"
      >
        {/* Animated Tricolor Ring */}
        <span className="absolute inset-x-[-4px] inset-y-[-4px] rounded-full border-2 border-orange-500 border-t-transparent border-b-transparent animate-spin group-hover:duration-200" style={{ animationDuration: '4s' }} />
        <span className="absolute inset-x-[-8px] inset-y-[-8px] rounded-full border border-emerald-500 border-l-transparent border-r-transparent animate-spin" style={{ animationDuration: '8s', animationDirection: 'reverse' }} />
        
        {isOpen ? <X className="w-6 h-6 text-white" /> : <MessageSquare className="w-6 h-6 text-white animate-pulse" />}
      </button>

      {/* 2. CHAT DRAWER PANEL */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="absolute bottom-20 right-0 w-92 max-w-[calc(100vw-32px)] h-120 bg-white rounded-2xl shadow-3xl border border-slate-200 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-[#102a71] text-white p-4 flex items-center justify-between relative">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-orange-400" />
                <div>
                  <h4 className="font-sans font-black text-xs">India 360 Jobs AI Assistant</h4>
                  <span className="text-[9px] text-emerald-400 font-mono flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Career Mentor Live
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-300 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Message Pane */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
              {messages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'assistant' && (
                    <div className="w-7 h-7 rounded-full bg-[#102a71] flex items-center justify-center text-orange-400 text-[10px] font-black flex-shrink-0 border border-orange-500/20 shadow-xs">
                      360
                    </div>
                  )}

                  <div className="space-y-0.5 max-w-[75%]">
                    <div
                      className={`p-3 rounded-2xl text-xs leading-relaxed shadow-xs text-justify ${
                        msg.sender === 'user'
                          ? 'bg-[#102a71] text-white rounded-tr-none'
                          : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
                      }`}
                    >
                      {/* Simple Markdown Bold handler */}
                      <p className="whitespace-pre-line">
                        {msg.text.split('**').map((chunk, i) => (
                          i % 2 === 1 ? <strong key={i} className="text-orange-500 font-black">{chunk}</strong> : chunk
                        ))}
                      </p>
                    </div>
                    <span className="block text-[8px] text-slate-400 font-mono px-1">
                      {msg.timestamp}
                    </span>
                  </div>

                  {msg.sender === 'user' && (
                    <div className="w-7 h-7 rounded-full bg-emerald-600 flex items-center justify-center text-white text-xs font-black flex-shrink-0 shadow-xs">
                      <User className="w-4 h-4 text-emerald-100" />
                    </div>
                  )}
                </div>
              ))}
              
              {isLoading && (
                <div className="flex gap-2.0 justify-start items-center ml-9">
                  <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick suggested prompt tags */}
            {messages.length === 1 && (
              <div className="bg-slate-50 px-4 pb-2 flex flex-wrap gap-1.5">
                {[
                  "Syllabus for TNPSC Group 4",
                  "How to prepare SSC CGL?",
                  "SBI PO Exam Criteria",
                  "Resume writing guidelines"
                ].map(p => (
                  <button
                    key={p}
                    onClick={() => handleQuickPrompt(p)}
                    className="bg-white hover:bg-[#102a71] hover:text-white border border-slate-200 text-slate-600 font-bold text-[9px] px-2 py-1 rounded-full transition-colors outline-none"
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}

            {/* Input Footer Form */}
            <form onSubmit={handleSendMessage} className="p-3 border-t bg-white flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                placeholder="Ask exams syllabus, dates, or tips..."
                className="flex-1 text-xs font-medium border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:border-[#102a71]"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isLoading}
                className="p-2.5 bg-[#102a71] hover:bg-blue-900 text-white rounded-xl shadow-xs transition-colors disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
