import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaGithub, FaBehance, FaDribbble } from 'react-icons/fa';

const socials = [
  { icon: FaInstagram, href: 'https://www.instagram.com/codio_crafts?igsh=NTk0YzIwcHliNHhs', label: 'Instagram', color: '#E1306C' },
  { icon: FaLinkedinIn, href: '#', label: 'LinkedIn',  color: '#0A66C2' },
  { icon: FaGithub,    href: '#', label: 'GitHub',    color: '#ffffff' },
  { icon: FaBehance,   href: '#', label: 'Behance',   color: '#1769FF' },
  { icon: FaDribbble,  href: '#', label: 'Dribbble',  color: '#EA4C89' },
  { icon: FaFacebookF, href: '#', label: 'Facebook',  color: '#1877F2' },
];

const companyLinks = ['About Us', 'Our Work', 'Services', 'Process', 'Careers', 'Blog'];
const serviceLinks = ['Web Development', 'App Development', 'UI/UX Design', 'Branding', 'SEO', 'AI Integrations'];

const navHrefs = {
  'About Us': '#about', 'Our Work': '#showcase', 'Services': '#services',
  'Process': '#process', 'Careers': '#contact', 'Blog': '#',
  'Web Development': '#services', 'App Development': '#services',
  'UI/UX Design': '#services', 'Branding': '#services',
  'SEO': '#services', 'AI Integrations': '#services',
};

