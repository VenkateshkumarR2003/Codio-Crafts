import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: '01',
    name: 'Full Stack Web Development',
    desc: 'End-to-end web applications built with React, Next.js, Node.js and modern databases. Performant, scalable and built to convert.',
    tech: ['React', 'Next.js', 'Node.js', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1800&auto=format&fit=crop',
  },
  {
    id: '02',
    name: 'Ecommerce Development',
    desc: 'Revenue-optimized online stores with seamless checkout, inventory management and marketing integrations.',
    tech: ['Shopify', 'WooCommerce', 'Stripe', 'Headless'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1800&auto=format&fit=crop',
  },
  {
    id: '03',
    name: 'Mobile App Development',
    desc: 'Cross-platform iOS & Android apps with React Native that feel truly native and delight users at every interaction.',
    tech: ['React Native', 'Expo', 'Firebase', 'App Store'],
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1800&auto=format&fit=crop',
  },
  {
    id: '04',
    name: 'UI/UX Design',
    desc: 'Research-driven design systems and interfaces that feel intuitive the moment users touch them. From wireframes to pixel-perfect prototypes.',
    tech: ['Figma', 'Prototyping', 'Design Systems', 'Usability'],
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1800&auto=format&fit=crop',
  },
  {
    id: '05',
    name: 'Logo & Brand Identity',
    desc: 'Visual identities that are memorable, timeless and tell your story without saying a word. Logo, color, typography and brand guidelines.',
    tech: ['Logo Design', 'Brand Strategy', 'Typography', 'Identity'],
    image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?q=80&w=1800&auto=format&fit=crop',
  },
  {
    id: '06',
    name: 'Poster & Social Media Design',
    desc: 'Scroll-stopping visual content for Instagram, LinkedIn, Facebook and beyond. Consistent, on-brand creatives that drive engagement.',
    tech: ['Social Graphics', 'Ad Creatives', 'Motion Graphics'],
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=1800&auto=format&fit=crop',
  },
  {
    id: '07',
    name: 'Digital Marketing',
    desc: 'Data-driven campaigns across Google, Meta, LinkedIn and email that maximize ROI and grow your customer base.',
    tech: ['Google Ads', 'Meta Ads', 'Email', 'Analytics'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1800&auto=format&fit=crop',
  },
  {
    id: '08',
    name: 'SEO Optimization',
    desc: 'Technical SEO, Core Web Vitals, content strategy and link building to dominate search rankings and drive organic traffic.',
    tech: ['Technical SEO', 'Content Strategy', 'Core Web Vitals', 'Schema'],
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=1800&auto=format&fit=crop',
  },
  {
    id: '09',
    name: 'AI Integrations',
    desc: 'Leverage OpenAI, Gemini and custom LLMs to build intelligent product features — chatbots, recommendation engines and automation.',
    tech: ['OpenAI', 'LangChain', 'RAG', 'Embeddings'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1800&auto=format&fit=crop',
  },
  {
    id: '10',
    name: 'Business Automation',
    desc: 'Workflow automation and integrations to eliminate repetitive tasks, reduce overhead and scale operations efficiently.',
    tech: ['Zapier', 'n8n', 'Make', 'Custom APIs'],
    image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=1800&auto=format&fit=crop',
  },
];

export default function Services() {
  const [activeService, setActiveService] = useState(0);
  const sectionRef    = useRef(null);
  const listRef       = useRef(null);
  const stickyPanelRef = useRef(null);

  // Expose active state changes to click actions on mobile
  const handleServiceClick = (idx) => {
    if (window.innerWidth < 1024) {
      setActiveService(prev => (prev === idx ? -1 : idx));
    } else {
      setActiveService(idx);
    }
  };

  /* Pin the right image panel while the left list scrolls — strictly on desktop viewports */
  useEffect(() => {
    let ctx;
    const timer = setTimeout(() => {
      ctx = gsap.context(() => {
        if (!listRef.current || !stickyPanelRef.current || !sectionRef.current) return;

        let mm = gsap.matchMedia();

        mm.add("(min-width: 1024px)", () => {
          const listH  = listRef.current.offsetHeight;
          const panelH = stickyPanelRef.current.offsetHeight;
          const pinDist = Math.max(0, listH - panelH);

          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: 'top 10%',
            end: () => `+=${pinDist}`,
            pin: stickyPanelRef.current,
            pinSpacing: false,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          });

          const items = listRef.current.querySelectorAll('[data-service-idx]');
          items.forEach((el, i) => {
            ScrollTrigger.create({
              trigger: el,
              start: 'top 55%',
              end: 'bottom 55%',
              onEnter: () => setActiveService(i),
              onEnterBack: () => setActiveService(i),
            });
          });
        });
      });
    }, 400);

    return () => { clearTimeout(timer); ctx?.revert(); };
  }, []);

  return (
    <section id="services" className="py-16 md:py-24 px-5 md:px-12 relative bg-[#040406]">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#3B82F6]/4 rounded-full blur-[200px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10" ref={sectionRef}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 md:mb-16"
        >
          <p className="text-[#3B82F6] text-[11px] tracking-[0.25em] uppercase font-semibold mb-4 flex items-center gap-3">
            <span className="w-6 h-px bg-[#3B82F6]/50" /> What We Offer
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="font-clash text-3xl md:text-5xl lg:text-5xl font-semibold text-white tracking-tight leading-tight">
              Our{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#06B6D4]">
                Services
              </span>
            </h2>
            <p className="text-white/40 text-sm md:text-base font-light max-w-sm leading-relaxed">
              Everything you need to build and grow a world-class digital brand.
            </p>
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-14 items-start">

          {/* LEFT — scrollable service list */}
          <div className="lg:w-1/2 w-full" ref={listRef}>
            {services.map((service, idx) => {
              const isActive = activeService === idx;
              return (
                <div
                  key={service.id}
                  data-service-idx={idx}
                  onMouseEnter={() => { if (window.innerWidth >= 1024) setActiveService(idx); }}
                  onClick={() => handleServiceClick(idx)}
                  className={`group cursor-pointer border-t border-white/[0.06] py-6 md:py-8 pl-4 transition-all duration-500 rounded-r-2xl ${
                    isActive 
                      ? 'bg-gradient-to-r from-[#3B82F6]/[0.03] via-transparent to-transparent border-l-2 border-[#3B82F6] opacity-100' 
                      : 'border-l-2 border-transparent opacity-30 hover:opacity-75 hover:bg-white/[0.01]'
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <span className={`text-xs mt-2 font-mono tracking-widest transition-colors duration-500 ${
                      isActive ? 'text-[#3B82F6] font-bold' : 'text-white/25'
                    }`}>{service.id}</span>

                    <div className="flex-1">
                      <h3 className={`font-clash text-xl md:text-2xl lg:text-2xl font-semibold transition-all duration-500 ${
                        isActive 
                          ? 'text-transparent bg-clip-text bg-gradient-to-r from-white to-[#60A5FA] drop-shadow-[0_0_8px_rgba(59,130,246,0.15)]' 
                          : 'text-white/70'
                      }`}>{service.name}</h3>

                      <motion.div
                        initial={false}
                        animate={{
                          height: isActive ? 'auto' : 0,
                          opacity: isActive ? 1 : 0,
                        }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="text-white/55 text-sm leading-relaxed pt-3 pb-3 max-w-md font-light">
                          {service.desc}
                        </p>

                        {/* MOBILE ONLY inline showcase image to prevent visual hiding */}
                        <div className="block lg:hidden my-4 w-full aspect-video rounded-2xl overflow-hidden border border-white/[0.08] relative bg-[#060608]">
                          {/* Corner brackets */}
                          <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-[#3B82F6]/60 rounded-tl-sm z-30 pointer-events-none" />
                          <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[#3B82F6]/60 rounded-tr-sm z-30 pointer-events-none" />
                          <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[#3B82F6]/60 rounded-bl-sm z-30 pointer-events-none" />
                          <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[#3B82F6]/60 rounded-br-sm z-30 pointer-events-none" />
                          
                          <img
                            src={service.image}
                            alt={service.name}
                            className="w-full h-full object-cover opacity-60"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#040406]/90 via-transparent to-transparent pointer-events-none" />
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {service.tech.map(t => (
                            <span key={t} className="px-2.5 py-1 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/8 text-[#3B82F6]/90 text-[10px] font-semibold tracking-wide">
                              {t}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    </div>

                    <div className="mt-2 flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full border border-white/5 bg-white/[0.02] group-hover:border-white/10 transition-colors duration-300">
                      <motion.span 
                        animate={{ rotate: isActive ? 45 : 0 }}
                        className={`text-lg font-light leading-none transition-colors duration-300 ${
                          isActive ? 'text-[#3B82F6]' : 'text-white/35 group-hover:text-white/70'
                        }`}
                        style={{ transformOrigin: 'center center', display: 'inline-block' }}
                      >
                        +
                      </motion.span>
                    </div>
                  </div>
                </div>
              );
            })}
            <div className="border-t border-white/[0.06] w-full" />
          </div>

          {/* RIGHT — sticky image panel with blueprint overlays (strictly desktop) */}
          <div
            className="hidden lg:block lg:w-1/2 relative"
            ref={stickyPanelRef}
            style={{ top: '10%', alignSelf: 'flex-start' }}
          >
            <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden border border-white/[0.08] shadow-[0_30px_60px_rgba(0,0,0,0.6)] bg-[#060608] relative">
              
              {/* Corner blueprint brackets */}
              <div className="absolute top-5 left-5 w-4 h-4 border-t-2 border-l-2 border-[#3B82F6]/60 rounded-tl-sm z-30 pointer-events-none" />
              <div className="absolute top-5 right-5 w-4 h-4 border-t-2 border-r-2 border-[#3B82F6]/60 rounded-tr-sm z-30 pointer-events-none" />
              <div className="absolute bottom-5 left-5 w-4 h-4 border-b-2 border-l-2 border-[#3B82F6]/60 rounded-bl-sm z-30 pointer-events-none" />
              <div className="absolute bottom-5 right-5 w-4 h-4 border-b-2 border-r-2 border-[#3B82F6]/60 rounded-br-sm z-30 pointer-events-none" />
              
              {/* Overlay blueprint grid */}
              <div className="absolute inset-0 z-10 pointer-events-none opacity-[0.04]"
                style={{
                  backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />

              <AnimatePresence mode="wait">
                {activeService !== -1 && (
                  <motion.div
                    key={activeService}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <img
                      src={services[activeService].image}
                      alt={services[activeService].name}
                      className="w-full h-full object-cover opacity-60"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#040406] via-[#040406]/30 to-transparent pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#040406]/40 to-transparent pointer-events-none" />

                    {/* Overlay label */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                      <div className="flex items-end justify-between">
                        <div>
                          <span className="text-[#3B82F6] text-[10px] uppercase tracking-[0.3em] font-bold block mb-2">
                            Service File // {services[activeService].id}
                          </span>
                          <h4 className="font-clash text-2xl text-white font-semibold leading-tight max-w-[80%]">
                            {services[activeService].name}
                          </h4>
                        </div>
                        <div className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/60 hover:bg-white/10 transition-colors duration-200 cursor-pointer">
                          ↗
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
