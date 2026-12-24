import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Building2 } from 'lucide-react';
import { SITE_META } from '../data/projectData';
import { MagneticButton } from './MagneticButton';

export function CompanySection() {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [prefersReduced ? '0%' : '-8%', prefersReduced ? '0%' : '8%']);

  return (
    <section
      id="company"
      ref={ref}
      className="relative overflow-hidden border-t border-[#C5CDD5]/10 bg-[#0A0F16] py-28 sm:py-36 lg:py-44"
    >
      {/* Subtle parallax steel background */}
      <motion.div style={{ y: bgY }} className="pointer-events-none absolute inset-0 scale-110">
        <img
          src="/images/company-steel.jpg"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080B10] via-[#080B10]/85 to-[#080B10]/92" />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 blueprint-grid opacity-25" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-6 flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#00C8FF] uppercase">
              <span className="h-[1px] w-8 bg-[#00C8FF]" />
              <span>06 // Company Identity</span>
            </div>

            <h2 className="font-display text-[clamp(2.3rem,5vw,4.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-[#F4F7FA]">
              Fours EPCM
              <span className="mt-1 block text-metallic">
                Private Limited
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-sm leading-relaxed text-[#C5CDD5]/90 sm:text-base">
              This project showcase is presented under Fours EPCM Private Limited, an engineering
              consultancy based in Chennai, India. The multidisciplinary studies highlighted here
              focus on process engineering, utility networks, subsurface piping, digital engineering
              feasibility, and LPG handling infrastructure for industrial operations.
            </p>

            <div className="mt-9">
              <MagneticButton
                href={SITE_META.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 border border-[#C5CDD5]/30 bg-[#101720]/70 px-7 py-3.5 font-mono text-[11px] tracking-[0.2em] text-[#F4F7FA] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#00C8FF] hover:bg-[#102B40]/60"
              >
                <span>Visit Official Website</span>
                <ArrowUpRight className="h-4 w-4 text-[#00C8FF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-panel reticle-corners p-7 sm:p-9">
              <div className="flex items-center justify-between border-b border-[#C5CDD5]/12 pb-4">
                <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.22em] text-[#00C8FF] uppercase">
                  <Building2 className="h-4 w-4" />
                  <span>Consultancy Profile</span>
                </div>
                <span className="font-mono text-[10px] text-[#8995A3]">CHENNAI · IND</span>
              </div>

              <div className="mt-6 space-y-5">
                <div className="border-l border-[#00C8FF]/45 pl-4">
                  <div className="font-mono text-[10px] tracking-[0.18em] text-[#8995A3] uppercase">
                    Organization
                  </div>
                  <div className="mt-1 font-display text-base font-medium text-[#F4F7FA]">
                    {SITE_META.company}
                  </div>
                </div>
                <div className="border-l border-[#C5CDD5]/25 pl-4">
                  <div className="font-mono text-[10px] tracking-[0.18em] text-[#8995A3] uppercase">
                    Positioning
                  </div>
                  <div className="mt-1 text-sm text-[#C5CDD5]">
                    Engineering &amp; Project Consultancy Showcase
                  </div>
                </div>
                <div className="border-l border-[#C5CDD5]/25 pl-4">
                  <div className="font-mono text-[10px] tracking-[0.18em] text-[#8995A3] uppercase">
                    Official Web Domain
                  </div>
                  <a
                    href={SITE_META.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-[#00C8FF] hover:underline"
                  >
                    <span>www.foursepcm.com</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
