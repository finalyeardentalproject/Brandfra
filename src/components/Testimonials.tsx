import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatarColor: string;
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonialsData: Testimonial[] = [
    {
      name: "Rahul Sharma",
      role: "Founder, TechSHA",
      quote: "Brandfra completely transformed our online presence. Within 90 days, our inbound leads doubled and our market positioning reached absolute authority status.",
      rating: 5,
      avatarColor: "from-indigo-600 to-purple-600"
    },
    {
      name: "Ananya Reddy",
      role: "CEO, SYLORA AI",
      quote: "Their focus on founder positioning gave us investment credibility that we never had before. Standardizing our personal brands alongside company visuals was a masterstroke.",
      rating: 5,
      avatarColor: "from-purple-600 to-fuchsia-600"
    },
    {
      name: "Karthik Varma",
      role: "Director, ATS Verify",
      quote: "From search capturing to performance systems, everything was executed with precision. They are not an agency; they are our complete growth integration department.",
      rating: 5,
      avatarColor: "from-indigo-500 to-violet-700"
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  return (
    <section id="testimonials" className="py-24 px-4 bg-[#0A0A0A] relative border-t border-white/[0.05]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(99,102,241,0.03)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-4">
            <span className="h-[1px] w-8 bg-indigo-500/40"></span>
            <span className="font-serif italic text-indigo-400 text-sm">Verified Credentials</span>
            <span className="h-[1px] w-8 bg-indigo-500/40"></span>
          </div>
          <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-full uppercase">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tighter text-white mt-4">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-zinc-400 text-xs md:text-sm mt-3 uppercase tracking-wider">
            Real businesses. Real growth. Real results.
          </p>
        </div>

        {/* Carousel Layout */}
        <div className="relative min-h-[300px] glass rounded-3xl p-8 md:p-12 backdrop-blur-md shadow-2xl flex flex-col justify-between">
          <Quote className="absolute top-6 right-8 w-16 h-16 text-indigo-500/8 pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(testimonialsData[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-500 stroke-yellow-500" />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-lg md:text-2xl font-serif font-medium text-white italic leading-relaxed">
                "{testimonialsData[activeIndex].quote}"
              </p>

              {/* Client Info Grid */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonialsData[activeIndex].avatarColor} flex items-center justify-center font-sans font-extrabold text-sm text-white shadow-lg shadow-indigo-500/10`}>
                  {testimonialsData[activeIndex].name.split(" ").map(w => w[0]).join("")}
                </div>
                <div>
                  <h4 className="text-white font-sans font-bold text-sm">
                    {testimonialsData[activeIndex].name}
                  </h4>
                  <p className="text-indigo-400 font-mono text-[10px] font-bold uppercase tracking-widest mt-0.5">
                    {testimonialsData[activeIndex].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Buttons */}
          <div className="flex justify-end gap-3 mt-8">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-white/10 hover:border-indigo-500/40 hover:text-indigo-400 text-zinc-400 flex items-center justify-center bg-zinc-950 transition-colors cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-white/10 hover:border-indigo-500/40 hover:text-indigo-400 text-zinc-400 flex items-center justify-center bg-zinc-950 transition-colors cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