export default function Footer() {
  const footerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: footerRef, offset: ['start end', 'end end'] });
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const ctaY      = useTransform(scrollYProgress, [0, 1], [30, 0]);

  // Robust Lenis smooth scrolling helper
  const handleScroll = (e, id) => {
    e.preventDefault();
    if (window.lenis) {
      window.lenis.scrollTo(id);
    } else {
      document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer ref={footerRef} className="relative bg-[#020202] pt-24 pb-10 px-5 md:px-12 overflow-hidden border-t border-white/[0.04]">
      {/* Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-[#3B82F6] opacity-[0.03] blur-[180px] rounded-[100%]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.08] mix-blend-overlay" />
      </div>

      {/* Parallax wordmark watermark */}
      <motion.div
        style={{ y: wordmarkY }}
        className="absolute bottom-[-4%] left-1/2 -translate-x-1/2 w-full flex justify-center opacity-[0.016] select-none pointer-events-none overflow-hidden"
      >
        <span className="font-clash font-bold text-[18vw] leading-none whitespace-nowrap tracking-tight text-white">
          CODIO CRAFTS
        </span>
      </motion.div>

      <div className="max-w-[1400px] mx-auto relative z-10">

        {/* ── CTA Strip ── */}
        <motion.div
          style={{ y: ctaY }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 pb-20 border-b border-white/[0.05] flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div>
            <p className="text-white/35 text-xs tracking-[0.3em] uppercase mb-3">Ready to start?</p>
            <h3 className="font-clash text-3xl md:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.05]">
              Let's build something{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]">
                amazing
              </span>
              .
            </h3>
          </div>

          <div className="flex-shrink-0 flex flex-col sm:flex-row gap-3">
            <motion.a
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              onClick={(e) => handleScroll(e, '#contact')}
              className="relative overflow-hidden bg-gradient-to-r from-[#2563EB] to-[#3B82F6] text-white px-8 py-4 rounded-full font-medium text-[15px] shadow-[0_0_28px_rgba(59,130,246,0.35)] hover:shadow-[0_0_40px_rgba(59,130,246,0.55)] transition-shadow duration-400 group whitespace-nowrap text-center"
            >
              <span className="relative z-10">Start Your Project →</span>
              <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 group-hover:left-[100%] transition-all duration-700 pointer-events-none" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="https://wa.me/919626723127"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border border-white/[0.10] bg-white/[0.03] backdrop-blur-md text-white px-7 py-4 rounded-full font-medium text-[15px] hover:bg-white/[0.07] hover:border-white/25 transition-all duration-300 whitespace-nowrap"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-[#25D366]">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.118.553 4.107 1.52 5.832L0 24l6.335-1.502A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.008-1.368l-.36-.214-3.727.883.916-3.618-.235-.372A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182c5.43 0 9.818 4.388 9.818 9.818 0 5.43-4.388 9.818-9.818 9.818z" fillRule="evenodd"/>
              </svg>
              WhatsApp
            </motion.a>
          </div>
        </motion.div>

        {/* ── Main grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 mb-20">

          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="col-span-1 sm:col-span-2 lg:col-span-4 flex flex-col gap-7 lg:pr-10"
          >
            <div>
              <button
                onClick={() => {
                  if (window.lenis) window.lenis.scrollTo(0);
                  else window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="font-clash font-bold text-2xl text-white tracking-wide mb-4 hover:opacity-80 transition-opacity"
              >
                Codio <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] to-[#3B82F6]">Crafts</span>
              </button>
              <p className="text-white/38 text-[14px] font-light leading-[1.9] max-w-[300px]">
                A premium digital agency crafting immersive web experiences, robust applications and memorable brand identities. We build the future.
              </p>
            </div>

            {/* Socials — Scaled up as requested */}
            <div className="flex gap-3 flex-wrap">
              {socials.map(({ icon: Icon, href, label, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  className="w-12 h-12 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-white/40 hover:text-white transition-all duration-300 hover:border-white/20 hover:shadow-[0_6px_20px_rgba(0,0,0,0.3)]"
                  style={{ '--hoverColor': color }}
                >
                  <Icon className="text-[18px]" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Company links */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="col-span-1 lg:col-span-2 flex flex-col gap-4"
          >
            <h5 className="text-white text-[10px] tracking-[0.28em] uppercase font-semibold mb-1">Company</h5>
            {companyLinks.map((link) => (
              <a
                key={link}
                href={navHrefs[link] || '#'}
                onClick={(e) => {
                  const href = navHrefs[link];
                  if (href && href !== '#') {
                    handleScroll(e, href);
                  }
                }}
                className="text-[14px] text-white/38 font-light hover:text-white transition-colors duration-300 w-fit relative group"
              >
                {link}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-white/40 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </motion.div>

          {/* Service links */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="col-span-1 lg:col-span-2 flex flex-col gap-4"
          >
            <h5 className="text-white text-[10px] tracking-[0.28em] uppercase font-semibold mb-1">Services</h5>
            {serviceLinks.map((link) => (
              <a
                key={link}
                href="#services"
                onClick={(e) => handleScroll(e, '#services')}
                className="text-[14px] text-white/38 font-light hover:text-white transition-colors duration-300 w-fit relative group"
              >
                {link}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-white/40 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="col-span-1 sm:col-span-2 lg:col-span-4 flex flex-col gap-5 lg:pl-6"
          >
            <div>
              <h5 className="text-white text-[10px] tracking-[0.28em] uppercase font-semibold mb-3">Newsletter</h5>
              <p className="text-white/38 text-[14px] font-light leading-[1.7]">
                Studio updates, design insights and industry news. No spam, ever.
              </p>
            </div>
            <form
              className="relative flex items-center"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full bg-white/[0.03] border border-white/[0.07] rounded-full py-3.5 pl-5 pr-14 text-sm text-white placeholder:text-white/22 focus:outline-none focus:border-[#3B82F6]/40 focus:bg-[#3B82F6]/[0.03] transition-all duration-300"
              />
              <button
                type="submit"
                className="absolute right-1.5 w-9 h-9 rounded-full bg-gradient-to-br from-[#2563EB] to-[#3B82F6] flex items-center justify-center text-white text-sm hover:scale-110 transition-transform duration-200 shadow-[0_0_16px_rgba(59,130,246,0.3)]"
              >
                →
              </button>
            </form>
            <p className="text-white/18 text-[11px]">We respect your privacy. Unsubscribe anytime.</p>

            {/* Trust badge */}
            <div className="flex items-center gap-3 bg-white/[0.02] border border-white/[0.05] rounded-2xl p-4 mt-2">
              <div className="w-8 h-8 rounded-full bg-[#10B981]/15 flex items-center justify-center text-[#10B981] text-sm flex-shrink-0">✓</div>
              <div>
                <div className="text-white/70 text-xs font-semibold mb-0.5">100% On-Time Delivery</div>
                <div className="text-white/30 text-[11px]">All projects shipped on schedule</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/[0.07] to-transparent mb-8" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[12px] text-white/28 font-light">
          <div>© {new Date().getFullYear()} Codio Crafts Studio. All rights reserved.</div>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookies'].map(l => (
              <a key={l} href="#" className="hover:text-white transition-colors duration-200">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
