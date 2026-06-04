import { useRef } from "react";
import TubelightNavbar from "./components/TubelightNavbar";
import Hero from "./components/Hero";
import ScrollVelocity from "./components/ScrollVelocity";
import WhyBrandfra from "./components/WhyBrandfra";
import Dock from "./components/Dock";
import ServicesGrid from "./components/ServicesGrid";
import CaseStudies from "./components/CaseStudies";
import IndustriesGrid from "./components/IndustriesGrid";
import BrandVisibilityCalculator from "./components/BrandVisibilityCalculator";
import RoiCalculator from "./components/RoiCalculator";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import PulseBeams from "./components/PulseBeams";
import ContactFunnel from "./components/ContactFunnel";
import RightUtilityDock from "./components/RightUtilityDock";
import { Sparkles, ArrowUpRight } from "lucide-react";

export default function App() {
  const scrollOffset = useRef<number>(0);

  const triggerScrollToContact = () => {
    const contactSec = document.getElementById("contact");
    if (contactSec) {
      contactSec.scrollIntoView({ behavior: "smooth" });
    }
  };

  const triggerScrollToServices = () => {
    const srvSec = document.getElementById("services");
    if (srvSec) {
      srvSec.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-[#0A0A0A] bg-grid min-h-screen text-white relative font-sans overflow-x-hidden selection:bg-indigo-600/30">
      {/* Glowing Ambient Background Meshes */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-950/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[30%] left-[-10%] w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-indigo-950/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Sticky Top Tubelight Glass Navbar */}
      <TubelightNavbar onCtaClick={triggerScrollToContact} />

      {/* Hero Section */}
      <Hero 
        onCtaClick={triggerScrollToContact} 
        onSecondaryCtaClick={triggerScrollToServices} 
      />

      {/* Scroll Velocity / Partners Ticker Row */}
      <ScrollVelocity />

      {/* Why Brandfra / Asymmetrical Bento Grid */}
      <WhyBrandfra />

      {/* Services Dock - Complex Orbital interactive module */}
      <section className="py-24 bg-[#0A0A0A] relative border-t border-white/[0.05]">
        <div className="absolute inset-0 bg-indigo-500/[0.01] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 rounded-full filter blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="flex justify-center items-center gap-2 mb-4">
              <span className="h-[1px] w-8 bg-indigo-500/40"></span>
              <span className="font-serif italic text-indigo-400 text-sm">Think It. Brand It. Live It.</span>
              <span className="h-[1px] w-8 bg-indigo-500/40"></span>
            </div>
            <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 bg-indigo-500/10 px-3.5 py-1.5 rounded-full uppercase border border-indigo-500/20">
              ORBITAL SYSTEM
            </span>
            <h2 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tighter text-white mt-4">
              Service <span className="gradient-text">Ecosystem Dock</span>
            </h2>
            <p className="text-zinc-400 text-xs md:text-sm mt-4 tracking-widest uppercase">
              Hover over satellite nodes to reveal deep capability blueprints
            </p>
          </div>
          <Dock />
        </div>
      </section>

      {/* Services Grid (2x4 interactive grid component) */}
      <ServicesGrid />

      {/* Case Studies Carousel & modal overlay */}
      <CaseStudies />

      {/* Industries Footprint Node Coordinates Map */}
      <IndustriesGrid />

      {/* Interactive Analytical Bento HUB */}
      <section id="calculators" className="py-24 px-4 bg-[#0A0A0A] relative border-t border-white/[0.05] scroll-mt-20">
        <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-indigo-500/5 rounded-full filter blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="flex justify-center items-center gap-2 mb-4">
              <span className="h-[1px] w-8 bg-indigo-500/40"></span>
              <span className="font-serif italic text-indigo-400 text-sm">Measure and Monetize Core Trust</span>
              <span className="h-[1px] w-8 bg-indigo-500/40"></span>
            </div>
            <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 bg-indigo-500/10 px-3.5 py-1.5 rounded-full uppercase border border-indigo-500/20">
              INTERACTIVE FORECASTERS
            </span>
            <h2 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tighter text-white mt-4">
              Visibility <span className="gradient-text">Diagnostic Center</span>
            </h2>
            <p className="text-zinc-400 text-xs md:text-sm mt-4 tracking-widest uppercase">
              Grade your current digital authority or projection campaigns ROI in real time
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch relative z-10">
            {/* Left: Score Card evaluation */}
            <div className="flex flex-col justify-between">
              <BrandVisibilityCalculator />
            </div>

            {/* Right: ROI pricing slide simulator */}
            <div className="flex flex-col justify-between">
              <RoiCalculator />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Review loop */}
      <Testimonials />

      {/* FAQ 10 Questions institutional Accordion */}
      <FAQ />

      {/* GTM Pulse Activation CTA Section */}
      <PulseBeams onBtnClick={triggerScrollToContact} />

      {/* Multi-step Contact qualification and mock booking Calendar */}
      <ContactFunnel />

      {/* Footer Branding line */}
      <footer className="py-12 bg-[#0A0A0A] border-t border-white/5 text-center text-xs text-zinc-600 font-mono space-y-4">
        <div className="flex justify-center items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
          <span className="text-zinc-400 font-bold tracking-widest font-sans uppercase">
            BRANDFRA ENTERPRISE SYSTEM
          </span>
        </div>
        <p className="max-w-md mx-auto px-4 leading-relaxed">
          The ultimate positioning platform built for high-net-worth founders, political advisors, medical specialists, and venture-backed corporate networks worldwide.
        </p>
        <p className="text-[10px] text-zinc-700">
          © {new Date().getFullYear()} Brandfra Corporate Operations. Purely Non-Transactional Consultation Channels. NDAs Guaranteed.
        </p>
      </footer>

      {/* Persistent global toolbar dock (WhatsApp, Dialer, AI ChatGPT overlay trigger) */}
      <RightUtilityDock />
    </div>
  );
}
