import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import Magnetic from './ui/Magnetic';

const slides = [
  {
    badge: 'Full Stack Development',
    headline: ['We Build Digital', 'Experiences That', 'Dominate.'],
    sub: 'High-performance web applications engineered for modern brands. We merge premium motion design with cutting-edge technology.',
    accent: '#3B82F6',
    gradA: '#0f1f42',
    gradB: '#060818',
  },
  {
    badge: 'Ecommerce & Branding',
    headline: ['World-Class Websites,', 'Apps &', 'Brands.'],
    sub: 'From ecommerce stores to brand identities — everything your business needs to stand out and scale in the digital age.',
    accent: '#8B5CF6',
    gradA: '#1a0f35',
    gradB: '#060510',
  },
  {
    badge: 'UI/UX & Motion Design',
    headline: ['Transforming Ideas Into', 'Premium Digital', 'Products.'],
    sub: 'Crafting immersive interfaces and cinematic animations that captivate your audience and elevate your brand perception.',
    accent: '#06B6D4',
    gradA: '#061a20',
    gradB: '#030b0e',
  },
  {
    badge: 'AI & Digital Marketing',
    headline: ['Creative Technology', 'Meets Business', 'Growth.'],
    sub: 'AI integrations, SEO optimisation and performance marketing strategies that drive measurable results and sustained growth.',
    accent: '#10B981',
    gradA: '#061a12',
    gradB: '#030d08',
  },
];

const floatingStats = [
  { label: 'Projects Delivered', value: '150+' },
  { label: 'Client Satisfaction', value: '98%' },
  { label: 'Years Experience', value: '5+' },
];

