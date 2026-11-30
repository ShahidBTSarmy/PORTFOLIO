import React from 'react';
import { type BrandCaseStudy } from '../data/portfolio';

interface CampaignPosterProps {
  study: BrandCaseStudy;
  compact?: boolean;
}

const POSTER_IMAGES: Record<BrandCaseStudy['poster']['id'], string> = {
  khaadi: '/posters/khaadi.jpg',
  filter: '/posters/filter.jpg',
  mitti: '/posters/mitti.jpg',
  drip: '/posters/drip.jpg',
  chai: '/posters/chai.jpg',
  solecraft: '/posters/solecraft.jpg',
};

export const CampaignPoster: React.FC<CampaignPosterProps> = ({
  study,
  compact = false,
}) => {
  const imageSrc = POSTER_IMAGES[study.poster.id];

  if (compact) {
    return (
      <div className="relative overflow-hidden rounded-2xl border-2 border-white bg-zinc-100 shadow-md select-none">
        <div className="relative aspect-[4/3] sm:aspect-[3/2.4] w-full overflow-hidden">
          <img
            src={imageSrc}
            alt={`${study.title} — ${study.poster.typeLabel}`}
            className="h-full w-full object-cover object-center transition duration-500 group-hover/poster:scale-[1.03]"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950/70 via-zinc-950/20 to-transparent p-3 flex items-end justify-between">
            <span className="text-[11px] font-bold text-white drop-shadow">
              {study.poster.headline}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border-4 border-white bg-white p-2 polaroid-shadow select-none">
      <img
        src={imageSrc}
        alt={`${study.title} — ${study.poster.typeLabel}`}
        className="w-full max-h-[62vh] object-contain rounded-xl mx-auto"
      />
    </div>
  );
};
