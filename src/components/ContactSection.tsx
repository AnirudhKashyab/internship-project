import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { SITE_META } from '../data/projectData';
import { MagneticButton } from './MagneticButton';

export function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [formState, setFormState] = useState({ name: '', org: '', message: '' });

  const copyValue = async (text: string, key: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Fallback ignored cleanly
    }
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Engineering Enquiry — ${formState.org || formState.name || 'Fours EPCM Showcase'}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nOrganization: ${formState.org}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:${SITE_META.email}?subject=${subject}&body=${body}`;
    setModalOpen(false);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#C5CDD5]/10 bg-[#080B10] py-28 sm:py-36"
    >
      <div className="pointer-events-none absolute inset-0 blueprint-grid opacity-30" />
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-[540px] w-[900px] -translate-x-1/2 rounded-full opacity-40"
        style={{
          background:
            'radial-gradient(ellipse, rgba(0,200,255,0.12) 0%, rgba(16,43,64,0.18) 42%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="border border-[#C5CDD5]/14 bg-[#0B1119]/85 p-8 backdrop-blur-md sm:p-12 lg:p-16 reticle-corners">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left Call-to-Action */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between lg:col-span-7"
            >
              <div>
                <div className="mb-6 flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#00C8FF] uppercase">
                  <span className="h-[1px] w-8 bg-[#00C8FF]" />
                  <span>07 // Connect</span>
                </div>

                <h2 className="font-display text-[clamp(2.3rem,5.2vw,4.8rem)] font-semibold uppercase leading-[0.94] tracking-[-0.03em] text-[#F4F7FA]">
                  Have An Engineering
                  <span className="mt-1 block text-metallic">
                    Challenge<span className="text-[#00C8FF]">?</span>
                  </span>
                </h2>

                <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#C5CDD5]/85 sm:text-base">
                  Connect with Fours EPCM to explore engineering and project consultancy services.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <MagneticButton
                  href={SITE_META.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 bg-[#00C8FF] px-7 py-3.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-[#080B10] uppercase transition-all duration-300 hover:bg-[#38d5ff] hover:shadow-[0_0_28px_rgba(0,200,255,0.4)]"
                >
                  <span>Visit Fours EPCM</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>

                <MagneticButton
                  onClick={() => setModalOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-3 border border-[#C5CDD5]/30 bg-[#101720]/70 px-7 py-3.5 font-mono text-[11px] tracking-[0.2em] text-[#F4F7FA] uppercase transition-all duration-300 hover:border-[#00C8FF] hover:bg-[#102B40]/60"
                >
                  <Mail className="h-3.5 w-3.5 text-[#00C8FF]" />
                  <span>Contact The Team</span>
                </MagneticButton>
              </div>
            </motion.div>

            {/* Right Verified Contact Details */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between divide-y divide-[#C5CDD5]/12 border-t border-[#C5CDD5]/12 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-12"
            >
              {/* Address */}
              <div className="pb-6 pt-6 lg:pt-0">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#00C8FF] uppercase">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Registered Office</span>
                </div>
                <address className="mt-3 not-italic text-sm leading-relaxed text-[#C5CDD5]">
                  {SITE_META.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              {/* Email */}
              <div className="py-6">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#00C8FF] uppercase">
                  <Mail className="h-3.5 w-3.5" />
                  <span>Email</span>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="font-mono text-base text-[#F4F7FA] transition-colors hover:text-[#00C8FF]"
                  >
                    {SITE_META.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(SITE_META.email, 'email')}
                    className="inline-flex cursor-pointer items-center gap-1.5 border border-[#C5CDD5]/20 px-2.5 py-1.5 font-mono text-[9px] tracking-[0.16em] text-[#C5CDD5] uppercase transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF]"
                    aria-label="Copy email address"
                  >
                    {copiedKey === 'email' ? (
                      <>
                        <Check className="h-3 w-3 text-[#00C8FF]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone */}
              <div className="pt-6">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#00C8FF] uppercase">
                  <Phone className="h-3.5 w-3.5" />
                  <span>Phone</span>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <a
                    href={SITE_META.phoneHref}
                    className="font-mono text-base text-[#F4F7FA] transition-colors hover:text-[#00C8FF]"
                  >
                    {SITE_META.phone}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(SITE_META.phone, 'phone')}
                    className="inline-flex cursor-pointer items-center gap-1.5 border border-[#C5CDD5]/20 px-2.5 py-1.5 font-mono text-[9px] tracking-[0.16em] text-[#C5CDD5] uppercase transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF]"
                    aria-label="Copy phone number"
                  >
                    {copiedKey === 'phone' ? (
                      <>
                        <Check className="h-3 w-3 text-[#00C8FF]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Contact Mailto Composer Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#06090D]/90 p-4 backdrop-blur-xl"
            onClick={() => setModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Contact Fours EPCM"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg border border-[#C5CDD5]/20 bg-[#0D141D] p-7 sm:p-9 reticle-corners"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#C5CDD5]/12 pb-4">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.22em] text-[#00C8FF] uppercase">
                    Direct Email Draft
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-medium text-[#F4F7FA]">
                    Contact Fours EPCM
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#C5CDD5]/20 text-[#C5CDD5] hover:border-[#00C8FF] hover:text-[#00C8FF]"
                  aria-label="Close contact dialog"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleInquirySubmit} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[10px] tracking-[0.18em] text-[#8995A3] uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder="Enter your name"
                    className="mt-2 w-full border border-[#C5CDD5]/18 bg-[#080B10] px-4 py-3 text-sm text-[#F4F7FA] placeholder-[#8995A3]/50 focus:border-[#00C8FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-org"
                    className="block font-mono text-[10px] tracking-[0.18em] text-[#8995A3] uppercase"
                  >
                    Organization
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={formState.org}
                    onChange={(e) => setFormState((s) => ({ ...s, org: e.target.value }))}
                    placeholder="Company or team"
                    className="mt-2 w-full border border-[#C5CDD5]/18 bg-[#080B10] px-4 py-3 text-sm text-[#F4F7FA] placeholder-[#8995A3]/50 focus:border-[#00C8FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-msg"
                    className="block font-mono text-[10px] tracking-[0.18em] text-[#8995A3] uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    placeholder="Briefly describe your engineering requirement"
                    className="mt-2 w-full resize-none border border-[#C5CDD5]/18 bg-[#080B10] px-4 py-3 text-sm text-[#F4F7FA] placeholder-[#8995A3]/50 focus:border-[#00C8FF] focus:outline-none"
                  />
                </div>

                <p className="text-[11px] leading-relaxed text-[#8995A3]">
                  Submitting opens your default email client addressed to{' '}
                  <span className="font-mono text-[#C5CDD5]">{SITE_META.email}</span>.
                </p>

                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 bg-[#00C8FF] px-6 py-3.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-[#080B10] uppercase transition-colors hover:bg-[#38d5ff]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Open Email Draft</span>
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
