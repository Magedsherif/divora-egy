import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Sparkles, Zap } from 'lucide-react';
import { BRAND_INFO, Lang, TRANSLATIONS } from '../data/divoraData';
import { HeroWebGL } from './HeroWebGL';

interface HeroSectionProps {
  lang: Lang;
  onJumpToBrand: (brandId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onJumpToBrand }) => {
  const t = TRANSLATIONS[lang].hero;
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 14, ry: x * 14 });
  };

  const marqueeItems = [
    'DIVORA EGY',
    'HEX COLLECTION',
    'STAR9 DROP',
    'COMMONS KNITWEAR',
    'RAINDEER FITS',
    'SHINE ACCESSORIES',
    'NEW DAMIETTA',
    'ELBISHBISHY ST',
    'WE MAKE YOUR MOVE ⚡',
  ];

  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-white via-[#FAFAFA] to-white pt-28 pb-10 flex flex-col justify-between"
    >
      {/* Light gallery grid + subtle lavender ambient glow + Three.js WebGL */}
      <div className="pointer-events-none absolute inset-0 cyber-grid opacity-80" />
      <div className="pointer-events-none absolute -top-24 right-1/4 h-[440px] w-[440px] rounded-full bg-purple-200/45 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-10 left-1/4 h-[360px] w-[360px] rounded-full bg-violet-100/60 blur-[130px]" />

      <HeroWebGL />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Main Copy */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/90 px-4 py-1.5 text-xs sm:text-sm font-semibold text-zinc-800 shadow-sm backdrop-blur-md"
            >
              <MapPin className="h-3.5 w-3.5 text-purple-600" />
              <span>{t.badge}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
            >
              <p
                dir="ltr"
                className="mb-2 inline-block text-xs sm:text-sm font-bold tracking-[0.28em] text-purple-700 uppercase"
              >
                {BRAND_INFO.handle} • {BRAND_INFO.slogan}
              </p>
              <h1 className="font-display text-4xl sm:text-6xl xl:text-7xl font-extrabold leading-[1.06] tracking-tight text-zinc-950">
                {t.headlineTop}{' '}
                <span className="bg-gradient-to-r from-purple-700 via-violet-600 to-zinc-900 bg-clip-text text-transparent violet-text-glow">
                  {t.headlineAccent}
                </span>{' '}
                <br className="hidden sm:block" />
                {t.headlineBottom}
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-600"
            >
              {t.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#drops"
                className="group inline-flex items-center gap-2.5 rounded-2xl bg-zinc-950 px-7 py-4 text-sm sm:text-base font-extrabold text-white shadow-[0_14px_30px_rgba(10,10,13,0.18)] transition hover:scale-[1.02] hover:bg-purple-700"
              >
                <Zap className="h-4 w-4 fill-current" />
                <span>{t.ctaPrimary}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#builder"
                className="inline-flex items-center gap-2 rounded-2xl border border-zinc-300 bg-white px-6 py-4 text-sm sm:text-base font-bold text-zinc-900 shadow-sm transition hover:border-purple-500 hover:bg-purple-50 hover:text-purple-800"
              >
                <Sparkles className="h-4 w-4 text-purple-600" />
                <span>{t.ctaSecondary}</span>
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-zinc-200 max-w-lg"
            >
              <div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-zinc-950">
                  {BRAND_INFO.followers}
                </div>
                <div className="text-xs text-zinc-500 font-medium">{t.statFollowers}</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-purple-700">
                  {BRAND_INFO.postsCount}
                </div>
                <div className="text-xs text-zinc-500 font-medium">{t.statDrops}</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-zinc-950">
                  {BRAND_INFO.brandsCount}
                </div>
                <div className="text-xs text-zinc-500 font-medium">{t.statBrands}</div>
              </div>
            </motion.div>
          </div>

          {/* Floating 3D-Tilt Editorial Lookbook Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div
              onMouseMove={handleCardMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              style={{
                transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: 'transform 0.2s ease-out',
              }}
              className="relative w-full max-w-sm rounded-3xl bg-white border border-zinc-200 p-3 shadow-[0_24px_60px_rgba(10,10,13,0.12)]"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-zinc-100">
                <img
                  src="/images/hex-hoodie.jpg"
                  alt="HEX Collection at DIVORA"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="rounded-full bg-purple-600/95 px-3 py-1 text-[11px] font-extrabold tracking-wider text-white backdrop-blur-md">
                    20% SALE
                  </span>
                  <span className="rounded-full border border-white/25 bg-black/60 px-3 py-1 text-[11px] font-bold text-zinc-100 backdrop-blur-md">
                    HEX × DIVORA
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 space-y-2">
                  <p className="text-xs font-semibold text-purple-200 uppercase tracking-widest">
                    {t.lookCardBadge}
                  </p>
                  <div className="flex items-end justify-between gap-2">
                    <h3 className="text-xl font-extrabold text-white">
                      {t.lookCardTitle}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onJumpToBrand('HEX')}
                      className="shrink-0 rounded-xl bg-white px-3.5 py-2 text-xs font-extrabold text-zinc-950 transition hover:bg-purple-600 hover:text-white"
                    >
                      {t.lookCardCta}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* High-contrast classic black editorial marquee ribbon */}
      <div className="relative z-10 mt-14 border-y border-zinc-900 bg-zinc-950 py-3 overflow-hidden" dir="ltr">
        <div className="animate-marquee-slow flex items-center gap-8 whitespace-nowrap text-xs sm:text-sm font-extrabold tracking-[0.26em] text-zinc-200 uppercase">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={`m1-${idx}`} className="inline-flex items-center gap-8">
              <span className={item.includes('DIVORA') || item.includes('MOVE') ? 'text-purple-300' : ''}>
                {item}
              </span>
              <span className="text-purple-400">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
