import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export function CursorGlow() {
  const prefersReduced = useReducedMotion();
  const [pos, setPos] = useState({ x: -300, y: -300 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    let raf = 0;
    let targetX = -300;
    let targetY = -300;
    let curX = -300;
    let curY = -300;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);
    };

    const onLeave = () => setVisible(false);

    const loop = () => {
      curX += (targetX - curX) * 0.14;
      curY += (targetY - curY) * 0.14;
      setPos({ x: curX, y: curY });
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden overflow-hidden md:block"
    >
      <div
        className="absolute h-[420px] w-[420px] rounded-full transition-opacity duration-500"
        style={{
          left: pos.x - 210,
          top: pos.y - 210,
          opacity: visible ? 1 : 0,
          background:
            'radial-gradient(circle, rgba(0,200,255,0.065) 0%, rgba(16,43,64,0.04) 40%, rgba(8,11,16,0) 70%)',
        }}
      />
    </div>
  );
}
