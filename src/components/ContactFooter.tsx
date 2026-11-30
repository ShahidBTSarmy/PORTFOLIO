import React from 'react';
import { ArrowRight, Briefcase, Code2, Globe, Mail } from 'lucide-react';
import { DOORS, PROFILE } from '../data/portfolio';
import { playPaperTap } from '../utils/sound';

interface ContactFooterProps {
  onSelectDoor: (doorId: string) => void;
}

const JaggedReceiptEdge: React.FC<{ flip?: boolean }> = ({ flip = false }) => (
  <svg
    viewBox="0 0 400 16"
    preserveAspectRatio="none"
    className={`w-full h-4 text-white fill-current ${flip ? 'rotate-180' : ''}`}
    aria-hidden="true"
  >
    <polygon points="0,16 10,0 20,16 30,0 40,16 50,0 60,16 70,0 80,16 90,0 100,16 110,0 120,16 130,0 140,16 150,0 160,16 170,0 180,16 190,0 200,16 210,0 220,16 230,0 240,16 250,0 260,16 270,0 280,16 290,0 300,16 310,0 320,16 330,0 340,16 350,0 360,16 370,0 380,16 390,0 400,16" />
  </svg>
);

export const ContactFooter: React.FC<ContactFooterProps> = ({ onSelectDoor }) => {
  return (
    <>
      <section
        id="contact"
        className="relative py-28 px-6 border-t border-amber-900/10 sketchbook-dots"
      >
        <div className="mx-auto max-w-2xl">
          {/* Thermal Café Order Receipt */}
          <div className="relative drop-shadow-[0_20px_40px_rgba(35,25,15,0.16)]">
            <JaggedReceiptEdge />

            <div className="bg-white px-7 sm:px-11 py-8 font-mono text-zinc-900">
              {/* Receipt Header */}
              <div className="text-center border-b-2 border-dashed border-zinc-300 pb-5 space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-zinc-500">
                  SHAHID PASHA · STRATEGY CAFÉ
                </p>
                <p className="text-xs font-extrabold text-zinc-900">
                  ORDER #001: BRAND STRATEGY &amp; POSITIONING
                </p>
                <div className="flex items-center justify-center gap-4 text-[11px] text-zinc-600 pt-1">
                  <span>TABLE: TUMKUR / REMOTE</span>
                  <span>·</span>
                  <span className="font-bold text-emerald-700">PREP TIME: FAST</span>
                </div>
              </div>

              {/* Availability & Headline */}
              <div className="py-6 border-b-2 border-dashed border-zinc-300 space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 font-sans text-[11px] font-bold text-emerald-900">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  {PROFILE.availability}
                </div>

                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 leading-tight">
                  Got a brand or strategy goal? Let&apos;s build it together.
                </h2>

                <p className="font-sans text-sm text-zinc-600 leading-relaxed">
                  I&apos;m open to marketing, business management, brand growth, and
                  strategy analytics opportunities. Tell me what you&apos;re working on and
                  let&apos;s connect.
                </p>
              </div>

              {/* Itemized Strategy Menu */}
              <div className="py-5 border-b-2 border-dashed border-zinc-300 text-xs space-y-2">
                <div className="flex justify-between">
                  <span>1x Brand Positioning &amp; GTM</span>
                  <span className="font-bold">INCLUDED</span>
                </div>
                <div className="flex justify-between">
                  <span>1x Consumer &amp; BI Analytics</span>
                  <span className="font-bold">INCLUDED</span>
                </div>
                <div className="flex justify-between">
                  <span>1x Creative Campaign Strategy</span>
                  <span className="font-bold">INCLUDED</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-zinc-200 text-sm font-extrabold">
                  <span>TOTAL IMPACT</span>
                  <span className="bg-amber-200 px-2 py-0.5 rounded">100% BOLD</span>
                </div>
              </div>

              {/* High-Contrast CTA */}
              <div className="pt-6 flex flex-wrap items-center gap-3 font-sans">
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playPaperTap()}
                  className="group inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3.5 text-sm font-bold text-amber-300 shadow-md transition hover:bg-orange-500 hover:text-white"
                >
                  Place Order / Let&apos;s Talk
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#doors"
                  onClick={() => playPaperTap()}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-zinc-300 bg-[#FAF5EB] px-5 py-3 text-sm font-bold text-zinc-800 transition hover:border-zinc-900"
                >
                  See my work
                </a>
              </div>

              {/* Social Links */}
              <div className="mt-7 pt-5 border-t-2 border-dashed border-zinc-300 flex flex-wrap items-center justify-between gap-4 font-sans text-xs font-bold text-zinc-700">
                <a
                  href={`mailto:${PROFILE.socials.email}`}
                  className="inline-flex items-center gap-1.5 transition hover:text-orange-600"
                >
                  <Mail className="h-4 w-4" />
                  {PROFILE.socials.email}
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-orange-600"
                >
                  <Briefcase className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-orange-600"
                >
                  <Code2 className="h-4 w-4" />
                  GitHub (@ShahidBTSarmy)
                </a>
                <a
                  href={PROFILE.socials.vercel}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-orange-600"
                >
                  <Globe className="h-4 w-4" />
                  Vercel Projects
                </a>
              </div>

              <p className="mt-5 text-center text-[10px] tracking-[0.25em] text-zinc-400">
                *** THANK YOU FOR VISITING · COME AGAIN ***
              </p>
            </div>

            <JaggedReceiptEdge flip />
          </div>
        </div>
      </section>

      <footer className="border-t border-amber-900/15 bg-zinc-900 text-zinc-200 py-14 px-6">
        <div className="mx-auto max-w-6xl grid grid-cols-1 sm:grid-cols-3 gap-8 text-xs">
          <div className="space-y-3">
            <p className="font-display text-lg font-extrabold text-amber-300">
              {PROFILE.name}
            </p>
            <p className="text-zinc-400 font-medium">
              Marketing &amp; Business Management Enthusiast based in Tumkur, India.
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="font-bold uppercase tracking-widest text-orange-400 text-[10px]">
              Work
            </p>
            <ul className="space-y-2 text-zinc-300 font-medium">
              {DOORS.map((door) => (
                <li key={door.id}>
                  <button
                    onClick={() => onSelectDoor(door.id)}
                    className="transition hover:text-amber-300 cursor-pointer"
                  >
                    {door.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="font-bold uppercase tracking-widest text-orange-400 text-[10px]">
              Connect
            </p>
            <ul className="space-y-2 text-zinc-300 font-medium">
              <li>
                <a
                  href={`mailto:${PROFILE.socials.email}`}
                  className="transition hover:text-amber-300"
                >
                  Gmail
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-amber-300"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-amber-300"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.socials.vercel}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-amber-300"
                >
                  Vercel
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto max-w-6xl mt-12 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
          <p>© {new Date().getFullYear()} {PROFILE.name}. Scrapbook &amp; Sticker Edition.</p>
          <p>Tumkur, India</p>
        </div>
      </footer>
    </>
  );
};
