import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Preloader } from './components/Preloader';
import { CursorGlow } from './components/CursorGlow';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { EngineeringScopeSection } from './components/EngineeringScopeSection';
import { PlantVisualization3D } from './components/PlantVisualization3D';
import { ProcessTimelineSection } from './components/ProcessTimelineSection';
import { VisualGallerySection } from './components/VisualGallerySection';
import { Footer } from './components/Footer';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import {
  DashboardLayout,
  type DashboardTab,
} from './components/dashboard/DashboardLayout';
import {
  DashboardHomeView,
  type ReviewStatus,
} from './components/dashboard/DashboardHomeView';
import {
  NotesWorkspaceView,
  type EngineeringNote,
  type NoteStatus,
} from './components/dashboard/NotesWorkspaceView';
import { DocumentRegisterView } from './components/dashboard/DocumentRegisterView';

type AppView = 'landing' | 'login' | 'portal';

const REVIEW_STORAGE_KEY = 'fours_epcm_module_reviews_v1';
const NOTES_STORAGE_KEY = 'fours_epcm_review_notes_v1';

const SEED_NOTES: EngineeringNote[] = [
  {
    id: 'seed-1',
    moduleTag: 'Module 01 — Process Engineering',
    title: 'Sample Note: Verify HAZOP study scope summary',
    body: 'Sample placeholder observation for demo preview. Record process review notes or follow-up questions here.',
    status: 'in_review',
    createdAt: '2026-12-22T09:30:00.000Z',
  },
  {
    id: 'seed-2',
    moduleTag: 'Module 03 — Underground Piping Systems',
    title: 'Sample Note: Confirm separate inlet/outlet callouts',
    body: 'Placeholder item illustrating how notes link directly to specific engineering modules and export to Markdown.',
    status: 'open',
    createdAt: '2026-12-22T10:15:00.000Z',
  },
];

