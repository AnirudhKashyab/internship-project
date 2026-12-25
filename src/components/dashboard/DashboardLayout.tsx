import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Box,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Images,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  NotebookPen,
  Search,
  User,
  Workflow,
  X,
} from 'lucide-react';
import { BrandLogo } from '../BrandLogo';
import { ENGINEERING_MODULES, SITE_META } from '../../data/projectData';
import type { AuthUser } from '../../context/AuthContext';

export type DashboardTab =
  | 'dashboard'
  | 'scope'
  | '3d'
  | 'workflow'
  | 'gallery'
  | 'notes'
  | 'documents';

interface NavItem {
  id: DashboardTab;
  label: string;
  shortDesc: string;
  icon: typeof LayoutDashboard;
  badge?: string;
}

interface DashboardLayoutProps {
  activeTab: DashboardTab;
  onSelectTab: (tab: DashboardTab) => void;
  onJumpToModule: (moduleId: string) => void;
  user: AuthUser | null;
  notesCount: number;
  onViewPublicSite: () => void;
  onLogout: () => void;
  children: ReactNode;
}

export function DashboardLayout({
  activeTab,
  onSelectTab,
  onJumpToModule,
  user,
  notesCount,
  onViewPublicSite,
  onLogout,
  children,
}: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(0);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      } else if (!isTyping && e.key === '/') {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navItems: NavItem[] = useMemo(
    () => [
      { id: 'dashboard', label: 'Dashboard', shortDesc: 'Workspace summary', icon: LayoutDashboard },
      { id: 'scope', label: 'Engineering Scope', shortDesc: '05 Modules & schematics', icon: Layers, badge: '05' },
      { id: '3d', label: '3D Plant Model', shortDesc: 'Interactive WebGL', icon: Box },
      { id: 'workflow', label: 'Workflow', shortDesc: 'Study methodology', icon: Workflow },
      { id: 'gallery', label: 'Visual Gallery', shortDesc: 'Illustrative plates', icon: Images },
      {
        id: 'notes',
        label: 'Review Notes',
        shortDesc: 'Saved observations',
        icon: NotebookPen,
        badge: notesCount > 0 ? String(notesCount) : undefined,
      },
      { id: 'documents', label: 'Reference Register', shortDesc: 'Index & brief export', icon: FileText },
    ],
    [notesCount]
  );

  const activeNav = navItems.find((i) => i.id === activeTab) ?? navItems[0];

  // Quick search results across tabs and modules
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: { id: string; title: string; subtitle: string; onPick: () => void }[] = [];

    ENGINEERING_MODULES.forEach((m) => {
      if (
        m.title.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        m.code.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q)
      ) {
        results.push({
          id: m.id,
          title: `Module ${m.number}: ${m.category}`,
          subtitle: m.title,
          onPick: () => {
            onJumpToModule(m.id);
            setSearchQuery('');
            setSearchFocused(false);
          },
        });
      }
    });

    navItems.forEach((item) => {
      if (item.label.toLowerCase().includes(q) || item.shortDesc.toLowerCase().includes(q)) {
        results.push({
          id: `tab-${item.id}`,
          title: item.label,
          subtitle: item.shortDesc,
          onPick: () => {
            onSelectTab(item.id);
            setSearchQuery('');
            setSearchFocused(false);
          },
        });
      }
    });

    return results.slice(0, 6);
  }, [searchQuery, navItems, onJumpToModule, onSelectTab]);

  const selectAndCloseMobile = (tab: DashboardTab) => {
    onSelectTab(tab);
    setMobileOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-[#070B10] text-[#F4F7FA]">
      {/* ====================================
          DESKTOP FIXED LEFT SIDEBAR
      ==================================== */}
      <aside
        className={`sticky top-0 z-40 hidden h-screen shrink-0 flex-col border-r border-[#C5CDD5]/12 bg-[#0A1017] transition-all duration-300 lg:flex ${
          collapsed ? 'w-[78px]' : 'w-[264px]'
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-[#C5CDD5]/10 px-4">
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            className="flex cursor-pointer items-center gap-3 overflow-hidden text-left"
          >
            <BrandLogo size="sm" />
            {!collapsed && (
              <div className="min-w-0 leading-none">
                <div className="truncate font-display text-sm font-semibold tracking-[0.14em] text-[#F4F7FA]">
                  FOURS EPCM
                </div>
                <div className="mt-1 truncate font-mono text-[9px] tracking-[0.18em] text-[#00C8FF] uppercase">
                  KPP Portal
                </div>
              </div>
            )}
          </button>

          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center border border-[#C5CDD5]/15 bg-[#0E1620] text-[#8995A3] transition-colors hover:border-[#00C8FF]/60 hover:text-[#00C8FF]"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
          </button>
        </div>

        {/* Project Badge */}
        {!collapsed && (
          <div className="mx-3 mt-4 border border-[#C5CDD5]/10 bg-[#0E151E]/80 px-3 py-2.5">
            <div className="font-mono text-[9px] tracking-[0.18em] text-[#8995A3] uppercase">
              Active Reference
            </div>
            <div className="mt-0.5 truncate font-display text-xs font-medium text-[#F4F7FA]">
              {SITE_META.plantName}
            </div>
            <div className="mt-0.5 font-mono text-[9px] text-[#00C8FF]">Chennai, India</div>
          </div>
        )}

        {/* Nav List */}
        <nav className="mt-4 flex-1 space-y-1 overflow-y-auto px-3" aria-label="Dashboard">
          {!collapsed && (
            <div className="px-2 pb-1.5 pt-2 font-mono text-[9px] tracking-[0.2em] text-[#8995A3]/75 uppercase">
              Workspace
            </div>
          )}
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                title={collapsed ? item.label : undefined}
                className={`group relative flex w-full cursor-pointer items-center gap-3 px-3 py-2.5 text-left transition-all duration-200 ${
                  isActive
                    ? 'bg-[#102B40]/60 text-[#F4F7FA]'
                    : 'text-[#8995A3] hover:bg-[#101720] hover:text-[#F4F7FA]'
                }`}
              >
                {isActive && (
                  <span className="absolute bottom-1 left-0 top-1 w-[2px] bg-[#00C8FF] shadow-[0_0_8px_#00C8FF]" />
                )}
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-[#00C8FF]' : 'text-[#8995A3] group-hover:text-[#C5CDD5]'
                  }`}
                />
                {!collapsed && (
                  <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
                    <span className="truncate text-xs font-medium tracking-[0.02em]">
                      {item.label}
                    </span>
                    {item.badge && (
                      <span
                        className={`shrink-0 border px-1.5 py-0.5 font-mono text-[9px] ${
                          isActive
                            ? 'border-[#00C8FF]/50 bg-[#00C8FF]/15 text-[#00C8FF]'
                            : 'border-[#C5CDD5]/15 text-[#8995A3]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Utility Links */}
        <div className="border-t border-[#C5CDD5]/10 p-3 space-y-1.5">
          <button
            type="button"
            onClick={onViewPublicSite}
            title={collapsed ? 'Public Landing' : undefined}
            className="flex w-full cursor-pointer items-center gap-3 px-3 py-2 text-xs text-[#8995A3] transition-colors hover:bg-[#101720] hover:text-[#F4F7FA]"
          >
            <ExternalLink className="h-4 w-4 shrink-0 text-[#8995A3]" />
            {!collapsed && <span className="truncate">Public Landing</span>}
          </button>
          <button
            type="button"
            onClick={onLogout}
            title={collapsed ? 'Logout' : undefined}
            className="flex w-full cursor-pointer items-center gap-3 px-3 py-2 text-xs text-[#C5CDD5] transition-colors hover:bg-rose-950/35 hover:text-rose-200"
          >
            <LogOut className="h-4 w-4 shrink-0 text-[#00C8FF]" />
            {!collapsed && <span className="truncate">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* ====================================
          MOBILE SLIDE-OVER SIDEBAR
      ==================================== */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex lg:hidden"
          >
            <div
              className="fixed inset-0 bg-[#04060A]/80 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-[280px] flex-col border-r border-[#C5CDD5]/15 bg-[#0A1017]"
            >
              <div className="flex h-16 items-center justify-between border-b border-[#C5CDD5]/10 px-5">
                <div className="flex items-center gap-3">
                  <BrandLogo size="sm" />
                  <div className="font-display text-sm font-semibold tracking-[0.14em] text-[#F4F7FA]">
                    FOURS EPCM
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 text-[#8995A3] hover:text-[#F4F7FA]"
                  aria-label="Close sidebar"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="border-b border-[#C5CDD5]/10 p-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8995A3]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Jump to module or tab…"
                    aria-label="Mobile search portal"
                    className="w-full border border-[#C5CDD5]/15 bg-[#0D141D] py-2 pl-9 pr-8 text-xs text-[#F4F7FA] placeholder-[#8995A3]/60 focus:border-[#00C8FF]/70 focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#8995A3] hover:text-[#F4F7FA]"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
                {searchQuery.trim().length > 0 && (
                  <div className="mt-2 max-h-48 space-y-1 overflow-y-auto border border-[#C5CDD5]/15 bg-[#0C131C] p-1">
                    {searchResults.length > 0 ? (
                      searchResults.map((res) => (
                        <button
                          key={res.id}
                          type="button"
                          onClick={() => {
                            res.onPick();
                            setMobileOpen(false);
                          }}
                          className="flex w-full cursor-pointer flex-col items-start px-2.5 py-2 text-left hover:bg-[#102B40]/60"
                        >
                          <span className="text-xs font-medium text-[#F4F7FA]">{res.title}</span>
                          <span className="truncate font-mono text-[10px] text-[#8995A3]">
                            {res.subtitle}
                          </span>
                        </button>
                      ))
                    ) : (
                      <div className="px-2.5 py-2 font-mono text-[10px] text-[#8995A3]">
                        No matching modules or sections.
                      </div>
                    )}
                  </div>
                )}
              </div>

              <nav className="mt-2 flex-1 space-y-1 overflow-y-auto px-3">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectAndCloseMobile(item.id)}
                      className={`relative flex w-full cursor-pointer items-center justify-between px-3 py-3 text-left text-sm ${
                        isActive
                          ? 'bg-[#102B40]/60 text-[#F4F7FA]'
                          : 'text-[#8995A3] hover:bg-[#101720] hover:text-[#F4F7FA]'
                      }`}
                    >
                      {isActive && <span className="absolute bottom-1 left-0 top-1 w-[2px] bg-[#00C8FF]" />}
                      <span className="flex items-center gap-3">
                        <Icon className={`h-4 w-4 ${isActive ? 'text-[#00C8FF]' : ''}`} />
                        <span>{item.label}</span>
                      </span>
                      {item.badge && (
                        <span className="border border-[#C5CDD5]/15 px-1.5 py-0.5 font-mono text-[9px] text-[#00C8FF]">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

              <div className="space-y-2 border-t border-[#C5CDD5]/10 p-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onViewPublicSite();
                  }}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 border border-[#C5CDD5]/20 py-2.5 font-mono text-[10px] tracking-[0.16em] text-[#C5CDD5] uppercase"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Public Landing</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onLogout();
                  }}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 bg-[#00C8FF] py-2.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#080B10] uppercase"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====================================
          MAIN CONTENT COLUMN + TOP NAVBAR
      ==================================== */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Dashboard Navbar */}
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-[#C5CDD5]/12 bg-[#080D14]/92 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-[#C5CDD5]/20 bg-[#101720] text-[#F4F7FA] lg:hidden"
              aria-label="Open dashboard menu"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#8995A3] uppercase">
                <span className="hidden sm:inline">Kothari Portal</span>
                <span className="hidden text-[#00C8FF] sm:inline">/</span>
                <span className="truncate text-[#F4F7FA]">{activeNav.label}</span>
              </div>
            </div>
          </div>

          {/* Quick Search */}
          <div className="relative hidden max-w-sm flex-1 md:block">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8995A3]" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onFocus={() => {
                  setSearchFocused(true);
                  setHighlightedIdx(0);
                }}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setHighlightedIdx(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setSearchQuery('');
                    setSearchFocused(false);
                    searchInputRef.current?.blur();
                    return;
                  }
                  if (searchResults.length === 0) return;
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setHighlightedIdx((prev) => (prev + 1) % searchResults.length);
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setHighlightedIdx((prev) => (prev - 1 + searchResults.length) % searchResults.length);
                  } else if (e.key === 'Enter') {
                    e.preventDefault();
                    const picked = searchResults[highlightedIdx] ?? searchResults[0];
                    picked?.onPick();
                    searchInputRef.current?.blur();
                  }
                }}
                placeholder="Search modules, 3D, notes…"
                aria-label="Search portal"
                className="w-full border border-[#C5CDD5]/15 bg-[#0D141D] py-2 pl-9 pr-16 text-xs text-[#F4F7FA] placeholder-[#8995A3]/60 transition-colors focus:border-[#00C8FF]/70 focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer p-0.5 text-[#8995A3] transition-colors hover:text-[#F4F7FA]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : (
                <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 border border-[#C5CDD5]/15 bg-[#101720] px-1.5 py-0.5 font-mono text-[9px] tracking-[0.08em] text-[#8995A3]">
                  Ctrl K
                </kbd>
              )}
            </div>

            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-full z-50 mt-1.5 border border-[#C5CDD5]/18 bg-[#0C131C] p-1.5 shadow-2xl">
                {searchResults.length > 0 ? (
                  searchResults.map((res, idx) => (
                    <button
                      key={res.id}
                      type="button"
                      onMouseDown={res.onPick}
                      onMouseEnter={() => setHighlightedIdx(idx)}
                      className={`flex w-full cursor-pointer flex-col items-start px-3 py-2 text-left transition-colors ${
                        idx === highlightedIdx ? 'bg-[#102B40]/80' : 'hover:bg-[#102B40]/60'
                      }`}
                    >
                      <span className="text-xs font-medium text-[#F4F7FA]">{res.title}</span>
                      <span className="truncate font-mono text-[10px] text-[#8995A3]">
                        {res.subtitle}
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="px-3 py-2.5 font-mono text-[10px] text-[#8995A3]">
                    No matching modules or sections.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right User + Logout */}
          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden border border-[#C5CDD5]/15 bg-[#101720]/70 px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] text-[#8995A3] uppercase xl:inline-block">
              Demo Session
            </span>
            {user && (
              <div className="flex items-center gap-2.5 border border-[#C5CDD5]/15 bg-[#0E151E] px-2.5 py-1.5">
                <span className="flex h-6 w-6 items-center justify-center bg-[#00C8FF]/15 text-[#00C8FF]">
                  <User className="h-3.5 w-3.5" />
                </span>
                <div className="hidden leading-none sm:block">
                  <div className="max-w-[120px] truncate text-[11px] font-medium text-[#F4F7FA]">
                    {user.name}
                  </div>
                  <div className="mt-0.5 font-mono text-[9px] text-[#8995A3]">{user.role}</div>
                </div>
              </div>
            )}
            <button
              type="button"
              onClick={onLogout}
              className="hidden cursor-pointer items-center gap-1.5 border border-[#C5CDD5]/20 bg-[#101720]/70 px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-[#C5CDD5] uppercase transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF] sm:inline-flex"
              aria-label="Sign out"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>
        </header>

        {/* Scrollable Active Workspace Pane */}
        <main className="min-w-0 flex-1 bg-[#070B10] blueprint-grid">{children}</main>
      </div>
    </div>
  );
}
