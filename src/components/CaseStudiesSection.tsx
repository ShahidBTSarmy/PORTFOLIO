import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, Sparkles, X } from 'lucide-react';
import { BRAND_CASE_STUDIES, type BrandCaseStudy } from '../data/portfolio';
import { WashiTape } from './WashiTape';
import { CampaignPoster } from './CampaignPoster';
import { playPaperTap, playPop } from '../utils/sound';

const TAPE_COLORS: Array<'orange' | 'sky' | 'amber' | 'rose' | 'emerald' | 'violet'> = [
  'orange',
  'sky',
  'emerald',
  'rose',
  'amber',
  'violet',
];

export const CaseStudiesSection: React.FC = () => {
  const [selectedStudy, setSelectedStudy] = useState<BrandCaseStudy | null>(null);
  const [voiceMode, setVoiceMode] = useState<Record<string, 'after' | 'before'>>({});

  const toggleVoice = (id: string) => {
    playPop();
    setVoiceMode((prev) => ({
      ...prev,
      [id]: prev[id] === 'before' ? 'after' : 'before',
    }));
  };

  return (
    <section
      id="case-studies"
      className="relative py-28 px-6 border-t border-amber-900/10 craft-grid"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-orange-500 px-3.5 py-1 text-xs font-bold text-white sticker-shadow -rotate-1">
              <Sparkles className="h-3.5 w-3.5" />
              Brand Strategy &amp; Campaign Proofs
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900">
              6 Brand Case Studies &amp; Street Posters
            </h2>
            <p className="text-sm sm:text-base font-medium text-zinc-600">
              Positioning shifts, verbal identity transformations, and coded campaign
              posters—built for 3-second recruiter scans.
            </p>
          </div>
          <div className="rounded-full border-2 border-white bg-amber-200 px-4 py-1.5 font-hand text-lg font-bold text-amber-950 sticker-shadow rotate-1 md:rotate-2">
            🎯 {BRAND_CASE_STUDIES.length} Brand Concepts
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {BRAND_CASE_STUDIES.map((study, idx) => {
            const mode = voiceMode[study.id] ?? 'after';

            return (
              <motion.article
                key={study.id}
                data-cursor="case-study"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`group relative flex flex-col justify-between rounded-3xl border-4 border-white bg-white p-6 sm:p-7 polaroid-shadow transition duration-300 hover:rotate-0 ${
                  idx % 2 === 0
                    ? '-rotate-1 md:-rotate-[1.5deg]'
                    : 'rotate-1 md:rotate-[1.5deg]'
                }`}
              >
                {/* Jagged SVG Washi Tape */}
                <WashiTape
                  color={TAPE_COLORS[idx % TAPE_COLORS.length]}
                  className={`absolute -top-3.5 left-10 w-28 ${
                    idx % 2 === 0 ? '-rotate-3' : 'rotate-3'
                  }`}
                />

                <div className="space-y-4">
                  {/* Category & Title */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-950">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: study.accent }}
                      />
                      {study.category}
                    </span>
                    <span className="font-hand text-base font-bold text-zinc-500">
                      Case Study 0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-zinc-900 leading-tight">
                      {study.title}
                    </h3>
                    <p className="mt-1.5 font-hand text-xl font-bold text-orange-600 leading-snug">
                      &ldquo;{study.polaroidHook}&rdquo;
                    </p>
                  </div>

                  {/* 3-Second Recruiter Scan: Strategy TL;DR */}
                  <div className="rounded-2xl border-2 border-zinc-900/15 bg-[#FAF5EB] p-4 space-y-1.5 text-xs text-zinc-700 leading-snug">
                    <div className="flex items-center justify-between mb-1">
                      <span className="inline-block rounded bg-zinc-900 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-amber-300">
                        Strategy TL;DR
                      </span>
                      <span className="font-hand text-sm font-bold text-zinc-500">
                        3-sec scan ⚡
                      </span>
                    </div>
                    <p>
                      <strong className="text-zinc-900">Challenge:</strong>{' '}
                      {study.tldr.challenge}
                    </p>
                    <p>
                      <strong className="text-zinc-900">Strategic Shift:</strong>{' '}
                      {study.tldr.shift}
                    </p>
                    <p>
                      <strong className="text-zinc-900">Projected Outcome:</strong>{' '}
                      {study.tldr.outcome}{' '}
                      <span className="inline-block bg-lime-300 px-1.5 py-0.5 font-extrabold text-zinc-900 rounded-sm">
                        {study.tldr.highlight}
                      </span>
                    </p>
                  </div>

                  {/* Interactive Brand Voice Toggle Card */}
                  <div className="rounded-2xl border border-amber-900/15 bg-amber-50/60 p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-600">
                        {study.copyHook.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleVoice(study.id)}
                        className="rounded-full bg-zinc-900 px-2.5 py-0.5 text-[10px] font-bold text-amber-300 transition hover:bg-orange-500 hover:text-white cursor-pointer"
                      >
                        {mode === 'after'
                          ? `Showing: ${study.copyHook.afterLabel} ↻`
                          : `Showing: ${study.copyHook.beforeLabel} ↻`}
                      </button>
                    </div>
                    <p className="text-xs font-semibold text-zinc-900 leading-relaxed">
                      &ldquo;
                      {mode === 'after'
                        ? study.copyHook.afterText
                        : study.copyHook.beforeText}
                      &rdquo;
                    </p>
                  </div>

                  {/* Pinned Pantone Swatches */}
                  <div className="flex flex-wrap gap-2">
                    {study.swatches.map((sw) => {
                      const hex = sw.split(' ').pop() || '#111111';
                      return (
                        <span
                          key={sw}
                          className="inline-flex items-center gap-1.5 rounded-lg border-2 border-dashed border-zinc-400/70 bg-[#fffef9] px-2.5 py-1 text-[10px] font-bold text-zinc-800"
                        >
                          <span
                            className="h-3 w-3 rounded-sm border border-black/15"
                            style={{ backgroundColor: hex }}
                          />
                          {sw}
                        </span>
                      );
                    })}
                  </div>

                  {/* Campaign Posters & Street Proofs Preview */}
                  <div
                    onClick={() => {
                      playPaperTap();
                      setSelectedStudy(study);
                    }}
                    className="relative cursor-pointer group/poster pt-1"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-hand text-base font-bold text-zinc-600">
                        📌 {study.poster.typeLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-orange-600 group-hover/poster:underline">
                        <Maximize2 className="h-3 w-3" />
                        Inspect Poster &amp; Rationale
                      </span>
                    </div>
                    <CampaignPoster study={study} compact />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Poster Zoom & Strategic Rationale Modal */}
      <AnimatePresence>
        {selectedStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedStudy(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/70 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl border-4 border-white bg-[#FAF5EB] p-6 sm:p-8 polaroid-shadow space-y-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block rounded-full bg-amber-200 px-3 py-0.5 text-xs font-bold text-amber-950">
                    {selectedStudy.title} · {selectedStudy.poster.typeLabel}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-extrabold text-zinc-900">
                    Campaign Poster &amp; Print Proof
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedStudy(null)}
                  className="rounded-full bg-white p-2 text-zinc-600 shadow hover:bg-rose-500 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Strategy TL;DR inside Detail View */}
              <div className="rounded-2xl border-2 border-zinc-900/15 bg-white p-4 space-y-1.5 text-xs text-zinc-700">
                <span className="inline-block rounded bg-zinc-900 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-amber-300 mb-1">
                  Strategy TL;DR
                </span>
                <p>
                  <strong className="text-zinc-900">Challenge:</strong>{' '}
                  {selectedStudy.tldr.challenge}
                </p>
                <p>
                  <strong className="text-zinc-900">Strategic Shift:</strong>{' '}
                  {selectedStudy.tldr.shift}
                </p>
                <p>
                  <strong className="text-zinc-900">Projected Outcome:</strong>{' '}
                  {selectedStudy.tldr.outcome}{' '}
                  <span className="inline-block bg-lime-300 px-1.5 py-0.5 font-extrabold text-zinc-900 rounded-sm">
                    {selectedStudy.tldr.highlight}
                  </span>
                </p>
              </div>

              {/* Full-Scale Coded Poster */}
              <CampaignPoster study={selectedStudy} />

              {/* Why This Headline Works Annotation */}
              <div className="rounded-2xl border-2 border-zinc-900/15 bg-white p-5 space-y-2 shadow-sm">
                <span className="inline-block rounded bg-lime-300 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-zinc-900">
                  Why This Headline Works
                </span>
                <p className="text-sm font-medium text-zinc-700 leading-relaxed">
                  {selectedStudy.poster.rationale}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
