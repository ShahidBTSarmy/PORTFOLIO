import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Code2, Globe, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ToolLogo } from './ToolLogo';
import { playPaperTap } from '../utils/sound';

const QUICK_SOFTWARES = [
  { id: 'chatgpt', name: 'ChatGPT' },
  { id: 'gemini', name: 'Gemini' },
  { id: 'claude', name: 'Claude' },
  { id: 'canva', name: 'Canva' },
  { id: 'power-bi', name: 'Power BI' },
  { id: 'notion', name: 'Notion' },
  { id: 'ms-office', name: 'MS Office' },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative py-28 px-6 border-t border-amber-900/10 craft-grid overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column — Hanging Lanyard & Swinging ID Card */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <motion.div
              whileHover={{ rotate: 0, scale: 1.02 }}
              animate={{ rotate: [-2.5, -1.2, -2.5] }}
              transition={{
                rotate: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
                scale: { duration: 0.25 },
              }}
              style={{ transformOrigin: 'top center' }}
              onClick={() => playPaperTap()}
              className="relative flex flex-col items-center cursor-pointer select-none"
            >
              {/* Woven Lanyard Strap */}
              <div className="relative h-24 w-12 flex justify-center">
                <div className="h-full w-8 rounded-t-full border-x-[6px] border-t-[6px] border-zinc-800 bg-gradient-to-b from-orange-500/20 to-transparent shadow-inner" />
                {/* Metal Swivel Clip */}
                <div className="absolute -bottom-3 flex flex-col items-center">
                  <div className="h-3.5 w-6 rounded-sm bg-gradient-to-b from-zinc-300 to-zinc-500 border border-zinc-600 shadow" />
                  <div className="h-4 w-2.5 -mt-0.5 rounded-full border-2 border-zinc-500 bg-zinc-200" />
                </div>
              </div>

              {/* Clear Plastic ID Badge Sleeve */}
              <div className="relative mt-2 w-[260px] sm:w-[280px] rounded-2xl border-[5px] border-white/90 bg-white/80 p-2.5 polaroid-shadow backdrop-blur-sm">
                {/* Badge Slot Hole */}
                <div className="mx-auto mb-2 h-2.5 w-14 rounded-full bg-zinc-200 border border-zinc-300 shadow-inner" />

                {/* Photo Inside Badge */}
                <div className="relative aspect-[3/3.6] w-full overflow-hidden rounded-xl bg-[#090d16] border border-zinc-200">
                  <img
                    src="/id-badge-shahid.jpg"
                    alt="Shahid Pasha ID Badge"
                    className="h-full w-full object-cover object-center"
                  />
                  {/* Plastic Sleeve Glare */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/25" />
                </div>

                {/* Badge Footer Strip */}
                <div className="mt-2.5 flex items-center justify-between px-1.5 pb-1">
                  <div>
                    <p className="font-display text-sm font-extrabold text-zinc-900 leading-tight">
                      {PROFILE.name}
                    </p>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-orange-600">
                      BCA · MBA Strategist
                    </p>
                  </div>
                  <span className="rounded bg-zinc-900 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                    ID #SP01
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column — HI, I'm Shahid + 3-Column Snapshot */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-3">
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900">
                HI, I&apos;m{' '}
                <span className="text-orange-600">{PROFILE.name}</span>
              </h2>
              <p className="text-sm sm:text-base font-medium text-zinc-700 leading-relaxed max-w-2xl">
                I am a Marketing &amp; Business Management Enthusiast (BCA, MBA) who
                loves decoding why consumers buy, questioning &ldquo;why,&rdquo; and
                turning market data into clear brand strategy. To me, marketing isn&apos;t
                just about ads—it&apos;s about positioning, storytelling, and measurable
                business growth.
              </p>
            </div>

            {/* 3-Column Resume Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-2 border-t border-amber-900/10">
              {/* Column 1: Experience & Research */}
              <div className="space-y-4">
                <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.18em] text-zinc-900">
                  Experience
                </h3>
                <div className="space-y-3.5 text-xs">
                  <div>
                    <p className="font-bold text-zinc-900">
                      Business Analytics Intern at EdiGlobe
                    </p>
                    <p className="text-zinc-500 font-medium">Sep 2024 – Oct 2024</p>
                  </div>
                  <div>
                    <p className="font-bold text-zinc-900">
                      Organisational Analysis — Starbucks
                    </p>
                    <p className="text-zinc-500 font-medium">
                      MBA Sem I · March 2026
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-zinc-900">
                      Industry Analysis — Indian Hotels
                    </p>
                    <p className="text-zinc-500 font-medium">
                      MBA Sem II · August 2026
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-zinc-900">
                      Independent Brand &amp; BI Strategist
                    </p>
                    <p className="text-zinc-500 font-medium">2025 – Present</p>
                  </div>
                </div>
              </div>

              {/* Column 2: Education & Credentials */}
              <div className="space-y-4">
                <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.18em] text-zinc-900">
                  Education &amp; Honors
                </h3>
                <div className="space-y-3.5 text-xs">
                  <div>
                    <p className="font-bold text-zinc-900">
                      MBA — Marketing &amp; Business
                    </p>
                    <p className="text-zinc-500 font-medium">
                      Seshadripuram College, Tumkur Univ.
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-zinc-900">
                      BCA — Computer Applications
                    </p>
                    <p className="text-zinc-500 font-medium">Tumkur, India</p>
                  </div>
                  <div>
                    <p className="font-bold text-zinc-900">
                      TATA × Forage Data Visualisation
                    </p>
                    <p className="text-zinc-500 font-medium">June 2026</p>
                  </div>
                  <div>
                    <p className="font-bold text-zinc-900">
                      IBM SkillsBuild &amp; HP LIFE
                    </p>
                    <p className="text-zinc-500 font-medium">
                      AI &amp; Data Science · 2025–2026
                    </p>
                  </div>
                </div>
              </div>

              {/* Column 3: Contact & Softwares */}
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.18em] text-zinc-900">
                    Contact
                  </h3>
                  <div className="space-y-2.5 text-xs font-semibold text-zinc-700">
                    <a
                      href={`mailto:${PROFILE.socials.email}`}
                      className="flex items-center gap-2.5 transition hover:text-orange-600"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#ea4335] text-white">
                        <Mail className="h-3.5 w-3.5" />
                      </span>
                      <span className="truncate">{PROFILE.socials.email}</span>
                    </a>
                    <a
                      href={PROFILE.socials.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 transition hover:text-orange-600"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#0a66c2] text-white">
                        <Briefcase className="h-3.5 w-3.5" />
                      </span>
                      <span className="truncate">linkedin.com/in/shahid-pasha</span>
                    </a>
                    <a
                      href={PROFILE.socials.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 transition hover:text-orange-600"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-zinc-900 text-white">
                        <Code2 className="h-3.5 w-3.5" />
                      </span>
                      <span className="truncate">github.com/ShahidBTSarmy</span>
                    </a>
                    <a
                      href={PROFILE.socials.vercel}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 transition hover:text-orange-600"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-orange-500 text-white">
                        <Globe className="h-3.5 w-3.5" />
                      </span>
                      <span className="truncate">vercel.com/shahidbtsarmy</span>
                    </a>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.18em] text-zinc-900">
                    Softwares
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_SOFTWARES.map((sw) => (
                      <div
                        key={sw.id}
                        title={sw.name}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-900/10 bg-white p-1.5 shadow-sm transition hover:scale-110"
                      >
                        <ToolLogo id={sw.id} name={sw.name} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
