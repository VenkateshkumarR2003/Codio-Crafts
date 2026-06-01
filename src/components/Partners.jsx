import React from 'react';
import { motion } from 'framer-motion';

/*
  All logos are inline SVG paths — no external image loading needed.
  Grouped into two rows for bidirectional marquee.
  Logo sizes scaled up to w-10 h-10 (40px) for beautiful appeal.
*/
const row1 = [
  {
    name: 'React',
    color: '#61DAFB',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <ellipse cx="20" cy="20" rx="3.5" ry="3.5" fill="#61DAFB"/>
        <ellipse cx="20" cy="20" rx="18" ry="7" stroke="#61DAFB" strokeWidth="1.5" fill="none"/>
        <ellipse cx="20" cy="20" rx="18" ry="7" stroke="#61DAFB" strokeWidth="1.5" fill="none" transform="rotate(60 20 20)"/>
        <ellipse cx="20" cy="20" rx="18" ry="7" stroke="#61DAFB" strokeWidth="1.5" fill="none" transform="rotate(120 20 20)"/>
      </svg>
    ),
  },
  {
    name: 'Next.js',
    color: '#ffffff',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <circle cx="20" cy="20" r="17" fill="white"/>
        <path d="M14 28V13l16 19h-5L14 28z" fill="black"/>
        <path d="M26 13h-3v10l3-4V13z" fill="black"/>
      </svg>
    ),
  },
  {
    name: 'Node.js',
    color: '#339933',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <path d="M20 3L34 11v18L20 37 6 29V11L20 3z" fill="#339933"/>
        <path d="M20 3L34 11v18L20 37 6 29V11L20 3z" fill="none" stroke="#2d8a2d" strokeWidth="0.5"/>
        <text x="20" y="24" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">N</text>
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    color: '#3178C6',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <rect width="40" height="40" rx="4" fill="#3178C6"/>
        <path d="M8 21h6v12h4V21h6v-4H8v4z" fill="white"/>
        <path d="M24 29c1 1.5 2.5 2 4 2 1.8 0 3-0.8 3-2 0-1.5-1.5-2-3-2.5C26.5 26 25 25.5 25 24c0-1.2 1-2 2.5-2 1 0 2 0.5 2.7 1.2l2-2C31 19.8 29.5 19 27.5 19c-2.5 0-4.5 1.5-4.5 4 0 2.2 1.5 3 3.5 3.5 1.5 0.5 2.5 0.8 2.5 2 0 0.8-0.7 1.5-2 1.5-1.5 0-2.8-0.8-3.5-2L24 29z" fill="white"/>
      </svg>
    ),
  },
  {
    name: 'Tailwind',
    color: '#06B6D4',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <path d="M20 8C14.7 8 11.3 10.7 10 16c2-2.7 4.3-3.7 7-3 1.5 0.4 2.6 1.6 3.8 2.9C22.7 17.9 25 20 30 20c5.3 0 8.7-2.7 10-8-2 2.7-4.3 3.7-7 3-1.5-0.4-2.6-1.6-3.8-2.9C27.3 10.1 25 8 20 8z" fill="#06B6D4"/>
        <path d="M10 20c-5.3 0-8.7 2.7-10 8 2-2.7 4.3-3.7 7-3 1.5 0.4 2.6 1.6 3.8 2.9C12.7 29.9 15 32 20 32c5.3 0 8.7-2.7 10-8-2 2.7-4.3 3.7-7 3-1.5-0.4-2.6-1.6-3.8-2.9C17.3 22.1 15 20 10 20z" fill="#06B6D4"/>
      </svg>
    ),
  },
  {
    name: 'Figma',
    color: '#F24E1E',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <rect x="11" y="5" width="9" height="9" rx="4.5" fill="#F24E1E"/>
        <rect x="11" y="14" width="9" height="9" rx="0" fill="#FF7262"/>
        <rect x="20" y="14" width="9" height="9" rx="4.5" fill="#1ABCFE"/>
        <rect x="11" y="23" width="9" height="9" rx="0" fill="#0ACF83"/>
        <circle cx="24.5" cy="20" r="4.5" fill="#A259FF"/>
      </svg>
    ),
  },
  {
    name: 'Shopify',
    color: '#95BF47',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <path d="M30 12s-0.3-0.3-1-0.3c-0.4 0-1.5 0.1-2.3 0.4-0.5-1.3-1.4-2.5-3-2.5h-0.2C22.7 8.5 22 8 21.5 8c-3.7 0-5.5 4.7-6 7.2-1.4 0.4-2.5 0.8-2.5 0.8S12 16.4 12 17l-1 12.5h15.5L28 17c0 0-0.5-0.3-1.5-0.5.2-0.8.3-1.6.3-2.3 0-1.3-0.3-2.2-0.8-2.2z" fill="#95BF47"/>
        <path d="M26.5 14c-0.7 0.2-1.5 0.4-2.2 0.6 0-0.3 0-0.5 0-0.8 0-1.2-0.2-2.2-0.5-2.9 0.9 0.2 1.9 0.8 2.7 3.1z" fill="#5E8E3E"/>
        <path d="M20.8 9.6c0.2 0.3 0.3 0.7 0.3 1.2v0.2c-0.8 0.2-1.7 0.5-2.6 0.8C18.8 10.4 19.7 9.7 20.8 9.6z" fill="#5E8E3E"/>
      </svg>
    ),
  },
  {
    name: 'OpenAI',
    color: '#00A67E',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <circle cx="20" cy="20" r="16" stroke="#00A67E" strokeWidth="1.5" fill="none"/>
        <path d="M20 8a12 12 0 0 1 8.5 20.5M20 8a12 12 0 0 0-8.5 20.5" stroke="#00A67E" strokeWidth="1.5" fill="none"/>
        <circle cx="20" cy="20" r="4" fill="#00A67E"/>
        <path d="M11.5 14.5L20 20M28.5 14.5L20 20M20 20v8" stroke="#00A67E" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
];

