import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Magnetic from './ui/Magnetic';

const navLinks = [
  { label: 'Services',     href: '#services'     },
  { label: 'Expertise',    href: '#expertise'    },
  { label: 'Work',         href: '#showcase'     },
  { label: 'About',        href: '#about'        },
  { label: 'Process',      href: '#process'      },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact',      href: '#contact'      },
];

export default function Navbar() {
  const [scrolled, setScrolled]           = useState(false);
  const [menuOpen, setMenuOpen]           = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      let current = '';
      navLinks.forEach(({ href }) => {
        const el = document.querySelector(href);
        if (el && window.scrollY >= el.offsetTop - 200) {
          current = href.substring(1);
        }
      });
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const scrollTo = (href) => {
    if (window.lenis) {
      window.lenis.scrollTo(href);
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="fixed top-4 left-0 right-0 z-[100] flex justify-center px-3 md:px-6"
        style={{ width: '100%' }}
      >
        <div
          className={`flex items-center justify-between w-full max-w-6xl transition-all duration-500 rounded-full px-4 md:px-6 ${
            scrolled
              ? 'py-2.5 bg-[#08080a]/90 backdrop-blur-[28px] border border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.9)]'
              : 'py-3 bg-white/[0.025] backdrop-blur-[16px] border border-white/[0.05] shadow-[0_8px_30px_rgba(0,0,0,0.3)]'
          }`}
        >
          {/* Logo */}
          <button
            className="font-clash font-bold text-base md:text-lg text-white hover:opacity-80 transition-opacity tracking-wide whitespace-nowrap flex-shrink-0"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Codio <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] to-[#3B82F6]">Crafts</span>
          </button>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navLinks.map(({ label, href }) => {
              const isActive = activeSection === href.substring(1);
              return (
                <li key={label}>
                  <button
                    onClick={() => scrollTo(href)}
                    className={`relative text-[12.5px] font-medium tracking-wide transition-all duration-300 py-1 whitespace-nowrap ${
                      isActive ? 'text-white' : 'text-white/50 hover:text-white'
                    }`}
                  >
                    {label}
                    <span className={`absolute bottom-0 left-0 h-[1.5px] rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]'
                        : 'w-0 group-hover:w-full bg-white/40'
                    }`} />
                  </button>
                </li>
              );
            })}
          </ul>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <Magnetic strength={10}>
              <button
                onClick={() => scrollTo('#contact')}
                className="hidden lg:block relative overflow-hidden bg-gradient-to-r from-[#2563EB] to-[#3B82F6] text-white px-5 py-2 rounded-full font-medium text-[12.5px] shadow-[0_0_20px_rgba(59,130,246,0.35)] transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] whitespace-nowrap group"
              >
                <span className="relative z-10">Start Project</span>
                <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12 group-hover:left-[100%] transition-all duration-700 pointer-events-none" />
              </button>
            </Magnetic>

            {/* Hamburger button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden relative z-[110] flex flex-col items-center justify-center w-9 h-9"
              aria-label="Toggle navigation menu"
            >
              <span className={`block h-[1.5px] w-4 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[1px]' : '-translate-y-[4px]'}`} />
              <span className={`block h-[1.5px] bg-white transition-all duration-300 ${menuOpen ? 'w-0 opacity-0' : 'w-3 opacity-100'}`} />
              <span className={`block h-[1.5px] w-4 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[1px]' : 'translate-y-[4px]'}`} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Full-screen mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 40px) 28px)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at calc(100% - 40px) 28px)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 40px) 28px)' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 w-screen h-screen z-[105] bg-[#050507]/97 backdrop-blur-2xl flex flex-col"
          >
            {/* Ambient glow */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#3B82F6]/8 rounded-full blur-[150px]" />
              <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-[#8B5CF6]/6 rounded-full blur-[120px]" />
            </div>

            {/* Top bar inside overlay */}
            <div className="relative z-10 flex items-center justify-between px-6 pt-6 pb-4">
              <span className="font-clash font-bold text-xl text-white">
                Codio <span className="text-[#3B82F6]">Crafts</span>
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-200"
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>

            {/* Nav links */}
            <div className="flex-1 flex flex-col items-start justify-center px-8 gap-2 relative z-10">
              {navLinks.map(({ label, href }, i) => (
                <motion.button
                  key={label}
                  initial={{ x: -40, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.5, ease: 'easeOut' }}
                  onClick={() => scrollTo(href)}
                  className="font-clash text-4xl sm:text-5xl text-white/70 font-semibold hover:text-white transition-all duration-300 tracking-tight py-2 group flex items-center gap-4"
                >
                  <span className="text-white/20 text-base font-mono tracking-widest group-hover:text-[#3B82F6] transition-colors duration-300">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {label}
                </motion.button>
              ))}
            </div>

            {/* Bottom CTA */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="relative z-10 px-8 pb-10"
            >
              <button
                onClick={() => scrollTo('#contact')}
                className="w-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] text-white py-4 rounded-2xl font-medium text-lg shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:scale-[1.02] transition-transform duration-300"
              >
                Start Your Project →
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
