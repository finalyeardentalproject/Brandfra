import { 
  History, 
  Layers, 
  GitMerge, 
  Briefcase, 
  Bot, 
  BarChart4, 
  Globe2, 
  LineChart, 
  HeartHandshake 
} from "lucide-react";
import { motion } from "framer-motion";

export default function WhyBrandfra() {
  const edgeGrid = [
    {
      title: "15+ Years Collective Experience",
      desc: "Our directors have engineered public profiles, launched B2B funnels, and scaled marketing operations for leading platforms.",
      icon: History,
      color: "from-indigo-600 to-violet-600"
    },
    {
      title: "End-to-End Growth Integration",
      desc: "No fractured deliverables. We handle copywriting, PR matchmaking, web rendering, and PPC campaigns simultaneously.",
      icon: Layers,
      color: "from-indigo-500 to-violet-500"
    },
    {
      title: "Personal + Corporate Synergy",
      desc: "Align your founder persona directly with corporate metrics to trigger a 2.5X credibility increase over dry marketing.",
      icon: GitMerge,
      color: "from-indigo-600 to-indigo-400"
    },
    {
      title: "Dedicated Industry Experts",
      desc: "We route your project to specialists who speak the literal, legal, medical, or financial vocabulary of your primary sector.",
      icon: Briefcase,
      color: "from-violet-500 to-indigo-500"
    },
    {
      title: "AI-Powered Systems",
      desc: "Leverage advanced LLM auditing systems and smart targeting layers to bypass standard marketing inefficiencies.",
      icon: Bot,
      color: "from-indigo-600 to-violet-600"
    },
    {
      title: "Transparent Reporting Logs",
      desc: "Access clear dashboard tracking panels monitoring appointment bookings, spend, and verified CPL metrics on-demand.",
      icon: BarChart4,
      color: "from-violet-600 to-indigo-500"
    },
    {
      title: "Global Visibility Network",
      desc: "Tap into direct editorial channels, media features, and national print distributions stretching across several continents.",
      icon: Globe2,
      color: "from-indigo-500 to-violet-500"
    },
    {
      title: "Data-Driven Marketing",
      desc: "Every heading, graphic design element, and funnel landing step is optimized mathematically to maximize conversion yields.",
      icon: LineChart,
      color: "from-indigo-600 to-indigo-500"
    },
    {
      title: "Human-Centric Communication",
      desc: "We establish direct partners briefings, detailed communication pipelines, and fast creative review speeds.",
      icon: HeartHandshake,
      color: "from-indigo-500 to-indigo-600"
    }
  ];

  return (
    <section className="py-24 px-4 bg-[#0A0A0A] border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-4">
            <span className="h-[1px] w-8 bg-indigo-500/40"></span>
            <span className="font-serif italic text-indigo-400 text-sm">Uncompromising Digital Authority</span>
            <span className="h-[1px] w-8 bg-indigo-500/40"></span>
          </div>
          <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 bg-indigo-500/10 px-3.5 py-1.5 rounded-full uppercase border border-indigo-500/20">
            WHY BRANDFRA
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tighter text-white mt-4">
            The <span className="gradient-text">Brandfra Edge</span>
          </h2>
          <p className="text-zinc-400 text-xs md:text-sm mt-4 tracking-widest uppercase">
            Our Nine Core Institutional Competencies
          </p>
        </div>

        {/* Asymmetrical grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {edgeGrid.map((item, index) => {
            const Icon = item.icon;
            // Introduce grid rhythm: the 2nd and 5th elements span slightly taller or different visually
            const isSpanned = index === 1 || index === 4;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -5, borderColor: "rgba(99,102,241,0.25)" }}
                className={`glass rounded-2xl p-6 transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                  isSpanned ? "ring-1 ring-indigo-500/20 shadow-indigo-500/5 shadow-xl" : ""
                }`}
                id={`edge-item-${index}`}
              >
                {/* Glowing ambient layer inside spanned cards */}
                {isSpanned && (
                  <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full filter blur-2xl pointer-events-none" />
                )}

                <div>
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mb-6 shadow-md shadow-indigo-500/5`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-white font-sans font-bold text-sm tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-zinc-400 text-xs mt-2.5 leading-relaxed font-semibold">
                    {item.desc}
                  </p>
                </div>

                <div className="border-t border-white/5 pt-4 mt-6 flex justify-between uppercase">
                  <span className="text-[9px] font-mono text-zinc-500">
                    Pillar {index + 1}
                  </span>
                  <span className="text-[9px] font-mono text-indigo-400 font-bold">
                    ACTIVE
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