const row2 = [
  {
    name: 'Firebase',
    color: '#FFCA28',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <path d="M10 32L14 14l6 6-10 12z" fill="#FFCA28"/>
        <path d="M10 32l8-18 4 8-12 10z" fill="#FFA000"/>
        <path d="M22 14l8 18-20-0 12-18z" fill="#FF6F00" fillOpacity="0.8"/>
        <path d="M14 14l6 4-2-10-4 6z" fill="#FFA000"/>
      </svg>
    ),
  },
  {
    name: 'Stripe',
    color: '#635BFF',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <rect width="40" height="40" rx="8" fill="#635BFF"/>
        <path d="M18.5 16c0-1.2 1-1.8 2.5-1.8 2.2 0 5 0.7 7 1.8V10c-2-0.8-4-1.2-7-1.2-5.8 0-9.5 3-9.5 8 0 7.8 10.8 6.5 10.8 9.8 0 1.5-1.2 2-3 2-2.6 0-5.8-1-8-2.5V32c2.2 0.8 4.5 1.3 8 1.3 6 0 10-3 10-8.2 0-8.4-10.8-7-10.8-9.1z" fill="white"/>
      </svg>
    ),
  },
  {
    name: 'Vercel',
    color: '#ffffff',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <path d="M20 6L37 34H3L20 6z" fill="white"/>
      </svg>
    ),
  },
  {
    name: 'MongoDB',
    color: '#47A248',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <path d="M20 4C16 12 13 18 13 24c0 4.5 3 8 7 8v-4c-2-1-3-2.5-3-4 0-4 2-8 3-11v3h0z" fill="#47A248"/>
        <path d="M20 4c4 8 7 14 7 20 0 4.5-3 8-7 8V4z" fill="#47A248" fillOpacity="0.7"/>
        <rect x="19" y="30" width="2" height="6" rx="1" fill="#B8860B"/>
      </svg>
    ),
  },
  {
    name: 'AWS',
    color: '#FF9900',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <path d="M12 22l-4 2 4 2 4-2-4-2zM20 22l-4 2 4 2 4-2-4-2zM28 22l-4 2 4 2 4-2-4-2z" fill="#FF9900"/>
        <path d="M8 20l12-6 12 6-12 6-12-6z" fill="none" stroke="#FF9900" strokeWidth="1.5"/>
        <path d="M8 26l12 6 12-6" stroke="#FF9900" strokeWidth="1.5" fill="none"/>
        <path d="M8 20v6M32 20v6M20 14v6" stroke="#FF9900" strokeWidth="1" strokeDasharray="2 2"/>
      </svg>
    ),
  },
  {
    name: 'GSAP',
    color: '#88CE02',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <rect width="40" height="40" rx="8" fill="#0e100f"/>
        <text x="20" y="26" textAnchor="middle" fill="#88CE02" fontSize="14" fontWeight="bold" fontFamily="monospace">GSAP</text>
      </svg>
    ),
  },
  {
    name: 'Supabase',
    color: '#3ECF8E',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <path d="M21 5L6 23h16V35l13-18H19V5z" fill="url(#sb)" />
        <defs>
          <linearGradient id="sb" x1="6" y1="5" x2="35" y2="35" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3ECF8E"/>
            <stop offset="1" stopColor="#1B9E6E"/>
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    name: 'Framer',
    color: '#0055FF',
    svg: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
        <path d="M10 8h20v12H20L10 8z" fill="#0055FF"/>
        <path d="M10 20h10l10 12H20L10 32V20z" fill="#0055FF" fillOpacity="0.7"/>
        <path d="M20 20l10 12H20V20z" fill="#0055FF" fillOpacity="0.4"/>
      </svg>
    ),
  },
];

