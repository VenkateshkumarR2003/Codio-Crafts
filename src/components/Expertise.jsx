import React from 'react';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaServer, FaPalette, FaMobileAlt, FaShoppingBag, FaBullhorn } from 'react-icons/fa';

const expertise = [
  {
    id: '01',
    title: 'Frontend Development',
    desc: 'Pixel-perfect UIs with React, Next.js, GSAP & Framer Motion. Zero compromises on performance or accessibility.',
    icon: <FaLaptopCode className="text-white/90 group-hover:text-white" />,
    accent: '#3B82F6',
    tags: ['React', 'Next.js', 'TypeScript', 'GSAP'],
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: '02',
    title: 'Backend & APIs',
    desc: 'Scalable Node.js, REST & GraphQL APIs powering high-traffic applications with robust security.',
    icon: <FaServer className="text-white/90 group-hover:text-white" />,
    accent: '#8B5CF6',
    tags: ['Node.js', 'PostgreSQL', 'Redis', 'GraphQL'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: '03',
    title: 'UI/UX Design',
    desc: 'Research-driven design systems and intuitive interfaces that convert visitors into loyal customers.',
    icon: <FaPalette className="text-white/90 group-hover:text-white" />,
    accent: '#06B6D4',
    tags: ['Figma', 'Prototyping', 'Design Systems', 'Usability'],
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: '04',
    title: 'Mobile Applications',
    desc: 'Cross-platform iOS & Android apps with React Native that feel truly native and delight users.',
    icon: <FaMobileAlt className="text-white/90 group-hover:text-white" />,
    accent: '#F59E0B',
    tags: ['React Native', 'Expo', 'Firebase', 'App Store'],
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: '05',
    title: 'Ecommerce Websites',
    desc: 'Revenue-optimized online stores with seamless checkout, inventory management and marketing integrations.',
    icon: <FaShoppingBag className="text-white/90 group-hover:text-white" />,
    accent: '#10B981',
    tags: ['Shopify', 'WooCommerce', 'Stripe', 'Headless'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: '06',
    title: 'Digital Marketing',
    desc: 'Data-driven campaigns across Google, Meta, LinkedIn and email that maximize ROI and grow your customer base.',
    icon: <FaBullhorn className="text-white/90 group-hover:text-white" />,
    accent: '#EC4899',
    tags: ['Google Ads', 'Meta Ads', 'Email', 'Analytics'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

function ExpertiseCard({ item, index }) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={cardVariants}
      className="group relative rounded-3xl overflow-hidden cursor-default border border-white/[0.07] shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.6)] hover:-translate-y-1.5 transition-all duration-500"
      style={{ minHeight: '320px' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
        style={{ backgroundImage: `url(${item.image})` }}
      />

      {/* Dark gradient overlay — lighter on hover to reveal image */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/95 via-[#060608]/75 to-[#060608]/40 group-hover:from-[#060608]/90 group-hover:via-[#060608]/60 group-hover:to-[#060608]/25 transition-all duration-500" />

      {/* Accent color tint on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{ background: `linear-gradient(135deg, ${item.accent}22 0%, transparent 70%)` }}
      />

      {/* Top border accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-all duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)` }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full p-7" style={{ minHeight: '320px' }}>
        {/* Icon + Number row */}
        <div className="flex items-center justify-between mb-auto">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:-translate-y-0.5 group-hover:shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
            style={{ background: `${item.accent}20`, border: `1px solid ${item.accent}40` }}
          >
            {item.icon}
          </div>
          <span className="text-white/20 font-mono text-xs tracking-widest">{item.id}</span>
        </div>

        {/* Text — slides up on hover */}
        <div className="mt-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
          <h3 className="font-clash text-xl md:text-2xl font-semibold text-white mb-3 leading-tight">
            {item.title}
          </h3>
          {/* Description — hidden until hover */}
          <p className="text-white/65 text-sm leading-relaxed font-light opacity-0 group-hover:opacity-100 transition-opacity duration-400 max-h-0 group-hover:max-h-24 overflow-hidden transition-all">
            {item.desc}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-white/[0.07]">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full text-[10px] font-medium tracking-wide transition-all duration-300"
              style={{
                background: `${item.accent}15`,
                border: `1px solid ${item.accent}30`,
                color: `${item.accent}cc`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Expertise() {
  return (
    <section id="expertise" className="py-16 md:py-24 px-5 md:px-12 relative overflow-hidden bg-[#040406]">
      {/* Background ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#3B82F6]/4 rounded-full blur-[200px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#8B5CF6]/4 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 md:mb-16"
        >
          <p className="text-[#3B82F6] text-[11px] tracking-[0.25em] uppercase font-semibold mb-4 flex items-center gap-3">
            <span className="w-6 h-px bg-[#3B82F6]/50" /> What We Do Best
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="font-clash text-3xl md:text-5xl lg:text-5xl font-semibold text-white tracking-tight leading-tight">
              Our{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#06B6D4]">
                Expertise
              </span>
            </h2>
            <p className="text-white/40 text-sm md:text-base font-light max-w-sm leading-relaxed">
              A full suite of digital capabilities to take your vision from concept to launch.
            </p>
          </div>
        </motion.div>

        {/* Grid — 3 columns on large screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {expertise.map((item, index) => (
            <ExpertiseCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
