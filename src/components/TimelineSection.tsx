import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TIMELINE } from '../data/portfolio';

export const TimelineSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TIMELINE[activeIndex] ?? TIMELINE[0];

  return (
    <section
      id="story"
      className="relative py-28 px-6 border-t border-amber-900/10 craft-grid"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Year Note */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <span className="inline-block rounded-full border-2 border-white bg-rose-500 px-3.5 py-1 text-xs font-bold text-white sticker-shadow -rotate-2">
              📖 My Story
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
              Let&apos;s go back in time.
            </h2>

            <div className="pt-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.year}
                  initial={{ opacity: 0, y: 12, rotate: -3 }}
                  animate={{ opacity: 1, y: 0, rotate: -2 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="relative inline-block rounded-2xl border-2 border-amber-300/80 bg-amber-200 px-8 py-5 polaroid-shadow"
                >
                  {/* Washi Tape */}
                  <div className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 h-5 w-16 bg-sky-300/80 rotate-2 shadow-sm" />
                  <div className="font-display text-6xl sm:text-7xl font-extrabold tracking-tighter text-zinc-900 leading-none">
                    {current.year}
                  </div>
                </motion.div>
              </AnimatePresence>

              <p className="mt-5 font-hand text-xl font-bold text-orange-600">
                {current.period}
              </p>
            </div>
          </div>

          {/* Right Scrolling Journal Cards */}
          <div className="lg:col-span-7 space-y-6">
            {TIMELINE.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={item.id}
                  onViewportEnter={() => setActiveIndex(idx)}
                  viewport={{ amount: 0.55 }}
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer rounded-3xl border-4 border-white p-6 sm:p-8 transition duration-300 ${
                    isActive
                      ? 'bg-white polaroid-shadow scale-[1.01]'
                      : 'bg-[#fffef9]/85 sticker-shadow hover:bg-white'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="rounded-full bg-amber-100 px-3 py-0.5 text-[11px] font-bold text-amber-950">
                      {item.period}
                    </span>
                    <span className="font-hand text-lg font-bold text-zinc-500">
                      {item.organization}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-zinc-900">
                    {item.role}
                  </h3>

                  <p className="mt-2.5 text-sm font-medium text-zinc-600 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#fbf7f0] border border-amber-900/10 px-3 py-1 text-[11px] font-bold text-zinc-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
