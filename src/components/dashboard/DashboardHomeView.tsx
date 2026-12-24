import { motion } from 'framer-motion';
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Clock,
  FileText,
  Images,
  Layers,
  NotebookPen,
} from 'lucide-react';
import { ENGINEERING_MODULES, SITE_META } from '../../data/projectData';
import type { AuthUser } from '../../context/AuthContext';
import type { DashboardTab } from './DashboardLayout';

export type ReviewStatus = 'pending' | 'in_review' | 'reviewed';

interface DashboardHomeViewProps {
  user: AuthUser | null;
  reviewStatuses: Record<string, ReviewStatus>;
  onCycleReviewStatus: (moduleId: string) => void;
  notesCount: number;
  openNotesCount: number;
  onSelectTab: (tab: DashboardTab) => void;
  onOpenModule: (moduleId: string) => void;
}

const STATUS_META: Record<ReviewStatus, { label: string; badgeClass: string }> = {
  pending: {
    label: 'Not Reviewed',
    badgeClass: 'border-[#C5CDD5]/20 bg-[#101720] text-[#8995A3]',
  },
  in_review: {
    label: 'In Review',
    badgeClass: 'border-amber-400/40 bg-amber-950/35 text-amber-300',
  },
  reviewed: {
    label: 'Reviewed',
    badgeClass: 'border-[#00C8FF]/50 bg-[#00C8FF]/15 text-[#00C8FF]',
  },
};

