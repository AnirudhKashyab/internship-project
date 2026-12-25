import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';

interface PreloaderProps {
  onComplete: () => void;
}

const PRELOADER_SESSION_KEY = 'fours_epcm_preloaded_v1';

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(() => {
    try {
      return sessionStorage.getItem(PRELOADER_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    setDone(true);
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (done || prefersReduced) {
      if (!done) {
        finish();
      } else {
        onComplete();
      }
      return;
    }

    const start = performance.now();
    const duration = 800;
    let raf = 0;
    let timeoutId: number | undefined;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - pct, 3);
      setProgress(Math.round(eased * 100));
      if (pct < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timeoutId = window.setTimeout(finish, 120);
      }
    };

    const onKeySkip = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        finish();
      }
    };

    window.addEventListener('keydown', onKeySkip);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (timeoutId) window.clearTimeout(timeoutId);
      window.removeEventListener('keydown', onKeySkip);
    };
  }, [done, finish, onComplete, prefersReduced]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          onClick={finish}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-[#080B10] px-6"
          aria-label="Loading Fours EPCM portal"
        >
          <div className="pointer-events-none absolute inset-0 blueprint-grid opacity-50" />

          <div className="pointer-events-none absolute inset-6 sm:inset-10">
            <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-[#00C8FF]/45" />
            <span className="absolute right-0 top-0 h-5 w-5 border-r border-t border-[#00C8FF]/45" />
            <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-[#00C8FF]/45" />
            <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-[#00C8FF]/45" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex w-full max-w-md flex-col items-center text-center"
          >
            <div className="mb-6 flex h-20 w-20 items-center justify-center border border-[#C5CDD5]/20 bg-[#101720]/70 p-2 reticle-corners">
              <BrandLogo size="lg" />
            </div>

            <div className="font-mono text-[10px] tracking-[0.32em] text-[#8995A3] uppercase">
              Fours EPCM · Project Showcase
            </div>
            <div className="mt-2 font-display text-xl font-medium tracking-[0.06em] text-[#F4F7FA] sm:text-2xl">
              KOTHARI PETROCHEMICAL
            </div>

            <div className="mt-8 w-full">
              <div className="relative h-[1px] w-full bg-[#C5CDD5]/15">
                <motion.div
                  className="absolute left-0 top-0 h-[1px] bg-[#00C8FF]"
                  style={{ width: `${progress}%`, boxShadow: '0 0 12px rgba(0,200,255,0.65)' }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#8995A3]">
                <span>INITIALIZING PORTAL</span>
                <span className="text-[#00C8FF]">{String(progress).padStart(3, '0')}%</span>
              </div>
              <div className="mt-4 font-mono text-[9px] tracking-[0.2em] text-[#8995A3]/60 uppercase">
                Click anywhere or press Esc to skip
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
