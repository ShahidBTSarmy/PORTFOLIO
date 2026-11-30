import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [mode, setMode] = useState<'default' | 'case-study'>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only enable on desktop fine-pointer devices
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-cursor="case-study"]')) {
        setMode('case-study');
      } else {
        setMode('default');
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      animate={{
        x: pos.x + 14,
        y: pos.y + 14,
        scale: mode === 'case-study' ? 1 : 0.75,
      }}
      transition={{ type: 'spring', stiffness: 450, damping: 32, mass: 0.35 }}
      className="pointer-events-none fixed top-0 left-0 z-[60] hidden lg:block"
    >
      {mode === 'case-study' ? (
        <div className="rounded-full border-2 border-white bg-zinc-900 px-3.5 py-1.5 text-[11px] font-extrabold text-amber-300 shadow-lg whitespace-nowrap">
          Read Case Study →
        </div>
      ) : (
        <div className="h-3.5 w-3.5 rounded-full border-2 border-white bg-orange-500/90 shadow-md" />
      )}
    </motion.div>
  );
};
