"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, Loader2 } from "lucide-react";
import { useCrisis } from "@/context/CrisisContext";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "ai";
  content: string;
}

const ChatWidget = () => {
  const { isCrisisActive } = useCrisis();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", content: "CrisisSync AI here. I am available 24/7 to assist you during this emergency. How can I help you stay safe?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          history: messages.map(m => ({
            role: m.role === "user" ? "user" : "model",
            content: m.content
          }))
        }),
      });

      const data = await response.json();
      if (data.content) {
        setMessages(prev => [...prev, { role: "ai", content: data.content }]);
      } else {
        setMessages(prev => [...prev, { role: "ai", content: data.error || "Connection to CrisisSync AI was interrupted. Please follow staff instructions." }]);
      }
    } catch {
      setMessages(prev => [...prev, { role: "ai", content: "CrisisSync AI connection error. Please prioritize your immediate safety." }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isCrisisActive) return null;

  return (
    <div className="fixed bottom-20 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="glass-dark w-[380px] h-[500px] rounded-3xl overflow-hidden flex flex-col border border-white/20 shadow-2xl mb-4"
          >
            {/* Header */}
            <div className="p-4 bg-navy-light/50 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-teal/20 rounded-xl">
                  <Bot className="w-5 h-5 text-teal" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">CrisisSync AI</h4>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Active Support</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/5 rounded-full transition-colors text-white/40 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide"
            >
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: msg.role === "user" ? 10 : -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={cn(
                    "flex flex-col max-w-[85%]",
                    msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
                  )}
                >
                  <div className={cn(
                    "p-3 rounded-2xl text-sm leading-relaxed",
                    msg.role === "user" 
                      ? "bg-teal text-navy font-medium rounded-tr-none" 
                      : "bg-white/5 text-white/90 border border-white/10 rounded-tl-none"
                  )}>
                    {msg.content}
                  </div>
                  <span className="text-[8px] text-white/20 mt-1 uppercase font-bold tracking-widest">
                    {msg.role === "user" ? "You" : "Crisis AI"}
                  </span>
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex gap-2 items-center text-white/20">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">AI Thinking...</span>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 bg-black/20 border-t border-white/10">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask for safety instructions..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-teal/50 transition-all"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="absolute right-2 p-2 bg-teal text-navy rounded-lg hover:bg-teal-glow transition-all disabled:opacity-50 disabled:grayscale"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500",
          isOpen ? "bg-white text-navy rotate-90" : "bg-teal text-navy shadow-[0_0_30px_rgba(0,180,216,0.5)]"
        )}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </motion.button>
    </div>
  );
};

export default ChatWidget;
