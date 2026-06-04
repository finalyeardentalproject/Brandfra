import { motion } from "framer-motion";
import { Sparkles, Calendar, ArrowRight } from "lucide-react";

interface PulseBeamsProps {
  onBtnClick: () => void;
}

export default function PulseBeams({ onBtnClick }: PulseBeamsProps) {
  return (
    <section className="py-24 px-4 bg-[#0A0A0A] relative overflow-hidden text-center border-t border-white/[0.05]">
      {/* Decorative vertical columns simulating light beam guides */}
      <div className="absolute inset-0 flex justify-between max-w-7xl mx-auto px-10 pointer-events-none opacity-20">
        <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-indigo-500/20 to-transparent relative">
          <motion.div 
            animate={{ y: ["0%", "100%"] }} 
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            className="absolute top-0 left-0 w-[1px] h-20 bg-indigo-500"
          />
        </div>
        <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-indigo-500/10 to-transparent relative hidden md:block">
          <motion.div 
            animate={{ y: ["0%", "100%"] }} 
            transition={{ repeat: Infinity, duration: 4, ease: "linear", delay: 1 }}
            className="absolute top-0 left-0 w-[1px] h-20 bg-violet-400"
          />
        </div>
        <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-indigo-200/10 to-transparent relative hidden lg:block" />
        <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-indigo-500/20 to-transparent relative">
          <motion.div 
            animate={{ y: ["100%", "0%"] }} 
            transition={{ repeat: Infinity, duration: 3.5, ease: "linear" }}
            className="absolute top-0 left-0 w-[1px] h-20 bg-indigo-400"
          />
        </div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 space-y-8">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 shadow-lg"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-spin" />
          <span className="text-indigo-200 font-mono text-[10px] font-bold uppercase tracking-widest leading-none">
            Elite Access Request
          </span>
        </motion.div>

        <h2 className="text-4xl md:text-7xl font-sans font-extrabold tracking-tighter text-white max-w-3xl mx-auto leading-[0.9] select-none">
          Ready To Become<br />
          <span className="gradient-text drop-shadow-[0_0_30px_rgba(99,102,241,0.25)]">
            Impossible To Ignore?
          </span>
        </h2>

        <p className="text-zinc-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed font-sans">
          We engineer personal authority, press ecosystems, B2B pipelines, and performance campaigns that turn digital authority into scalable, enterprise receipts.
        </p>

        {/* Pulsing CTA Action Button */}
        <div className="pt-4">
          <button
            onClick={onBtnClick}
            className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-sans text-xs md:text-sm font-bold uppercase tracking-widest rounded-full transition-all accent-glow cursor-pointer inline-flex items-center gap-2 animate-pulse"
            id="pulse-cta-btn"
          >
            <span>Let's Build Your Brand</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

        {/* Dynamic Tagline List */}
        <div className="pt-8 flex flex-wrap justify-center items-center gap-2 md:gap-4 text-xs font-mono text-zinc-500 tracking-wider">
          <span>Personal Branding</span>
          <span className="text-indigo-400">•</span>
          <span>Corporate PR</span>
          <span className="text-indigo-400">•</span>
          <span>SEO Platforms</span>
          <span className="text-indigo-400">•</span>
          <span>Content Creation</span>
          <span className="text-indigo-400">•</span>
          <span>Performance Paid Ads</span>
        </div>
      </div>
    </section>
  );
}