export function DashboardHomeView({
  user,
  reviewStatuses,
  onCycleReviewStatus,
  notesCount,
  openNotesCount,
  onSelectTab,
  onOpenModule,
}: DashboardHomeViewProps) {
  const reviewedCount = ENGINEERING_MODULES.filter(
    (m) => reviewStatuses[m.id] === 'reviewed'
  ).length;
  const progressPct = Math.round((reviewedCount / ENGINEERING_MODULES.length) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-[1440px] space-y-6 p-5 sm:p-8"
    >
      {/* Compact Workspace Header Banner */}
      <div className="flex flex-col justify-between gap-5 border border-[#C5CDD5]/12 bg-[#0B121B]/92 p-6 sm:flex-row sm:items-center sm:p-7 reticle-corners">
        <div>
          <div className="font-mono text-[10px] tracking-[0.22em] text-[#00C8FF] uppercase">
            Engineering Workspace · {SITE_META.location}
          </div>
          <h1 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F4F7FA] sm:text-3xl">
            Welcome back, {user?.name || 'Reviewer'}
          </h1>
          <p className="mt-1.5 text-xs text-[#8995A3] sm:text-sm">
            {SITE_META.plantName} — track module reviews, inspect schematics, launch the 3D
            conceptual model, and log review notes.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onSelectTab('3d')}
            className="inline-flex cursor-pointer items-center gap-2 bg-[#00C8FF] px-4 py-2.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#080B10] uppercase transition-colors hover:bg-[#38d5ff]"
          >
            <Box className="h-3.5 w-3.5" />
            <span>Launch 3D Plant</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('notes')}
            className="inline-flex cursor-pointer items-center gap-2 border border-[#C5CDD5]/25 bg-[#101720] px-4 py-2.5 font-mono text-[10px] tracking-[0.18em] text-[#F4F7FA] uppercase transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF]"
          >
            <NotebookPen className="h-3.5 w-3.5 text-[#00C8FF]" />
            <span>New Note</span>
          </button>
        </div>
      </div>

      {/* 4 Live Workspace KPI Cards (strictly derived from real state — zero invented plant data) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="border border-[#C5CDD5]/12 bg-[#0B121B]/90 p-5">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#8995A3] uppercase">
            <span>Verified Scope Modules</span>
            <Layers className="h-4 w-4 text-[#00C8FF]" />
          </div>
          <div className="mt-4 font-display text-3xl font-semibold text-[#F4F7FA]">05</div>
          <div className="mt-1 text-xs text-[#8995A3]">Process · Utilities · Digital · LPG</div>
        </div>

        <div className="border border-[#C5CDD5]/12 bg-[#0B121B]/90 p-5">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#8995A3] uppercase">
            <span>Portal Review Progress</span>
            <CheckCircle2 className="h-4 w-4 text-[#00C8FF]" />
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="font-display text-3xl font-semibold text-[#F4F7FA]">
              {reviewedCount}/5
            </span>
            <span className="font-mono text-xs text-[#00C8FF]">{progressPct}%</span>
          </div>
          <div className="mt-3 h-1 w-full bg-[#C5CDD5]/12">
            <div
              className="h-full bg-[#00C8FF] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="border border-[#C5CDD5]/12 bg-[#0B121B]/90 p-5">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#8995A3] uppercase">
            <span>Saved Review Notes</span>
            <NotebookPen className="h-4 w-4 text-[#00C8FF]" />
          </div>
          <div className="mt-4 font-display text-3xl font-semibold text-[#F4F7FA]">
            {String(notesCount).padStart(2, '0')}
          </div>
          <div className="mt-1 text-xs text-[#8995A3]">
            {openNotesCount} open observation{openNotesCount === 1 ? '' : 's'}
          </div>
        </div>

        <div className="border border-[#C5CDD5]/12 bg-[#0B121B]/90 p-5">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#8995A3] uppercase">
            <span>Session Status</span>
            <Clock className="h-4 w-4 text-[#00C8FF]" />
          </div>
          <div className="mt-4 font-display text-xl font-semibold text-[#F4F7FA]">
            {user?.role || 'Authorized'}
          </div>
          <div className="mt-1 truncate font-mono text-[10px] text-[#00C8FF]">
            {user?.email}
          </div>
        </div>
      </div>

      {/* Main Split: Module Review Tracker Table + Quick Action Panels */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Module Review Tracker */}
        <div className="border border-[#C5CDD5]/12 bg-[#0B121B]/92 xl:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5CDD5]/10 px-6 py-4">
            <div>
              <h2 className="font-display text-lg font-medium text-[#F4F7FA]">
                Engineering Module Review Tracker
              </h2>
              <p className="mt-0.5 text-xs text-[#8995A3]">
                Click a status badge to cycle personal review state (saved locally in browser).
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab('scope')}
              className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#00C8FF] uppercase hover:underline"
            >
              <span>All Modules</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="border-b border-[#C5CDD5]/10 font-mono text-[9px] tracking-[0.2em] text-[#8995A3] uppercase">
                  <th className="px-6 py-3">Code</th>
                  <th className="px-4 py-3">Module Reference</th>
                  <th className="px-4 py-3">Review Status</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C5CDD5]/8">
                {ENGINEERING_MODULES.map((mod) => {
                  const status = reviewStatuses[mod.id] || 'pending';
                  const meta = STATUS_META[status];
                  return (
                    <tr
                      key={mod.id}
                      className="transition-colors hover:bg-[#101822]/80"
                    >
                      <td className="px-6 py-4 font-mono text-[10px] text-[#00C8FF]">
                        {mod.code}
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm font-medium text-[#F4F7FA]">{mod.category}</div>
                        <div className="mt-0.5 line-clamp-1 text-xs text-[#8995A3]">
                          {mod.title}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <button
                          type="button"
                          onClick={() => onCycleReviewStatus(mod.id)}
                          title="Click to update review status"
                          className={`cursor-pointer border px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] uppercase transition-colors hover:border-[#00C8FF] ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </button>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => onOpenModule(mod.id)}
                          className="inline-flex cursor-pointer items-center gap-1.5 border border-[#C5CDD5]/18 px-3 py-1.5 font-mono text-[9px] tracking-[0.16em] text-[#C5CDD5] uppercase transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF]"
                        >
                          <span>Inspect</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Quick Workspace Links */}
        <div className="space-y-4 xl:col-span-4">
          <div className="border border-[#C5CDD5]/12 bg-[#0B121B]/92 p-5">
            <h2 className="font-display text-base font-medium text-[#F4F7FA]">
              Quick Workspace Tools
            </h2>
            <div className="mt-4 space-y-2.5">
              {[
                {
                  tab: '3d' as DashboardTab,
                  icon: Box,
                  title: 'Interactive 3D Plant Model',
                  desc: 'Orbit, exploded view & wireframe scan',
                },
                {
                  tab: 'notes' as DashboardTab,
                  icon: NotebookPen,
                  title: 'Engineering Review Notes',
                  desc: 'Log, filter & export observations (.md)',
                },
                {
                  tab: 'documents' as DashboardTab,
                  icon: FileText,
                  title: 'Reference Register',
                  desc: 'Browse index & export showcase brief',
                },
                {
                  tab: 'gallery' as DashboardTab,
                  icon: Images,
                  title: 'Visual Plates Gallery',
                  desc: 'Illustrative renders & blueprint plate',
                },
              ].map((tool) => (
                <button
                  key={tool.tab}
                  type="button"
                  onClick={() => onSelectTab(tool.tab)}
                  className="group flex w-full cursor-pointer items-center gap-3.5 border border-[#C5CDD5]/10 bg-[#0E1620]/70 p-3.5 text-left transition-all hover:border-[#00C8FF]/55 hover:bg-[#102030]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#C5CDD5]/15 bg-[#080C12] text-[#00C8FF]">
                    <tool.icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-medium text-[#F4F7FA]">{tool.title}</div>
                    <div className="mt-0.5 truncate text-[11px] text-[#8995A3]">{tool.desc}</div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#8995A3] transition-transform group-hover:translate-x-0.5 group-hover:text-[#00C8FF]" />
                </button>
              ))}
            </div>
          </div>

          <div className="border border-[#00C8FF]/25 bg-[#102B40]/20 p-5">
            <div className="font-mono text-[9px] tracking-[0.2em] text-[#00C8FF] uppercase">
              Transparency Notice
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#C5CDD5]/85">
              All visuals are illustrative representations and the 3D view is a conceptual model.
              Review statuses and notes are stored locally in your browser for this demo session.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
