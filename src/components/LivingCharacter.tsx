import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { WashiTape } from './WashiTape';

export const LivingCharacter: React.FC = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x, y });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="relative w-full select-none perspective-1200 py-4 px-2">
      {/* Jagged SVG Washi Tape Strips */}
      <WashiTape color="amber" className="absolute -top-1 left-6 z-20 w-28 -rotate-12" />
      <WashiTape color="rose" className="absolute -top-1 right-6 z-20 w-28 rotate-12" />

      {/* Tactile Polaroid Frame with 3D Mouse Parallax */}
      <motion.div
        animate={{
          rotateY: mouse.x * -4,
          rotateX: mouse.y * 3,
        }}
        transition={{ type: 'spring', stiffness: 80, damping: 22 }}
        className="relative z-10 rounded-2xl bg-white p-3.5 pb-5 polaroid-shadow rotate-1 md:rotate-[2deg] hover:rotate-0 transition-transform duration-500 border-2 border-white"
      >
        <motion.div
          animate={{
            scale: [1.01, 1.03, 1.01],
          }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative aspect-[16/10.5] w-full overflow-hidden rounded-xl bg-[#090d16]"
        >
          <img
            src="/hero-character.jpg"
            alt="Shahid Pasha — Marketing & Business Strategist"
            className="h-full w-full object-cover object-[68%_center]"
          />

          {/* Subtle Warm Studio Glow */}
          <motion.div
            animate={{ opacity: [0.15, 0.35, 0.15] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute bottom-[14%] left-[42%] h-32 w-48 rounded-full bg-orange-500/25 blur-[60px] mix-blend-screen"
          />
        </motion.div>

        {/* Handwritten Polaroid Caption */}
        <div className="mt-3 flex items-center justify-between px-2">
          <p className="font-hand text-xl sm:text-2xl font-bold text-zinc-800">
            Shahid at the desk — building brands &amp; strategies ✏️
          </p>
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
            Tumkur
          </span>
        </div>
      </motion.div>
    </div>
  );
};
