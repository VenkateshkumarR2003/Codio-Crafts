import React from 'react';
import { motion } from 'framer-motion';

const items = [
  { name: 'Web Development', gradient: 'from-[#3B82F6] to-[#60A5FA]' },
  { name: 'Full Stack Projects', gradient: 'from-[#8B5CF6] to-[#A78BFA]' },
  { name: 'Ecommerce Websites', gradient: 'from-[#06B6D4] to-[#22D3EE]' },
  { name: 'Mobile Apps', gradient: 'from-[#F59E0B] to-[#FBBF24]' },
  { name: 'UI/UX Design', gradient: 'from-[#EC4899] to-[#F472B6]' },
  { name: 'SEO Optimization', gradient: 'from-[#10B981] to-[#34D399]' },
  { name: 'Branding', gradient: 'from-[#3B82F6] to-[#8B5CF6]' },
  { name: 'Logo Design', gradient: 'from-[#8B5CF6] to-[#EC4899]' },
  { name: 'Poster Design', gradient: 'from-[#06B6D4] to-[#10B981]' },
  { name: 'Digital Marketing', gradient: 'from-[#F59E0B] to-[#EC4899]' },
  { name: 'Social Media Growth', gradient: 'from-[#10B981] to-[#3B82F6]' },
  { name: 'AI Integrations', gradient: 'from-[#8B5CF6] to-[#06B6D4]' },
];

const Dot = () => (
  <span className="flex items-center justify-center w-4 h-4 mx-6 md:mx-10 flex-shrink-0">
    <span className="block w-2 h-2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] animate-pulse" />
  </span>
);

export default function Marquee() {
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden bg-[#020202] border-y border-white/[0.04] group py-1.5">
      {/* Glow lines */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6]/30 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#8B5CF6]/30 to-transparent" />

      {/* Hover ambient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#3B82F6]/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      {/* Fade masks */}
      <div className="absolute top-0 left-0 w-24 md:w-52 h-full bg-gradient-to-r from-[#020202] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-24 md:w-52 h-full bg-gradient-to-l from-[#020202] to-transparent z-10 pointer-events-none" />

      {/* Single marquee row - significantly faster duration (32s) */}
      <div className="overflow-hidden relative flex items-center py-5 md:py-6">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
          className="flex items-center w-max"
        >
          {doubled.map((item, i) => (
            <React.Fragment key={i}>
              <span 
                className={`font-clash text-[clamp(1.5rem,3.2vw,2.5rem)] font-bold uppercase tracking-wider transition-all duration-300 cursor-default whitespace-nowrap select-none flex items-center gap-1.5 ${
                  i % 2 === 0 
                    ? 'text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.15)]'
                    : `text-transparent bg-clip-text bg-gradient-to-r ${item.gradient} drop-shadow-[0_0_12px_rgba(59,130,246,0.1)]`
                } hover:scale-105`}
              >
                {item.name}
              </span>
              <Dot />
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
