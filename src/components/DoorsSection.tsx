import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { DOORS, type DoorCategory } from '../data/portfolio';

interface DoorsSectionProps {
  onOpenDoor: (doorId: string) => void;
}

const SCRAPBOOK_DOORS: Record<string, { bg: string; tape: string; plate: string }> = {
  'marketing-growth': { bg: '#38bdf8', tape: 'bg-amber-300/80', plate: '#fffef9' },
  'business-strategy': { bg: '#27272a', tape: 'bg-rose-300/80', plate: '#fde68a' },
  'consumer-bi': { bg: '#fbbf24', tape: 'bg-sky-300/80', plate: '#fffef9' },
  'operations-ventures': { bg: '#fb7185', tape: 'bg-emerald-300/80', plate: '#fffef9' },
};

export const DoorsSection: React.FC<DoorsSectionProps> = ({ onOpenDoor }) => {
  const [hoveredDoor, setHoveredDoor] = useState<string | null>(null);
  const [openingDoor, setOpeningDoor] = useState<string | null>(null);

  const handleDoorClick = (door: DoorCategory) => {
    setOpeningDoor(door.id);
    setTimeout(() => {
      onOpenDoor(door.id);
      setOpeningDoor(null);
    }, 420);
  };

  return (
    <section
      id="doors"
      className="relative py-28 px-6 border-t border-amber-900/10 craft-grid"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="inline-block rounded-full border-2 border-white bg-amber-300 px-4 py-1 font-hand text-lg font-bold text-zinc-900 sticker-shadow -rotate-2">
            ✨ Interactive Showcase
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900">
            Magic happens behind the doors
          </h2>
          <p className="text-sm sm:text-base font-medium text-zinc-600">
            Hover to peek inside each discipline, or click any door to step into the
            projects.
          </p>
        </div>

        {/* 4 Interactive Scrapbook 3D Doors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {DOORS.map((door, idx) => {
            const isHovered = hoveredDoor === door.id;
            const isOpening = openingDoor === door.id;
            const palette = SCRAPBOOK_DOORS[door.id] ?? {
              bg: '#38bdf8',
              tape: 'bg-amber-300/80',
              plate: '#fffef9',
            };

            return (
              <motion.div
                key={door.id}
                data-cursor="case-study"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onMouseEnter={() => setHoveredDoor(door.id)}
                onMouseLeave={() => setHoveredDoor(null)}
                onClick={() => handleDoorClick(door)}
                className="group relative h-[430px] cursor-pointer perspective-1600 select-none"
              >
                {/* Washi Tape at Top */}
                <div
                  className={`pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 z-30 h-6 w-20 -rotate-2 ${palette.tape} shadow-sm`}
                />

                {/* Outer Scrapbook Frame */}
                <div className="relative h-full w-full rounded-t-[130px] rounded-b-2xl border-4 border-white bg-white p-2.5 polaroid-shadow overflow-hidden">
                  {/* Interior Room */}
                  <div className="relative h-full w-full rounded-t-[120px] rounded-b-xl bg-[#fbf7f0] border border-amber-900/10 flex flex-col justify-between p-6 pt-16 text-left">
                    <div>
                      <span className="inline-block rounded-full bg-amber-200 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-950">
                        0{idx + 1} · {door.projects.length} Work
                        {door.projects.length > 1 ? 's' : ''}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-extrabold text-zinc-900">
                        {door.label}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-zinc-600 leading-relaxed">
                        {door.tagline}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {door.skills.map((skill) => (
                          <li
                            key={skill}
                            className="flex items-start gap-2 text-xs font-semibold text-zinc-800"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0 text-orange-500" />
                            <span>{skill}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-orange-600">
                      <span>Open door</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>

                  {/* 3D Swinging Scrapbook Door Leaf */}
                  <motion.div
                    animate={{
                      rotateY: isOpening ? -92 : isHovered ? -38 : 0,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 180,
                      damping: 22,
                    }}
                    style={{
                      transformOrigin: 'left center',
                      backgroundColor: palette.bg,
                    }}
                    className="preserve-3d absolute inset-2.5 rounded-t-[120px] rounded-b-xl shadow-inner flex flex-col items-center justify-between py-12 px-5"
                  >
                    {/* Upper Recessed Panel */}
                    <div className="w-full h-24 rounded-t-[90px] rounded-b-lg border-2 border-white/40 bg-white/10 flex items-center justify-center px-3">
                      {/* Sticker Nameplate */}
                      <div
                        style={{ backgroundColor: palette.plate }}
                        className="rounded-xl border-2 border-white px-3.5 py-1.5 sticker-shadow -rotate-1"
                      >
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-900 text-center">
                          {door.label}
                        </p>
                      </div>
                    </div>

                    {/* Middle Doorknob */}
                    <div className="w-full flex items-center justify-end pr-1">
                      <div className="h-5 w-5 rounded-full border-2 border-white bg-amber-300 sticker-shadow" />
                    </div>

                    {/* Lower Recessed Panel */}
                    <div className="w-full h-28 rounded-xl border-2 border-white/40 bg-white/10 flex items-end justify-center p-3">
                      <span className="font-hand text-base font-bold text-white drop-shadow">
                        {door.projects.length} project{door.projects.length > 1 ? 's' : ''} inside!
                      </span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
