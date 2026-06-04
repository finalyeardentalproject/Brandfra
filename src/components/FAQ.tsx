import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQItem } from "../types";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "What makes Brandfra different?",
      answer: "Traditional digital marketing agencies look at isolated tasks—SEO, social media, or basic ads. We do not operate as a traditional agency. Brandfra is 'The Complete Visibility & Growth Partner'. We combine executive personal branding, corporate authority, strategic PR, and data-driven client acquisition funnels into a single unified growth ecosystem."
    },
    {
      question: "Do you work globally?",
      answer: "Yes. Our delivery networks, media relationships, and target audience maps span across global markets. We regularly coordinate cross-border campaigns for founders, doctors, celebs, and expanding corporate networks looking to establish absolute authority internationally."
    },
    {
      question: "How long does a personal branding transformation take?",
      answer: "Our specialized blueprints show structural impact within 90 days. We optimize your profiles, publish initial editorial interviews, write thought leadership series, and build targeted landing engines to establish authority swiftly while scaling compounding recognition over months."
    },
    {
      question: "Can services be completely customized?",
      answer: "Absolutely. Every partner engagement starts with a custom Discovery Audit mapping distinct business gaps. We then build an executive framework choosing the exact pillars (e.g. PR Strategy, SEO platforms, or high-tier personal positioning) that align with your growth objectives."
    },
    {
      question: "How is absolute data confidentiality maintained?",
      answer: "We support high-profile politicians, celebrities, and executives behind NDA safeguards. Absolute confidentiality is baked into our operational pipelines. Your corporate lists, proprietary methodologies, and background research files remain protected in secure access servers."
    },
    {
      question: "What industries do you serve?",
      answer: "We support over 20 distinct sectors, specifically targeting high-trust verticals like Healthcare, Real Estate, SaaS, Venture-backed Tech, Legal counsel, and Premium Consumer brands."
    },
    {
      question: "What is your pricing and engagement model?",
      answer: "We engage on structured quarterly retainers, corporate campaign blocks, or outcome-focused GTM models. Our pricing directly scales according to complexity, target reach, and required PR connections."
    },
    {
      question: "Who retains ownership of the created branding assets?",
      answer: "You do. Upon complete campaign deployment, you retain 100% intellectual property rights and absolute corporate ownership of all creative, written guides, code directories, and visual templates produced under Brandfra's supervision."
    },
    {
      question: "How do you measure and report success?",
      answer: "We hate agency jargon. We hook up transparent Google Analytics 4, automated lead logs, and clear revenue counters to map real commercial progress: closed clients,booked appts, CPL metrics, and verified PR impressions."
    },
    {
      question: "How quickly can our project kick off?",
      answer: "Typically within 7 to 14 business days. Following your free Discovery & Audit briefing, our strategic copywriters and developers compile an intake framework to coordinate active creative drafting inside two weeks."
    }
  ];

  const handleToggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-24 px-4 bg-[#0A0A0A] scroll-mt-20 relative border-t border-white/[0.05]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-4">
            <span className="h-[1px] w-8 bg-indigo-500/40"></span>
            <span className="font-serif italic text-indigo-400 text-sm">FAQ & Resources</span>
            <span className="h-[1px] w-8 bg-indigo-500/40"></span>
          </div>
          <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-full uppercase">
            RESOURCES & FAQ
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tighter text-white mt-4">
            Institutional <span className="gradient-text">Knowledge Base</span>
          </h2>
          <p className="text-zinc-400 text-xs md:text-sm mt-3 uppercase tracking-wider">
            Clear pathways to the answers you require
          </p>
        </div>

        <div className="space-y-3 relative z-10" id="faq-accordion">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className={`glass rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen ? 'border-indigo-500/30 bg-[#111119]/80' : 'border-white/5 hover:border-white/10'
                }`}
              >
                <button
                  onClick={() => handleToggle(idx)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-sans text-white text-sm md:text-base font-bold select-none cursor-pointer hover:bg-white/[0.02]"
                  aria-expanded={isOpen}
                  id={`faq-btn-${idx}`}
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-indigo-400 shrink-0" />
                    <span className="font-sans font-bold text-white text-sm md:text-base">{item.question}</span>
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5 text-zinc-500" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-white/[0.03] text-zinc-400 text-xs md:text-sm leading-relaxed max-w-3xl">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
