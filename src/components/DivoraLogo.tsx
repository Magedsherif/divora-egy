import React from 'react';

interface DivoraLogoProps {
  className?: string;
  showSubtitle?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

/**
 * Custom vector badge inspired by @divora.egy's authentic emblem:
 * bold street wordmark, royal purple crown above I/V, purple X inside O,
 * and "WE MAKE YOUR MOVE" subtitle.
 */
export const DivoraLogo: React.FC<DivoraLogoProps> = ({
  className = '',
  showSubtitle = true,
  size = 'md',
  variant = 'dark',
}) => {
  const scale =
    size === 'sm'
      ? 'h-7 sm:h-9'
      : size === 'lg'
      ? 'h-20'
      : 'h-12';

  const viewBox = showSubtitle ? '0 0 295 90' : '0 0 295 72';
  const wordmarkFill = variant === 'dark' ? '#0A0A0D' : '#FFFFFF';
  const subtitleFill = variant === 'dark' ? '#6D28D9' : '#D8B4FE';
  const accentStroke = variant === 'dark' ? '#7C3AED' : '#A855F7';

  return (
    <div dir="ltr" className={`inline-flex items-center select-none ${className}`}>
      <svg
        viewBox={viewBox}
        className={`${scale} w-auto`}
        aria-label="DIVORA Logo"
      >
        <defs>
          <linearGradient id="divoraPurple" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9333EA" />
            <stop offset="55%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#5B21B6" />
          </linearGradient>
        </defs>

        {/* Purple street crown above I / V */}
        <path
          d="M72 20 L68 8 L78 15 L85 5 L92 15 L102 8 L98 20 Z"
          fill="none"
          stroke="url(#divoraPurple)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Wordmark */}
        <text
          x="10"
          y="58"
          fill={wordmarkFill}
          fontFamily="Syne, sans-serif"
          fontWeight="800"
          fontSize="42"
          letterSpacing="2"
        >
          DIVORA
        </text>

        {/* Street drip details on D and A */}
        <path d="M18 58 L18 68" stroke={wordmarkFill} strokeWidth="3" strokeLinecap="round" />
        <path d="M248 58 L248 67" stroke={wordmarkFill} strokeWidth="3" strokeLinecap="round" />

        {/* Purple X inside the O */}
        <g stroke="url(#divoraPurple)" strokeWidth="3" strokeLinecap="round">
          <line x1="138" y1="36" x2="152" y2="50" />
          <line x1="152" y1="36" x2="138" y2="50" />
        </g>

        {showSubtitle && (
          <g>
            <line x1="12" y1="74" x2="54" y2="74" stroke={accentStroke} strokeWidth="1.5" />
            <text
              x="137.5"
              y="78"
              textAnchor="middle"
              fill={subtitleFill}
              fontFamily="Space Grotesk, sans-serif"
              fontWeight="700"
              fontSize="9.5"
              letterSpacing="3.2"
            >
              WE MAKE YOUR MOVE
            </text>
            <line x1="221" y1="74" x2="263" y2="74" stroke={accentStroke} strokeWidth="1.5" />
          </g>
        )}
      </svg>
    </div>
  );
};
