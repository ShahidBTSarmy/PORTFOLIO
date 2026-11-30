import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, CheckCircle2, ExternalLink, FileText, X } from 'lucide-react';
import { CASE_STUDIES, type CaseStudyReport } from '../data/portfolio';
import { WashiTape } from './WashiTape';
import { playPaperTap } from '../utils/sound';

const SWATCH_COLORS = ['#ff5a1f', '#10b981', '#3b82f6', '#eab308'];

export const ReportsSection: React.FC = () => {
  const [activeReport, setActiveReport] = useState<CaseStudyReport | null>(null);

  return (
    <section
      id="reports"
      className="relative py-28 px-6 border-t border-amber-900/10 sketchbook-dots"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-emerald-500 px-3.5 py-1 text-xs font-bold text-white sticker-shadow -rotate-1">
              <FileText className="h-3.5 w-3.5" />
              MBA Research &amp; Case Studies
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900">
              Case studies &amp; industry reports
            </h2>
            <p className="text-sm sm:text-base font-medium text-zinc-600">
              In-depth organisational, marketing, and financial research reports prepared
              during my MBA at Seshadripuram College Tumakuru (Tumkur University).
            </p>
          </div>
          <div className="rounded-full border-2 border-white bg-amber-200 px-4 py-1.5 font-hand text-lg font-bold text-amber-950 sticker-shadow rotate-1 md:rotate-2">
            📑 {CASE_STUDIES.length} Published Reports
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {CASE_STUDIES.map((report, idx) => (
            <motion.article
              key={report.id}
              data-cursor="case-study"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`group relative flex flex-col justify-between rounded-3xl border-4 border-white bg-white p-6 sm:p-8 polaroid-shadow transition duration-300 hover:rotate-0 ${
                idx % 2 === 0
                  ? '-rotate-1 md:-rotate-[2deg]'
                  : 'rotate-1 md:rotate-[2deg]'
              }`}
            >
              {/* Jagged SVG Washi Tape */}
              <WashiTape
                color={idx % 2 === 0 ? 'orange' : 'sky'}
                className={`absolute -top-3.5 left-10 w-28 ${
                  idx % 2 === 0 ? '-rotate-3' : 'rotate-3'
                }`}
              />

              <div>
                {/* Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-950">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: report.accent }}
                    />
                    {report.semester}
                  </span>
                  <span className="font-hand text-lg font-bold text-zinc-500">
                    {report.date} · {report.pages}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-zinc-900 leading-tight group-hover:text-orange-600 transition">
                  {report.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm font-semibold text-zinc-500">
                  {report.subtitle}
                </p>

                {/* 3-Second Recruiter Scan: Strategy TL;DR Index Card */}
                <div className="mt-5 rounded-2xl border-2 border-zinc-900/15 bg-[#FAF5EB] p-4 shadow-sm space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="inline-block rounded bg-zinc-900 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-amber-300">
                      Strategy TL;DR
                    </span>
                    <span className="font-hand text-sm font-bold text-zinc-500">
                      3-sec scan ⚡
                    </span>
                  </div>
                  <div className="space-y-1.5 text-xs text-zinc-700 leading-snug">
                    <p>
                      <strong className="text-zinc-900">Challenge:</strong>{' '}
                      {report.tldr.challenge}
                    </p>
                    <p>
                      <strong className="text-zinc-900">Strategic Shift:</strong>{' '}
                      {report.tldr.shift}
                    </p>
                    <p>
                      <strong className="text-zinc-900">Key Outcome:</strong>{' '}
                      {report.tldr.outcome}{' '}
                      <span className="inline-block bg-lime-300 px-1.5 py-0.5 font-extrabold text-zinc-900 rounded-sm">
                        {report.tldr.highlight}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Key Metrics Strip */}
                <div className="mt-4 grid grid-cols-3 gap-3 rounded-2xl bg-[#FAF5EB] border border-amber-900/10 p-3.5">
                  {report.metrics.map((m) => (
                    <div key={m.label}>
                      <span className="inline-block bg-amber-200/80 px-1.5 -skew-x-6 rounded-sm">
                        <p
                          className="font-display text-base sm:text-xl font-extrabold skew-x-6"
                          style={{ color: report.accent }}
                        >
                          {m.value}
                        </p>
                      </span>
                      <p className="text-[11px] font-medium text-zinc-600 mt-1">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Pinned Fabric / Pantone Swatches */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {report.frameworks.map((fw, fIdx) => (
                    <span
                      key={fw}
                      className="inline-flex items-center gap-2 rounded-lg border-2 border-dashed border-zinc-400/70 bg-[#fffef9] px-3 py-1.5 text-[11px] font-bold text-zinc-800 shadow-sm"
                    >
                      <span
                        className="h-3 w-3 rounded-sm border border-black/15 shrink-0"
                        style={{
                          backgroundColor: SWATCH_COLORS[fIdx % SWATCH_COLORS.length],
                        }}
                      />
                      {fw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 pt-5 border-t border-amber-900/10 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => {
                    playPaperTap();
                    setActiveReport(report);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-xs font-bold text-white shadow transition hover:bg-orange-600 cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Read Executive Brief
                </button>
                <a
                  href={report.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playPaperTap()}
                  className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-5 py-2.5 text-xs font-bold text-amber-950 transition hover:bg-amber-200"
                >
                  Full Report (PDF)
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Executive Brief Modal */}
      <AnimatePresence>
        {activeReport && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveReport(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/60 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl border-4 border-white bg-[#FAF5EB] p-6 sm:p-8 polaroid-shadow space-y-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block rounded-full bg-amber-200 px-3 py-0.5 text-xs font-bold text-amber-950">
                    {activeReport.semester} · {activeReport.date}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-extrabold text-zinc-900">
                    {activeReport.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-zinc-500">
                    {activeReport.institution} · {activeReport.pages}
                  </p>
                </div>
                <button
                  onClick={() => setActiveReport(null)}
                  className="rounded-full bg-white p-2 text-zinc-600 shadow hover:bg-rose-500 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Strategy TL;DR */}
              <div className="rounded-2xl border-2 border-zinc-900/15 bg-white p-4 space-y-1.5 text-xs text-zinc-700">
                <span className="inline-block rounded bg-zinc-900 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-amber-300 mb-1">
                  Strategy TL;DR
                </span>
                <p>
                  <strong className="text-zinc-900">Challenge:</strong>{' '}
                  {activeReport.tldr.challenge}
                </p>
                <p>
                  <strong className="text-zinc-900">Strategic Shift:</strong>{' '}
                  {activeReport.tldr.shift}
                </p>
                <p>
                  <strong className="text-zinc-900">Key Outcome:</strong>{' '}
                  {activeReport.tldr.outcome}{' '}
                  <span className="inline-block bg-lime-300 px-1.5 py-0.5 font-extrabold text-zinc-900 rounded-sm">
                    {activeReport.tldr.highlight}
                  </span>
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-hand text-xl font-bold text-orange-600">
                  Executive Summary
                </h4>
                <p className="text-sm font-medium text-zinc-700 leading-relaxed">
                  {activeReport.summary}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-hand text-xl font-bold text-orange-600">
                  Key Findings &amp; Takeaways
                </h4>
                <ul className="space-y-2.5">
                  {activeReport.keyFindings.map((finding) => (
                    <li
                      key={finding}
                      className="flex items-start gap-2.5 text-sm font-medium text-zinc-800 leading-relaxed"
                    >
                      <CheckCircle2
                        className="h-4 w-4 mt-0.5 shrink-0"
                        style={{ color: activeReport.accent }}
                      />
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-amber-900/10 flex justify-end gap-3">
                <a
                  href={activeReport.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-xs font-bold text-white shadow transition hover:bg-orange-600"
                >
                  Open Full {activeReport.pages} PDF
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
