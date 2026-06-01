import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaWhatsapp, FaInstagram, FaMapMarkerAlt } from 'react-icons/fa';
import Magnetic from './ui/Magnetic';

const serviceOptions = [
  'Full Stack Development', 'Ecommerce Solutions', 'Mobile App Development',
  'UI/UX Design', 'Logo & Branding', 'Digital Marketing',
  'SEO Optimization', 'AI Integrations', 'Business Automation',
];

const budgetOptions = [
  'Under $1,000', '$1,000 – $5,000', '$5,000 – $15,000',
  '$15,000 – $50,000', '$50,000+',
];

const infoCards = [
  { icon: FaEnvelope, label: 'Email Us',       value: 'codiocrafts@gmail.com',  href: 'mailto:codiocrafts@gmail.com' },
  { icon: FaWhatsapp, label: 'WhatsApp',      value: '+91 96267 23127',        href: 'https://wa.me/919626723127' },
  { icon: FaInstagram, label: 'Instagram',     value: '@codio_crafts',          href: 'https://www.instagram.com/codio_crafts?igsh=NTk0YzIwcHliNHhs' },
  { icon: FaMapMarkerAlt, label: 'Location',       value: 'Available Worldwide',    sub: 'Remote-first studio' },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'
  const [formData, setFormData]   = useState({ name: '', email: '', service: '', budget: '', message: '' });

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();

    // Verify critical fields
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 5000);
      return;
    }

    setSubmitStatus('success');

    // Beautifully pre-formatted WhatsApp lead message
    const waMessage = encodeURIComponent(
      `Hello Codio Crafts! 🚀\n\n` +
      `*Name:* ${formData.name.trim()}\n` +
      `*Email:* ${formData.email.trim()}\n` +
      `*Service Required:* ${formData.service || 'Not specified'}\n` +
      `*Budget Range:* ${formData.budget || 'Not specified'}\n` +
      `*Project Details:* ${formData.message.trim()}`
    );

    const waUrl = `https://wa.me/919626723127?text=${waMessage}`;
    
    // Redirect after 1.5 seconds so user sees the inline success banner
    setTimeout(() => {
      window.open(waUrl, '_blank');
      setSubmitStatus(null);
      setFormData({ name: '', email: '', service: '', budget: '', message: '' });
    }, 1500);
  };

  const inputBase = "w-full bg-white/[0.025] border border-white/[0.07] rounded-xl px-5 py-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#3B82F6]/60 focus:bg-[#3B82F6]/[0.04] focus:shadow-[0_0_20px_rgba(59,130,246,0.10)] transition-all duration-300";

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-16 md:py-24 px-5 md:px-12 relative overflow-hidden bg-[#030303] min-h-screen flex items-center"
    >
      {/* Background orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-[-10%] w-[700px] h-[700px] bg-[#3B82F6]/4 rounded-full blur-[180px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#8B5CF6]/4 rounded-full blur-[150px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.08] mix-blend-overlay" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      </div>

      <div className="max-w-[1400px] mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-20 items-start">

        {/* LEFT — Info & heading */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col pt-4"
        >
          <p className="text-[#3B82F6] text-[11px] tracking-[0.25em] uppercase font-semibold mb-6 flex items-center gap-3">
            <span className="w-8 h-px bg-[#3B82F6]/50" /> Let's Talk
          </p>

          <h2 className="font-clash text-3xl md:text-5xl lg:text-5xl font-semibold text-white tracking-tight mb-6 leading-tight max-w-[520px]">
            Ready to build{' '}
            <br className="hidden lg:block" />
            <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-white via-[#e0e7ff] to-[#3B82F6]">
              something amazing?
            </span>
          </h2>

          <p className="text-white/45 text-base md:text-lg font-light leading-relaxed mb-10 max-w-[460px]">
            We are currently accepting new projects. Tell us about your vision and let's make it a reality together.
          </p>

          {/* Info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-[520px]">
            {infoCards.map(({ icon: Icon, label, value, sub, href }) => (
              <motion.div
                key={label}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                className="group bg-white/[0.02] border border-white/[0.05] p-5 rounded-2xl hover:bg-white/[0.05] hover:border-white/12 transition-all duration-400 shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
              >
                <div className="w-9 h-9 rounded-full bg-white/[0.04] flex items-center justify-center mb-3 text-sm group-hover:bg-[#3B82F6]/12 transition-colors duration-400">
                  <Icon className="text-white/60 group-hover:text-[#3B82F6] transition-colors duration-400 w-4 h-4" />
                </div>
                <h4 className="text-white/35 text-[10px] font-medium uppercase tracking-[0.2em] mb-1.5">{label}</h4>
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="text-sm font-clash text-white hover:text-[#3B82F6] transition-colors duration-200">
                    {value}
                  </a>
                ) : (
                  <p className="text-sm text-white/85">
                    {value}
                    {sub && <><br /><span className="text-white/40 text-xs">{sub}</span></>}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT — Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="relative group lg:mt-4"
        >
          {/* Glow behind card */}
          <div className="absolute inset-[-20px] bg-gradient-to-br from-[#3B82F6]/6 to-transparent rounded-[2.5rem] blur-3xl opacity-50 -z-10 group-hover:opacity-80 transition-opacity duration-700" />

          <form
            onSubmit={handleSubmit}
            className="bg-[#08080c]/90 backdrop-blur-2xl p-6 md:p-10 rounded-[2rem] border border-white/[0.07] flex flex-col gap-5 shadow-[0_40px_80px_rgba(0,0,0,0.6)] relative overflow-hidden"
          >
            {/* Top shimmer */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#3B82F6]/4 rounded-full blur-3xl pointer-events-none" />

            {/* Name + Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-white/35 text-[9px] tracking-[0.2em] uppercase font-bold">Name</label>
                <input
                  type="text" id="name" placeholder="Jane Doe" required
                  value={formData.name} onChange={handleChange}
                  className={inputBase}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-white/35 text-[9px] tracking-[0.2em] uppercase font-bold">Email</label>
                <input
                  type="email" id="email" placeholder="jane@company.com" required
                  value={formData.email} onChange={handleChange}
                  className={inputBase}
                />
              </div>
            </div>

            {/* Service */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="service" className="text-white/35 text-[9px] tracking-[0.2em] uppercase font-bold">Service Required</label>
              <div className="relative">
                <select
                  id="service"
                  value={formData.service} onChange={handleChange}
                  className={`${inputBase} appearance-none pr-10 cursor-pointer`}
                  style={{ background: 'rgba(255,255,255,0.025)' }}
                >
                  <option value="" style={{ background: '#08080c' }}>Select a service…</option>
                  {serviceOptions.map(s => <option key={s} value={s} style={{ background: '#08080c' }}>{s}</option>)}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none">▾</div>
              </div>
            </div>

            {/* Budget */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="budget" className="text-white/35 text-[9px] tracking-[0.2em] uppercase font-bold">Budget Range</label>
              <div className="flex flex-wrap gap-2">
                {budgetOptions.map(b => (
                  <button
                    key={b} type="button"
                    onClick={() => setFormData(prev => ({ ...prev, budget: b }))}
                    className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-all duration-250 border ${
                      formData.budget === b
                        ? 'bg-[#3B82F6]/20 border-[#3B82F6]/50 text-[#3B82F6]'
                        : 'bg-white/[0.02] border-white/[0.07] text-white/45 hover:bg-white/[0.05] hover:text-white/80'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-white/35 text-[9px] tracking-[0.2em] uppercase font-bold">Project Details</label>
              <textarea
                id="message" rows={4}
                placeholder="Tell us about your goals, timeline and vision…"
                value={formData.message} onChange={handleChange}
                className={`${inputBase} resize-none`}
              />
            </div>

            {/* Submit */}
            <Magnetic strength={4}>
              <button
                type="submit"
                className="w-full relative overflow-hidden bg-gradient-to-r from-[#2563EB] to-[#3B82F6] text-white py-4 rounded-xl font-bold text-xs tracking-wide shadow-[0_0_28px_rgba(59,130,246,0.2)] hover:scale-[1.01] hover:shadow-[0_12px_36px_rgba(59,130,246,0.45)] hover:-translate-y-0.5 transition-all duration-300 group mt-1"
              >
                <span className="relative z-10">Send to WhatsApp Chat →</span>
                <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 group-hover:left-[100%] transition-all duration-700 pointer-events-none" />
              </button>
            </Magnetic>

            {/* Inline success / failure feedback */}
            <AnimatePresence mode="wait">
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="flex items-center gap-3 bg-[#10B981]/10 border border-[#10B981]/20 rounded-xl px-4 py-3.5 mt-2"
                >
                  <div className="w-5 h-5 rounded-full bg-[#10B981]/20 flex items-center justify-center text-[#10B981] text-[10px] font-bold flex-shrink-0">✓</div>
                  <p className="text-[#10B981] text-xs font-semibold">Success! Opening secure WhatsApp chat...</p>
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="flex items-center gap-3 bg-[#EF4444]/10 border border-[#EF4444]/20 rounded-xl px-4 py-3.5 mt-2"
                >
                  <div className="w-5 h-5 rounded-full bg-[#EF4444]/20 flex items-center justify-center text-[#EF4444] text-[10px] font-bold flex-shrink-0">✕</div>
                  <p className="text-[#EF4444] text-xs font-semibold">Please fill out all required fields.</p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex items-center justify-center gap-2 text-white/20 text-[9px] uppercase tracking-[0.15em] font-semibold">
              🔒 Form submission directly initiates secure WhatsApp chat.
            </div>
          </form>
        </motion.div>

      </div>
    </section>
  );
}
