import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Box, Check, Copy, Download, FileText, Search, X } from 'lucide-react';
import { ENGINEERING_MODULES, SITE_META } from '../../data/projectData';
import type { DashboardTab } from './DashboardLayout';

interface RegisterEntry {
  refCode: string;
  title: string;
  type: 'Scope Reference' | 'Conceptual Schematic' | '3D Visualization' | 'Workflow Guide';
  moduleLabel: string;
  targetTab: DashboardTab;
  targetModuleId?: string;
}

interface DocumentRegisterViewProps {
  onSelectTab: (tab: DashboardTab) => void;
  onOpenModule: (moduleId: string) => void;
}

export function DocumentRegisterView({
  onSelectTab,
  onOpenModule,
}: DocumentRegisterViewProps) {
  const [filterType, setFilterType] = useState<'All' | RegisterEntry['type']>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const entries: RegisterEntry[] = useMemo(
    () => [
      ...ENGINEERING_MODULES.map((m) => ({
        refCode: m.code,
        title: m.title,
        type: 'Scope Reference' as const,
        moduleLabel: `Module ${m.number} · ${m.category}`,
        targetTab: 'scope' as DashboardTab,
        targetModuleId: m.id,
      })),
      ...ENGINEERING_MODULES.map((m) => ({
        refCode: `SCH-${m.number}`,
        title: `Conceptual SVG Schematic — ${m.category}`,
        type: 'Conceptual Schematic' as const,
        moduleLabel: `Module ${m.number}`,
        targetTab: 'scope' as DashboardTab,
        targetModuleId: m.id,
      })),
      {
        refCode: 'VIZ-3D-01',
        title: 'Interactive Conceptual Plant Model (WebGL)',
        type: '3D Visualization',
        moduleLabel: 'All 05 Study Zones',
        targetTab: '3d',
      },
      {
        refCode: 'WF-GEN-01',
        title: 'General Engineering Study Workflow (5 Stages)',
        type: 'Workflow Guide',
        moduleLabel: 'Methodology Reference',
        targetTab: 'workflow',
      },
    ],
    []
  );

  const visibleEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((e) => {
      if (filterType !== 'All' && e.type !== filterType) return false;
      if (!q) return true;
      return (
        e.refCode.toLowerCase().includes(q) ||
        e.title.toLowerCase().includes(q) ||
        e.moduleLabel.toLowerCase().includes(q) ||
        e.type.toLowerCase().includes(q)
      );
    });
  }, [entries, filterType, searchQuery]);

  const buildBriefText = () =>
    [
      '======================================================',
      'KOTHARI PETROCHEMICAL PLANT — PROJECT SHOWCASE SUMMARY',
      `Represented under ${SITE_META.company}`,
      `Location: ${SITE_META.location}`,
      '======================================================',
      '',
      'VERIFIED ENGINEERING STUDY REFERENCES:',
      ...ENGINEERING_MODULES.map(
        (m) =>
          `\n[${m.code}] Module ${m.number} — ${m.category}\nTitle: ${m.title}\nDescription: ${m.description}`
      ),
      '',
      'CONTACT:',
      ...SITE_META.addressLines,
      `Email: ${SITE_META.email}`,
      `Phone: ${SITE_META.phone}`,
      `Website: ${SITE_META.website}`,
      '',
      'NOTE: Visual imagery, schematics, and 3D model shown in the portal are illustrative/conceptual representations only.',
    ].join('\n');

  const copyProjectBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const downloadProjectBrief = () => {
    const content = buildBriefText();

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kothari-project-showcase-brief.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mx-auto max-w-[1440px] space-y-6 p-5 sm:p-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#C5CDD5]/12 pb-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#00C8FF] uppercase">
            <FileText className="h-3.5 w-3.5" />
            <span>Reference Index</span>
          </div>
          <h1 className="mt-2 font-display text-2xl font-semibold text-[#F4F7FA] sm:text-3xl">
            Deliverable &amp; Reference Register
          </h1>
          <p className="mt-1 text-xs text-[#8995A3] sm:text-sm">
            Consolidated index of verified study references, conceptual schematics, and portal
            visualizations.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={copyProjectBrief}
            className="inline-flex cursor-pointer items-center gap-2 border border-[#C5CDD5]/25 bg-[#101720] px-4 py-2.5 font-mono text-[10px] tracking-[0.18em] text-[#F4F7FA] uppercase transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF]"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[#00C8FF]" /> : <Copy className="h-3.5 w-3.5 text-[#00C8FF]" />}
            <span>{copied ? 'Copied' : 'Copy Brief'}</span>
          </button>
          <button
            type="button"
            onClick={downloadProjectBrief}
            className="inline-flex cursor-pointer items-center gap-2 bg-[#00C8FF] px-4 py-2.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#080B10] uppercase transition-colors hover:bg-[#38d5ff]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Brief (.TXT)</span>
          </button>
        </div>
      </div>

      {/* Filter pills + Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            ['All', 'Scope Reference', 'Conceptual Schematic', '3D Visualization', 'Workflow Guide'] as const
          ).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setFilterType(type)}
              className={`cursor-pointer border px-3.5 py-2 font-mono text-[10px] tracking-[0.15em] uppercase transition-colors ${
                filterType === type
                  ? 'border-[#00C8FF] bg-[#00C8FF] text-[#080B10]'
                  : 'border-[#C5CDD5]/15 bg-[#0B121B] text-[#8995A3] hover:border-[#00C8FF]/50 hover:text-[#F4F7FA]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8995A3]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by code or title…"
            aria-label="Filter reference register"
            className="w-full border border-[#C5CDD5]/15 bg-[#0B121B] py-2 pl-8 pr-7 text-xs text-[#F4F7FA] placeholder-[#8995A3]/55 focus:border-[#00C8FF] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear register filter"
              className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-[#8995A3] hover:text-[#F4F7FA]"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden border border-[#C5CDD5]/12 bg-[#0B121B]/92">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left">
            <thead>
              <tr className="border-b border-[#C5CDD5]/12 bg-[#0D1621] font-mono text-[9px] tracking-[0.2em] text-[#8995A3] uppercase">
                <th className="px-6 py-3.5">Ref Code</th>
                <th className="px-4 py-3.5">Item Title</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Scope Mapping</th>
                <th className="px-6 py-3.5 text-right">Open</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#C5CDD5]/8">
              {visibleEntries.map((entry) => (
                <tr key={entry.refCode} className="transition-colors hover:bg-[#101A26]">
                  <td className="px-6 py-4 font-mono text-[10px] text-[#00C8FF]">
                    {entry.refCode}
                  </td>
                  <td className="px-4 py-4 text-sm font-medium text-[#F4F7FA]">
                    {entry.title}
                  </td>
                  <td className="px-4 py-4">
                    <span className="border border-[#C5CDD5]/18 bg-[#101720] px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-[#C5CDD5] uppercase">
                      {entry.type}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-xs text-[#8995A3]">{entry.moduleLabel}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        entry.targetModuleId
                          ? onOpenModule(entry.targetModuleId)
                          : onSelectTab(entry.targetTab)
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 border border-[#C5CDD5]/20 px-3 py-1.5 font-mono text-[9px] tracking-[0.16em] text-[#C5CDD5] uppercase transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF]"
                    >
                      {entry.targetTab === '3d' ? (
                        <Box className="h-3 w-3 text-[#00C8FF]" />
                      ) : (
                        <ArrowRight className="h-3 w-3 text-[#00C8FF]" />
                      )}
                      <span>View</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="font-mono text-[10px] tracking-[0.12em] text-[#8995A3]">
        * Showcase reference index only — does not contain certified engineering drawings, budgets,
        or stamped project deliverables.
      </p>
    </motion.div>
  );
}