// Animated canvas background — no video loading needed
function HeroCanvas({ accent }) {
  const canvasRef = useRef(null);
  const animRef   = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h;
    const particles = [];

    const resize = () => {
      w = canvas.width  = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Create particles
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.5 + 0.3,
        dx: (Math.random() - 0.5) * 0.3,
        dy: -(Math.random() * 0.5 + 0.2),
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    let frame = 0;
    const hex = accent;
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // Ambient radial glow in centre
      const grd = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.65);
      grd.addColorStop(0, `rgba(${r},${g},${b},0.12)`);
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, w, h);

      // Drifting orb 1
      const t = frame * 0.008;
      const o1x = w * 0.3 + Math.sin(t) * w * 0.12;
      const o1y = h * 0.4 + Math.cos(t * 0.7) * h * 0.1;
      const g1 = ctx.createRadialGradient(o1x, o1y, 0, o1x, o1y, w * 0.28);
      g1.addColorStop(0, `rgba(${r},${g},${b},0.14)`);
      g1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      // Drifting orb 2 (purple)
      const o2x = w * 0.7 + Math.sin(t * 0.6 + 1) * w * 0.1;
      const o2y = h * 0.6 + Math.cos(t * 0.8) * h * 0.08;
      const g2 = ctx.createRadialGradient(o2x, o2y, 0, o2x, o2y, w * 0.22);
      g2.addColorStop(0, 'rgba(139,92,246,0.10)');
      g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      // Particles
      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.alpha * 0.6})`;
        ctx.fill();
      });

      frame++;
      animRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [accent]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: 'block' }}
    />
  );
}

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const heroRef = useRef(null);
  const { scrollY } = useScroll();
  const opacity    = useTransform(scrollY, [0, 600], [1, 0]);
  const scale      = useTransform(scrollY, [0, 600], [1, 0.95]);
  const yParallax  = useTransform(scrollY, [0, 800], [0, 70]);
  const cardY1     = useTransform(scrollY, [0, 800], [0, -45]);
  const cardY2     = useTransform(scrollY, [0, 800], [0, -80]);
  const cardY3     = useTransform(scrollY, [0, 800], [0, -55]);

  // Auto-advance slides
  useEffect(() => {
    const id = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  // Mouse reactive glow
  const handleMouseMove = useCallback((e) => {
    if (!heroRef.current) return;
    const { left, top } = heroRef.current.getBoundingClientRect();
    heroRef.current.style.setProperty('--mx', `${e.clientX - left}px`);
    heroRef.current.style.setProperty('--my', `${e.clientY - top}px`);
  }, []);

  const slide = slides[current];

  return (
    <motion.section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      style={{ opacity, scale, y: yParallax }}
      className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden"
    >
      {/* ── Animated canvas BG (instant — no loading) ── */}
      <div className="absolute inset-0 z-0" style={{ background: '#050507' }}>
        <AnimatePresence mode="sync">
          <motion.div
            key={`grad-${current}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at 30% 50%, ${slide.gradA} 0%, ${slide.gradB} 70%, #050507 100%)`,
            }}
          />
        </AnimatePresence>
        <HeroCanvas accent={slide.accent} />
      </div>

      {/* ── Overlays ── */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#050507]/30 via-transparent to-[#050507] pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#050507]/50 via-transparent to-transparent pointer-events-none" />

      {/* ── Mouse glow ── */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ background: 'radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(59,130,246,0.08) 0%, transparent 80%)' }}
      />

      {/* ── Grid lines (blueprint feel) ── */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* ── Main content ── */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 md:px-14 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center pt-28 pb-12">

        {/* LEFT */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">

          {/* Badge */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`badge-${current}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/[0.08] bg-white/[0.04] backdrop-blur-md mb-7"
            >
              <div
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: slide.accent, boxShadow: `0 0 8px ${slide.accent}` }}
              />
              <span className="text-white/60 text-[11px] font-medium tracking-[0.2em] uppercase">{slide.badge}</span>
            </motion.div>
          </AnimatePresence>

          {/* Headline */}
          <AnimatePresence mode="wait">
            <motion.h1
              key={`h1-${current}`}
              initial={{ opacity: 0, y: 44, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -24, filter: 'blur(4px)' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-clash text-[2.8rem] sm:text-[3.6rem] md:text-[4.8rem] lg:text-[5rem] leading-[1.02] tracking-[-0.03em] font-semibold text-white mb-6"
            >
              {slide.headline.map((line, li) => (
                <span key={li} className="block">
                  {li === 1 ? (
                    <span
                      className="text-transparent bg-clip-text"
                      style={{ backgroundImage: `linear-gradient(135deg, white 30%, ${slide.accent})` }}
                    >
                      {line}
                    </span>
                  ) : line}
                </span>
              ))}
            </motion.h1>
          </AnimatePresence>

          {/* Subtext */}
          <AnimatePresence mode="wait">
            <motion.p
              key={`sub-${current}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-white/55 text-base md:text-lg font-light leading-relaxed max-w-xl mb-9"
            >
              {slide.sub}
            </motion.p>
          </AnimatePresence>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto"
          >
            <Magnetic strength={14}>
              <button
                onClick={() => {
                  if (window.lenis) window.lenis.scrollTo('#showcase');
                  else document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-56 h-[50px] flex items-center justify-center relative group overflow-hidden rounded-full bg-gradient-to-b from-[#3B82F6] to-[#2563EB] text-white font-medium text-sm shadow-[0_0_28px_rgba(59,130,246,0.45)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.65)]"
              >
                <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 group-hover:left-[100%] transition-all duration-700 pointer-events-none" />
                <span className="relative z-10 flex items-center gap-2 justify-center">
                  View Our Work
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </span>
              </button>
            </Magnetic>

            <Magnetic strength={10}>
              <button
                onClick={() => {
                  if (window.lenis) window.lenis.scrollTo('#contact');
                  else document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-56 h-[50px] flex items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] backdrop-blur-md text-white font-medium text-sm transition-all duration-300 hover:bg-white/[0.08] hover:border-white/25"
              >
                Book a Consultation
              </button>
            </Magnetic>
          </motion.div>

          {/* Slide dots */}
          <div className="flex gap-2.5 mt-9">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all duration-400 ${i === current ? 'w-6 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/25 hover:bg-white/45'}`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT — Floating glassmorphism cards */}
        <div className="relative hidden lg:block h-[560px] w-full">

          {/* Analytics card */}
          <motion.div
            style={{ y: cardY1 }}
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-10 right-2 w-[300px] bg-white/[0.03] backdrop-blur-2xl border border-white/[0.07] rounded-3xl p-6 shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
          >
            <div className="flex justify-between items-center mb-5">
              <div className="text-white/70 font-medium text-sm">Audience Overview</div>
              <div className="px-2 py-1 rounded-full bg-[#10B981]/20 text-[#10B981] text-[11px] font-semibold">+24.5%</div>
            </div>
            <div className="flex items-end gap-2 h-20 mb-3">
              {[38, 58, 42, 78, 52, 88, 68].map((h, i) => (
                <div key={i} className="flex-1 bg-white/[0.04] rounded-t-sm relative overflow-hidden">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 1.2, delay: 0.6 + i * 0.08, ease: 'easeOut' }}
                    className="absolute bottom-0 w-full bg-gradient-to-t from-[#2563EB] to-[#60A5FA]"
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between text-[10px] text-white/30 font-mono">
              <span>Mon</span><span>Wed</span><span>Fri</span><span>Sun</span>
            </div>
          </motion.div>

          {/* Code snippet card */}
          <motion.div
            style={{ y: cardY2 }}
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute top-64 -left-2 w-[260px] bg-[#0A0A0F]/90 backdrop-blur-2xl border border-white/[0.07] rounded-2xl p-5 shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
          >
            <div className="flex gap-1.5 mb-4 border-b border-white/[0.06] pb-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            </div>
            <div className="font-mono text-[11px] space-y-1.5">
              <div><span className="text-[#C678DD]">const</span> <span className="text-[#61AFEF]">agency</span> <span className="text-white/60">= {'{'}</span></div>
              <div className="pl-4"><span className="text-[#E5C07B]">name</span><span className="text-white/60">: </span><span className="text-[#98C379]">'Codio Crafts'</span><span className="text-white/60">,</span></div>
              <div className="pl-4"><span className="text-[#E5C07B]">rating</span><span className="text-white/60">: </span><span className="text-[#D19A66]">5.0</span><span className="text-white/60">,</span></div>
              <div className="pl-4"><span className="text-[#E5C07B]">projects</span><span className="text-white/60">: </span><span className="text-[#D19A66]">150</span><span className="text-white/60">,</span></div>
              <div><span className="text-white/60">{'}'}</span></div>
            </div>
          </motion.div>

          {/* Performance card */}
          <motion.div
            style={{ y: cardY3 }}
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute top-8 left-6 w-[200px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.07] rounded-2xl p-4 flex items-center gap-3 shadow-[0_20px_48px_rgba(0,0,0,0.4)]"
          >
            <div className="relative w-12 h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0">
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3.5" />
                <motion.circle
                  cx="24" cy="24" r="20"
                  fill="none" stroke="#10B981" strokeWidth="3.5"
                  strokeDasharray="125"
                  initial={{ strokeDashoffset: 125 }}
                  animate={{ strokeDashoffset: 12 }}
                  transition={{ duration: 2, delay: 1, ease: 'easeOut' }}
                />
              </svg>
              <span className="text-white font-bold text-sm relative z-10">98</span>
            </div>
            <div>
              <div className="text-white/40 text-[10px] font-medium uppercase tracking-wider mb-1">Lighthouse</div>
              <div className="text-white text-xs font-semibold">Perfect Score</div>
            </div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute bottom-16 right-4 bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl px-5 py-4 flex gap-6"
          >
            {floatingStats.map(s => (
              <div key={s.label} className="flex flex-col items-center">
                <span className="font-clash text-xl font-semibold text-white">{s.value}</span>
                <span className="text-white/35 text-[9px] tracking-wider uppercase mt-0.5">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>


    </motion.section>
  );
}