function LogoBadge({ item }) {
  return (
    <div className="group flex items-center gap-4 px-6 py-4.5 rounded-[22px] border border-white/[0.06] bg-white/[0.02] backdrop-blur-md hover:border-white/20 hover:bg-white/[0.05] transition-all duration-400 cursor-default hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(0,0,0,0.3)] flex-shrink-0">
      <div className="flex-shrink-0 opacity-60 group-hover:opacity-100 transition-opacity duration-400">
        {item.svg}
      </div>
      <span
        className="font-clash font-semibold text-lg text-white/50 group-hover:text-white/95 transition-colors duration-400 whitespace-nowrap tracking-wide"
      >
        {item.name}
      </span>
    </div>
  );
}

function MarqueeRow({ items, direction = 1, speed = 35 }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden relative py-1">
      <motion.div
        animate={{ x: direction > 0 ? ['0%', '-50%'] : ['-50%', '0%'] }}
        transition={{ duration: speed, ease: 'linear', repeat: Infinity }}
        className="flex gap-5 w-max"
      >
        {doubled.map((p, i) => (
          <LogoBadge key={`${p.name}-${i}`} item={p} />
        ))}
      </motion.div>
    </div>
  );
}

export default function Partners() {
  return (
    <section className="py-16 md:py-20 relative overflow-hidden bg-[#030303]">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.07] mix-blend-overlay" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[2px] bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[2px] bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      </div>

      {/* Fade masks */}
      <div className="absolute top-0 left-0 w-28 md:w-52 h-full bg-gradient-to-r from-[#030303] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-28 md:w-52 h-full bg-gradient-to-l from-[#030303] to-transparent z-10 pointer-events-none" />

      {/* Heading */}
      <div className="max-w-7xl mx-auto px-5 md:px-12 relative z-10 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-bold mb-3">
            Technologies & Platforms We Master
          </p>
          <h2 className="font-clash text-3xl md:text-5xl font-semibold text-white mb-2 leading-tight">
            Built with the{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] to-[#06B6D4]">
              best tools
            </span>
          </h2>
        </motion.div>
      </div>

      {/* Two marquee rows (slightly faster, bigger items) */}
      <div className="flex flex-col gap-5 py-2">
        <MarqueeRow items={row1} direction={1}  speed={40} />
        <MarqueeRow items={row2} direction={-1} speed={45} />
      </div>
    </section>
  );
}
