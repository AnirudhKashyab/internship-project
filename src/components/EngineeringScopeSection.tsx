import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, ChevronDown, ChevronsDownUp, ChevronsUpDown, Layers, ShieldCheck } from 'lucide-react';
import { ENGINEERING_MODULES, type EngineeringModule } from '../data/projectData';
import { ModuleSchematic } from './ModuleSchematics';

interface EngineeringScopeSectionProps {
  onFocus3DNode: (nodeId: string) => void;
  embedded?: boolean;
  initialExpandedId?: string;
}

export function EngineeringScopeSection({
  onFocus3DNode,
  embedded = false,
  initialExpandedId = 'module-01',
}: EngineeringScopeSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(initialExpandedId ? [initialExpandedId] : [])
  );

  const toggleModule = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const allExpanded = expandedIds.size === ENGINEERING_MODULES.length;

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(ENGINEERING_MODULES.map((m) => m.id)));
    }
  };

  const jumpToModule = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <section
      id="scope"
      className={`relative overflow-hidden ${
        embedded
          ? 'bg-transparent py-6 sm:py-8'
          : 'border-t border-[#C5CDD5]/10 bg-[#0A0F16] py-24 sm:py-32 lg:py-40'
      }`}
    >
      {/* Background texture */}
      <div className="pointer-events-none absolute inset-0 blueprint-grid opacity-30" />
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[600px] w-[600px] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(0,200,255,0.08) 0%, rgba(16,43,64,0.08) 40%, transparent 72%)',
        }}
      />

      <div className={`relative z-10 mx-auto max-w-[1440px] ${embedded ? 'px-5 sm:px-8' : 'px-6 sm:px-10 lg:px-14'}`}>
        {/* Section Heading */}
        <div className={`border-b border-[#C5CDD5]/12 ${embedded ? 'mb-8 pb-6' : 'mb-16 pb-10 sm:mb-24'}`}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#00C8FF] uppercase">
              <span className="h-[1px] w-8 bg-[#00C8FF]" />
              <span>02 // Engineering Scope</span>
            </div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-[#8995A3] uppercase">
              05 Multidisciplinary Reference Modules
            </div>
          </div>

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="font-display text-[clamp(2.3rem,5.2vw,4.7rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-[#F4F7FA]">
                Five Disciplines.
                <span className="mt-1 block text-metallic">
                  One Integrated Plant Context.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#8995A3] sm:text-base">
                Each module documents a verified engineering reference associated with Kothari
                Petrochemical Plant, Chennai. All imagery and schematics below are illustrative
                conceptual representations.
              </p>
            </div>
          </div>
        </div>

        {/* Quick-Jump & Expand/Collapse Bar */}
        <div
          className={`mb-8 flex flex-wrap items-center justify-between gap-3 border border-[#C5CDD5]/12 bg-[#0B121B]/90 p-3 backdrop-blur-md ${
            embedded ? 'sticky top-16 z-20' : ''
          }`}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-2 font-mono text-[10px] tracking-[0.18em] text-[#8995A3] uppercase">
              Jump to:
            </span>
            {ENGINEERING_MODULES.map((m) => {
              const isOpen = expandedIds.has(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => jumpToModule(m.id)}
                  className={`cursor-pointer border px-2.5 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors ${
                    isOpen
                      ? 'border-[#00C8FF]/60 bg-[#00C8FF]/15 text-[#00C8FF]'
                      : 'border-[#C5CDD5]/15 bg-[#101720]/70 text-[#C5CDD5] hover:border-[#00C8FF]/45 hover:text-[#F4F7FA]'
                  }`}
                  title={m.title}
                >
                  {m.number} · {m.category.split(' ')[0]}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex cursor-pointer items-center gap-2 border border-[#C5CDD5]/20 bg-[#101720] px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#C5CDD5] uppercase transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF]"
          >
            {allExpanded ? (
              <>
                <ChevronsDownUp className="h-3.5 w-3.5 text-[#00C8FF]" />
                <span>Collapse All</span>
              </>
            ) : (
              <>
                <ChevronsUpDown className="h-3.5 w-3.5 text-[#00C8FF]" />
                <span>Expand All</span>
              </>
            )}
          </button>
        </div>

        {/* Five Engineering Modules */}
        <div className={embedded ? 'space-y-8' : 'space-y-20 sm:space-y-28 lg:space-y-32'}>
          {ENGINEERING_MODULES.map((mod, idx) => (
            <ModuleCard
              key={mod.id}
              module={mod}
              index={idx}
              isExpanded={expandedIds.has(mod.id)}
              onToggle={() => toggleModule(mod.id)}
              onFocus3D={() => onFocus3DNode(mod.vizNodeId)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface ModuleCardProps {
  module: EngineeringModule;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
  onFocus3D: () => void;
}

function ModuleCard({ module: mod, index, isExpanded, onToggle, onFocus3D }: ModuleCardProps) {
  const reversed = index % 2 === 1;

  return (
    <motion.article
      id={mod.id}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-28 border border-[#C5CDD5]/12 bg-[#0D131C]/80 backdrop-blur-sm transition-colors duration-500 hover:border-[#C5CDD5]/25"
    >
      {/* Top Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5CDD5]/10 px-6 py-4 sm:px-8">
        <div className="flex items-center gap-4 font-mono text-[10px] tracking-[0.22em] uppercase">
          <span className="text-[#00C8FF]">MODULE {mod.number}</span>
          <span className="h-3 w-[1px] bg-[#C5CDD5]/20" />
          <span className="text-[#F4F7FA]">{mod.category}</span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-[#8995A3]">
          <span>{mod.code}</span>
          <span className="hidden h-1.5 w-1.5 rounded-full bg-[#00C8FF]/80 sm:inline-block" />
          <span className="hidden text-[#C5CDD5]/75 sm:inline">{mod.accentLabel}</span>
        </div>
      </div>

      {/* Main Split Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Image Visual */}
        <div
          className={`relative overflow-hidden bg-[#080B10] lg:col-span-6 ${
            reversed ? 'lg:order-2 lg:border-l lg:border-[#C5CDD5]/10' : 'lg:border-r lg:border-[#C5CDD5]/10'
          }`}
        >
          <div className="group relative aspect-[16/11] w-full overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[420px]">
            <img
              src={mod.image}
              alt={mod.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B10]/85 via-[#080B10]/15 to-[#080B10]/25" />

            {/* Subtle laser scan animation exclusively on Module 04 */}
            {mod.schematicType === 'lidar' && (
              <div className="pointer-events-none absolute inset-x-0 top-0 h-20 animate-scan-sweep bg-gradient-to-b from-transparent via-[#00C8FF]/20 to-transparent">
                <div className="h-[1.5px] w-full bg-[#00C8FF]/80 shadow-[0_0_16px_#00C8FF]" />
              </div>
            )}

            {/* Giant ghost module number */}
            <div className="pointer-events-none absolute left-5 top-4 font-display text-6xl font-bold leading-none text-[#F4F7FA]/12 sm:text-7xl">
              {mod.number}
            </div>

            {/* Bottom Disclaimer Overlay */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
              <span className="border border-[#C5CDD5]/20 bg-[#080B10]/75 px-3 py-1.5 font-mono text-[9px] tracking-[0.18em] text-[#C5CDD5]/90 uppercase backdrop-blur-md">
                Illustrative Representation
              </span>
              <button
                type="button"
                onClick={onFocus3D}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#00C8FF]/45 bg-[#080B10]/80 px-3 py-1.5 font-mono text-[9px] tracking-[0.18em] text-[#00C8FF] uppercase backdrop-blur-md transition-colors hover:bg-[#00C8FF] hover:text-[#080B10]"
              >
                <Box className="h-3 w-3" />
                <span>View in 3D</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content Column */}
        <div
          className={`flex flex-col justify-between p-6 sm:p-10 lg:col-span-6 lg:p-12 ${
            reversed ? 'lg:order-1' : ''
          }`}
        >
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#00C8FF] uppercase">
              <Layers className="h-3.5 w-3.5" />
              <span>{mod.studyType}</span>
            </div>

            <h3 className="mt-4 font-display text-[clamp(1.65rem,2.9vw,2.55rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#F4F7FA]">
              {mod.title}
            </h3>

            <p className="mt-5 text-sm leading-relaxed text-[#C5CDD5]/90 sm:text-base">
              {mod.description}
            </p>

            {/* Quick Key Focus Chips */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {mod.keyFocusAreas.map((area) => (
                <div
                  key={area.label}
                  className="border-t border-[#C5CDD5]/15 pt-3 transition-colors hover:border-[#00C8FF]/60"
                >
                  <div className="font-mono text-[10px] tracking-[0.14em] text-[#F4F7FA] uppercase">
                    {area.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Expandable Details Controls */}
          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#C5CDD5]/12 pt-6">
            <button
              type="button"
              onClick={onToggle}
              aria-expanded={isExpanded}
              className="group inline-flex cursor-pointer items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#F4F7FA] uppercase transition-colors hover:text-[#00C8FF]"
            >
              <span className="flex h-7 w-7 items-center justify-center border border-[#C5CDD5]/25 transition-colors group-hover:border-[#00C8FF]">
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${
                    isExpanded ? 'rotate-180 text-[#00C8FF]' : ''
                  }`}
                />
              </span>
              <span>{isExpanded ? 'Hide Technical Breakdown' : 'Expand Technical Breakdown'}</span>
            </button>

            <span className="font-mono text-[10px] tracking-[0.16em] text-[#8995A3]">
              KOTHARI · CHENNAI
            </span>
          </div>
        </div>
      </div>

      {/* Expandable Technical Drawer */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#C5CDD5]/10 bg-[#080C12]"
          >
            <div className="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12">
              {/* Schematic */}
              <div className="lg:col-span-6">
                <ModuleSchematic type={mod.schematicType} />
                <p className="mt-2.5 font-mono text-[10px] text-[#8995A3]">
                  * {mod.disclaimer}
                </p>
              </div>

              {/* Focus Details + Considerations */}
              <div className="flex flex-col justify-between gap-6 lg:col-span-6">
                <div className="space-y-4">
                  <div className="font-mono text-[10px] tracking-[0.22em] text-[#00C8FF] uppercase">
                    Engineering Scope Focus
                  </div>
                  {mod.keyFocusAreas.map((item) => (
                    <div
                      key={item.label}
                      className="border-l border-[#00C8FF]/40 pl-4"
                    >
                      <div className="font-display text-sm font-medium text-[#F4F7FA]">
                        {item.label}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#8995A3] sm:text-sm">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#C5CDD5]/10 pt-5">
                  <div className="mb-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#C5CDD5] uppercase">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#00C8FF]" />
                    <span>Typical Engineering Considerations</span>
                  </div>
                  <ul className="space-y-2">
                    {mod.considerations.map((c) => (
                      <li key={c} className="flex items-start gap-2.5 text-xs text-[#8995A3] sm:text-sm">
                        <span className="mt-2 h-1 w-1 shrink-0 bg-[#00C8FF]" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
