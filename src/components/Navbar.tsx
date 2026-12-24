import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogIn, LogOut, Menu, User, X } from 'lucide-react';
import { SITE_META } from '../data/projectData';
import { BrandLogo } from './BrandLogo';
import type { AuthUser } from '../context/AuthContext';

interface NavbarProps {
  mode: 'landing' | 'portal';
  user: AuthUser | null;
  onOpenLogin: () => void;
  onLogout: () => void;
}

const LANDING_LINKS = [
  { label: 'Overview', href: '#overview', id: 'overview' },
  { label: 'Disciplines', href: '#disciplines', id: 'disciplines' },
  { label: 'Company', href: '#company', id: 'company' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

const PORTAL_LINKS = [
  { label: 'Overview', href: '#overview', id: 'overview' },
  { label: 'Project Scope', href: '#scope', id: 'scope' },
  { label: 'Engineering', href: '#process', id: 'process' },
  { label: 'Visualization', href: '#visualization', id: 'visualization' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export function Navbar({ mode, user, onOpenLogin, onLogout }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('hero');

  const navLinks = mode === 'portal' ? PORTAL_LINKS : LANDING_LINKS;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      const sections =
        mode === 'portal'
          ? ['hero', 'overview', 'scope', 'visualization', 'process', 'gallery', 'company', 'contact']
          : ['hero', 'overview', 'disciplines', 'company', 'contact'];
      let current = 'hero';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [mode]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#C5CDD5]/10 bg-[#080B10]/88 backdrop-blur-xl py-3'
            : 'bg-gradient-to-b from-[#080B10]/85 via-[#080B10]/35 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Official Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#hero');
            }}
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#00C8FF]"
            aria-label="Fours EPCM Home"
          >
            <BrandLogo size="md" className="group-hover:scale-105" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-sm font-semibold tracking-[0.2em] text-[#F4F7FA]">
                FOURS EPCM
              </span>
              <span className="mt-1 hidden font-mono text-[9px] tracking-[0.22em] text-[#8995A3] sm:block">
                {mode === 'portal' ? 'PROJECT SHOWCASE' : 'PRIVATE LIMITED'}
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const isActive =
                activeId === link.id ||
                (mode === 'portal' &&
                  link.id === 'process' &&
                  (activeId === 'gallery' || activeId === 'company'));
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`group relative py-1 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-300 ${
                    isActive ? 'text-[#F4F7FA]' : 'text-[#8995A3] hover:text-[#F4F7FA]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1px] bg-[#00C8FF] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Auth Action + Mobile Toggle */}
          <div className="flex items-center gap-3">
            {mode === 'landing' ? (
              <button
                type="button"
                onClick={onOpenLogin}
                className="inline-flex cursor-pointer items-center gap-2 bg-[#00C8FF] px-5 py-2.5 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#080B10] uppercase transition-all duration-300 hover:bg-[#38d5ff] hover:shadow-[0_0_22px_rgba(0,200,255,0.4)] sm:px-6"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>{user ? 'Dashboard' : 'Login'}</span>
              </button>
            ) : (
              <div className="hidden items-center gap-3 sm:flex">
                {user && (
                  <div className="flex items-center gap-2 border border-[#C5CDD5]/15 bg-[#101720]/70 px-3 py-2 font-mono text-[10px] tracking-[0.12em] text-[#C5CDD5]">
                    <User className="h-3 w-3 text-[#00C8FF]" />
                    <span className="max-w-[140px] truncate">{user.name}</span>
                  </div>
                )}
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex cursor-pointer items-center gap-2 border border-[#C5CDD5]/25 bg-[#101720]/70 px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-[#F4F7FA] uppercase transition-all duration-300 hover:border-[#00C8FF] hover:text-[#00C8FF]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Logout</span>
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#C5CDD5]/20 bg-[#101720]/70 text-[#F4F7FA] transition-colors hover:border-[#00C8FF]/60 lg:hidden"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#080B10]/98 px-8 pb-12 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <div className="pointer-events-none absolute inset-0 blueprint-grid opacity-30" />
            <nav className="relative flex flex-col divide-y divide-[#C5CDD5]/10" aria-label="Mobile">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 + 0.08, duration: 0.35 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="flex items-center justify-between py-5 font-display text-2xl font-medium tracking-wide text-[#F4F7FA] transition-colors hover:text-[#00C8FF]"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-[#00C8FF]">0{idx + 1}</span>
                </motion.a>
              ))}
            </nav>

            <div className="relative space-y-5 border-t border-[#C5CDD5]/10 pt-6">
              {mode === 'landing' ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenLogin();
                  }}
                  className="flex w-full cursor-pointer items-center justify-center gap-2.5 bg-[#00C8FF] px-6 py-3.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-[#080B10] uppercase"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Login to Portal</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onLogout();
                  }}
                  className="flex w-full cursor-pointer items-center justify-center gap-2.5 border border-[#C5CDD5]/25 px-6 py-3.5 font-mono text-[11px] tracking-[0.2em] text-[#F4F7FA] uppercase"
                >
                  <LogOut className="h-4 w-4 text-[#00C8FF]" />
                  <span>Logout ({user?.name || 'User'})</span>
                </button>
              )}

              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#8995A3] uppercase">
                  {SITE_META.company}
                </p>
                <p className="mt-1 text-sm text-[#C5CDD5]">{SITE_META.location}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
