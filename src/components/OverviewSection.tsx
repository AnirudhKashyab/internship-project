import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { ENGINEERING_MODULES } from '../data/projectData';

export function OverviewSection() {
  const jumpToModule = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-t border-[#C5CDD5]/10 bg-[#080B10] py-24 sm:py-32 lg:py-40"
    >
      {/* Background atmospheric depth */}
      <div className="pointer-events-none absolute inset-0 blueprint-grid opacity-30" />
      <div
        className="pointer-events-none absolute -left-48 top-20 h-[520px] w-[520px] rounded-full opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(16,43,64,0.45) 0%, rgba(8,11,16,0) 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Section Header Strip */}
        <div className="mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-[#C5CDD5]/12 pb-5">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#00C8FF] uppercase">
            <span className="h-[1px] w-8 bg-[#00C8FF]" />
            <span>01 // Project Overview</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#8995A3] uppercase">
            <Compass className="h-3.5 w-3.5 text-[#00C8FF]/80" />
            <span>Chennai · Industrial Engineering Showcase</span>
          </div>
        </div>

        {/* Main Asymmetric Editorial Layout */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Visual Column */}
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(8% 0% 8% 0%)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="group relative overflow-hidden border border-[#C5CDD5]/15 bg-[#101720] reticle-corners">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src="/images/overview-tower.jpg"
                  alt="Illustrative architectural view of steel process towers, spiral stairs, and pipelines"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
                />
              </div>
              {/* Gradient scrim */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B10]/90 via-transparent to-[#080B10]/30" />

              {/* Top coordinate badge */}
              <div className="absolute left-4 right-4 top-4 flex items-center justify-between font-mono text-[9px] tracking-[0.2em] text-[#C5CDD5]/80">
                <span className="border border-[#C5CDD5]/20 bg-[#080B10]/70 px-2.5 py-1 backdrop-blur-md">
                  FIG. 01 — ILLUSTRATIVE
                </span>
                <span className="text-[#00C8FF]">ELEV. STUDY</span>
              </div>

              {/* Bottom location callout */}
              <div className="absolute bottom-4 left-4 right-4 border border-[#C5CDD5]/15 bg-[#080B10]/80 p-4 backdrop-blur-md">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-[#00C8FF] uppercase">
                      <MapPin className="h-3 w-3" />
                      <span>Project Reference Site</span>
                    </div>
                    <div className="mt-1.5 font-display text-base font-medium text-[#F4F7FA]">
                      Kothari Petrochemical Plant
                    </div>
                    <div className="mt-0.5 text-xs text-[#8995A3]">
                      Chennai, Tamil Nadu, India
                    </div>
                  </div>
                  <div className="font-mono text-[10px] text-[#C5CDD5]/60">
                    KPP // CHN
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle vertical engineering annotation */}
            <p className="mt-3 font-mono text-[10px] tracking-[0.14em] text-[#8995A3]">
              * Illustrative architectural photography — not a verified photograph of the actual Kothari facility.
            </p>
          </motion.div>

          {/* Right Editorial Narrative Column */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:pl-4">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="font-display text-[clamp(2.25rem,4.8vw,4.35rem)] font-semibold uppercase leading-[0.98] tracking-[-0.03em] text-[#F4F7FA]">
                Engineering Complexity.
                <span className="mt-1 block text-metallic">
                  Structured With Precision.
                </span>
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-6 border-l border-[#00C8FF]/45 pl-6 sm:grid-cols-2">
                <p className="text-sm leading-relaxed text-[#C5CDD5]/90 sm:text-base">
                  The project references presented in this showcase cover engineering studies and
                  technical solutions associated with Kothari Petrochemical Plant in Chennai, India,
                  represented under <span className="text-[#F4F7FA]">Fours EPCM Private Limited</span>.
                </p>
                <p className="text-sm leading-relaxed text-[#8995A3] sm:text-base">
                  Spanning process-system engineering, dual-plant cooling water networks, dedicated
                  underground piping, laser scanning feasibility, and LPG loading gantry studies,
                  each reference reflects disciplined multidisciplinary engineering.
                </p>
              </div>
            </motion.div>

            {/* Verified Project Categories Interactive Index */}
            <div className="mt-14">
              <div className="mb-4 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[#8995A3] uppercase">
                <span>Verified Project Categories</span>
                <span>Select to jump</span>
              </div>

              <div className="divide-y divide-[#C5CDD5]/12 border-y border-[#C5CDD5]/12">
                {ENGINEERING_MODULES.map((mod, idx) => (
                  <motion.button
                    key={mod.id}
                    type="button"
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => jumpToModule(mod.id)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors duration-300 hover:bg-[#101720]/50 sm:px-3"
                  >
                    <div className="flex items-center gap-5 sm:gap-7">
                      <span className="font-mono text-xs tracking-[0.18em] text-[#00C8FF] transition-transform duration-300 group-hover:translate-x-1">
                        {mod.number}
                      </span>
                      <span className="hidden h-[1px] w-6 bg-[#C5CDD5]/25 transition-all duration-300 group-hover:w-10 group-hover:bg-[#00C8FF] sm:block" />
                      <div>
                        <div className="font-display text-lg font-medium tracking-[-0.01em] text-[#F4F7FA] transition-colors group-hover:text-[#00C8FF] sm:text-xl">
                          {mod.category}
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] tracking-[0.16em] text-[#8995A3] uppercase">
                          {mod.studyType}
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span className="hidden font-mono text-[10px] tracking-[0.16em] text-[#8995A3] md:inline">
                        {mod.code}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center border border-[#C5CDD5]/15 text-[#C5CDD5] transition-all duration-300 group-hover:border-[#00C8FF] group-hover:bg-[#00C8FF] group-hover:text-[#080B10]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Subtle Technical Callout Footer */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { label: 'Site Context', value: 'Chennai, India' },
                { label: 'Consultancy', value: 'Fours EPCM Pvt. Ltd.' },
                { label: 'Reference Scope', value: '05 Engineering Modules' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="border border-[#C5CDD5]/10 bg-[#101720]/40 px-4 py-3.5"
                >
                  <div className="font-mono text-[9px] tracking-[0.2em] text-[#8995A3] uppercase">
                    {item.label}
                  </div>
                  <div className="mt-1 font-display text-sm font-medium text-[#F4F7FA]">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
