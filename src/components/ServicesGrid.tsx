import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  Palette, 
  Newspaper, 
  Globe, 
  Video, 
  Megaphone, 
  TrendingUp, 
  ShieldCheck,
  CheckCircle2,
  X,
  ArrowRight
} from "lucide-react";
import { ServiceItem } from "../types";

export default function ServicesGrid() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const services: ServiceItem[] = [
    {
      id: 1,
      title: "Personal Branding",
      subtitle: "Build Your Identity. Be Recognized. Be Remembered.",
      description: "A powerful personal brand opens doors, creates opportunities, and builds lasting, compounding influence in your marketplace.",
      target: "Politicians, Celebrities, Influencers, Doctors, Authors, Artists, HNIs, Founders, CXOs, Public Speakers",
      deliverables: ["Personal Identity Blueprint", "Executive Portraiture Strategy", "Social Influence Modeling", "Thought Leadership Outlining"],
      capabilities: ["10+ Years Experience", "250+ High-Profile Projects", "50+ Multi-Market Awards", "100K+ Combined Audience Boost"],
      bulletTitle: "Core Personal Focus",
      badge: "Elite Authority",
      image: "/services/personal_branding.png"
    },
    {
      id: 2,
      title: "Business Branding",
      subtitle: "A Strong Brand Today. A Stronger Business Tomorrow.",
      description: "We create distinctive, elite brand identities that establish market trust, drive visual recognition, and position your business for long-term premium acquisition.",
      target: "Startups, SMEs, MSMEs, Corporations, Enterprises",
      deliverables: ["Brand Strategy Development", "Logo & Typography suite", "Core Brand Messaging Guides", "Visual Guideline Manuals"],
      capabilities: ["Visual Identity Systems", "Corporate Design Strategy", "Rebranding and Transition", "Logo Concepts & Collateral"],
      bulletTitle: "Corporate Deliverables",
      badge: "Market Synergy",
      image: "/services/business_branding.png"
    },
    {
      id: 3,
      title: "Public Relations (PR)",
      subtitle: "Get Featured. Build Trust. Create Impact.",
      description: "We amplify your corporate or personal voice across premium direct media channels to build elite credibility, market authority, and structural trust.",
      target: "Founders, Enterprises, Growth Brands",
      deliverables: ["Press Release Engineering", "Direct Media Outreach", "Executive Media Interviews", "TV & Top-Tier Podcast Placement"],
      capabilities: ["Thought Leadership Columns", "Crisis Communication Support", "Brand Visibility Auditing", "Award Nominations Hub"],
      bulletTitle: "Media Capture Features",
      badge: "PR Amplification",
      image: "/services/public_relations.png"
    },
    {
      id: 4,
      title: "Digital Presence & Management",
      subtitle: "Be Everywhere Your Audience Is.",
      description: "We design, code, and deploy high-fidelity digital platforms, websites, and funnels optimized specifically for high conversions and absolute page speed.",
      target: "SaaS, Corporates, Premium Retailers",
      deliverables: ["Modern Responsive Web Apps", "SEO & Authority Architecture", "Social Media Management Ecosystems", "Performance Analytics Ingestion"],
      capabilities: ["Full-Stack App Engineering", "Online Reputation Protection", "Conversion Optimization Analytics", "Fluid Desktop & Mobile Responsive Core"],
      bulletTitle: "Presence Blueprints",
      badge: "Next-Gen Web",
      image: "/services/digital_presence.png"
    },
    {
      id: 5,
      title: "Content Creation & Management",
      subtitle: "Content That Connects. Stories That Stay.",
      description: "We script, shoot, edit, and organize elite creative assets designed to engage audiences and sustain long-term psychological brand associations.",
      target: "Brands seeking continuous engagement",
      deliverables: ["High-Net-Worth Blogs & Articles", "Cinematic Videos & Reels", "Podcast Engineering & Management", "Creative Multi-Format Content Sourcing"],
      capabilities: ["Advanced Copywriting Strategy", "Content Roadmaps", "Podcast Studio Management", "High-Fidelity Social Campaigns"],
      bulletTitle: "Creative Production",
      badge: "Production Hub",
      image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=600&h=400"
    },
    {
      id: 6,
      title: "Marketing Solutions",
      subtitle: "Integrated Marketing. Maximum Impact.",
      description: "Cohesive multi-channel campaigns spanning ATL, BTL, digital activation, and experiential live installations for complete market coverage.",
      target: "National & Global Corporate Networks",
      deliverables: ["ATL (Above-the-Line) Media Buying", "BTL (Below-the-Line) Field Strategy", "Experiential Retail Events", "Omnichannel Launch Campaigns"],
      capabilities: ["Television & Radio Ads", "Tactical Live Exhibitions", "Brand Activation Popups", "Creative Print Placements"],
      bulletTitle: "Ecosystem Strategy",
      badge: "Omnichannel Campaigns",
      image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=600&h=400"
    },
    {
      id: 7,
      title: "Performance Marketing",
      subtitle: "Data-Driven. Result-Oriented. ROI Focused.",
      description: "Precision PPC campaigns across Google and major social ad networks to turn high visibility directly into qualified, commercial growth pipeline.",
      target: "High-ticket service firms, B2B SaaS, Real Estate",
      deliverables: ["High-RoAS PPC Ad Campaigns", "Hyper-Targeted Lead Generation", "Multi-Touch Retargeting Systems", "Real-Time ROI Ingestion Dashboards"],
      capabilities: ["Google Ads Optimization", "Social Network PPC Routing", "Analytics & Conversion Tracking", "Audience Segment Extraction"],
      bulletTitle: "Analytics Stack",
      badge: "Performance Drive",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=600&h=400"
    },
    {
      id: 8,
      title: "Strategic Campaigns & Outreach",
      subtitle: "Smart Strategies. Strong Connections. Scalable Growth.",
      description: "We engineer elite GTM (Go-to-Market) strategy frameworks, partner activation, and enterprise automated email setups to secure high-ticket clients directly.",
      target: "Enterprise B2B, HNIs, Strategic Networks",
      deliverables: ["Comprehensive GTM Strategy", "Strategic Partnerships Identification", "Automated Outbound Email Systems", "Corporate Community Architecture"],
      capabilities: ["Influencer Marketing Matrix", "Strategic Alliance Setups", "B2B Outreach Playbooks", "GTM Brand Scaling"],
      bulletTitle: "Enterprise Scope",
      badge: "GTM Authority",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600&h=400"
    }
  ];

  const getIcon = (id: number) => {
    switch(id) {
      case 1: return <User className="w-5 h-5 text-indigo-400" />;
      case 2: return <Palette className="w-5 h-5 text-violet-400" />;
      case 3: return <Newspaper className="w-5 h-5 text-indigo-400" />;
      case 4: return <Globe className="w-5 h-5 text-violet-400" />;
      case 5: return <Video className="w-5 h-5 text-indigo-400" />;
      case 6: return <Megaphone className="w-5 h-5 text-violet-400" />;
      case 7: return <TrendingUp className="w-5 h-5 text-indigo-400" />;
      case 8: return <ShieldCheck className="w-5 h-5 text-violet-400" />;
      default: return <CheckCircle2 className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <section id="services" className="py-24 px-4 bg-[#0A0A0A] relative scroll-mt-20 border-t border-white/[0.05]">
      {/* Visual background ambient details */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-indigo-600/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-indigo-900/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-4">
            <span className="h-[1px] w-8 bg-indigo-500/40"></span>
            <span className="font-serif italic text-indigo-400 text-sm">Engineered Corporate Visibility</span>
            <span className="h-[1px] w-8 bg-indigo-500/40"></span>
          </div>
          <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 bg-indigo-500/10 px-3.5 py-1.5 rounded-full uppercase border border-indigo-500/20">
            Services Catalog
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tighter text-white mt-4">
            Our Eight Core <span className="gradient-text">Pillars Of Visibility</span>
          </h2>
          <p className="text-zinc-400 text-xs md:text-sm mt-4 tracking-widest uppercase">
            Click any segment card to unpack granular deliverables, performance guarantees, and corporate targeting scopes.
          </p>
        </div>

        {/* 2x4 responsive grid of premium glassmorphic cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ 
                y: -6,
                boxShadow: "0 10px 30px rgba(99, 102, 241, 0.08)",
                borderColor: "rgba(99,102,241,0.3)"
              }}
              onClick={() => setSelectedService(service)}
              className="group relative cursor-pointer glass rounded-2xl p-5 backdrop-blur-md transition-all duration-300 flex flex-col justify-between overflow-hidden"
              id={`service-card-${service.id}`}
            >
              {/* Highlight bar */}
              <div className="absolute top-3 right-3 bg-zinc-950/80 border border-indigo-500/30 text-indigo-300 text-[9px] font-mono px-2.5 py-0.5 rounded-full font-bold z-10">
                {service.badge}
              </div>

              <div>
                {/* Image panel with hover overlay details */}
                {service.image && (
                  <div className="w-full h-36 rounded-xl overflow-hidden mb-4 relative border border-white/5">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-85 group-hover:scale-105 transition-all duration-500" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80" />
                    
                    {/* Floating icon */}
                    <div className="absolute bottom-2 left-2 w-8 h-8 rounded-lg bg-zinc-950/80 border border-white/10 flex items-center justify-center backdrop-blur-sm shadow z-15">
                      {getIcon(service.id)}
                    </div>
                  </div>
                )}

                <h3 className="text-base font-sans font-extrabold text-white tracking-tight group-hover:text-indigo-400 transition-colors mt-2">
                  {service.id}. {service.title}
                </h3>
                <h4 className="text-zinc-400 font-sans text-xs mt-1 font-semibold leading-relaxed">
                  {service.subtitle}
                </h4>
                <p className="text-zinc-500 text-[11px] mt-2.5 line-clamp-3 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest group-hover:text-indigo-300 transition-colors">
                  Explore Deliverables
                </span>
                <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-indigo-400 group-hover:translate-x-1.5 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Premium Overlay Modal for Service Details */}
        <AnimatePresence>
          {selectedService && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050508]/90 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3 }}
                className="bg-[#0A0A0A] border border-indigo-500/20 max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl relative"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors p-1 rounded-full bg-zinc-900 border border-white/5"
                  aria-label="Close detailed service modal"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Cover graphic banner with high-performance actual service image background overlay */}
                <div className="relative overflow-hidden border-b border-white/5 min-h-[160px] md:min-h-[200px] flex flex-col justify-end">
                  {selectedService.image && (
                    <div className="absolute inset-0 z-0">
                      <img 
                        src={selectedService.image} 
                        alt={selectedService.title} 
                        className="w-full h-full object-cover opacity-25 blur-[1px] scale-105" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-black/30" />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] to-transparent opacity-80" />
                    </div>
                  )}
                  
                  <div className="p-6 md:p-8 relative z-10 w-full">
                    <div className="inline-block bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-[9px] font-mono px-3 py-1 rounded-full mb-3 uppercase tracking-widest font-bold">
                      {selectedService.badge}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-sans font-extrabold tracking-tighter text-white">
                      {selectedService.id}. {selectedService.title}
                    </h3>
                    <p className="text-indigo-200 font-sans text-xs md:text-sm mt-1.5 font-semibold">
                      {selectedService.subtitle}
                    </p>
                  </div>
                </div>

                <div className="p-6 md:p-8 space-y-6">
                  <div>
                    <h4 className="text-zinc-500 text-[10px] uppercase tracking-widest font-mono font-bold">
                      Direct Target Focus
                    </h4>
                    <p className="text-white text-xs mt-1.5 bg-white/[0.02] border border-white/5 rounded-lg px-3 py-2 font-medium">
                      {selectedService.target}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left List: Deliverables */}
                    <div>
                      <h4 className="text-indigo-400 text-[10px] uppercase tracking-widest font-mono font-bold flex items-center gap-1.55">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
                        {selectedService.bulletTitle}
                      </h4>
                      <ul className="mt-3 space-y-2 text-zinc-300 text-xs font-semibold">
                        {selectedService.deliverables.map((item, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Right List: Capabilities / Quality Metrics */}
                    <div>
                      <h4 className="text-violet-400 text-[10px] uppercase tracking-widest font-mono font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-violet-400" />
                        Strategic Capability
                      </h4>
                      <ul className="mt-3 space-y-2 text-zinc-300 text-xs font-semibold">
                        {selectedService.capabilities.map((item, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <p className="text-zinc-400 text-xs leading-relaxed italic border-t border-white/5 pt-4">
                    {selectedService.description}
                  </p>
                </div>

                {/* Footer Action */}
                <div className="p-4 bg-zinc-950/85 border-t border-white/5 flex items-center justify-between px-6">
                  <span className="text-xs font-mono text-zinc-500">
                    Proprietary Brandfra Execution
                  </span>
                  <button
                    onClick={() => {
                      setSelectedService(null);
                      // Trigger scroll navigate to contact
                      const contactSection = document.getElementById("contact");
                      if (contactSection) {
                        contactSection.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-sans text-xs font-bold px-4 py-2 rounded-full transition-colors cursor-pointer"
                  >
                    Discuss Campaign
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
