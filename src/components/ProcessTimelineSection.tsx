import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROCESS_STAGES } from '../data/projectData';

interface ProcessTimelineSectionProps {
  embedded?: boolean;
}

export function ProcessTimelineSection({ embedded = false }: ProcessTimelineSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 55%'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className={`relative overflow-hidden ${
        embedded
          ? 'bg-transparent py-6 sm:py-8'
          : 'border-t border-[#C5CDD5]/10 bg-[#0A0F16] py-24 sm:py-32 lg:py-36'
      }`}
    >
      {!embedded && <div className="pointer-events-none absolute inset-0 blueprint-grid opacity-25" />}

      <div className={`relative z-10 mx-auto max-w-[1440px] ${embedded ? 'px-5 sm:px-8' : 'px-6 sm:px-10 lg:px-14'}`}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 grid grid-cols-1 items-end gap-8 border-b border-[#C5CDD5]/12 pb-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#00C8FF] uppercase">
              <span className="h-[1px] w-8 bg-[#00C8FF]" />
              <span>04 // Engineering Workflow</span>
            </div>
            <h2 className="font-display text-[clamp(2.1rem,4.5vw,4rem)] font-semibold uppercase leading-[0.98] tracking-[-0.03em] text-[#F4F7FA]">
              From Engineering Study
              <span className="mt-1 block text-metallic">
                To Engineered Solutions.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-xs leading-relaxed text-[#8995A3] sm:text-sm">
              A general explanatory engineering workflow illustrating how multidisciplinary plant
              studies typically progress — presented as conceptual context rather than historical
              project milestones.
            </p>
          </div>
        </motion.div>

        {/* Horizontal Progress Track (Desktop) */}
        <div className="relative">
          <div className="relative mb-8 hidden h-[1px] w-full bg-[#C5CDD5]/15 lg:block">
            <motion.div
              style={{ scaleX: lineScale, transformOrigin: 'left' }}
              className="h-full w-full bg-[#00C8FF] shadow-[0_0_12px_rgba(0,200,255,0.65)]"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {PROCESS_STAGES.map((stage, idx) => {
              const isActive = activeIdx === idx;
              return (
                <motion.button
                  key={stage.number}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative flex cursor-pointer flex-col justify-between border p-6 text-left transition-all duration-400 ${
                    isActive
                      ? 'border-[#00C8FF]/60 bg-[#101C28]/85 shadow-[0_12px_40px_rgba(0,200,255,0.08)]'
                      : 'border-[#C5CDD5]/12 bg-[#0D131C]/65 hover:border-[#C5CDD5]/30'
                  }`}
                >
                  {/* Node indicator on top edge for desktop */}
                  <span
                    className={`hidden h-2.5 w-2.5 rotate-45 border lg:block lg:absolute lg:-top-[37px] lg:left-6 transition-colors duration-300 ${
                      isActive
                        ? 'border-[#00C8FF] bg-[#00C8FF] shadow-[0_0_12px_#00C8FF]'
                        : 'border-[#C5CDD5]/35 bg-[#0A0F16]'
                    }`}
                  />

                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em]">
                      <span className={isActive ? 'text-[#00C8FF]' : 'text-[#8995A3]'}>
                        {stage.number}
                      </span>
                      <span className="text-[#8995A3]/70">{stage.focusTag}</span>
                    </div>

                    <h3 className="mt-7 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F4F7FA]">
                      {stage.title}
                    </h3>
                    <div className="mt-1 font-mono text-[10px] tracking-[0.16em] text-[#00C8FF]/90 uppercase">
                      {stage.subtitle}
                    </div>
                  </div>

                  <p className="mt-6 border-t border-[#C5CDD5]/10 pt-4 text-xs leading-relaxed text-[#C5CDD5]/85 sm:text-sm">
                    {stage.description}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
