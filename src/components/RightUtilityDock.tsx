import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, PhoneCall, Bot, HelpCircle, X } from "lucide-react";
import ChatWidget from "./ChatWidget";

export default function RightUtilityDock() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Fallback numbers for premium contact
  const whatsappUrl = "https://wa.me/919999999999?text=Hello%20Brandfra!%20I%20would%20like%20to%20discuss%20our%20visibility%20campaign%20audit.";
  const phoneTel = "tel:+919999999999";

  return (
    <>
      <div className="fixed right-4 bottom-6 md:right-8 md:bottom-8 z-50 flex flex-col gap-3">
        {/* WhatsApp Chat Launcher */}
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1, translateY: -2 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg shadow-green-500/10 border border-emerald-400/20"
          title="WhatsApp Executive Line"
          id="toolbar-whatsapp"
        >
          {/* Custom clean SVG WhatsApp node instead of large libraries */}
          <svg className="w-5.5 h-5.5 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.458L0 24zm6.59-4.846c1.6.95 3.1 1.4 4.8 1.4 5.3 0 9.7-4.4 9.7-9.7 0-2.6-1-5-2.8-6.8-1.8-1.8-4.2-2.8-6.9-2.8-5.3 0-9.7 4.4-9.7 9.7-.001 2 .5 3.7 1.4 5.3l-.5 1.9 2-1.2zm11.9-5.1c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1-.7-.3-1.6-.7-2.3-1.4-.6-.5-1-1.1-1.1-1.3-.1-.2 0-.3.1-.4.1-.1.2-.2.3-.3.1-.1.1-.2.2-.3.1-.1 0-.3-.1-.4-.1-.2-.5-1.2-.7-1.6-.2-.4-.3-.3-.5-.3h-.4c-.1 0-.3.1-.5.3-.2.2-.7.7-.7 1.7 0 1 .7 2 1 2.3.1.2 1.5 2.5 3.8 3.4.6.2 1 .3 1.4.4.6.2 1.1.2 1.5.1.5-.1 1.4-.6 1.6-1.1.2-.5.2-.9.1-1zm-9.9-4l-.1-.1h.1z"/>
          </svg>
        </motion.a>

        {/* Direct Phone Call Dialer */}
        <motion.a
          href={phoneTel}
          whileHover={{ scale: 1.1, translateY: -2 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full bg-[#13131A] text-white flex items-center justify-center border border-white/10 shadow-lg shadow-zinc-950/20"
          title="Direct Dial Executive Authority"
          id="toolbar-dialer"
        >
          <PhoneCall className="w-5 h-5 text-zinc-300" />
        </motion.a>

        {/* FAQ AI Agent Chat toggle balloon */}
        <motion.button
          onClick={() => setIsChatOpen(!isChatOpen)}
          whileHover={{ scale: 1.1, translateY: -2 }}
          whileTap={{ scale: 0.95 }}
          className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg cursor-pointer ${
            isChatOpen 
              ? "bg-indigo-600 text-white shadow-indigo-500/20" 
              : "bg-[#111119] text-zinc-300 border border-indigo-500/10 shadow-indigo-500/5 hover:border-indigo-500/30"
          }`}
          title="Open Conversational FAQ Assistant"
          id="toolbar-ai-agent"
        >
          {isChatOpen ? <X className="w-5.3 h-5.3" /> : <Bot className="w-5.3 h-5.3 text-indigo-400" />}
        </motion.button>
      </div>

      {/* Floating Chat Drawers screen overlay */}
      <AnimatePresence>
        {isChatOpen && (
          <ChatWidget onClose={() => setIsChatOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
