import { motion, AnimatePresence } from "motion/react";
import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Bot, User, ExternalLink, Phone } from "lucide-react";
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini
const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

interface Message {
  role: "user" | "model";
  text: string;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showAiChat, setShowAiChat] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "model", text: "Xin chào! Tôi là trợ lý AI của Keycee Media. Tôi có thể giúp gì cho bạn?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await genAI.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...messages, { role: "user", text: userMessage }].map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        config: {
          systemInstruction: "Bạn là trợ lý AI thông minh của Keycee Media - Agency Performance Marketing hàng đầu. Hãy trả lời chuyên nghiệp, thân thiện và tập trung vào các dịch vụ marketing như Facebook Ads, TikTok Ads, Google Ads, E-commerce. Luôn khuyến khích khách hàng để lại thông tin hoặc đặt lịch tư vấn."
        }
      });

      const aiResponse = response.text || "Xin lỗi, tôi gặp chút sự cố. Bạn có thể thử lại sau không?";
      setMessages(prev => [...prev, { role: "model", text: aiResponse }]);
    } catch (error) {
      console.error("AI Chat Error:", error);
      setMessages(prev => [...prev, { role: "model", text: "Xin lỗi, hệ thống đang bận. Vui lòng liên hệ trực tiếp qua Zalo hoặc Fanpage." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleWidget = () => {
    if (isOpen) {
      setIsOpen(false);
      setShowMenu(false);
      setShowAiChat(false);
    } else {
      setIsOpen(true);
      setShowMenu(true);
    }
  };

  const openAiChat = () => {
    setShowMenu(false);
    setShowAiChat(true);
  };

  const backToMenu = () => {
    setShowAiChat(false);
    setShowMenu(true);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="mb-4"
          >
            {showMenu && (
              <div className="flex flex-col gap-3 items-end">
                {/* Call Now */}
                <motion.a
                  href="tel:0704740474"
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 }}
                  className="flex items-center gap-3 px-4 py-3 bg-cyan-accent text-black rounded-2xl shadow-xl hover:scale-105 transition-transform group glow-cyan"
                >
                  <span className="text-sm font-bold">Gọi Ngay: 070474.0474</span>
                  <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                    <Phone size={20} className="text-cyan-accent" />
                  </div>
                </motion.a>

                {/* Zalo */}
                <motion.a
                  href="https://zalo.me/0704740474"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="flex items-center gap-3 px-4 py-3 bg-[#0068FF] text-white rounded-2xl shadow-xl hover:scale-105 transition-transform group"
                >
                  <span className="text-sm font-bold">Chat Zalo</span>
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                    <MessageSquare size={20} className="text-[#0068FF]" />
                  </div>
                </motion.a>

                {/* Fanpage */}
                <motion.a
                  href="https://facebook.com/keyceemedia" // Replace with real Fanpage link
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-3 px-4 py-3 bg-[#1877F2] text-white rounded-2xl shadow-xl hover:scale-105 transition-transform group"
                >
                  <span className="text-sm font-bold">Fanpage Facebook</span>
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                    <ExternalLink size={20} className="text-[#1877F2]" />
                  </div>
                </motion.a>

                {/* AI Chat */}
                <motion.button
                  onClick={openAiChat}
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center gap-3 px-4 py-3 bg-linear-to-r from-cyan-accent to-purple-accent text-black rounded-2xl shadow-xl hover:scale-105 transition-transform group"
                >
                  <span className="text-sm font-bold">Chat với AI Expert</span>
                  <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                    <Bot size={20} className="text-cyan-accent" />
                  </div>
                </motion.button>
              </div>
            )}

            {showAiChat && (
              <div className="w-[350px] md:w-[400px] h-[500px] glass-card bg-background/95 backdrop-blur-2xl border-cyan-accent/20 flex flex-col overflow-hidden shadow-2xl glow-cyan">
                {/* Header */}
                <div className="p-4 border-b border-white/10 bg-card/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-cyan-accent/20 flex items-center justify-center">
                      <Bot size={24} className="text-cyan-accent" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold">Keycee AI Assistant</h4>
                      <p className="text-[10px] text-cyan-accent flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-cyan-accent rounded-full animate-pulse" /> Online
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={backToMenu}
                    className="p-2 hover:bg-white/5 rounded-full transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Messages */}
                <div className="flex-grow overflow-y-auto p-4 space-y-4 no-scrollbar">
                  {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                        m.role === "user" 
                          ? "bg-cyan-accent text-black rounded-tr-none" 
                          : "bg-card border border-white/10 text-white rounded-tl-none"
                      }`}>
                        {m.text}
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-card border border-white/10 p-3 rounded-2xl rounded-tl-none">
                        <div className="flex gap-1">
                          <span className="w-1.5 h-1.5 bg-cyan-accent rounded-full animate-bounce" />
                          <span className="w-1.5 h-1.5 bg-cyan-accent rounded-full animate-bounce [animation-delay:0.2s]" />
                          <span className="w-1.5 h-1.5 bg-cyan-accent rounded-full animate-bounce [animation-delay:0.4s]" />
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <form onSubmit={handleSendMessage} className="p-4 border-t border-white/10 bg-card/30">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Nhập tin nhắn..."
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      className="w-full bg-background border border-white/10 rounded-xl pl-4 pr-12 py-3 focus:border-cyan-accent focus:outline-hidden transition-all text-sm"
                    />
                    <button 
                      type="submit"
                      disabled={!input.trim() || isLoading}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-cyan-accent hover:bg-cyan-accent/10 rounded-lg transition-colors disabled:opacity-50"
                    >
                      <Send size={18} />
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main FAB */}
      <motion.button
        onClick={toggleWidget}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 ${
          isOpen ? "bg-card border border-white/10 text-white" : "bg-cyan-accent text-black glow-cyan"
        }`}
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
      </motion.button>
    </div>
  );
}
