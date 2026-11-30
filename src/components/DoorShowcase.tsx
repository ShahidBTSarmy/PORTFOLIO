import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Code2, ExternalLink, Layers } from 'lucide-react';
import { DOORS } from '../data/portfolio';

interface DoorShowcaseProps {
  doorId: string;
  onBack: () => void;
}

export const DoorShowcase: React.FC<DoorShowcaseProps> = ({ doorId, onBack }) => {
  const door = DOORS.find((d) => d.id === doorId);
  if (!door) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#fbf7f0] sketchbook-dots"
    >
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        {/* Top Back Button */}
        <button
          onClick={onBack}
          className="group inline-flex items-center gap-2 rounded-full border-2 border-white bg-amber-300 px-4 py-2 text-xs font-bold text-zinc-900 sticker-shadow transition hover:scale-105 hover:bg-orange-500 hover:text-white cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          Back to the doors
        </button>

        {/* Category Header */}
        <div className="mt-10 pb-10 border-b border-amber-900/15 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block rounded-full bg-rose-500 px-3 py-1 font-hand text-base font-bold text-white -rotate-1">
              Behind the door ✨
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900">
              {door.label}
            </h2>
            <p className="text-sm sm:text-base font-medium text-zinc-600 leading-relaxed">
              {door.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {door.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-amber-900/15 bg-white px-3 py-1 text-xs font-semibold text-zinc-700 shadow-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Project Cards Stack */}
        <div className="mt-12 space-y-8">
          {door.projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative overflow-hidden rounded-3xl border-4 border-white bg-white p-6 sm:p-8 polaroid-shadow"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Details */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-orange-600">
                      <Layers className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-zinc-900">
                        {project.title}
                      </h3>
                      <p className="text-xs font-bold text-orange-600">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base font-medium text-zinc-600 leading-relaxed">
                    {project.description}
                  </p>

                  <ul className="space-y-1.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-semibold text-zinc-700"
                      >
                        <span className="h-2 w-2 rounded-full bg-orange-500" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-[#fbf7f0] border border-amber-900/10 px-3 py-1 text-[11px] font-bold text-zinc-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-xs font-bold text-white shadow transition hover:bg-orange-600"
                      >
                        Live Preview
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-5 py-2.5 text-xs font-bold text-amber-950 transition hover:bg-amber-200"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      Case Study &amp; Files
                    </a>
                  </div>
                </div>

                {/* Right Scrapbook Browser Preview */}
                <div className="lg:col-span-5">
                  <div className="relative overflow-hidden rounded-2xl border border-amber-900/10 bg-[#fbf7f0] p-4 shadow-inner">
                    <div className="flex items-center justify-between pb-3 border-b border-amber-900/10">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      </div>
                      <span className="text-[10px] font-mono text-zinc-500 truncate max-w-[180px]">
                        {project.liveUrl
                          ? project.liveUrl.replace('https://', '')
                          : 'github.com/ShahidBTSarmy'}
                      </span>
                    </div>

                    <div className="mt-4 space-y-3">
                      <div className="h-24 rounded-xl bg-white border border-amber-900/10 p-4 flex flex-col justify-between shadow-sm">
                        <div className="flex items-center justify-between">
                          <span className="font-display text-sm font-bold text-zinc-900">
                            {project.title}
                          </span>
                          <span className="h-2.5 w-2.5 rounded-full bg-orange-400" />
                        </div>
                        <div className="flex gap-2">
                          <div className="h-2 w-16 rounded-full bg-amber-300" />
                          <div className="h-2 w-10 rounded-full bg-sky-300" />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <div className="h-14 rounded-xl bg-white border border-amber-900/10 p-2.5 flex flex-col justify-between">
                          <div className="h-1.5 w-8 rounded bg-zinc-200" />
                          <div className="h-2 w-10 rounded bg-amber-400" />
                        </div>
                        <div className="h-14 rounded-xl bg-white border border-amber-900/10 p-2.5 flex flex-col justify-between">
                          <div className="h-1.5 w-6 rounded bg-zinc-200" />
                          <div className="h-2 w-12 rounded bg-sky-400" />
                        </div>
                        <div className="h-14 rounded-xl bg-white border border-amber-900/10 p-2.5 flex flex-col justify-between">
                          <div className="h-1.5 w-9 rounded bg-zinc-200" />
                          <div className="h-2 w-8 rounded bg-rose-400" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Back Button */}
        <div className="mt-12 pt-8 border-t border-amber-900/15">
          <button
            onClick={onBack}
            className="group inline-flex items-center gap-2 rounded-full border-2 border-white bg-amber-300 px-5 py-2.5 text-xs font-bold text-zinc-900 sticker-shadow transition hover:scale-105 hover:bg-orange-500 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            Back to the doors
          </button>
        </div>
      </div>
    </motion.div>
  );
};
