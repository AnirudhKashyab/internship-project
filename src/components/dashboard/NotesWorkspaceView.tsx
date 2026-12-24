import { useMemo, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Download,
  NotebookPen,
  Plus,
  Trash2,
} from 'lucide-react';
import { ENGINEERING_MODULES } from '../../data/projectData';

export type NoteStatus = 'open' | 'in_review' | 'resolved';

export interface EngineeringNote {
  id: string;
  moduleTag: string;
  title: string;
  body: string;
  status: NoteStatus;
  createdAt: string;
}

interface NotesWorkspaceViewProps {
  notes: EngineeringNote[];
  onAddNote: (note: Omit<EngineeringNote, 'id' | 'createdAt'>) => void;
  onCycleNoteStatus: (id: string) => void;
  onDeleteNote: (id: string) => void;
}

const NOTE_STATUS_LABELS: Record<NoteStatus, { label: string; cls: string }> = {
  open: { label: 'Open', cls: 'border-amber-400/40 bg-amber-950/35 text-amber-300' },
  in_review: { label: 'In Review', cls: 'border-sky-400/40 bg-sky-950/35 text-sky-300' },
  resolved: { label: 'Resolved', cls: 'border-[#00C8FF]/50 bg-[#00C8FF]/15 text-[#00C8FF]' },
};

const MODULE_OPTIONS = [
  'General',
  ...ENGINEERING_MODULES.map((m) => `Module ${m.number} — ${m.category}`),
];

