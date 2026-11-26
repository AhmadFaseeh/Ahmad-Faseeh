import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { SectionLabel, BrowserMockup, StitchBadge } from './Common';
import { PERSONAL_INFO } from '../utils/data';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#231709', '#a75d2b', '#c67d43', '#eadbcc']
      });
    } catch (e) {
      console.log('Confetti triggered', e);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSubmitting(true);
    setError('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || 'Send failed. Please use the email address instead.');
      }

      setIsSubmitted(true);
      triggerConfetti();
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setError(err?.message || 'Send failed. Please use the email address instead.');
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <section id="contact" className="section-container relative pt-32 pb-20 bg-sand-medium/30">
      <SectionLabel text="GET IN TOUCH // 08" className="mb-8" />
      <div className="text-center mb-16 relative">
        <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="font-display font-bold text-[clamp(52px,18vw,160px)] leading-[0.9] text-espresso-dark uppercase select-none"
        >
          <span className="block">LET'S</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-espresso-dark via-espresso-body to-bronze">BUILD</span>
        </motion.h2>
        <p className="text-espresso-body text-sm md:text-base font-sans mt-4 max-w-xl mx-auto font-medium">
          If something you are building needs a steady pair of hands, write to me. Tell me what hurts, and what you hope it feels like when it is done. I read every note.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">

        <div className="lg:col-span-5 space-y-6">

          <div className="p-5 sm:p-8 rounded-2xl bg-sand-card border border-sand-border shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-sand-border">
              <span className="font-mono text-xs uppercase tracking-widest text-espresso-dark font-bold">
                Direct Channels
              </span>
              <StitchBadge variant="green">Online</StitchBadge>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-espresso-muted block font-semibold">
                Primary Email
              </span>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-espresso-dark font-mono text-sm md:text-base font-semibold hover:text-bronze transition-colors break-all flex items-center gap-2"
              >
                <span>{PERSONAL_INFO.email}</span>
                <span className="text-bronze text-xs font-bold">↗</span>
              </a>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-espresso-muted block font-semibold">
                Phone / WhatsApp
              </span>
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="text-espresso-dark font-mono text-sm md:text-base font-semibold hover:text-bronze transition-colors flex items-center gap-2"
              >
                <span>+92 320 6493816</span>
                <span className="text-bronze text-xs font-bold">↗</span>
              </a>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-espresso-muted block font-semibold">
                Location & Coordinates
              </span>
              <p className="text-espresso-body font-mono text-sm font-medium">
                {PERSONAL_INFO.location}
              </p>
            </div>
            <div className="pt-4 border-t border-sand-border/60">
              <a
                href="/Muhammad_Ahmad_Fasih.pdf"
                download="Muhammad_Ahmad_Fasih.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-lg bg-sand-medium border border-sand-border hover:border-bronze text-espresso-dark font-mono text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-sand-badge/60 transition-all font-bold group shadow-sm cursor-pointer"
              >
                <span>Download Curriculum Vitae (PDF)</span>
                <span className="text-bronze group-hover:translate-y-0.5 transition-transform font-bold">↓</span>
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-4 rounded-xl bg-sand-card border border-sand-border hover:border-bronze text-espresso-dark font-mono text-xs uppercase tracking-widest flex items-center justify-between group transition-all font-bold shadow-sm"
            >
              <span>LinkedIn</span>
              <span className="text-bronze group-hover:translate-x-1 transition-transform font-bold">↗</span>
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="p-4 rounded-xl bg-sand-card border border-sand-border hover:border-bronze text-espresso-dark font-mono text-xs uppercase tracking-widest flex items-center justify-between group transition-all font-bold shadow-sm"
            >
              <span>GitHub</span>
              <span className="text-bronze group-hover:translate-x-1 transition-transform font-bold">↗</span>
            </a>
          </div>
        </div>
        <div className="lg:col-span-7">
          <BrowserMockup title="TERMINAL_MESSAGE_TRANSMISSION" className="w-full bg-sand-card border-sand-border">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-10 text-center flex flex-col items-center justify-center min-h-[380px]"
                >
                  <div className="w-16 h-16 rounded-full bg-sand-badge border border-bronze flex items-center justify-center mb-6 text-espresso-dark text-2xl font-bold shadow-md">
                    ✓
                  </div>
                  <h3 className="font-display font-bold text-3xl text-espresso-dark mb-2 uppercase">
                    I got your note.
                  </h3>
                  <p className="text-espresso-body font-sans text-sm max-w-sm mb-8 leading-relaxed font-medium">
                    Thank you for trusting me with it. I will write back soon.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 rounded-lg border border-sand-border-dark hover:border-bronze text-espresso-dark font-mono text-xs uppercase tracking-widest transition-all font-bold"
                  >
                    ← Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-6 md:p-8"
                >
                  <div className="mb-6 pb-3 border-b border-sand-border flex items-center justify-between text-[10px] font-mono text-espresso-muted uppercase tracking-widest font-semibold">
                    <span className="text-bronze font-bold">Write to me</span>
                  </div>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-[10px] font-mono uppercase tracking-widest text-espresso-muted mb-1.5 font-bold">
                        Your Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        placeholder="Full Name"
                        required
                        minLength={2}
                        maxLength={80}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-sand-medium/50 border border-sand-border focus:border-bronze focus:ring-2 focus:ring-bronze/20 rounded-lg px-4 py-3 text-base text-espresso-dark font-sans placeholder-espresso-muted/60 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-[10px] font-mono uppercase tracking-widest text-espresso-muted mb-1.5 font-bold">
                        Your Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="Email Address"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-sand-medium/50 border border-sand-border focus:border-bronze focus:ring-2 focus:ring-bronze/20 rounded-lg px-4 py-3 text-base text-espresso-dark font-sans placeholder-espresso-muted/60 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-message" className="block text-[10px] font-mono uppercase tracking-widest text-espresso-muted mb-1.5 font-bold">
                        Your Message *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        placeholder="Tell me about the product, the people using it, or the problem that will not leave you alone..."
                        required
                        minLength={10}
                        maxLength={4000}
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-sand-medium/50 border border-sand-border focus:border-bronze focus:ring-2 focus:ring-bronze/20 rounded-lg px-4 py-3 text-base text-espresso-dark font-sans placeholder-espresso-muted/60 outline-none resize-y transition-all"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full mt-4 py-3 rounded-lg bg-espresso-dark text-sand-badge font-mono text-xs uppercase tracking-widest font-bold hover:bg-bronze hover:text-white transition-all duration-300 shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          <span>Send the note</span>
                          <span>→</span>
                        </>
                      )}
                    </button>
                    {error && (
                      <p role="alert" className="text-rose-700 text-xs font-sans mt-2 text-center leading-relaxed">{error}</p>
                    )}
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </BrowserMockup>
        </div>
      </div>
    </section>
  );
};
export default Contact;
