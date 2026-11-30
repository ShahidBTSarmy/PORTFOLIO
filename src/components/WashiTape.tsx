import React from 'react';

interface WashiTapeProps {
  color?: 'orange' | 'amber' | 'rose' | 'sky' | 'emerald' | 'violet';
  className?: string;
}

const TAPE_FILLS: Record<NonNullable<WashiTapeProps['color']>, string> = {
  orange: 'rgba(255, 90, 31, 0.72)',
  amber: 'rgba(251, 191, 36, 0.75)',
  rose: 'rgba(251, 113, 133, 0.72)',
  sky: 'rgba(56, 189, 248, 0.72)',
  emerald: 'rgba(52, 211, 153, 0.72)',
  violet: 'rgba(167, 139, 250, 0.72)',
};

export const WashiTape: React.FC<WashiTapeProps> = ({
  color = 'amber',
  className = '',
}) => {
  return (
    <svg
      viewBox="0 0 120 32"
      className={`pointer-events-none select-none drop-shadow-sm ${className}`}
      aria-hidden="true"
    >
      {/* Jagged torn masking tape polygon */}
      <polygon
        points="4,2 116,1 113,7 118,12 112,18 117,24 114,30 3,31 7,25 2,19 6,13 1,7"
        fill={TAPE_FILLS[color]}
      />
      {/* Subtle tape sheen */}
      <line
        x1="12"
        y1="8"
        x2="106"
        y2="8"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="1.5"
      />
    </svg>
  );
};
