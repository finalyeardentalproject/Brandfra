import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Play, Eye } from "lucide-react";

interface HeroProps {
  onCtaClick: () => void;
  onSecondaryCtaClick: () => void;
}

export default function Hero({ onCtaClick, onSecondaryCtaClick }: HeroProps) {
  return (
    <section id="home" className="pt-32 pb-20 px-4 min-h-screen flex items-center bg-[#0A0A0A] relative overflow-hidden">
      {/* Absolute canvas node simulation background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-indigo-600/10 rounded-full filter blur-[120px] animate-pulse pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-indigo-900/5 rounded-full filter blur-[150px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10 items-center">
        {/* Left Copy Panel */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-white/[0.03] border border-white/5 rounded-full"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-spin" />
            <span className="font-serif italic text-indigo-400 text-xs tracking-wide">
              Think It. Brand It. Live It.
            </span>
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-8xl font-sans font-black tracking-tighter text-white leading-[0.85] select-none"
            >
              MAKE YOU<br />
              <span className="gradient-text drop-shadow-[0_0_30px_rgba(99,102,241,0.25)]">
                VISIBLE.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-md md:text-xl font-sans font-semibold text-zinc-300 leading-snug tracking-tight max-w-xl"
            >
              The Complete Visibility & Growth Partner for ambitious individuals and enterprise brands ready to dominate their market.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-zinc-500 text-xs md:text-sm font-sans max-w-[480px] leading-relaxed font-semibold"
            >
              We help founders, executives, professionals, and enterprises engineer high-status digital authority, media PR ecosystems, and client acquisition pipelines.
            </motion.p>
          </div>

          {/* Call to Actions buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="pt-4 flex flex-wrap gap-4 items-center"
          >
            <button
              onClick={onCtaClick}
              className="px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-sans text-xs font-bold uppercase tracking-widest transition-all accent-glow flex items-center gap-2 cursor-pointer"
              id="hero-cta-primary"
            >
              <span>Book Brand Audit</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onSecondaryCtaClick}
              className="px-8 py-4 rounded-full bg-transparent border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-sans text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2 cursor-pointer"
              id="hero-cta-secondary"
            >
              <Eye className="w-4 h-4 text-zinc-400" />
              <span>Explore Services</span>
            </button>
          </motion.div>
        </div>

        {/* Right Active Vector Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          {/* Main Simulated Dashboard Panel from Design HTML */}
          <div className="glass w-full max-w-sm p-6 rounded-3xl relative accent-glow overflow-hidden text-left flex flex-col justify-between mx-auto md:aspect-square">
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-indigo-500/10 rounded-full filter blur-[40px] pointer-events-none" />
            
            <div className="flex justify-between items-end mb-6">
              <div>
                <p className="text-[9px] uppercase tracking-wider text-zinc-500 mb-1">Market Authority Score</p>
                <p className="text-4xl font-extrabold text-white">94.2<span className="text-indigo-500">%</span></p>
              </div>
              <div className="flex gap-1 items-end h-12">
                <div className="w-1.5 bg-zinc-800 h-1/3 rounded-full"></div>
                <div className="w-1.5 bg-zinc-800 h-1/2 rounded-full"></div>
                <div className="w-1.5 bg-indigo-600 h-full rounded-full"></div>
                <div className="w-1.5 bg-zinc-800 h-3/4 rounded-full"></div>
                <div className="w-1.5 bg-zinc-800 h-2/3 rounded-full"></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-3 border border-white/5 rounded-2xl bg-white/5">
                <p className="text-[8px] text-zinc-400 mb-1 uppercase tracking-wider">Inbound Leads</p>
                <p className="text-xl font-bold">+340%</p>
              </div>
              <div className="p-3 border border-white/5 rounded-2xl bg-white/5">
                <p className="text-[8px] text-zinc-400 mb-1 uppercase tracking-wider">Media Mentions</p>
                <p className="text-xl font-bold">24.8k</p>
              </div>
              <div className="p-3 border border-white/5 rounded-2xl bg-white/5">
                <p className="text-[8px] text-zinc-400 mb-1 uppercase tracking-wider">ROI Multiplier</p>
                <p className="text-xl font-bold">12.5x</p>
              </div>
              <div className="p-3 border border-white/5 rounded-2xl bg-white/5">
                <p className="text-[8px] text-zinc-400 mb-1 uppercase tracking-wider">Market Trust</p>
                <p className="text-xl font-bold text-indigo-400">Elite</p>
              </div>
            </div>

            <div className="border-t border-white/5 pt-3.5 text-[8px] font-mono text-zinc-500 flex justify-between uppercase tracking-widest">
              <span>Authority Grid v4.2</span>
              <span>Secure Encrypted Core</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

