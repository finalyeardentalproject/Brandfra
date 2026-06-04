import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  TrendingUp, 
  ChevronRight, 
  DollarSign, 
  Users, 
  Calendar,
  Layers,
  ArrowRight
} from "lucide-react";
import { CaseStudy } from "../types";

export default function CaseStudies() {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  const caseStudies: CaseStudy[] = [
    {
      id: "case-1",
      brand: "WhatsMarketing",
      spend: "Spend: ₹2,91,576",
      metric1Label: "Product Demos",
      metric1Val: "1,979",
      metric2Label: "Cost Per Lead (CPL)",
      metric2Val: "₹147",
      duration: "90 Days Cycle",
      challenge: "WhatsMarketing was struggling with high lead acquisition costs and low quality lead conversion, stalling outbound sales pipelines.",
      strategy: "Implement multi-channel search intent mapping combined with high-intent content filters.",
      execution: "Constructed targeted speed-optimized landing pages paired with advanced algorithmic PPC matching.",
      metrics: [
        "Total Spend: ₹2,91,576 Ingested",
        "1,979 Verified Demo Rebounds",
        "Mean Cost Per Lead (CPL): ₹147",
        "Pipeline value generated: ₹24,00,000+"
      ],
      outcome: "Scaled enterprise customer acquisition by 4.8X while locking in consistent, predictable inbound marketing demos."
    },
    {
      id: "case-2",
      brand: "HANZ",
      spend: "Spend: ₹12,000",
      metric1Label: "Appointments",
      metric1Val: "6 Active",
      metric2Label: "Cost Per Appointment (CPA)",
      metric2Val: "₹2,000",
      duration: "6 Days Run",
      challenge: "Needed high-value appointments for high-net-worth real estate operations in a hyper-compressed timeframe.",
      strategy: "Laser-focused professional profiling and direct scheduling funnels targeting premium HNIs.",
      execution: "Set up target matches and conversational pre-qualification widgets that synced with Google Calendar directly.",
      metrics: [
        "Rapid 6-Day Operational Run",
        "6 Qualified Executive Appointments Booked",
        "Mean Cost Per Appointment (CPA): ₹2,000",
        "Total Budget Spend: ₹12,000"
      ],
      outcome: "Secured high-intent discovery briefings, mapping to active real-estate sales opportunities worth ₹2.5 Crores."
    },
    {
      id: "case-3",
      brand: "DaySchedule",
      spend: "Spend: ₹4,323",
      metric1Label: "Closed Customers",
      metric1Val: "6 Accounts",
      metric2Label: "Cost Per Lead (CPL)",
      metric2Val: "₹393",
      duration: "30 Days Run",
      challenge: "Low product-led demo volume and low conversion rates on technical trial users.",
      strategy: "Optimized self-serve scheduling pipelines coupled with immediate post-scheduling followups.",
      execution: "Vite landing optimizations paired with automated high-velocity retargeting sequences.",
      metrics: [
        "11 Live Product Demos Delivered",
        "6 High-Value SaaS Accounts Closed",
        "Mean cost per trial lead: ₹393 CPL",
        "Total Ad Spend: ₹4,323"
      ],
      outcome: "Achieved a 54% lead-to-paid closing ratio, establishing self-testing SaaS authority pipelines."
    },
    {
      id: "case-4",
      brand: "HashTechInfo",
      spend: "Spend: ₹9,100",
      metric1Label: "Appointments Booked",
      metric1Val: "26 Executive",
      metric2Label: "Cost Per Appointment (CPA)",
      metric2Val: "₹350",
      duration: "45 Days Cycle",
      challenge: "B2B client sourcing pipeline dry with zero outbound engagement or cold outreach rebounds.",
      strategy: "Cold authority outreach campaigns synced with search engine retargeting paths.",
      execution: "Engineered segmented B2B qualification wizards triggering automated enterprise follow-ups.",
      metrics: [
        "26 Enterprise Appointments Booked",
        "Cost Per Appointment (CPA): ₹350",
        "Total Spend: ₹9,100",
        "4 Closed Corporate Contracts"
      ],
      outcome: "Built an evergreen outbound meeting booking engine driving solid recurring monthly retainer revenue."
    }
  ];

  return (
    <section id="case-studies" className="py-24 px-4 bg-[#0A0A0A] scroll-mt-20 relative border-t border-white/[0.05]">
      <div className="absolute inset-0 bg-indigo-500/[0.01] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-4">
            <span className="h-[1px] w-8 bg-indigo-500/40"></span>
            <span className="font-serif italic text-indigo-400 text-sm">Quantifiable Growth Records</span>
            <span className="h-[1px] w-8 bg-indigo-500/40"></span>
          </div>
          <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-full uppercase">
            Proof of Work
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tighter text-white mt-4">
            Performance <span className="gradient-text">Case Studies</span>
          </h2>
          <p className="text-zinc-400 text-xs md:text-sm mt-3 uppercase tracking-wider">
            Real Metrics. Confirmed ROI. Zero Jargon.
          </p>
        </div>

        {/* Horizontal Scrolling Deck / Responsive grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {caseStudies.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -8, borderColor: "rgba(99,102,241,0.25)" }}
              onClick={() => setSelectedCase(item)}
              className="glass p-6 rounded-2xl cursor-pointer hover:bg-zinc-950/60 transition-all duration-300 flex flex-col justify-between"
              id={`case-card-${item.id}`}
            >
              <div>
                <span className="text-[9px] font-mono font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/15 px-2 py-1 rounded-full uppercase tracking-wider">
                  {item.duration}
                </span>
                
                <h3 className="text-xl font-sans font-extrabold text-white mt-4">
                  {item.brand}
                </h3>
                
                <p className="text-zinc-400 font-sans text-xs mt-1.5">
                  {item.spend}
                </p>

                {/* Metrics Box */}
                <div className="mt-6 bg-[#08080C]/80 border border-white/5 rounded-xl p-4 space-y-4">
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">
                      {item.metric1Label}
                    </span>
                    <p className="text-xl font-sans font-black text-white leading-tight mt-0.5">
                      {item.metric1Val}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">
                      {item.metric2Label}
                    </span>
                    <p className="text-lg font-sans font-bold text-indigo-400 leading-tight mt-0.5">
                      {item.metric2Val}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest group-hover:text-white">
                  Deconstruct Proof
                </span>
                <ChevronRight className="w-4 h-4 text-indigo-400" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Premium Detailed Case Study Overlay Modal */}
        <AnimatePresence>
          {selectedCase && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050508]/95 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl relative border border-indigo-500/25 shadow-indigo-500/10"
              >
                <button
                  onClick={() => setSelectedCase(null)}
                  className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors p-1 rounded-full bg-zinc-900 border border-white/5 cursor-pointer"
                  aria-label="Close detailed case study modal"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="p-6 md:p-8 border-b border-white/5 bg-gradient-to-r from-indigo-950/45 to-transparent">
                  <span className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/15 border border-indigo-500/20 px-3 py-1 rounded-full">
                    Performance Case Deconstruction
                  </span>
                  <h3 className="text-2xl md:text-3xl font-sans font-black tracking-tight text-white mt-3">
                    {selectedCase.brand}
                  </h3>
                  <p className="text-zinc-400 text-xs mt-1.5 font-semibold">
                    {selectedCase.spend} | {selectedCase.duration}
                  </p>
                </div>

                <div className="p-6 md:p-8 space-y-5 max-h-[460px] overflow-y-auto">
                  {/* Step-by-Step flow block */}
                  <div className="relative border-l border-indigo-500/15 pl-5 ml-2.5 space-y-6">
                    <div className="relative">
                      <span className="absolute -left-[29px] top-1 w-4.5 h-4.5 rounded-full bg-indigo-500/20 border border-indigo-500 flex items-center justify-center text-[8px] text-white font-mono font-bold">
                        1
                      </span>
                      <h4 className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">
                        Challenge
                      </h4>
                      <p className="text-zinc-300 text-xs mt-1 leading-relaxed">
                        {selectedCase.challenge}
                      </p>
                    </div>

                    <div className="relative">
                      <span className="absolute -left-[29px] top-1 w-4.5 h-4.5 rounded-full bg-indigo-500/20 border border-indigo-500 flex items-center justify-center text-[8px] text-white font-mono font-bold">
                        2
                      </span>
                      <h4 className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">
                        Strategy
                      </h4>
                      <p className="text-zinc-300 text-xs mt-1 leading-relaxed">
                        {selectedCase.strategy}
                      </p>
                    </div>

                    <div className="relative">
                      <span className="absolute -left-[29px] top-1 w-4.5 h-4.5 rounded-full bg-indigo-500/20 border border-indigo-500 flex items-center justify-center text-[8px] text-white font-mono font-bold">
                        3
                      </span>
                      <h4 className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">
                        Execution
                      </h4>
                      <p className="text-zinc-300 text-xs mt-1 leading-relaxed">
                        {selectedCase.execution}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-white/5 pt-5 space-y-4">
                    <div>
                      <h4 className="text-indigo-400 text-[10px] uppercase tracking-widest font-mono font-bold">
                        Operational Campaign Metrics
                      </h4>
                      <div className="grid grid-cols-2 gap-3 mt-2.5">
                        {selectedCase.metrics.map((metric, idx) => (
                          <div key={idx} className="bg-white/[0.02] border border-white/5 rounded-lg px-3 py-2 text-white text-xs font-semibold">
                            {metric}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-emerald-400 text-[10px] uppercase tracking-widest font-mono font-bold">
                        Outcome
                      </h4>
                      <p className="text-zinc-200 text-xs mt-1 leading-relaxed font-semibold bg-emerald-500/[0.05] border border-emerald-500/10 rounded-lg p-3">
                        {selectedCase.outcome}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-zinc-950/90 border-t border-white/5 flex items-center justify-end px-6">
                  <button
                    onClick={() => {
                      setSelectedCase(null);
                      const cs = document.getElementById("contact");
                      if (cs) cs.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-sans text-xs font-bold px-4 py-2 rounded-full transition-colors flex items-center gap-1.5 cursor-pointer leading-none"
                  >
                    <span>Request Similar Results</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
