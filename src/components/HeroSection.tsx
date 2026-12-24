import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ChevronDown, MapPin } from 'lucide-react';
import { HERO_METADATA_ITEMS } from '../data/projectData';
import { MagneticButton } from './MagneticButton';
import { BrandLogo } from './BrandLogo';

interface HeroSectionProps {
  ready: boolean;
}

const HEADLINE_LINES = ['ENGINEERING', 'BEYOND', 'LIMITS.'];

export function HeroSection({ ready }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReduced ? '0%' : '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.72], ['0px', prefersReduced ? '0px' : '-48px']);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#080B10] pt-28"
    >
      {/* Parallax Cinematic Background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        <img
          src="/images/hero-plant.jpg"
          alt="Illustrative night-time petrochemical refinery complex with illuminated steel columns and pipeways"
          className="animate-hero-zoom h-full w-full object-cover object-center opacity-70"
        />
        {/* Layered dark atmospheric gradients for crisp contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080B10] via-[#080B10]/55 to-[#080B10]/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080B10]/92 via-[#080B10]/45 to-[#080B10]/35" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 72% 38%, rgba(0,200,255,0.09) 0%, rgba(16,43,64,0.08) 45%, transparent 75%)',
          }}
        />
      </motion.div>

      {/* Subtle Blueprint Grid + Technical Film Noise */}
      <div className="pointer-events-none absolute inset-0 z-[1] blueprint-grid opacity-45" />
      <div className="pointer-events-none absolute inset-0 z-[1] noise-overlay" />

      {/* Vertical coordinate rulers on desktop */}
      <div className="pointer-events-none absolute bottom-24 left-6 top-28 z-[2] hidden flex-col justify-between font-mono text-[9px] tracking-[0.22em] text-[#C5CDD5]/35 xl:flex">
        <span>N 13°08′</span>
        <span>E 80°16′</span>
        <span>EL +00.0</span>
        <span>SEC // 00</span>
      </div>
      <div className="pointer-events-none absolute bottom-24 right-6 top-28 z-[2] hidden flex-col items-end justify-between font-mono text-[9px] tracking-[0.22em] text-[#C5CDD5]/35 xl:flex">
        <span>GRID A-01</span>
        <span>REF // KPP</span>
        <span>REV // 01</span>
        <span>ILLUSTRATIVE</span>
      </div>

      {/* Main Content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 pb-16 pt-12 sm:px-10 lg:px-14"
      >
        <div className="max-w-5xl">
          {/* Top Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 inline-flex items-center gap-3.5 border border-[#C5CDD5]/15 bg-[#101720]/55 px-4 py-2 backdrop-blur-md"
          >
            <BrandLogo size="sm" className="h-6 w-6" />
            <span className="font-mono text-[10px] tracking-[0.24em] text-[#C5CDD5] uppercase sm:text-[11px]">
              FOURS EPCM <span className="mx-1.5 text-[#00C8FF]">|</span> ENGINEERING PROJECT SHOWCASE
            </span>
          </motion.div>

          {/* Giant Editorial Headline */}
          <h1 className="font-display font-semibold uppercase tracking-[-0.035em] leading-[0.9] text-[#F4F7FA]">
            {HEADLINE_LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '108%', opacity: 0 }}
                  animate={ready ? { y: '0%', opacity: 1 } : {}}
                  transition={{
                    duration: 0.85,
                    delay: 0.14 + i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`block text-[clamp(3.15rem,9.2vw,8.4rem)] ${
                    i === 1 ? 'text-metallic' : i === 2 ? 'text-[#F4F7FA]' : 'text-[#F4F7FA]'
                  }`}
                >
                  {line === 'LIMITS.' ? (
                    <>
                      LIMITS<span className="text-[#00C8FF]">.</span>
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Supporting Project Header & Meta Grid */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid grid-cols-1 gap-8 border-t border-[#C5CDD5]/15 pt-8 md:grid-cols-12 md:items-end"
          >
            <div className="md:col-span-5">
              <div className="font-display text-lg font-medium tracking-[0.06em] text-[#F4F7FA] sm:text-xl">
                KOTHARI PETROCHEMICAL PLANT
              </div>
              <div className="mt-2 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#00C8FF] uppercase">
                <MapPin className="h-3.5 w-3.5" />
                <span>Chennai, Tamil Nadu, India</span>
              </div>
            </div>

            <div className="md:col-span-7">
              <p className="max-w-xl text-sm leading-relaxed text-[#C5CDD5]/85 sm:text-base">
                A showcase of multidisciplinary engineering studies, process-system improvements,
                cooling-water infrastructure and advanced plant visualization.
              </p>

              {/* CTA Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <MagneticButton
                  onClick={() => scrollTo('#overview')}
                  className="group inline-flex cursor-pointer items-center gap-3 bg-[#00C8FF] px-7 py-3.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-[#080B10] uppercase transition-all duration-300 hover:bg-[#38d5ff] hover:shadow-[0_0_28px_rgba(0,200,255,0.4)]"
                >
                  <span>Explore Project</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </MagneticButton>

                <MagneticButton
                  onClick={() => scrollTo('#scope')}
                  className="group inline-flex cursor-pointer items-center gap-3 border border-[#C5CDD5]/30 bg-[#101720]/60 px-7 py-3.5 font-mono text-[11px] font-medium tracking-[0.2em] text-[#F4F7FA] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#00C8FF]/80 hover:bg-[#102B40]/60"
                >
                  <span>Engineering Scope</span>
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Technical Readout Card (Wide Desktop — guaranteed non-overlapping) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={ready ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel reticle-corners absolute right-14 top-12 hidden w-64 p-4 xl:block"
        >
          <div className="flex items-center justify-between border-b border-[#C5CDD5]/10 pb-2 font-mono text-[9px] tracking-[0.2em] text-[#8995A3]">
            <span>VISUAL DISCLAIMER</span>
            <span className="text-[#00C8FF]">● LIVE</span>
          </div>
          <p className="mt-2.5 text-[11px] leading-relaxed text-[#C5CDD5]/80">
            Background &amp; module visuals are <span className="text-[#F4F7FA]">illustrative representations</span> depicting petrochemical engineering themes.
          </p>
        </motion.div>
      </motion.div>

      {/* Bottom Ticker + Scroll Indicator */}
      <div className="relative z-10 border-t border-[#C5CDD5]/12 bg-[#080B10]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-full items-center">
          {/* Scrolling Metadata */}
          <div className="flex-1 overflow-hidden py-3.5">
            <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap font-mono text-[10px] tracking-[0.22em] text-[#8995A3]">
              {[...HERO_METADATA_ITEMS, ...HERO_METADATA_ITEMS].map((item, idx) => (
                <span key={`${item}-${idx}`} className="inline-flex items-center gap-10">
                  <span>{item}</span>
                  <span className="h-1 w-1 rotate-45 bg-[#00C8FF]/70" />
                </span>
              ))}
            </div>
          </div>

          {/* Scroll Button */}
          <button
            type="button"
            onClick={() => scrollTo('#overview')}
            className="hidden shrink-0 items-center gap-2 border-l border-[#C5CDD5]/12 px-6 py-3.5 font-mono text-[10px] tracking-[0.2em] text-[#C5CDD5] uppercase transition-colors hover:bg-[#101720] hover:text-[#00C8FF] sm:inline-flex"
            aria-label="Scroll to project overview"
          >
            <span>Scroll</span>
            <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
