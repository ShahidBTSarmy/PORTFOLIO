import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, CheckCircle2, ExternalLink, Maximize2, X } from 'lucide-react';
import { CERTIFICATES, type Certificate } from '../data/portfolio';
import { WashiTape } from './WashiTape';

const TAPE_COLORS: Array<'amber' | 'rose' | 'sky' | 'emerald' | 'violet' | 'orange'> = [
  'amber',
  'rose',
  'sky',
  'emerald',
  'violet',
  'orange',
];

export const CertificatesSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <section
      id="certificates"
      className="relative py-28 px-6 border-t border-amber-900/10 craft-grid"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-sky-500 px-3.5 py-1 text-xs font-bold text-white sticker-shadow rotate-1">
              <Award className="h-3.5 w-3.5" />
              Credentials &amp; Certifications
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900">
              Verified skills &amp; continuous learning
            </h2>
            <p className="text-sm sm:text-base font-medium text-zinc-600">
              Pinned to the board — click any certificate to view it full size.
            </p>
          </div>
          <div className="rounded-full border-2 border-white bg-amber-200 px-4 py-1.5 font-hand text-lg font-bold text-amber-950 sticker-shadow -rotate-2">
            🏆 {CERTIFICATES.length} Verified Credentials
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CERTIFICATES.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              onClick={() => setSelectedCert(cert)}
              className={`group relative flex flex-col justify-between rounded-2xl border-4 border-white bg-white p-3 polaroid-shadow transition duration-300 hover:rotate-0 hover:scale-[1.02] cursor-pointer ${
                idx % 2 === 0
                  ? '-rotate-1 md:-rotate-[2deg]'
                  : 'rotate-1 md:rotate-[2deg]'
              }`}
            >
              {/* Jagged SVG Washi Tape Pin */}
              <WashiTape
                color={TAPE_COLORS[idx % TAPE_COLORS.length]}
                className={`absolute -top-3 left-1/2 -translate-x-1/2 z-20 w-24 ${
                  idx % 2 === 0 ? '-rotate-3' : 'rotate-3'
                }`}
              />

              <div>
                {/* Certificate Image Thumbnail */}
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl bg-zinc-100 border border-amber-900/10">
                  <img
                    src={cert.image}
                    alt={`${cert.title} — ${cert.issuer}`}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-zinc-900/20 opacity-0 group-hover:opacity-100 transition flex items-end justify-end p-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-zinc-900 shadow">
                      <Maximize2 className="h-3 w-3 text-orange-500" />
                      Enlarge
                    </span>
                  </div>
                </div>

                <div className="px-2 pt-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-950">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: cert.accent }}
                      />
                      {cert.issuer}
                    </span>
                    <span className="font-hand text-base font-bold text-zinc-500">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-extrabold text-zinc-900 leading-snug group-hover:text-orange-600 transition">
                    {cert.title}
                  </h3>

                  <ul className="mt-3 space-y-1.5">
                    {cert.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs font-medium text-zinc-600 leading-relaxed"
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 mt-0.5 shrink-0"
                          style={{ color: cert.accent }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-2 pt-4 mt-4 border-t border-amber-900/10 flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono text-zinc-500 truncate max-w-[170px]">
                  {cert.credentialId ? `ID: ${cert.credentialId}` : cert.category}
                </span>

                {cert.verifyUrl ? (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 rounded-full bg-orange-500 px-2.5 py-0.5 text-[11px] font-bold text-white transition hover:bg-orange-600"
                  >
                    Verify
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    {cert.category}
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Full-Size Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/70 backdrop-blur-sm p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl border-4 border-white bg-[#fbf7f0] p-4 sm:p-6 polaroid-shadow space-y-4"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="inline-block rounded-full bg-amber-200 px-3 py-0.5 text-xs font-bold text-amber-950">
                    {selectedCert.issuer} · {selectedCert.date}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg sm:text-xl font-extrabold text-zinc-900">
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="rounded-full bg-white p-2 text-zinc-600 shadow hover:bg-rose-500 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-amber-900/10 bg-white">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="w-full max-h-[72vh] object-contain mx-auto"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
