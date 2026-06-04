import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, 
  Briefcase, 
  ImageIcon, 
  Building2, 
  MessageCircle, 
  User, 
  Phone,
  FileText,
  LineChart
} from "lucide-react";

interface TubelightNavbarProps {
  onNavigate?: (section: string) => void;
  activeSection?: string;
  onCtaClick?: () => void;
}

export default function TubelightNavbar({ onNavigate, activeSection = "home", onCtaClick }: TubelightNavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentActive, setCurrentActive] = useState(activeSection);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    setCurrentActive(sectionId);
    if (onNavigate) {
      onNavigate(sectionId);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const navItems = [
    { name: "Home", id: "home", icon: Home },
    { name: "Services", id: "services", icon: Briefcase },
    { name: "Industries", id: "industries", icon: Building2 },
    { name: "Case Studies", id: "case-studies", icon: ImageIcon },
    { name: "FAQ", id: "faq-accordion", icon: FileText },
    { name: "Contact", id: "contact", icon: Phone }
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 md:px-8 py-4 ${
        isScrolled 
          ? "bg-[#0A0A0A]/85 backdrop-blur-xl border-b border-indigo-500/10 shadow-lg shadow-indigo-500/5 py-3" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brandfra Logo */}
        <div 
          onClick={() => handleScrollToSection("home")} 
          className="flex items-center cursor-pointer group"
          id="nav-logo"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-extrabold text-xs text-white accent-glow">
              BF
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-black text-xl tracking-tighter text-white select-none transition-colors group-hover:text-indigo-400">
                Brand<span className="text-indigo-400 font-light">fra</span>
              </span>
              <span className="text-[7px] font-mono font-extrabold text-[#94A3B8] tracking-[0.16em] leading-none uppercase">
                Enterprise Ecosystem
              </span>
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center bg-[#13131A]/40 border border-white/5 rounded-full px-1 py-1 relative">
          <ul className="flex items-center gap-1 relative z-10">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentActive === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleScrollToSection(item.id)}
                    className={`relative flex items-center gap-1.5 px-4 py-2 rounded-full font-sans text-xs font-semibold transition-all duration-300 ${
                      isActive 
                        ? "text-indigo-400" 
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.name}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeBubble"
                        className="absolute inset-0 bg-indigo-500/10 border border-indigo-500/20 rounded-full -z-10"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* CTA Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (onCtaClick) {
                onCtaClick();
              } else {
                handleScrollToSection("contact");
              }
            }}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-[10px] font-bold uppercase tracking-widest text-white transition-all rounded-full accent-glow cursor-pointer"
            id="nav-cta-btn"
          >
            Book Brand Audit
          </button>
        </div>
      </div>
    </motion.header>
  );
}
