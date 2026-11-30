import React from 'react';
import { motion } from 'framer-motion';
import { playPop } from '../utils/sound';

interface DraggableStickersProps {
  constraintsRef: React.RefObject<HTMLElement | null>;
}

const StarburstSticker = ({ className = 'h-20 w-20 lg:h-24 lg:w-24' }: { className?: string }) => (
  <svg viewBox="0 0 110 110" className={className}>
    <polygon
      points="55,4 67,20 87,13 85,33 105,39 92,55 105,71 85,77 87,97 67,90 55,106 43,90 23,97 25,77 5,71 18,55 5,39 25,33 23,13 43,20"
      fill="#ff5a1f"
      stroke="#ffffff"
      strokeWidth="5"
      strokeLinejoin="round"
    />
    <text x="55" y="50" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
      BRAND
    </text>
    <text x="55" y="64" textAnchor="middle" fill="#fef08a" fontSize="10" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
      STRATEGIST
    </text>
  </svg>
);

const SmileySticker = ({ className = 'h-14 w-14' }: { className?: string }) => (
  <svg viewBox="0 0 72 72" className={className}>
    <circle cx="36" cy="36" r="30" fill="#fbbf24" stroke="#ffffff" strokeWidth="5" />
    <circle cx="26" cy="30" r="3.5" fill="#18181b" />
    <circle cx="46" cy="30" r="3.5" fill="#18181b" />
    <path d="M23 41 Q36 53 49 41" fill="none" stroke="#18181b" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

const CoffeeSticker = ({ className = 'h-16 w-16' }: { className?: string }) => (
  <svg viewBox="0 0 80 80" className={className}>
    <circle cx="40" cy="40" r="34" fill="#10b981" stroke="#ffffff" strokeWidth="5" />
    <path d="M24 34h26v16a10 10 0 0 1-10 10h-6a10 10 0 0 1-10-10V34z" fill="#ffffff" />
    <path d="M50 38h5a5 5 0 0 1 0 10h-5" fill="none" stroke="#ffffff" strokeWidth="3.5" />
    <path d="M32 23c0-3 3-3 3-6M41 23c0-3 3-3 3-6" fill="none" stroke="#fde68a" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const TagSticker = ({ className = 'h-12 w-28' }: { className?: string }) => (
  <svg viewBox="0 0 116 54" className={className}>
    <path
      d="M18 6h88a6 6 0 0 1 6 6v30a6 6 0 0 1-6 6H18L4 27 18 6z"
      fill="#38bdf8"
      stroke="#ffffff"
      strokeWidth="4.5"
      strokeLinejoin="round"
    />
    <circle cx="19" cy="27" r="4" fill="#ffffff" />
    <text x="64" y="31" textAnchor="middle" fill="#0c4a6e" fontSize="12" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
      GTM · ROI
    </text>
  </svg>
);

const BoldIdeasSticker = ({ className = 'h-12 w-32' }: { className?: string }) => (
  <svg viewBox="0 0 128 52" className={className}>
    <rect x="4" y="4" width="120" height="44" rx="22" fill="#f43f5e" stroke="#ffffff" strokeWidth="4.5" />
    <text x="64" y="31" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
      100% BOLD IDEAS
    </text>
  </svg>
);

export const DraggableStickers: React.FC<DraggableStickersProps> = ({
  constraintsRef,
}) => {
  return (
    <>
      {/* Desktop (>=768px) Freely Draggable Vinyl Stickers */}
      <motion.div
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.15}
        onDragStart={() => playPop()}
        whileHover={{ scale: 1.08, rotate: 0 }}
        whileDrag={{ scale: 1.14, rotate: 0, cursor: 'grabbing' }}
        initial={{ rotate: 8 }}
        title="Drag me!"
        className="hidden md:block absolute top-20 right-6 lg:right-14 z-20 cursor-grab select-none drop-shadow-[0_8px_16px_rgba(35,25,15,0.2)]"
      >
        <StarburstSticker />
      </motion.div>

      <motion.div
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.15}
        onDragStart={() => playPop()}
        whileHover={{ scale: 1.1, rotate: 0 }}
        whileDrag={{ scale: 1.16, rotate: 0, cursor: 'grabbing' }}
        initial={{ rotate: -10 }}
        title="Drag me!"
        className="hidden md:block absolute top-24 left-[44%] z-20 cursor-grab select-none drop-shadow-[0_8px_16px_rgba(35,25,15,0.18)]"
      >
        <SmileySticker />
      </motion.div>

      <motion.div
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.15}
        onDragStart={() => playPop()}
        whileHover={{ scale: 1.1, rotate: 0 }}
        whileDrag={{ scale: 1.16, rotate: 0, cursor: 'grabbing' }}
        initial={{ rotate: -8 }}
        title="Drag me!"
        className="hidden md:block absolute bottom-20 right-10 z-20 cursor-grab select-none drop-shadow-[0_8px_16px_rgba(35,25,15,0.18)]"
      >
        <CoffeeSticker />
      </motion.div>

      <motion.div
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.15}
        onDragStart={() => playPop()}
        whileHover={{ scale: 1.08, rotate: 0 }}
        whileDrag={{ scale: 1.14, rotate: 0, cursor: 'grabbing' }}
        initial={{ rotate: 6 }}
        title="Drag me!"
        className="hidden md:block absolute bottom-20 left-6 z-20 cursor-grab select-none drop-shadow-[0_8px_16px_rgba(35,25,15,0.18)]"
      >
        <TagSticker />
      </motion.div>

      <motion.div
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.15}
        onDragStart={() => playPop()}
        whileHover={{ scale: 1.08, rotate: 0 }}
        whileDrag={{ scale: 1.14, rotate: 0, cursor: 'grabbing' }}
        initial={{ rotate: -5 }}
        title="Drag me!"
        className="hidden md:block absolute bottom-24 left-[45%] z-20 cursor-grab select-none drop-shadow-[0_8px_16px_rgba(35,25,15,0.18)]"
      >
        <BoldIdeasSticker />
      </motion.div>
    </>
  );
};

/** Mobile (<768px) Anti-Clutter Horizontally Scrollable Sticker Dock */
export const MobileStickerDock: React.FC = () => (
  <div className="md:hidden w-full overflow-x-auto pt-2 pb-1">
    <div className="flex items-center gap-3 w-max pr-4">
      <button type="button" onClick={() => playPop()} className="shrink-0 -rotate-2 active:scale-95 transition">
        <StarburstSticker className="h-14 w-14" />
      </button>
      <button type="button" onClick={() => playPop()} className="shrink-0 rotate-2 active:scale-95 transition">
        <BoldIdeasSticker className="h-10 w-28" />
      </button>
      <button type="button" onClick={() => playPop()} className="shrink-0 -rotate-3 active:scale-95 transition">
        <SmileySticker className="h-12 w-12" />
      </button>
      <button type="button" onClick={() => playPop()} className="shrink-0 rotate-2 active:scale-95 transition">
        <TagSticker className="h-10 w-24" />
      </button>
      <button type="button" onClick={() => playPop()} className="shrink-0 -rotate-2 active:scale-95 transition">
        <CoffeeSticker className="h-12 w-12" />
      </button>
    </div>
  </div>
);