function loadReviewStatuses(): Record<string, ReviewStatus> {
  try {
    const raw = localStorage.getItem(REVIEW_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, ReviewStatus>;
  } catch {
    return {};
  }
}

function loadNotes(): EngineeringNote[] {
  try {
    const raw = localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return SEED_NOTES;
    const parsed = JSON.parse(raw) as EngineeringNote[];
    return Array.isArray(parsed) ? parsed : SEED_NOTES;
  } catch {
    return SEED_NOTES;
  }
}

function AppShell() {
  const { user, isAuthenticated, logout } = useAuth();
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<AppView>(() => (isAuthenticated ? 'portal' : 'landing'));
  const [activeTab, setActiveTab] = useState<DashboardTab>('dashboard');
  const [focused3DNode, setFocused3DNode] = useState<string | null>(null);
  const [targetModuleId, setTargetModuleId] = useState<string>('module-01');
  const [reviewStatuses, setReviewStatuses] = useState<Record<string, ReviewStatus>>(loadReviewStatuses);
  const [notes, setNotes] = useState<EngineeringNote[]>(loadNotes);

  // Sync review statuses and notes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(reviewStatuses));
    } catch {
      // Ignore storage failures
    }
  }, [reviewStatuses]);

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage failures
    }
  }, [notes]);

  // Guard: if session disappears, return cleanly to landing page
  useEffect(() => {
    if (!isAuthenticated && view === 'portal') {
      setView('landing');
    }
  }, [isAuthenticated, view]);

  const handleReady = useCallback(() => {
    setReady(true);
  }, []);

  const openLogin = useCallback(() => {
    if (isAuthenticated) {
      setView('portal');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    setView('login');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [isAuthenticated]);

  const handleLoginSuccess = useCallback(() => {
    setActiveTab('dashboard');
    setView('portal');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleBackToLanding = useCallback(() => {
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleLogout = useCallback(() => {
    logout();
    setFocused3DNode(null);
    setActiveTab('dashboard');
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [logout]);

  const handleSelectTab = useCallback((tab: DashboardTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleFocus3DNode = useCallback((nodeId: string) => {
    setFocused3DNode(nodeId);
    setActiveTab('3d');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenModule = useCallback((moduleId: string) => {
    setTargetModuleId(moduleId);
    setActiveTab('scope');
    setTimeout(() => {
      const el = document.getElementById(moduleId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  }, []);

  const handleCycleReviewStatus = useCallback((moduleId: string) => {
    setReviewStatuses((prev) => {
      const order: ReviewStatus[] = ['pending', 'in_review', 'reviewed'];
      const cur = prev[moduleId] || 'pending';
      const next = order[(order.indexOf(cur) + 1) % order.length];
      return { ...prev, [moduleId]: next };
    });
  }, []);

  const handleAddNote = useCallback(
    (note: Omit<EngineeringNote, 'id' | 'createdAt'>) => {
      const next: EngineeringNote = {
        ...note,
        id: `note-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setNotes((prev) => [next, ...prev]);
    },
    []
  );

  const handleCycleNoteStatus = useCallback((id: string) => {
    const order: NoteStatus[] = ['open', 'in_review', 'resolved'];
    setNotes((prev) =>
      prev.map((n) => {
        if (n.id !== id) return n;
        const nextStatus = order[(order.indexOf(n.status) + 1) % order.length];
        return { ...n, status: nextStatus };
      })
    );
  }, []);

  const handleDeleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const handleUpdateNote = useCallback(
    (id: string, patch: { title: string; body: string; moduleTag: string }) => {
      setNotes((prev) =>
        prev.map((n) => (n.id === id ? { ...n, ...patch } : n))
      );
    },
    []
  );

  const openNotesCount = notes.filter((n) => n.status !== 'resolved').length;

  return (
    <div className="min-h-screen bg-[#080B10] text-[#F4F7FA]">
      <Preloader onComplete={handleReady} />
      <CursorGlow />

      {view === 'landing' && <ScrollProgressBar />}
      {view !== 'login' && <ScrollToTopButton />}

      <AnimatePresence mode="wait">
        {view === 'login' ? (
          <LoginPage
            key="login"
            onBack={handleBackToLanding}
            onSuccess={handleLoginSuccess}
          />
        ) : view === 'portal' && isAuthenticated ? (
          <motion.div
            key="portal-dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <DashboardLayout
              activeTab={activeTab}
              onSelectTab={handleSelectTab}
              onJumpToModule={handleOpenModule}
              user={user}
              notesCount={notes.length}
              onViewPublicSite={handleBackToLanding}
              onLogout={handleLogout}
            >
              <AnimatePresence mode="wait">
                {activeTab === 'dashboard' && (
                  <DashboardHomeView
                    key="tab-dashboard"
                    user={user}
                    reviewStatuses={reviewStatuses}
                    onCycleReviewStatus={handleCycleReviewStatus}
                    notesCount={notes.length}
                    openNotesCount={openNotesCount}
                    onSelectTab={handleSelectTab}
                    onOpenModule={handleOpenModule}
                  />
                )}
                {activeTab === 'scope' && (
                  <EngineeringScopeSection
                    key={`tab-scope-${targetModuleId}`}
                    embedded
                    initialExpandedId={targetModuleId}
                    onFocus3DNode={handleFocus3DNode}
                  />
                )}
                {activeTab === '3d' && (
                  <PlantVisualization3D
                    key="tab-3d"
                    embedded
                    focusedNodeId={focused3DNode}
                    onJumpToModule={handleOpenModule}
                  />
                )}
                {activeTab === 'workflow' && (
                  <ProcessTimelineSection key="tab-workflow" embedded />
                )}
                {activeTab === 'gallery' && (
                  <VisualGallerySection key="tab-gallery" embedded />
                )}
                {activeTab === 'notes' && (
                  <NotesWorkspaceView
                    key="tab-notes"
                    notes={notes}
                    onAddNote={handleAddNote}
                    onUpdateNote={handleUpdateNote}
                    onCycleNoteStatus={handleCycleNoteStatus}
                    onDeleteNote={handleDeleteNote}
                  />
                )}
                {activeTab === 'documents' && (
                  <DocumentRegisterView
                    key="tab-documents"
                    onSelectTab={handleSelectTab}
                    onOpenModule={handleOpenModule}
                  />
                )}
              </AnimatePresence>
            </DashboardLayout>
          </motion.div>
        ) : (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <Navbar
              mode="landing"
              user={user}
              onOpenLogin={openLogin}
              onLogout={handleLogout}
            />
            <main>
              <LandingPage ready={ready} onOpenLogin={openLogin} />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}

export default App;
