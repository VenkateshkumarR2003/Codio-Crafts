import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const stats = [
  { value: 3, suffix: '', label: 'Projects Completed' },
  { value: 20, suffix: '+', label: 'Technologies Used' },
  { value: 2, suffix: '+', label: 'Years Experience' },
  { value: 5, suffix: '★', label: 'Star Rating' },
];

function CountUp({ target, suffix, duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Parallax strictly on desktop
  const y1 = useTransform(scrollYProgress, [0, 1], isMobile ? [0, 0] : [0, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], isMobile ? [0, 0] : [0, 30]);

  return (
    <section id="about" ref={containerRef} className="py-16 md:py-24 px-5 md:px-12 relative overflow-hidden bg-[#060608]">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-[#3B82F6]/4 rounded-full blur-[200px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#8B5CF6]/4 rounded-full blur-[200px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

        {/* LEFT */}
        <div className="col-span-12 lg:col-span-6 lg:pr-6">
          <p className="text-[#3B82F6] text-[11px] tracking-[0.25em] uppercase font-semibold mb-4 flex items-center gap-3">
            <span className="w-6 h-px bg-[#3B82F6]/50" /> The Studio
          </p>
          
          <h2 className="font-clash text-3xl md:text-5xl lg:text-5xl font-semibold text-white tracking-tight mb-6 leading-tight">
            Built by creators,{' '}
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] to-[#8B5CF6] italic">for creators.</span>
          </h2>

          <div className="flex flex-col gap-4 text-white/55 text-sm md:text-base font-light leading-relaxed">
            <p>
              We are an independent digital agency obsessed with craftsmanship. We don't believe in templates or shortcuts. Every pixel and every line of code we write is intentional — crafted to resonate with your audience on an emotional level.
            </p>
            <p>
              From fluid motion design to robust system architectures, our mission is to elevate ambitious brands into industry leaders through world-class design and technology.
            </p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-8 border-t border-white/[0.06]">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 * i, duration: 0.6 }}
                className="flex flex-col gap-1"
              >
                <span className="font-clash text-2xl md:text-4xl font-semibold text-white">
                  <CountUp target={stat.value} suffix={stat.suffix} />
                </span>
                <span className="text-[9px] tracking-wider uppercase text-white/35 font-medium">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* RIGHT — visual (made strictly responsive on all screens) */}
        <div className="col-span-12 lg:col-span-6 relative h-[360px] sm:h-[450px] lg:h-[500px] w-full mt-6 lg:mt-0 flex justify-center items-center overflow-hidden">
          
          {/* Main big image */}
          <motion.div 
            style={{ y: y1 }} 
            className="absolute top-[8%] right-[2%] w-[60%] sm:w-[68%] aspect-[4/5] rounded-3xl overflow-hidden border border-white/[0.08] shadow-2xl z-10"
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
              alt="Studio Team"
              className="w-full h-full object-cover opacity-70"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/90 via-[#060608]/40 to-transparent pointer-events-none" />
          </motion.div>

          {/* Overlapping bottom-left design systems image */}
          <motion.div 
            style={{ y: y2 }} 
            className="absolute bottom-[4%] left-[2%] w-[42%] sm:w-[46%] aspect-square rounded-3xl overflow-hidden border border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-20"
          >
            <img
              src="https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000&auto=format&fit=crop"
              alt="Design System"
              className="absolute inset-0 w-full h-full object-cover opacity-80"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/30 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 z-10">
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#3B82F6]/20 border border-[#3B82F6]/30 flex items-center justify-center mb-1.5">
                <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#3B82F6]" />
              </div>
              <h4 className="font-clash text-xs sm:text-base text-white leading-tight">Pixel Perfect</h4>
              <p className="text-[8px] sm:text-[10px] text-white/50 mt-0.5">Design Systems & UI Kits.</p>
            </div>
          </motion.div>

          {/* Floating trust badge */}
          <motion.div
            animate={isMobile ? {} : { y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[12%] left-[2%] z-30 bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-xl sm:rounded-2xl p-2.5 sm:p-3.5 flex items-center gap-2 sm:gap-3 shadow-xl"
          >
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#10B981]/25 flex items-center justify-center text-[10px] sm:text-xs text-[#10B981]">✓</div>
            <div>
              <div className="text-white text-[10px] sm:text-xs font-semibold">On-time delivery</div>
              <div className="text-white/40 text-[8px] sm:text-[9px]">100% of projects</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
