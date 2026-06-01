import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const filters = ['All', 'Websites', 'Apps', 'Branding', 'Marketing'];

/* 2 real projects + 2 coming-soon cards */
const allProjects = [
  {
    id: 1,
    title: 'Sri & Shine Makeover',
    category: 'Websites',
    desc: 'A premium, elegant bridal makeup artist portfolio showcase designed with absolute luxury aesthetics and fluid loading.',
    tech: ['React', 'Tailwind CSS', 'Vercel'],
    image: '/64658.png',
    color: 'from-[#3B82F6]/30 to-[#8B5CF6]/20',
    accent: '#3B82F6',
    comingSoon: false,
    liveUrl: 'https://sri-and-shine-makeover.vercel.app/',
  },
  {
    id: 2,
    title: 'Drift Athletics',
    category: 'Marketing',
    desc: 'A premium headless Shopify storefront growth campaign engineered for high performance, smooth motion design, and high conversions.',
    tech: ['Next.js', 'Shopify', 'GSAP', 'Stripe'],
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
    color: 'from-[#8B5CF6]/30 to-[#3B82F6]/20',
    accent: '#8B5CF6',
    comingSoon: false,
    liveUrl: '#',
  },
  {
    id: 3,
    title: 'Coming Soon',
    category: 'Apps',
    desc: 'Our next high-performance mobile application is in the works. Stay tuned!',
    tech: [],
    color: 'from-white/[0.03] to-white/[0.01]',
    accent: '#10B981',
    comingSoon: true,
  },
  {
    id: 4,
    title: 'Coming Soon',
    category: 'Branding',
    desc: 'Crafting a premium brand visual ecosystem and design system.',
    tech: [],
    color: 'from-white/[0.03] to-white/[0.01]',
    accent: '#F59E0B',
    comingSoon: true,
  },
];

const ProjectCard = ({ project }) => {
  if (project.comingSoon) {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        transition={{ duration: 0.4 }}
        className="relative rounded-3xl overflow-hidden border border-dashed border-white/[0.08] bg-white/[0.015] aspect-[4/5] flex flex-col items-center justify-center gap-3 group hover:border-white/[0.15] hover:bg-white/[0.03] transition-all duration-500"
      >
        {/* Accent glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-3xl"
          style={{ background: `radial-gradient(180px circle at 50% 50%, ${project.accent}12 0%, transparent 70%)` }}
        />

        {/* Lock icon */}
        <div
          className="w-11 h-11 rounded-2xl flex items-center justify-center text-lg border transition-all duration-400 group-hover:scale-105"
          style={{ background: `${project.accent}15`, borderColor: `${project.accent}25` }}
        >
          🔒
        </div>

        <div className="text-center px-5">
          <h3 className="font-clash text-lg font-semibold text-white/40 mb-1 group-hover:text-white/70 transition-colors duration-300">
            {project.title}
          </h3>
          <p
            className="text-[10px] uppercase tracking-[0.2em] font-semibold"
            style={{ color: `${project.accent}80` }}
          >
            {project.category}
          </p>
          <p className="text-white/25 text-xs mt-2 font-light leading-relaxed max-w-[170px] mx-auto">
            {project.desc}
          </p>
        </div>

        {/* Animated badge */}
        <div
          className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full border text-[9px] uppercase tracking-[0.18em] font-bold"
          style={{ borderColor: `${project.accent}20`, color: `${project.accent}70` }}
        >
          In Progress
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.4 }}
      className="relative group rounded-3xl overflow-hidden bg-[#060608] border border-white/[0.08] aspect-[4/5] col-span-1 shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
    >
      {/* Background Project Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
        style={{ backgroundImage: `url(${project.image})` }}
      />

      {/* Glassmorphism Color Shimmer */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/75 to-[#060608]/20 group-hover:from-[#060608] group-hover:via-[#060608]/50 group-hover:to-transparent transition-all duration-500 z-10" />

      {/* Main card info always visible */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 z-20 transition-all duration-500">
        
        {/* Category & Badge */}
        <div className="flex items-center justify-between mb-2">
          <p className="text-[#3B82F6] text-[10px] tracking-widest uppercase font-bold">
            {project.category}
          </p>
          <span className="px-2 py-0.5 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/30 text-[#3B82F6] text-[9px] uppercase tracking-wider font-bold">
            Live Portfolio
          </span>
        </div>

        {/* Title */}
        <h3 className="font-clash text-xl font-bold text-white mb-2 leading-tight">
          {project.title}
        </h3>

        {/* Description & Tech stack (collapses / adjusts opacity) */}
        <p className="text-white/50 text-xs font-light mb-4 leading-relaxed line-clamp-3">
          {project.desc}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map(t => (
            <span key={t} className="px-2 py-0.5 rounded-full border border-white/10 bg-white/5 text-white/60 text-[9px] font-medium">
              {t}
            </span>
          ))}
        </div>

        {/* Live Project Click Button */}
        {project.liveUrl && (
          <a 
            href={project.liveUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] text-white py-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-2 hover:scale-[1.03] transition-transform duration-300 shadow-[0_4px_12px_rgba(59,130,246,0.3)]"
          >
            <span>Live Project</span>
            <span className="text-[10px]">↗</span>
          </a>
        )}
      </div>
    </motion.div>
  );
};

export default function Showcase() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All'
    ? allProjects
    : allProjects.filter(p => p.category === activeFilter || p.comingSoon);

  return (
    <section id="showcase" className="py-16 md:py-24 px-5 md:px-12 relative bg-[#040406]">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#3B82F6]/5 rounded-full blur-[200px]" />
        <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-[#8B5CF6]/5 rounded-full blur-[200px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <p className="text-[#3B82F6] text-[11px] tracking-[0.25em] uppercase font-semibold mb-4 flex items-center gap-3">
            <span className="w-6 h-px bg-[#3B82F6]/50" /> Selected Work
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="font-clash text-3xl md:text-5xl lg:text-5xl font-semibold text-white tracking-tight leading-tight">
              Case{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#06B6D4]">
                Studies
              </span>
            </h2>
            <p className="text-white/40 text-sm md:text-base font-light max-w-sm leading-relaxed">
              A curated selection of our most impactful digital experiences, crafted with precision.
            </p>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 border ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-[#2563EB] to-[#3B82F6] text-white border-transparent shadow-[0_0_18px_rgba(59,130,246,0.3)]'
                  : 'bg-white/[0.02] text-white/50 border-white/[0.06] hover:bg-white/[0.06] hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects grid — 4 columns on normal laptop screens, aspect 4/5 for space efficiency */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Future projects note */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center text-white/20 text-xs mt-12 font-light"
        >
          More projects will be added as we grow — stay tuned.
        </motion.p>
      </div>
    </section>
  );
}
