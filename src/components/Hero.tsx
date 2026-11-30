import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Play, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { LivingCharacter } from './LivingCharacter';
import { DraggableStickers, MobileStickerDock } from './DraggableStickers';

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [showIntroModal, setShowIntroModal] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-8 px-6 overflow-hidden sketchbook-dots"
    >
      {/* 5 Interactive Draggable Vinyl Stickers */}
      <DraggableStickers constraintsRef={heroRef} />

      <div className="relative mx-auto my-auto w-full max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        {/* Left Column — Playful Scrapbook Intro */}
        <div className="md:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-rose-500 px-4 py-1 text-xs font-bold text-white sticker-shadow -rotate-2">
            👋 Hello, I&apos;m
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 leading-[1.04]">
            {PROFILE.name}
            <span className="text-orange-500">.</span>
          </h1>

          <div className="font-display text-xl sm:text-2xl lg:text-[28px] font-bold tracking-tight text-zinc-800 leading-snug space-y-1.5">
            <div>Think Strategically.</div>
            <div className="relative inline-block">
              <span className="relative z-10 px-2">Build Brands.</span>
              <span className="absolute inset-x-0 bottom-1 h-4 -skew-x-6 bg-amber-300/85 rounded-sm" />
              {/* Hand-drawn marker underline */}
              <svg viewBox="0 0 180 12" className="w-full h-3 -mt-1">
                <path
                  d="M4 8 Q90 2 176 7"
                  fill="none"
                  stroke="#ff5a1f"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>Grow Continuously.</div>
          </div>

          <div className="space-y-1.5 pt-1">
            <p className="inline-block rounded-lg bg-amber-100/90 px-3 py-1 text-sm font-bold text-amber-950 border border-amber-300/60">
              {PROFILE.credentials}
            </p>
            <p className="max-w-md text-sm font-medium text-zinc-600 leading-relaxed pt-1">
              An aspiring marketing professional with a passion for brand building,
              consumer behaviour, and business growth.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#doors"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-white bg-orange-500 px-6 py-3 text-sm font-bold text-white sticker-shadow transition hover:scale-105 hover:bg-orange-600"
            >
              Explore My World
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              onClick={() => setShowIntroModal(true)}
              className="inline-flex items-center gap-2.5 rounded-full border-2 border-zinc-200 bg-white px-5 py-3 text-sm font-bold text-zinc-800 sticker-shadow transition hover:scale-105 hover:border-amber-300 cursor-pointer"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-400">
                <Play className="h-2.5 w-2.5 fill-zinc-900 text-zinc-900 ml-0.5" />
              </span>
              Watch Intro
            </button>
          </div>

          {/* Mobile (<768px) Docked Sticker Strip */}
          <MobileStickerDock />
        </div>

        {/* Right Column — Polaroid 3D Studio Character (Beside Intro) */}
        <div className="md:col-span-6">
          <LivingCharacter />
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative mx-auto w-full max-w-6xl flex items-center justify-between pt-6 border-t border-amber-900/10 text-xs font-bold text-zinc-500">
        <a
          href="#doors"
          className="inline-flex items-center gap-2 font-hand text-lg text-zinc-700 transition hover:text-orange-600"
        >
          <span>Scroll down for the doors!</span>
          <ArrowDown className="h-4 w-4 animate-bounce text-orange-500" />
        </a>
        <div className="hidden sm:flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          {PROFILE.availability}
        </div>
      </div>

      {/* Interactive Intro & Spiral-Notebook Role Flipper Modal */}
      <AnimatePresence>
        {showIntroModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowIntroModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/60 backdrop-blur-sm p-6"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl border-4 border-white bg-[#fbf7f0] p-7 polaroid-shadow space-y-6"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-amber-300/80 px-3 py-1 font-hand text-lg font-bold text-zinc-900 -rotate-1">
                  Quick Intro · {PROFILE.name}
                </span>
                <button
                  onClick={() => setShowIntroModal(false)}
                  className="rounded-full bg-white p-1.5 text-zinc-600 shadow hover:bg-rose-500 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Spiral Notebook 3D Flip Card */}
              <div className="pt-2 perspective-1200">
                <div
                  onClick={() => setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length)}
                  title="Click to flip role"
                  className="relative w-full cursor-pointer select-none"
                >
                  <div className="relative z-20 flex justify-between px-6 -mb-2.5">
                    {Array.from({ length: 10 }).map((_, idx) => (
                      <div key={idx} className="flex flex-col items-center">
                        <div className="h-5 w-2 rounded-full bg-zinc-700" />
                        <div className="h-2 w-2.5 -mt-1 rounded-full bg-orange-400" />
                      </div>
                    ))}
                  </div>

                  <div className="relative h-24 w-full perspective-1200">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={roleIndex}
                        initial={{ rotateX: -88, opacity: 0, y: -6 }}
                        animate={{ rotateX: 0, opacity: 1, y: 0 }}
                        exit={{ rotateX: 88, opacity: 0, y: 6 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformOrigin: 'top center' }}
                        className="notebook-paper absolute inset-0 rounded-2xl border border-amber-900/15 shadow-lg flex items-center justify-between px-6 pt-3"
                      >
                        <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-900">
                          {PROFILE.roles[roleIndex]}
                        </span>
                        <span className="rounded-full bg-amber-200 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                          0{roleIndex + 1}/0{PROFILE.roles.length}
                        </span>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              <p className="text-sm font-medium text-zinc-700 leading-relaxed">
                With a background in <strong className="text-zinc-900">BCA &amp; MBA</strong>, I
                combine strategic marketing frameworks (SWOT, Porter&apos;s Five Forces, brand
                positioning) with hands-on business analytics to help brands grow smarter.
              </p>

              <div className="flex justify-end gap-3">
                <a
                  href="#doors"
                  onClick={() => setShowIntroModal(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-xs font-bold text-white shadow transition hover:bg-orange-600"
                >
                  Open the Doors
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
