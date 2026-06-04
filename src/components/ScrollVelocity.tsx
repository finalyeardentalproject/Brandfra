import { useRef, useEffect } from "react";
import { motion, useScroll, useSpring, useTransform, useMotionValue, useVelocity, useAnimationFrame } from "framer-motion";

interface ScrollVelocityProps {
  baseVelocity?: number;
}

export default function ScrollVelocity({ baseVelocity = 1.2 }: ScrollVelocityProps) {
  const logos = [
    "/clients/techsha.svg",
    "/clients/sylora.svg",
    "/clients/atsverify.svg",
    "/clients/vibe.svg",
    "/clients/brandfra.svg",
    "/clients/client6.svg",
    "/clients/client7.svg"
  ];

  // Infinite looping text ticker effect logic
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false
  });

  const directionFactor = useRef<number>(1);
  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    // Dynamic speed based on users scrolling position
    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  // Calculate repeated logos to fill out screen buffer safely
  const repeatedLogos = [...logos, ...logos, ...logos, ...logos];

  const xTransform = useTransform(baseX, (v) => {
    // Loop mapping to avoid overflowing bounds
    const modX = (v % 50) - 50;
    return `${modX}%`;
  });

  return (
    <section className="py-16 bg-[#0A0A0A] border-y border-white/[0.05] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center mb-8">
        <span className="font-serif italic text-indigo-400 text-sm block mb-1">Collaborative Network</span>
        <h3 className="text-white font-sans font-extrabold text-xl md:text-2xl tracking-tighter">
          Trusted By Visionary Brands
        </h3>
        <p className="text-zinc-500 font-sans text-xs md:text-sm mt-1">
          We've helped founders, startups, and enterprises become impossible to ignore.
        </p>
      </div>

      <div className="relative flex flex-col justify-center items-center w-full mt-4">
        {/* Shadow Overlays to conceal margins */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10 pointer-events-none" />

        {/* Looping Row */}
        <div className="flex w-full overflow-hidden flex-nowrap py-3">
          <motion.div 
            className="flex gap-16 flex-nowrap items-center whitespace-nowrap"
            style={{ x: xTransform }}
          >
            {repeatedLogos.map((logo, i) => (
              <div 
                key={i} 
                className="flex items-center justify-center h-12 w-32 shrink-0 filter brightness-90 grayscale hover:brightness-100 hover:grayscale-0 transition-all duration-300 pointer-events-auto"
              >
                <img 
                  src={logo} 
                  alt={`Partner Brand logo ${i}`} 
                  className="max-h-8 max-w-full object-contain"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    // Fail-safe if SVGs fail to load
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
