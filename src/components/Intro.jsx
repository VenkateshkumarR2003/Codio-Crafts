import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const panels = [
  {
    title: "We don't just build websites.",
    highlight: '',
    subtext: 'We architect immersive digital environments that leave a lasting impression on your audience.',
    image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=2000&auto=format&fit=crop',
    tag: 'Development',
    color: '#050507',
  },
  {
    title: 'We craft digital',
    highlight: 'identities.',
    subtext: 'Transforming complex business goals into elegant, high-performance visual ecosystems.',
    image: 'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?q=80&w=2000&auto=format&fit=crop',
    tag: 'Branding',
    color: '#090b14',
  },
  {
    title: 'Experiences that',
    highlight: 'elevate brands.',
    subtext: 'Seamlessly blending premium motion design with cutting-edge front-end technology.',
    image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=2000&auto=format&fit=crop',
    tag: 'Design',
    color: '#06050a',
  },
];

export default function Intro() {
  const containerRef  = useRef(null);
  const bgRef         = useRef(null);
  const imageRefs     = useRef([]);
  const textRefs      = useRef([]);
  const tagRefs       = useRef([]);

  const [activeSlide, setActiveSlide] = useState(0);

  // ScrollTrigger pinned parallax timeline for ALL screens
  useEffect(() => {
    let ctx;

    const timer = setTimeout(() => {
      ctx = gsap.context(() => {
        if (!containerRef.current) return;

        // Set initial states for panels 2 & 3 (with robust null/undefined guards)
        const t1 = textRefs.current[1];
        const t2 = textRefs.current[2];
        const img1 = imageRefs.current[1];
        const img2 = imageRefs.current[2];
        const tag1 = tagRefs.current[1];
        const tag2 = tagRefs.current[2];

        if (t1 && t2) gsap.set([t1, t2], { opacity: 0, y: 30 });
        if (img1 && img2) gsap.set([img1, img2], { opacity: 0, scale: 1.04 });
        if (tag1 && tag2) gsap.set([tag1, tag2], { opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: '+=200%',
            pin: true,
            scrub: 1.2,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              if (p < 0.35) setActiveSlide(0);
              else if (p < 0.75) setActiveSlide(1);
              else setActiveSlide(2);
            }
          },
        });

        // Panel 1 → 2 (defensive animation binding)
        if (textRefs.current[0] && imageRefs.current[0] && tagRefs.current[0] && img1 && t1 && tag1) {
          tl
            .to(bgRef.current, { backgroundColor: panels[1].color, duration: 1 }, 0)
            .to(textRefs.current[0], { opacity: 0, y: -30, duration: 0.8 }, 0.3)
            .to(imageRefs.current[0], { opacity: 0, scale: 0.95, duration: 0.8 }, 0.3)
            .to(tagRefs.current[0], { opacity: 0, duration: 0.5 }, 0.3)
            .to(img1, { opacity: 1, scale: 1, duration: 1 }, 0.8)
            .to(t1, { opacity: 1, y: 0, duration: 0.9 }, 0.9)
            .to(tag1, { opacity: 1, duration: 0.6 }, 1);
        }

        // Panel 2 → 3 (defensive animation binding)
        if (t1 && img1 && tag1 && img2 && t2 && tag2) {
          tl
            .to(bgRef.current, { backgroundColor: panels[2].color, duration: 1 }, 1.8)
            .to(t1, { opacity: 0, y: -30, duration: 0.8 }, 2.1)
            .to(img1, { opacity: 0, scale: 0.95, duration: 0.8 }, 2.1)
            .to(tag1, { opacity: 0, duration: 0.5 }, 2.1)
            .to(img2, { opacity: 1, scale: 1, duration: 1 }, 2.6)
            .to(t2, { opacity: 1, y: 0, duration: 0.9 }, 2.7)
            .to(tag2, { opacity: 1, duration: 0.6 }, 2.8);
        }
      });
    }, 400);

    return () => {
      clearTimeout(timer);
      ctx?.revert();
    };
  }, []);

  return (
    <section
      id="intro"
      ref={containerRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Dynamic BG */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0"
        style={{ backgroundColor: panels[0].color }}
      />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.08] mix-blend-overlay z-0 pointer-events-none" />

      {/* Section label */}
      <div className="absolute top-8 md:top-16 left-6 md:left-12 z-20 flex items-center gap-4">
        <div className="w-8 md:w-12 h-px bg-gradient-to-r from-[#3B82F6] to-transparent" />
        <span className="text-white/50 uppercase tracking-[0.28em] text-[10px] md:text-xs font-semibold">Our Craft</span>
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 flex flex-col items-center gap-6 md:gap-12 pt-14 md:pt-20">

        {/* Image Area — Sized strictly on mobile to avoid overflows */}
        <div className="w-full flex justify-center">
          <div className="w-full max-w-[300px] xs:max-w-[380px] md:max-w-[760px] aspect-video rounded-[1.5rem] md:rounded-[2rem] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.6)] border border-white/[0.06] relative bg-[#111]">
            {panels.map((panel, i) => (
              <img
                key={i}
                ref={el => (imageRefs.current[i] = el)}
                src={panel.image}
                alt={panel.tag}
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  opacity: i === 0 ? 1 : 0,
                  transformOrigin: 'center center'
                }}
                loading="lazy"
              />
            ))}
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent z-10" />

            {/* Tag badges */}
            {panels.map((panel, i) => (
              <div
                key={i}
                ref={el => (tagRefs.current[i] = el)}
                className="absolute bottom-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.06] backdrop-blur-md"
                style={{ opacity: i === 0 ? 1 : 0 }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] animate-pulse" />
                <span className="text-white/70 text-[10px] uppercase tracking-[0.2em] font-semibold">{panel.tag}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Caption Area */}
        <div className="w-full flex justify-center">
          <div className="relative w-full max-w-3xl min-h-[90px] md:min-h-[140px] flex items-start justify-center">
            {panels.map((panel, i) => (
              <div
                key={i}
                ref={el => (textRefs.current[i] = el)}
                className="absolute inset-0 flex flex-col items-center text-center px-4"
                style={{ opacity: i === 0 ? 1 : 0 }}
              >
                <h2 className="font-clash text-[1.35rem] sm:text-[2.2rem] md:text-[3rem] lg:text-[4rem] font-semibold text-white tracking-tight leading-[1.1] mb-2 md:mb-3">
                  {panel.title}{' '}
                  {panel.highlight && (
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#93C5FD] to-[#3B82F6] italic">
                      {panel.highlight}
                    </span>
                  )}
                </h2>
                <p className="text-white/60 text-[11px] sm:text-sm md:text-base lg:text-lg font-light leading-relaxed max-w-2xl">
                  {panel.subtext}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Panel progress dots */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {panels.map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
              activeSlide === i ? 'w-5 bg-[#3B82F6]' : 'bg-white/20'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