export function NotesWorkspaceView({
  notes,
  onAddNote,
  onCycleNoteStatus,
  onDeleteNote,
}: NotesWorkspaceViewProps) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [moduleTag, setModuleTag] = useState(MODULE_OPTIONS[1]);
  const [filterStatus, setFilterStatus] = useState<'all' | NoteStatus>('all');

  const filteredNotes = useMemo(
    () => (filterStatus === 'all' ? notes : notes.filter((n) => n.status === filterStatus)),
    [notes, filterStatus]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    onAddNote({
      title: title.trim(),
      body: body.trim(),
      moduleTag,
      status: 'open',
    });
    setTitle('');
    setBody('');
  };

  const exportMarkdown = () => {
    const lines = [
      '# Kothari Petrochemical Plant — Engineering Review Notes',
      'Represented under Fours EPCM Private Limited',
      '',
      ...notes.map((n, idx) =>
        [
          `## ${idx + 1}. ${n.title}`,
          `- **Module:** ${n.moduleTag}`,
          `- **Status:** ${NOTE_STATUS_LABELS[n.status].label}`,
          `- **Saved:** ${new Date(n.createdAt).toLocaleString()}`,
          '',
          n.body,
          '',
        ].join('\n')
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kothari-review-notes.md';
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
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#C5CDD5]/12 pb-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#00C8FF] uppercase">
            <NotebookPen className="h-3.5 w-3.5" />
            <span>Workspace Tool · Saved Locally</span>
          </div>
          <h1 className="mt-2 font-display text-2xl font-semibold text-[#F4F7FA] sm:text-3xl">
            Engineering Review Notes
          </h1>
          <p className="mt-1 text-xs text-[#8995A3] sm:text-sm">
            Capture module observations, track review status, and export a Markdown log.
          </p>
        </div>

        <button
          type="button"
          onClick={exportMarkdown}
          disabled={notes.length === 0}
          className="inline-flex cursor-pointer items-center gap-2 border border-[#00C8FF]/50 bg-[#00C8FF]/10 px-4 py-2.5 font-mono text-[10px] tracking-[0.18em] text-[#00C8FF] uppercase transition-colors hover:bg-[#00C8FF] hover:text-[#080B10] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Export .MD</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Composer */}
        <form
          onSubmit={handleSubmit}
          className="h-fit border border-[#C5CDD5]/12 bg-[#0B121B]/95 p-6 lg:col-span-4"
        >
          <h2 className="font-display text-base font-medium text-[#F4F7FA]">
            Add Observation
          </h2>

          <div className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="note-module"
                className="block font-mono text-[9px] tracking-[0.18em] text-[#8995A3] uppercase"
              >
                Linked Module
              </label>
              <select
                id="note-module"
                value={moduleTag}
                onChange={(e) => setModuleTag(e.target.value)}
                className="mt-1.5 w-full border border-[#C5CDD5]/18 bg-[#080B10] px-3 py-2.5 text-xs text-[#F4F7FA] focus:border-[#00C8FF] focus:outline-none"
              >
                {MODULE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="note-title"
                className="block font-mono text-[9px] tracking-[0.18em] text-[#8995A3] uppercase"
              >
                Note Title
              </label>
              <input
                id="note-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Confirm tie-in review point"
                className="mt-1.5 w-full border border-[#C5CDD5]/18 bg-[#080B10] px-3 py-2.5 text-xs text-[#F4F7FA] placeholder-[#8995A3]/50 focus:border-[#00C8FF] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="note-body"
                className="block font-mono text-[9px] tracking-[0.18em] text-[#8995A3] uppercase"
              >
                Details
              </label>
              <textarea
                id="note-body"
                required
                rows={4}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write your engineering review note or follow-up item…"
                className="mt-1.5 w-full resize-none border border-[#C5CDD5]/18 bg-[#080B10] px-3 py-2.5 text-xs text-[#F4F7FA] placeholder-[#8995A3]/50 focus:border-[#00C8FF] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#00C8FF] px-4 py-3 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#080B10] uppercase transition-colors hover:bg-[#38d5ff]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Save Note</span>
            </button>
          </div>
        </form>

        {/* Notes List */}
        <div className="space-y-4 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'open', 'in_review', 'resolved'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilterStatus(st)}
                className={`cursor-pointer border px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
                  filterStatus === st
                    ? 'border-[#00C8FF] bg-[#00C8FF] text-[#080B10]'
                    : 'border-[#C5CDD5]/15 bg-[#0B121B] text-[#8995A3] hover:border-[#00C8FF]/50 hover:text-[#F4F7FA]'
                }`}
              >
                {st === 'all' ? `All (${notes.length})` : NOTE_STATUS_LABELS[st].label}
              </button>
            ))}
          </div>

          {filteredNotes.length === 0 ? (
            <div className="flex flex-col items-center justify-center border border-dashed border-[#C5CDD5]/20 bg-[#0B121B]/60 p-12 text-center">
              <CheckCircle2 className="h-7 w-7 text-[#00C8FF]/60" />
              <p className="mt-3 text-sm text-[#C5CDD5]">No notes match this filter yet.</p>
              <p className="mt-1 text-xs text-[#8995A3]">
                Use the form on the left to record your first observation.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredNotes.map((note) => {
                const stMeta = NOTE_STATUS_LABELS[note.status];
                return (
                  <article
                    key={note.id}
                    className="border border-[#C5CDD5]/12 bg-[#0B121B]/92 p-5 transition-colors hover:border-[#C5CDD5]/25"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="font-mono text-[9px] tracking-[0.18em] text-[#00C8FF] uppercase">
                          {note.moduleTag}
                        </div>
                        <h3 className="mt-1 font-display text-lg font-medium text-[#F4F7FA]">
                          {note.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onCycleNoteStatus(note.id)}
                          title="Click to cycle status"
                          className={`cursor-pointer border px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] uppercase ${stMeta.cls}`}
                        >
                          {stMeta.label}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteNote(note.id)}
                          className="cursor-pointer border border-[#C5CDD5]/15 p-1.5 text-[#8995A3] transition-colors hover:border-rose-500/50 hover:text-rose-300"
                          aria-label="Delete note"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[#C5CDD5]/85 sm:text-sm">
                      {note.body}
                    </p>

                    <div className="mt-4 border-t border-[#C5CDD5]/8 pt-3 font-mono text-[9px] tracking-[0.14em] text-[#8995A3]">
                      Saved {new Date(note.createdAt).toLocaleString()}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
