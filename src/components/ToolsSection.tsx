import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wrench } from 'lucide-react';
import { TOOLS, type ToolItem } from '../data/portfolio';
import { ToolLogo } from './ToolLogo';

const CATEGORIES: Array<'All' | ToolItem['category']> = [
  'All',
  'AI & Strategy',
  'Design & Brand',
  'Analytics & Productivity',
];

export const ToolsSection: React.FC = () => {
  const [filter, setFilter] = useState<'All' | ToolItem['category']>('All');

  const visibleTools =
    filter === 'All' ? TOOLS : TOOLS.filter((t) => t.category === filter);

  return (
    <section
      id="tools"
      className="relative py-28 px-6 border-t border-amber-900/10 sketchbook-dots"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-amber-400 px-3.5 py-1 text-xs font-bold text-zinc-900 sticker-shadow -rotate-1">
              <Wrench className="h-3.5 w-3.5" />
              Sticker Toolkit
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900">
              Tools I&apos;m good with
            </h2>
            <p className="text-sm sm:text-base font-medium text-zinc-600">
              Modern AI copilots, brand design platforms, and business analytics tools I
              use to research, strategize, and execute.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full border-2 border-white px-4 py-1.5 text-xs font-bold sticker-shadow transition cursor-pointer ${
                  filter === cat
                    ? 'bg-orange-500 text-white scale-105'
                    : 'bg-white text-zinc-700 hover:bg-amber-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Die-Cut Sticker Sheet Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {visibleTools.map((tool, idx) => (
            <motion.div
              key={tool.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
              className={`group relative rounded-3xl border-[3px] border-white bg-white p-5 sticker-shadow transition duration-300 hover:rotate-0 hover:scale-[1.03] ${
                idx % 2 === 0 ? '-rotate-1' : 'rotate-1'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#fbf7f0] border border-amber-900/10 p-2">
                  <ToolLogo id={tool.id} name={tool.name} />
                </div>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-900">
                  {tool.category}
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-extrabold text-zinc-900 group-hover:text-orange-600 transition">
                {tool.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-zinc-600 leading-relaxed">
                {tool.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
