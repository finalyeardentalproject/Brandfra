import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Send, X, Bot, CheckCircle, Sparkles, PhoneCall, ArrowUpRight } from "lucide-react";

interface Message {
  role: "user" | "model";
  text: string;
}

interface ChatWidgetProps {
  onClose: () => void;
}

export default function ChatWidget({ onClose }: ChatWidgetProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      text: "Hello! I am the Brandfra AI Assistant. Ask me anything about our Personal Branding, corporate PR networks, performance campaigns, or vertical industrial solutions. How can I assist you today?"
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestionPills = [
    "What makes Brandfra different?",
    "Tell me about PR & Media channels",
    "Healthcare or Real Estate solutions?",
    "How does pricing work?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (msgText: string) => {
    if (!msgText.trim()) return;

    // Append user message
    const updatedMessages = [...messages, { role: "user" as const, text: msgText }];
    setMessages(updatedMessages);
    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          history: updatedMessages.slice(0, -1), // Send previous context
          message: msgText
        })
      });

      if (!response.ok) {
        throw new Error("Endpoint response failure");
      }

      const data = await response.json();
      setMessages([...updatedMessages, { role: "model" as const, text: data.response }]);
    } catch (err) {
      console.error(err);
      setMessages([
        ...updatedMessages,
        {
          role: "model" as const,
          text: "I apologize, but I am experiencing temporary connectivity with the server-side compiler. Please try again in a moment or book your direct consult audit above!"
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 100, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 100, scale: 0.95 }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      className="fixed bottom-24 right-4 md:right-8 w-[380px] h-[520px] bg-[#0E0E12] border border-indigo-500/25 max-w-full rounded-2xl overflow-hidden shadow-2xl flex flex-col z-50 shadow-indigo-500/10"
    >
      {/* Drawer Header */}
      <div className="p-4 bg-gradient-to-r from-indigo-950/40 to-[#0A0A0F] border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-indigo-600/15 border border-indigo-500/30 flex items-center justify-center">
            <Bot className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-white font-sans font-bold text-xs leading-none">
              Brandfra AI Agent
            </h3>
            <span className="text-[8px] font-mono font-bold text-emerald-400 mt-1 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              ONLINE . GENERAL INGEST
            </span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="text-zinc-500 hover:text-white transition-colors p-1 rounded-lg bg-zinc-900 border border-white/5"
          aria-label="Close chat widget"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages screen */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[340px]">
        {messages.map((msg, index) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={index}
              className={`flex ${isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                  isUser
                    ? "bg-indigo-600 font-semibold text-white rounded-br-none"
                    : "bg-zinc-950 border border-white/5 text-zinc-300 rounded-bl-none"
                }`}
              >
                {msg.text}
              </div>
            </div>
          );
        })}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-zinc-950 border border-white/5 text-zinc-300 rounded-2xl rounded-bl-none px-4 py-3 text-xs flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-bounce delay-100" />
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce delay-200" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Sugesstions row */}
      {messages.length === 1 && (
        <div className="px-4 pb-2 pt-1.5 border-t border-white/[0.02]">
          <span className="text-[8px] font-mono text-zinc-500 uppercase font-bold block mb-1">
            Topic Suggestions
          </span>
          <div className="flex flex-wrap gap-1.5">
            {suggestionPills.map((pill, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(pill)}
                className="text-[9px] font-mono text-zinc-400 bg-zinc-950 hover:bg-indigo-900/10 border border-white/5 rounded-full px-2.5 py-1 transition-colors cursor-pointer text-left"
                id={`pill-btn-${i}`}
              >
                {pill}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Inputs drawer */}
      <div className="p-4 border-t border-white/5 bg-zinc-950/80">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputMessage);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Type your visibility enquiry..."
            className="flex-1 bg-[#08080C] border border-white/5 focus:border-indigo-500/40 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 outline-none transition-colors"
            id="chat-input"
          />
          <button
            type="submit"
            className="w-10 h-10 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center transition-all z-10 shrink-0 shadow-md shadow-indigo-500/10 cursor-pointer"
            id="chat-send-btn"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </motion.div>
  );
}
