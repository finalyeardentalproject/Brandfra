import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, RefreshCw, Send, CheckCircle } from "lucide-react";

interface Question {
  id: number;
  text: string;
  points: { [key: string]: number };
  options: string[];
}

export default function BrandVisibilityCalculator() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [calculatedScore, setCalculatedScore] = useState<number | null>(null);

  const questions: Question[] = [
    {
      id: 1,
      text: "How often does your executive team or founder appear in high-tier trade publications?",
      options: [
        "Never - zero articles exist",
        "Rarely - occasionally mentioned in small blogs",
        "Sometimes - we get featured once or twice a year",
        "Regularly - top tier media reaches out directly"
      ],
      points: { "0": 10, "1": 35, "2": 70, "3": 100 }
    },
    {
      id: 2,
      text: "Is your brand identity uniform across your website, social networks, and collateral?",
      options: [
        "No - we have mismatched assets and formats",
        "Partially - some networks look consistent, some don't",
        "Mostly - we follow a basic identity guide",
        "Fully - absolute visual and messaging guidelines apply"
      ],
      points: { "0": 15, "1": 40, "2": 75, "3": 100 }
    },
    {
      id: 3,
      text: "Where do you rank on Google for high-intent search queries in your main vertical?",
      options: [
        "Not listed at all / Page 3 or beyond",
        "Bottom of page 1 or page 2",
        "Top 3 on page 1 for several secondary keywords",
        "Dominating top placements for all high-intent keywords"
      ],
      points: { "0": 10, "1": 40, "2": 80, "3": 100 }
    },
    {
      id: 4,
      text: "How consistent is your client acquisition lead-flow today?",
      options: [
        "Completely volatile – purely based on dry referrals",
        "Periodic - some good months, some completely barren",
        "Stable - we receive a warm pipeline but want scaling",
        "Compounding - automated inbound appointment funnels scale weekly"
      ],
      points: { "0": 5, "1": 30, "2": 70, "3": 100 }
    },
    {
      id: 5,
      text: "Do you have professional, high-fidelity video collateral representing your offers?",
      options: [
        "No video content whatsoever",
        "Self-shot raw smartphones videos with minor reach",
        "A few high-quality produced videos on major pages",
        "An active cinematic custom content catalog across all touchpoints"
      ],
      points: { "0": 10, "1": 30, "2": 75, "3": 100 }
    }
  ];

  const handleOptionSelect = (optionIndex: number) => {
    const scoreVal = questions[currentStep].points[optionIndex.toString()];
    const updatedAnswers = [...answers, scoreVal];
    setAnswers(updatedAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Calculate average score
      const sum = updatedAnswers.reduce((a, b) => a + b, 0);
      const average = Math.round(sum / questions.length);
      setCalculatedScore(average);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers([]);
    setCalculatedScore(null);
    setIsSubmitted(false);
    setEmail("");
    setName("");
  };

  const handleSubmitScore = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name) {
      setIsSubmitted(true);
    }
  };

  return (
    <div className="glass rounded-3xl p-6 md:p-8 backdrop-blur-md shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[420px]">
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full filter blur-2xl pointer-events-none" />

      <div>
        {/* Header indicator */}
        <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
          <span className="text-xs font-mono font-bold text-indigo-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            Authority Score Card
          </span>
          {calculatedScore === null && (
            <span className="text-[10px] font-mono text-zinc-500">
              Q: {currentStep + 1} / {questions.length}
            </span>
          )}
        </div>

        <AnimatePresence mode="wait">
          {calculatedScore === null ? (
            <motion.div
              key={`question-${currentStep}`}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              className="space-y-6"
            >
              <h3 className="text-white font-sans font-bold text-base md:text-lg leading-snug">
                {questions[currentStep].text}
              </h3>

              <div className="space-y-2.5">
                {questions[currentStep].options.map((opt, iconIndex) => (
                  <button
                    key={iconIndex}
                    onClick={() => handleOptionSelect(iconIndex)}
                    className="w-full text-left bg-zinc-950/60 hover:bg-indigo-950/20 border border-white/5 hover:border-indigo-500/30 rounded-xl p-4 text-xs md:text-sm font-semibold text-zinc-300 hover:text-white transition-all cursor-pointer"
                    id={`calc-opt-${currentStep}-${iconIndex}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {/* Progress bar */}
              <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-indigo-500 h-full transition-all duration-300"
                  style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                />
              </div>
            </motion.div>
          ) : !isSubmitted ? (
            <motion.div
              key="calculator-lead-gate"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 text-center py-4"
            >
              <div className="inline-block bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-mono text-xs px-4 py-2 rounded-full font-bold">
                Your Preliminary Score is Calculated!
              </div>

              <div className="space-y-2 text-center max-w-sm mx-auto">
                <p className="text-white font-sans font-extrabold text-2xl tracking-tight">
                  Unlock Your Comprehensive Profile
                </p>
                <p className="text-zinc-400 font-sans text-xs">
                  Provide your business parameters below to unlock your custom breakdown score, authority grading reports, and GTM action pipelines instantly.
                </p>
              </div>

              <form onSubmit={handleSubmitScore} className="space-y-3 max-w-sm mx-auto text-left">
                <div>
                  <label htmlFor="calc-name" className="text-[10px] font-mono text-zinc-500 uppercase font-bold">Your Name</label>
                  <input
                    id="calc-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-[#08080C] border border-white/5 focus:border-indigo-500/40 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 outline-none transition-colors mt-1"
                  />
                </div>
                <div>
                  <label htmlFor="calc-email" className="text-[10px] font-mono text-zinc-500 uppercase font-bold">Your Business Email</label>
                  <input
                    id="calc-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full bg-[#08080C] border border-white/5 focus:border-indigo-500/40 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 outline-none transition-colors mt-1"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-sans text-xs font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/10 cursor-pointer"
                >
                  <span>Request My Analytical Report</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="calculator-final-score"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10 space-y-6"
            >
              <div className="w-24 h-24 rounded-full bg-indigo-500/10 border border-indigo-400/30 ring-4 ring-indigo-500/10 flex items-center justify-center mx-auto relative shadow-inner">
                <span className="text-3xl font-sans font-black text-white">
                  {calculatedScore}
                </span>
                <span className="text-[10px] text-zinc-400 font-mono absolute bottom-1 text-center font-bold">
                  /100
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-center gap-1.5 text-emerald-400 text-sm font-bold font-mono">
                  <CheckCircle className="w-4 h-4" />
                  <span>Report Sent Successfully!</span>
                </div>
                <h4 className="text-white font-sans font-bold text-lg">
                  Grade: {calculatedScore >= 75 ? "Tier A Leadership" : calculatedScore >= 45 ? "Sparsely Visible" : "Critically Invisible"}
                </h4>
                <p className="text-zinc-400 text-xs max-w-sm mx-auto leading-relaxed">
                  Thank you, {name}. We are compiling your customized visibility PDF report and routing it directly to <strong className="text-white">{email}</strong>.
                </p>
              </div>

              <button
                onClick={handleReset}
                className="inline-flex items-center gap-2 text-xs font-mono font-bold text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Test Another Profile</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="border-t border-white/5 pt-4 text-[9px] font-mono text-zinc-500 flex justify-between uppercase">
        <span>Brandfra Authority Matrix</span>
        <span>Secure Data Guard</span>
      </div>
    </div>
  );
}
