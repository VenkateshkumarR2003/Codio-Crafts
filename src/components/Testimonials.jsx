import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    quote: "Codio Crafts did an absolutely phenomenal job on my makeup artist portfolio! The design is stunningly elegant, and the performance is incredibly fast. I've already received so many compliments and new bookings!",
    name: 'Sridharani Gunasekaran', 
    role: 'Founder & Artist', 
    company: 'Sri & Shine Makeover',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop', 
    rating: 5,
  },
  {
    id: 2,
    quote: "A masterclass in digital design. They understood our complex SaaS requirements and delivered an interface that is beautiful and incredibly performant.",
    name: 'David Chen', role: 'Founder & CEO', company: 'Aura Sync',
    image: 'https://i.pravatar.cc/150?img=11', rating: 5,
  },
  {
    id: 3,
    quote: "Their technical prowess combined with artistic vision is rare. They delivered well beyond our expectations and created an experience our users absolutely love.",
    name: 'Elena Rodriguez', role: 'Product Lead', company: 'Nexus FinTech',
    image: 'https://i.pravatar.cc/150?img=5', rating: 5,
  },
  {
    id: 4,
    quote: "We needed a complete rebrand and ecommerce overhaul — Codio Crafts nailed both. Our conversion rate increased by 340% within the first month of launch.",
    name: 'Marcus Williams', role: 'Founder', company: 'Drift Athletics',
    image: 'https://i.pravatar.cc/150?img=12', rating: 5,
  },
  {
    id: 5,
    quote: "The AI integration they built for our customer support platform reduced our ticket volume by 60%. Exceptional engineering and seamless communication throughout.",
    name: 'Priya Sharma', role: 'CTO', company: 'VaultAI',
    image: 'https://i.pravatar.cc/150?img=16', rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!paused) {
      intervalRef.current = setInterval(() => {
        setCurrent(prev => (prev + 1) % testimonials.length);
      }, 5500);
    }
    return () => clearInterval(intervalRef.current);
  }, [paused]);

  const handlePrev = () => {
    setCurrent(prev => (prev - 1 + testimonials.length) % testimonials.length);
    clearInterval(intervalRef.current);
    setPaused(false);
  };

  const handleNext = () => {
    setCurrent(prev => (prev + 1) % testimonials.length);
    clearInterval(intervalRef.current);
    setPaused(false);
  };

  const goTo = (i) => {
    setCurrent(i);
    clearInterval(intervalRef.current);
    setPaused(false);
  };

  return (
    <section id="testimonials" className="py-16 md:py-24 px-6 md:px-12 relative overflow-hidden bg-[#040406]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#8B5CF6]/5 rounded-full blur-[180px]" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/6 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/6 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.8 }} 
          className="text-center mb-12"
        >
          <p className="text-[#8B5CF6] text-[11px] tracking-[0.25em] uppercase font-semibold mb-4 flex items-center justify-center gap-3">
            <span className="w-6 h-px bg-[#8B5CF6]/50" /> Client Love <span className="w-6 h-px bg-[#8B5CF6]/50" />
          </p>
          <h2 className="font-clash text-3xl md:text-5xl lg:text-5xl font-semibold text-white tracking-tight">
            What Our Clients Say
          </h2>
        </motion.div>

        {/* Carousel Area */}
        <div 
          className="relative px-0 md:px-16"
          onMouseEnter={() => setPaused(true)} 
          onMouseLeave={() => setPaused(false)}
        >
          {/* Desktop Floating Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 hidden md:flex w-12 h-12 rounded-full border border-white/10 bg-white/[0.02] items-center justify-center text-white/50 hover:text-white hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/10 transition-all duration-300 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)] group z-20"
            aria-label="Previous Testimonial"
          >
            <span className="group-hover:-translate-x-0.5 transition-transform duration-250 font-bold text-sm">←</span>
          </button>

          {/* Desktop Floating Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 hidden md:flex w-12 h-12 rounded-full border border-white/10 bg-white/[0.02] items-center justify-center text-white/50 hover:text-white hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/10 transition-all duration-300 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)] group z-20"
            aria-label="Next Testimonial"
          >
            <span className="group-hover:translate-x-0.5 transition-transform duration-250 font-bold text-sm">→</span>
          </button>

          {/* Testimonial Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative bg-white/[0.02] backdrop-blur-2xl border border-white/[0.08] rounded-[2rem] p-8 md:p-12 overflow-hidden shadow-[0_24px_50px_rgba(0,0,0,0.5)]"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />
              <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-[#8B5CF6]/6 rounded-full blur-[80px] pointer-events-none" />
              <div className="absolute top-6 right-10 font-clash text-[120px] leading-none text-white/[0.03] font-bold select-none pointer-events-none">"</div>

              <div className="relative z-10">
                {/* Rating stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <span key={i} className="text-[#F59E0B] text-xs">★</span>
                  ))}
                </div>
                {/* Quote */}
                <p className="text-white/85 text-base sm:text-lg md:text-xl font-light leading-[1.65] mb-8 italic max-w-4xl">
                  "{testimonials[current].quote}"
                </p>
                {/* Client Profile */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/15 flex-shrink-0 bg-[#111]">
                    <img src={testimonials[current].image} alt={testimonials[current].name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div>
                    <h4 className="font-clash text-base text-white font-semibold leading-tight">{testimonials[current].name}</h4>
                    <p className="text-white/40 text-xs mt-1">{testimonials[current].role} · <span className="text-[#8B5CF6]/85 font-medium">{testimonials[current].company}</span></p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Desktop Dots Indicator */}
          <div className="hidden md:flex items-center justify-center gap-2.5 mt-8">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => goTo(i)} aria-label={`Testimonial ${i + 1}`}
                className={`rounded-full transition-all duration-400 ${current === i ? 'w-6 h-1.5 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]' : 'w-1.5 h-1.5 bg-white/15 hover:bg-white/30'}`}
              />
            ))}
          </div>

          {/* Mobile Arrows + Dots Bar */}
          <div className="flex items-center justify-between mt-8 md:hidden px-2">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.02] flex items-center justify-center text-white/50 hover:text-white"
              aria-label="Previous"
            >
              ←
            </button>
            
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => goTo(i)} aria-label={`Testimonial ${i + 1}`}
                  className={`rounded-full transition-all duration-400 ${current === i ? 'w-5 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]' : 'w-1 h-1 bg-white/15'}`}
                />
              ))}
            </div>
            
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.02] flex items-center justify-center text-white/50 hover:text-white"
              aria-label="Next"
            >
              →
            </button>
          </div>

          {/* Index Counter */}
          <div className="text-center mt-4 text-white/20 text-[10px] tracking-widest font-mono select-none">
            {String(current + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
          </div>
        </div>
      </div>
    </section>
  );
}
