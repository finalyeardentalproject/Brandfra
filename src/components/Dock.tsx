import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  Palette, 
  PenTool, 
  Search, 
  Newspaper, 
  Share2, 
  TrendingUp, 
  Target 
} from "lucide-react";

interface DockItem {
  title: string;
  icon: React.ComponentType<any>;
  description: string;
  metric: string;
}

export default function Dock() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedItem, setSelectedItem] = useState<DockItem | null>(null);

  const dockItems: DockItem[] = [
    { 
      title: "Founder Branding", 
      icon: User, 
      description: "Establishing founders and executives as authoritative industry thought leaders.",
      metric: "10X Authority Increase"
    },
    { 
      title: "Business Branding", 
      icon: Palette, 
      description: "Crafting distinct, elite visual styles and core positioning systems.",
      metric: "98% Visual Separation"
    },
    { 
      title: "Content Marketing", 
      icon: PenTool, 
      description: "High-net-worth articles, videos, and multi-format stories that stay with audiences.",
      metric: "4.8X Story Retention"
    },
    { 
      title: "SEO Systems", 
      icon: Search, 
      description: "Direct authority capture on major search indices to dominate search rankings.",
      metric: "#1 Search Placements"
    },
    { 
      title: "PR & Media", 
      icon: Newspaper, 
      description: "Interviews, editorial features, and top-tier podcast appearances to compound trust.",
      metric: "Top-Tier Editorial Placements"
    },
    { 
      title: "Social Media Systems", 
      icon: Share2, 
      description: "Algorithmic amplification systems on social channels to scale digital footprints.",
      metric: "3.2M Organic Reach Cap"
    },
    { 
      title: "Performance Ads", 
      icon: TrendingUp, 
      description: "Precision client acquisition algorithms modeling exact commercial outcomes.",
      metric: "8.4X Average RoAS"
    },
    { 
      title: "Lead Generation", 
      icon: Target, 
      description: "Automated high-ticket appointment and lead funnels for rapid conversion.",
      metric: "212% Inbound Pipeline"
    }
  ];

  return (
    <div className="py-8 overflow-hidden text-center">
      <div className="max-w-6xl mx-auto">
        {/* The Graphic Node Structure */}
        <div className="relative flex flex-col items-center justify-center min-h-[340px] max-w-3xl mx-auto mb-10 p-8 rounded-3xl glass backdrop-blur-md accent-glow">
          {/* Glowing Radial Background */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.08)_0%,transparent_60%)] -z-10" />

          {/* Core Central Node */}
          <motion.div 
            animate={{ 
              boxShadow: [
                "0 0 20px rgba(99, 102, 241, 0.15)",
                "0 0 35px rgba(99, 102, 241, 0.35)",
                "0 0 20px rgba(99, 102, 241, 0.15)"
              ]
            }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="w-28 h-28 rounded-full bg-gradient-to-br from-indigo-600 via-indigo-500 to-violet-700 flex flex-col items-center justify-center border-4 border-zinc-950 p-2 shadow-2xl relative z-10 cursor-pointer"
            onClick={() => setSelectedItem(null)}
          >
            <span className="text-white font-sans font-black text-sm tracking-tighter leading-none select-none">
              BRANDFRA
            </span>
            <div className="flex gap-1 items-center mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[8px] font-mono font-bold text-indigo-200">ACTIVE</span>
            </div>
          </motion.div>

          {/* Connections / Paths depending on hovered items */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none -z-0">
            {dockItems.map((_, i) => {
              const angle = (i * 2 * Math.PI) / dockItems.length;
              const xStart = 50 + 35 * Math.cos(angle);
              const yStart = 50 + 35 * Math.sin(angle);
              const isHovered = hoveredIndex === i;
              
              return (
                <line
                  key={i}
                  x1={`${xStart}%`}
                  y1={`${yStart}%`}
                  x2="50%"
                  y2="50%"
                  stroke={isHovered ? "#6366F1" : "rgba(255,255,255,0.04)"}
                  strokeWidth={isHovered ? 2.5 : 1}
                  className="transition-all duration-300"
                />
              );
            })}
          </svg>

          {/* Circular Orbiting Icons */}
          {dockItems.map((item, i) => {
            const angle = (i * 2 * Math.PI) / dockItems.length;
            const x = 50 + 34 * Math.cos(angle);
            const y = 50 + 34 * Math.sin(angle);
            const Icon = item.icon;
            const isHovered = hoveredIndex === i;

            return (
              <motion.button
                key={i}
                style={{
                  position: "absolute",
                  left: `${x}%`,
                  top: `${y}%`,
                  transform: "translate(-50%, -50%)"
                }}
                whileHover={{ scale: 1.15 }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setSelectedItem(item)}
                className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 cursor-pointer ${
                  isHovered 
                    ? "bg-indigo-600 border-indigo-400 text-white shadow-xl shadow-indigo-500/25 scale-110 z-20" 
                    : "bg-zinc-950 border-white/10 text-zinc-400"
                }`}
                title={item.title}
                id={`dock-item-${i}`}
              >
                <Icon className="w-5 h-5" />
              </motion.button>
            );
          })}
        </div>

        {/* Selected / Hovered Detail Display */}
        <div className="min-h-[100px] max-w-xl mx-auto text-center px-4">
          <AnimatePresence mode="wait">
            {hoveredIndex !== null ? (
              <motion.div
                key={`hover-${hoveredIndex}`}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-indigo-500/5 border border-indigo-500/10 rounded-2xl p-4 backdrop-blur-md"
              >
                <h4 className="text-sm font-mono font-bold text-indigo-400 uppercase tracking-widest">
                  {dockItems[hoveredIndex].title}
                </h4>
                <p className="text-zinc-300 text-xs mt-1.5 max-w-md mx-auto">
                  {dockItems[hoveredIndex].description}
                </p>
                <span className="inline-block bg-indigo-500/20 text-indigo-300 text-[10px] font-mono px-2 py-0.5 rounded-full mt-2 font-bold">
                  {dockItems[hoveredIndex].metric}
                </span>
              </motion.div>
            ) : selectedItem ? (
              <motion.div
                key={`select-${selectedItem.title}`}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-indigo-500/5 border border-indigo-500/20 rounded-2xl p-4 backdrop-blur-md"
              >
                <h4 className="text-sm font-mono font-bold text-indigo-400 uppercase tracking-widest">
                  {selectedItem.title}
                </h4>
                <p className="text-zinc-300 text-xs mt-1.5 max-w-md mx-auto">
                  {selectedItem.description}
                </p>
                <span className="inline-block bg-indigo-500/20 text-indigo-400 text-[10px] font-mono px-2 py-0.5 rounded-full mt-2 font-bold">
                  {selectedItem.metric}
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="default"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                className="text-zinc-500 font-mono text-xs italic"
              >
                Hover over the orbital elements to see capability workflows
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
