import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  Box,
  ChevronDown,
  Layers,
  Lock,
  LogIn,
  MapPin,
  Workflow,
} from 'lucide-react';
import { ENGINEERING_MODULES, HERO_METADATA_ITEMS, SITE_META } from '../data/projectData';
import { MagneticButton } from './MagneticButton';
import { CompanySection } from './CompanySection';
import { ContactSection } from './ContactSection';
import { BrandLogo } from './BrandLogo';

interface LandingPageProps {
  ready: boolean;
  onOpenLogin: () => void;
}

const HEADLINE_LINES = ['ENGINEERING', 'BEYOND', 'LIMITS.'];

export function LandingPage({ ready, onOpenLogin }: LandingPageProps) {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReduced ? '0%' : '18%']);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#080B10] text-[#F4F7FA]">
      {/* =========================================
          PUBLIC HERO — BASIC INTRO + LOGIN CTA
      ========================================= */}
      <section
        id="hero"
        ref={heroRef}
        className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#080B10] pt-28"
      >
        <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
          <img
            src="/images/hero-plant.jpg"
            alt="Illustrative blue-hour petrochemical facility"
            className="animate-hero-zoom h-full w-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080B10] via-[#080B10]/55 to-[#080B10]/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080B10]/94 via-[#080B10]/48 to-[#080B10]/40" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 58% 48% at 72% 38%, rgba(0,200,255,0.09) 0%, rgba(16,43,64,0.08) 45%, transparent 75%)',
            }}
          />
        </motion.div>

        <div className="pointer-events-none absolute inset-0 z-[1] blueprint-grid opacity-45" />
        <div className="pointer-events-none absolute inset-0 z-[1] noise-overlay" />

        {/* Side Coordinate Rulers */}
        <div className="pointer-events-none absolute bottom-24 left-6 top-28 z-[2] hidden flex-col justify-between font-mono text-[9px] tracking-[0.22em] text-[#C5CDD5]/35 xl:flex">
          <span>N 13°08′</span>
          <span>E 80°16′</span>
          <span>PORTAL // PUB</span>
        </div>
        <div className="pointer-events-none absolute bottom-24 right-6 top-28 z-[2] hidden flex-col items-end justify-between font-mono text-[9px] tracking-[0.22em] text-[#C5CDD5]/35 xl:flex">
          <span>GRID A-01</span>
          <span>REF // KPP</span>
          <span>ILLUSTRATIVE</span>
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 pb-16 pt-10 sm:px-10 lg:px-14">
          <div className="max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7 inline-flex items-center gap-3.5 border border-[#C5CDD5]/15 bg-[#101720]/60 px-4 py-2 backdrop-blur-md"
            >
              <BrandLogo size="sm" className="h-6 w-6" />
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#C5CDD5] uppercase sm:text-[11px]">
                FOURS EPCM <span className="mx-1.5 text-[#00C8FF]">|</span> ENGINEERING PROJECT PORTAL
              </span>
            </motion.div>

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
                    className={`block text-[clamp(3.15rem,9vw,8.2rem)] ${
                      i === 1 ? 'text-metallic' : 'text-[#F4F7FA]'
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

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid grid-cols-1 gap-8 border-t border-[#C5CDD5]/15 pt-8 md:grid-cols-12 md:items-end"
            >
              <div className="md:col-span-5">
                <div className="font-display text-lg font-medium tracking-[0.06em] text-[#F4F7FA] sm:text-xl">
                  KOTHARI PETROCHEMICAL PLANT
                </div>
                <div className="mt-2 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#00C8FF] uppercase">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{SITE_META.location}</span>
                </div>
              </div>

              <div className="md:col-span-7">
                <p className="max-w-xl text-sm leading-relaxed text-[#C5CDD5]/88 sm:text-base">
                  Multidisciplinary engineering studies covering process systems, cooling-water
                  infrastructure, underground piping, laser scanning feasibility, and LPG gantry
                  facilities. Sign in to access the full interactive showcase.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <MagneticButton
                    onClick={onOpenLogin}
                    className="group inline-flex cursor-pointer items-center gap-3 bg-[#00C8FF] px-7 py-3.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-[#080B10] uppercase transition-all duration-300 hover:bg-[#38d5ff] hover:shadow-[0_0_28px_rgba(0,200,255,0.4)]"
                  >
                    <LogIn className="h-4 w-4" />
                    <span>Login to View Project</span>
                  </MagneticButton>

                  <MagneticButton
                    onClick={() => scrollTo('#overview')}
                    className="inline-flex cursor-pointer items-center gap-3 border border-[#C5CDD5]/30 bg-[#101720]/60 px-7 py-3.5 font-mono text-[11px] font-medium tracking-[0.2em] text-[#F4F7FA] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#00C8FF]/80 hover:bg-[#102B40]/60"
                  >
                    <span>Basic Overview</span>
                    <ArrowDownRight className="h-4 w-4 text-[#00C8FF]" />
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Metadata Ticker */}
        <div className="relative z-10 border-t border-[#C5CDD5]/12 bg-[#080B10]/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-full items-center">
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
            <button
              type="button"
              onClick={() => scrollTo('#overview')}
              className="hidden shrink-0 cursor-pointer items-center gap-2 border-l border-[#C5CDD5]/12 px-6 py-3.5 font-mono text-[10px] tracking-[0.2em] text-[#C5CDD5] uppercase transition-colors hover:bg-[#101720] hover:text-[#00C8FF] sm:inline-flex"
            >
              <span>Scroll</span>
              <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================
          BASIC OVERVIEW (PUBLIC)
      ========================================= */}
      <section
        id="overview"
        className="relative overflow-hidden border-t border-[#C5CDD5]/10 bg-[#080B10] py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute inset-0 blueprint-grid opacity-30" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-[#C5CDD5]/12 pb-5">
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#00C8FF] uppercase">
              <span className="h-[1px] w-8 bg-[#00C8FF]" />
              <span>Project Overview</span>
            </div>
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#8995A3] uppercase">
              Public Summary · Full Showcase Inside Portal
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative overflow-hidden border border-[#C5CDD5]/15 bg-[#101720] reticle-corners">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="/images/overview-tower.jpg"
                    alt="Illustrative architectural view of steel process towers"
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B10]/90 via-transparent to-[#080B10]/25" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 border border-[#C5CDD5]/15 bg-[#080B10]/80 px-4 py-3 backdrop-blur-md">
                  <div>
                    <div className="font-display text-sm font-medium text-[#F4F7FA]">
                      {SITE_META.plantName}
                    </div>
                    <div className="font-mono text-[10px] tracking-[0.16em] text-[#00C8FF] uppercase">
                      Chennai, Tamil Nadu, India
                    </div>
                  </div>
                  <span className="font-mono text-[9px] tracking-[0.16em] text-[#8995A3] uppercase">
                    Illustrative
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <h2 className="font-display text-[clamp(2.2rem,4.6vw,4.1rem)] font-semibold uppercase leading-[0.98] tracking-[-0.03em] text-[#F4F7FA]">
                Engineering Complexity.
                <span className="mt-1 block text-metallic">
                  Structured With Precision.
                </span>
              </h2>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#C5CDD5]/90 sm:text-base">
                This portal showcases multidisciplinary engineering studies and technical
                solutions associated with Kothari Petrochemical Plant in Chennai, represented under{' '}
                <span className="text-[#F4F7FA]">{SITE_META.company}</span>. Browse the high-level
                summary below, then sign in to inspect the full engineering modules, schematics,
                conceptual 3D plant model, workflow, and visual gallery.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  { icon: Layers, title: '05 Engineering Modules', desc: 'Detailed scope & animated schematics' },
                  { icon: Box, title: '3D Conceptual Plant', desc: 'Interactive WebGL orbit & exploded view' },
                  { icon: Workflow, title: 'Workflow & Gallery', desc: 'Process stages & high-res plates' },
                ].map((feat) => (
                  <div
                    key={feat.title}
                    className="border border-[#C5CDD5]/12 bg-[#0E141D]/75 p-5"
                  >
                    <feat.icon className="h-5 w-5 text-[#00C8FF]" />
                    <div className="mt-3 font-display text-sm font-medium text-[#F4F7FA]">
                      {feat.title}
                    </div>
                    <p className="mt-1 text-xs text-[#8995A3]">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================
          DISCIPLINES PREVIEW (LOCKED UNTIL LOGIN)
      ========================================= */}
      <section
        id="disciplines"
        className="relative overflow-hidden border-t border-[#C5CDD5]/10 bg-[#0A0F16] py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute inset-0 blueprint-grid opacity-25" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#C5CDD5]/12 pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#00C8FF] uppercase">
                <span className="h-[1px] w-8 bg-[#00C8FF]" />
                <span>Verified Project Scope Preview</span>
              </div>
              <h2 className="font-display text-[clamp(2rem,4.2vw,3.6rem)] font-semibold uppercase leading-[0.98] tracking-[-0.03em] text-[#F4F7FA]">
                Five Engineering Disciplines.
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex w-fit cursor-pointer items-center gap-2.5 border border-[#00C8FF]/55 bg-[#00C8FF]/10 px-5 py-3 font-mono text-[10px] tracking-[0.2em] text-[#00C8FF] uppercase transition-all hover:bg-[#00C8FF] hover:text-[#080B10]"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Sign In to Unlock Full Details</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ENGINEERING_MODULES.map((mod, idx) => (
              <motion.button
                key={mod.id}
                type="button"
                onClick={onOpenLogin}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="group relative flex cursor-pointer flex-col justify-between border border-[#C5CDD5]/12 bg-[#0D131C]/80 p-7 text-left transition-all duration-300 hover:border-[#00C8FF]/55 hover:bg-[#101A26]"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em]">
                    <span className="text-[#00C8FF]">MODULE {mod.number}</span>
                    <span className="inline-flex items-center gap-1 text-[#8995A3] transition-colors group-hover:text-[#00C8FF]">
                      <Lock className="h-3 w-3" />
                      <span>PORTAL</span>
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-[#F4F7FA]">
                    {mod.category}
                  </h3>
                  <div className="mt-1 font-mono text-[10px] tracking-[0.16em] text-[#8995A3] uppercase">
                    {mod.studyType}
                  </div>
                  <p className="mt-4 line-clamp-2 text-xs leading-relaxed text-[#C5CDD5]/80">
                    {mod.title}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#C5CDD5]/10 pt-4 font-mono text-[10px] tracking-[0.18em] text-[#C5CDD5]/80 uppercase transition-colors group-hover:text-[#00C8FF]">
                  <span>Login to inspect</span>
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </div>
              </motion.button>
            ))}

            {/* 6th Card — Direct Login CTA Tile */}
            <motion.button
              type="button"
              onClick={onOpenLogin}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="group flex cursor-pointer flex-col items-start justify-between border border-[#00C8FF]/35 bg-gradient-to-br from-[#102B40]/60 to-[#0A111A] p-7 text-left transition-all duration-300 hover:border-[#00C8FF] hover:shadow-[0_0_32px_rgba(0,200,255,0.14)]"
            >
              <div className="flex w-full items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#00C8FF] uppercase">
                  Authorized Access
                </span>
                <BrandLogo size="sm" />
              </div>

              <div className="my-6">
                <h3 className="font-display text-2xl font-semibold text-[#F4F7FA]">
                  Enter Full Project Showcase
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#C5CDD5]/85">
                  Explore detailed engineering scope cards, interactive SVG schematics, the 3D
                  conceptual plant model, workflow timeline, and full gallery.
                </p>
              </div>

              <span className="inline-flex items-center gap-2 bg-[#00C8FF] px-5 py-2.5 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#080B10] uppercase transition-colors group-hover:bg-[#38d5ff]">
                <LogIn className="h-3.5 w-3.5" />
                <span>Login Now</span>
              </span>
            </motion.button>
          </div>
        </div>
      </section>

      {/* Public Company & Contact Sections */}
      <CompanySection />
      <ContactSection />
    </div>
  );
}
