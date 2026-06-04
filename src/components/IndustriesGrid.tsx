import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building2, 
  MapPin, 
  Layers, 
  ArrowRight, 
  Search,
  CheckCircle,
  HelpCircle,
  Activity,
  Globe
} from "lucide-react";
import { IndustryNode } from "../types";

export default function IndustriesGrid() {
  const [selectedInd, setSelectedInd] = useState<IndustryNode | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const industries: IndustryNode[] = [
    { id: "healthcare", name: "Healthcare", description: "Positioning clinics, hospitals, and medical practitioners as authorities.", challenge: "Patients struggle to differentiate top tier doctors from localized clinics; dry medical jargon restricts consumer trust scaling.", tailoredSolution: "Build high-integrity personal brand assets, publish clinical peer-reviews as conversational interviews, and configure regional patient-trust capture systems.", cases: "1.4M Organic Patient Outreach", coordinates: { x: 22, y: 35 } },
    { id: "real-estate", name: "Real Estate", description: "Helping agencies and brokers source premium high-value contracts.", challenge: "Listing fatigue, high ad costs, and low quality broker leads stalling high-net-worth property transactions.", tailoredSolution: "Deploy premium lead filtration funnels with interactive scheduling and beautiful visual style blueprints.", cases: "₹2.5 Crore Premium Real-Estate pipeline matched", coordinates: { x: 38, y: 44 } },
    { id: "education", name: "Education", description: "Helping institutes, coaches, and academies scale direct enrollment.", challenge: "Low student conversion rates and high trust thresholds on modern online curriculum programs.", tailoredSolution: "Publish editorial testimonials detailing structural career outcomes combined with speed-optimized enrollment landing funnels.", cases: "2.4X Student Enrollment Ratio", coordinates: { x: 55, y: 28 } },
    { id: "retail", name: "Retail", description: "Sustaining solid commercial conversions across retail physical and online shops.", challenge: "Weak direct audience connections leading to continuous price-cutting wars with major aggregate marketplaces.", tailoredSolution: "Configure elite Omni-channel campaigns combined with cinematic custom reels detailing raw product narratives.", cases: "312% Growth in Direct Inbound Basket Size", coordinates: { x: 74, y: 38 } },
    { id: "technology", name: "Technology", description: "Scaling SaaS and hardware platforms.", challenge: "Explaining highly complex technological concepts visually without alienating corporate purchase teams.", tailoredSolution: "Draft crisp thought leadership columns, publish technical whitepapers as conversational blog digests, and bundle performance PPC arrays.", cases: "11 SaaS Trials Closed in 30 Days", coordinates: { x: 28, y: 15 } },
    { id: "finance", name: "Finance", description: "Deploying highly secured marketing capture channels for financial advisors.", challenge: "Undergoing rigid compliance constraints while sustaining incoming capital investment client flow.", tailoredSolution: "Adopt strict data confidentiality protocols coupled with highly educational, high-trust advisory webinars.", cases: "4 Outbound Investment Retention Retainers", coordinates: { x: 42, y: 25 } },
    { id: "hospitality", name: "Hospitality", description: "Engaging travelers with premium visual storytelling.", challenge: "Excessive booking aggregators fees eating away at localized hotel and resort margin pipelines.", tailoredSolution: "Produce stunning high-definition visual slider galleries coupled with micro-app scheduling wizards.", cases: "192 Direct Resort Bookings", coordinates: { x: 67, y: 22 } },
    { id: "legal", name: "Legal", description: "Positioning law firms and practitioners as elite counsel.", challenge: "Restrictions on traditional advertising combined with dense competitive caseload markets.", tailoredSolution: "Launch localized Google authority capture systems coupled with deep peer-reviewed thought leadership columns.", cases: "22 Corporate Contracts Captured", coordinates: { x: 58, y: 48 } },
    { id: "fmcg", name: "FMCG", description: "Omnichannel campaigns scaling brand footprint.", challenge: "High brand attrition rates on standard retail digital advertising banners.", tailoredSolution: "Launch influencer alignment matrices coupled with nationwide PR editorial press distribution.", cases: "Top shelf retail visibility distribution", coordinates: { x: 80, y: 52 } },
    { id: "sports", name: "Sports & Fitness", description: "Scaling academies and specialized fitness systems.", challenge: "Highly visual niche requires massive content production to catch local geographic signups.", tailoredSolution: "Scale cinematic social reels pipelines integrated with rapid online booking calendars.", cases: "140% Gym Student Retention", coordinates: { x: 19, y: 65 } }
  ];

  const genericIndustries = [
    "Beauty", "Fashion", "Manufacturing", "Automobile", "Entertainment", 
    "Energy", "Construction", "Professional Services", "Logistics", "NGO"
  ];

  return (
    <section id="industries" className="py-24 px-4 bg-[#0A0A0A] scroll-mt-20 relative border-t border-white/[0.05]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(99,102,241,0.02)_0%,transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto border-t border-white/5 pt-16">
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-4">
            <span className="h-[1px] w-8 bg-indigo-500/40"></span>
            <span className="font-serif italic text-indigo-400 text-sm">Targeted Sector Supremacy</span>
            <span className="h-[1px] w-8 bg-indigo-500/40"></span>
          </div>
          <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 bg-indigo-500/10 px-3.5 py-1.5 rounded-full uppercase border border-indigo-500/20">
            Global Footprint
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tighter text-white mt-4">
            Industrial <span className="gradient-text">Ecosystem Footprint</span>
          </h2>
          <p className="text-zinc-400 text-xs md:text-sm mt-4 tracking-widest uppercase">
            Customized Visibility Solutions Across 20 Key Verticals
          </p>
        </div>

        {/* Global Blueprint Interactive Graphic */}
        <div className="relative glass rounded-3xl p-6 md:p-8 backdrop-blur-md mb-12 min-h-[380px] flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 bg-indigo-500/[0.01]" />

          {/* Grid Layout representing nodes worldwide */}
          <div className="relative h-[280px] w-full border border-white/[0.03] rounded-2xl bg-[#08080C]/40 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px]" />
            <Globe className="absolute w-64 h-64 text-zinc-900/40 animate-pulse pointer-events-none" />

            {/* Render Nodes mapping Coordinates */}
            {industries.map((ind) => (
              <button
                key={ind.id}
                style={{
                  position: "absolute",
                  left: `${ind.coordinates.x}%`,
                  top: `${ind.coordinates.y}%`
                }}
                onMouseEnter={() => setHoveredNodeId(ind.id)}
                onMouseLeave={() => setHoveredNodeId(null)}
                onClick={() => setSelectedInd(ind)}
                className={`w-3.5 h-3.5 rounded-full flex items-center justify-center -translate-x-1/2 -translate-y-1/2 transition-all duration-300 relative cursor-pointer ${
                  hoveredNodeId === ind.id 
                    ? "bg-indigo-400 scale-125 z-20 shadow-lg shadow-indigo-500/50" 
                    : "bg-indigo-600 border border-zinc-950 shadow shadow-indigo-500/20"
                }`}
                title={ind.name}
                id={`ind-node-${ind.id}`}
              >
                <span className="absolute w-6 h-6 rounded-full border border-indigo-500/35 animate-ping opacity-60 pointer-events-none" />
                
                {/* Micro Hover Node popup details */}
                <AnimatePresence>
                  {hoveredNodeId === ind.id && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#0D0D11] border border-indigo-500/25 p-3 rounded-xl shadow-xl w-44 z-30 pointer-events-none"
                    >
                      <h4 className="text-white text-[11px] font-sans font-bold leading-none">{ind.name}</h4>
                      <p className="text-zinc-400 text-[9px] mt-1 italic leading-tight">{ind.description}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            ))}
          </div>

          <div className="pt-6 border-t border-white/[0.04]">
            <h3 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest mb-3">
              Press to Unpack Specialized Industry Strategy Briefs:
            </h3>
            <div className="flex flex-wrap gap-2">
              {industries.map((ind) => (
                <button
                  key={ind.id}
                  onClick={() => setSelectedInd(ind)}
                  className={`text-[10px] font-mono font-semibold px-3.5 h-8 rounded-full border transition-all cursor-pointer ${
                    selectedInd?.id === ind.id 
                      ? "bg-indigo-600 border-indigo-400 text-white shadow-md shadow-indigo-500/10" 
                      : "bg-[#0B0B0F] border-white/5 text-zinc-400 hover:text-white hover:border-white/10"
                  }`}
                  id={`ind-btn-${ind.id}`}
                >
                  {ind.name}
                </button>
              ))}
              {genericIndustries.map((name, idx) => (
                <span
                  key={idx}
                  className="text-[10px] font-mono text-zinc-500 bg-zinc-950/40 border border-white/[0.02] px-3.5 h-8 rounded-full flex items-center justify-center select-none"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Sector Briefing display panel */}
        <AnimatePresence mode="wait">
          {selectedInd ? (
            <motion.div
              key={selectedInd.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="glass border border-indigo-500/15 rounded-2xl p-6 md:p-8 relative"
            >
              <button
                onClick={() => setSelectedInd(null)}
                className="absolute top-4 right-4 text-xs font-mono text-zinc-500 hover:text-indigo-400 cursor-pointer pointer-events-auto"
              >
                CLOSE BRIEFING
              </button>

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                <div className="space-y-4 max-w-xl">
                  <div className="inline-flex items-center gap-1.5 text-indigo-400 font-mono text-xs font-bold bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full uppercase leading-none">
                    <Activity className="w-3.5 h-3.5" />
                    <span>Sector Briefing: {selectedInd.name}</span>
                  </div>
                  <h3 className="text-white text-2xl font-sans font-black tracking-tight leading-tight">
                    Optimized Visibility Blueprint for {selectedInd.name}
                  </h3>
                  <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
                    We adapt our proprietary GTM strategies, press relationships, and SEO clusters directly for {selectedInd.name} business parameters.
                  </p>
                </div>

                <div className="bg-[#08080C] border border-white/5 rounded-xl p-4 min-w-[200px] text-center shrink-0">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase">Sector Performance Stat</span>
                  <p className="text-emerald-400 text-lg font-sans font-extrabold mt-1 leading-snug">{selectedInd.cases}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 pt-6 border-t border-white/5">
                <div className="space-y-4">
                  <h4 className="text-rose-400 text-[10px] font-mono uppercase font-bold tracking-widest flex items-center gap-1.5 text-rose-400/90">
                    <HelpCircle className="w-3.5 h-3.5" />
                    Market Challenge
                  </h4>
                  <p className="text-zinc-300 text-xs leading-relaxed font-semibold">
                    {selectedInd.challenge}
                  </p>
                </div>

                <div className="space-y-4">
                  <h4 className="text-emerald-400 text-[10px] font-mono uppercase font-bold tracking-widest flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    Tailored Solution
                  </h4>
                  <p className="text-zinc-300 text-xs leading-relaxed font-semibold">
                    {selectedInd.tailoredSolution}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  onClick={() => {
                    const c = document.getElementById("contact");
                    if (c) c.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-4 py-2 rounded-full transition-colors inline-flex items-center gap-1.5 cursor-pointer leading-none"
                >
                  <span>Build {selectedInd.name} Authority</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="text-center py-6 text-zinc-500 text-xs font-mono italic">
              Click on an industrial vertical tab to deconstruct detailed strategy templates
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
