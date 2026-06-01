import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { 
    id: '01', 
    title: 'Discovery', 
    desc: 'Deep-dive into your vision, goals and audience. We ask the hard questions so we fully understand your business.',
    image: 'https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?q=80&w=800&auto=format&fit=crop',
    accent: '#3B82F6'
  },
  { 
    id: '02', 
    title: 'Strategy', 
    desc: 'Define the technical architecture and creative direction that aligns with your objectives and market positioning.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop',
    accent: '#8B5CF6'
  },
  { 
    id: '03', 
    title: 'Design', 
    desc: 'Craft pixel-perfect, intuitive interfaces in Figma. Every interaction and transition is designed with intent.',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=800&auto=format&fit=crop',
    accent: '#06B6D4'
  },
  { 
    id: '04', 
    title: 'Development', 
    desc: 'Translate designs into robust, performant code using the latest web technologies. Clean, scalable and tested.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
    accent: '#10B981'
  },
  { 
    id: '05', 
    title: 'Testing', 
    desc: 'Rigorous QA across devices, browsers and edge cases. Performance audits, accessibility checks and load testing.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop',
    accent: '#F59E0B'
  },
  { 
    id: '06', 
    title: 'Launch', 
    desc: 'Seamless deployment with zero downtime. We handle DNS, SSL, CDN and post-launch monitoring.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    accent: '#EC4899'
  },
  { 
    id: '07', 
    title: 'Optimization', 
    desc: 'Ongoing performance tuning, analytics-driven improvements and continuous delivery of new features.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    accent: '#3B82F6'
  },
];

export default function Process() {
  const containerRef = useRef(null);
  const scrollWrapperRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    let ctx;
    const timer = setTimeout(() => {
      ctx = gsap.context(() => {
        const scrollWidth = scrollWrapperRef.current?.scrollWidth || 0;
        const viewportWidth = window.innerWidth;
        const xToScroll = -(scrollWidth - viewportWidth + 96);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: `+=${scrollWidth}`,
            pin: true,
            scrub: 1.2,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          }
        });
        tl.to(scrollWrapperRef.current, { x: xToScroll, ease: 'none' });
        gsap.to(progressRef.current, {
          scaleX: 1,
          transformOrigin: 'left center',
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: `+=${scrollWidth}`,
            scrub: 1.2,
          }
        });
      });
    }, 400);
    return () => { clearTimeout(timer); ctx?.revert(); };
  }, []);

  return (
    <section id="process" ref={containerRef} className="h-screen bg-[#030305] relative overflow-hidden flex flex-col justify-center">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[300px] bg-[#3B82F6]/4 rounded-full blur-[150px]" />
      </div>

      {/* Header */}
      <div className="absolute top-24 left-6 md:left-12 z-20">
        <p className="text-[#3B82F6] text-[11px] tracking-[0.25em] uppercase font-semibold mb-4 flex items-center gap-3">
          <span className="w-6 h-px bg-[#3B82F6]/50" /> How We Work
        </p>
        <h2 className="font-clash text-3xl md:text-5xl lg:text-5xl font-semibold text-white tracking-tight leading-tight">
          The{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#06B6D4]">
            Process
          </span>
        </h2>
      </div>

      {/* Step counter */}
      <div className="absolute top-24 right-12 z-20 text-white/20 font-mono text-xs">
        {steps.length} STEPS
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-12 left-12 right-12 z-20">
        <div className="w-full h-px bg-white/[0.06] rounded-full overflow-hidden">
          <div ref={progressRef} className="h-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] scale-x-0 rounded-full" />
        </div>
      </div>

      {/* Horizontal scroll track */}
      <div ref={scrollWrapperRef} className="flex items-center h-[55vh] mt-28 pl-6 md:pl-12 w-max relative">
        {/* Background timeline line */}
        <div className="absolute top-1/2 left-0 w-full h-px bg-white/[0.06] -translate-y-1/2" />

        <div className="flex gap-12 md:gap-16 pr-[25vw] relative z-10">
          {steps.map((step, i) => (
            <div key={step.id} className="w-[280px] md:w-[350px] flex flex-col items-start group">
              {/* Node */}
              <div className="relative mb-8 translate-y-6">
                <div className="w-12 h-12 rounded-full border border-white/[0.08] bg-[#030305] flex items-center justify-center group-hover:border-[#3B82F6]/60 group-hover:shadow-[0_0_24px_rgba(59,130,246,0.3)] transition-all duration-500">
                  <span className="text-white/50 font-mono text-sm group-hover:text-white transition-colors duration-300">{step.id}</span>
                </div>
                {/* Connecting dot */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white/10 group-hover:bg-[#3B82F6] transition-colors duration-500" />
              </div>

              {/* Card (Fully redesigned with realistic process images just like expertise section) */}
              <div className="relative w-full rounded-3xl overflow-hidden border border-white/[0.06] group-hover:border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all duration-500 h-[220px] flex flex-col justify-between p-6">
                
                {/* Card Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                  style={{ backgroundImage: `url(${step.image})` }}
                />

                {/* Solid Dark Overlay */}
                <div className="absolute inset-0 bg-black/68 group-hover:bg-black/78 transition-colors duration-500 z-10" />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent transition-all duration-500 z-10 pointer-events-none" />

                {/* Top border line glow on hover */}
                <div 
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-all duration-500 z-20"
                  style={{ background: `linear-gradient(90deg, transparent, ${step.accent}, transparent)` }}
                />

                {/* Content */}
                <div className="relative z-20">
                  <h3 className="font-clash text-xl font-bold text-white mb-2 leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-[#60A5FA] transition-all duration-400">
                    {step.title}
                  </h3>
                  <p className="text-white/88 text-[12.5px] md:text-[13.5px] leading-relaxed font-light transition-colors duration-300">{step.desc}</p>
                </div>
                
                <div className="relative z-20 text-white/20 font-mono text-[10px] tracking-widest">{step.id}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
