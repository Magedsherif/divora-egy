import React from 'react';
import { motion } from 'framer-motion';
import { Play, Heart, MessageCircle, Instagram, ExternalLink } from 'lucide-react';
import { BRAND_INFO, Lang, REELS_SHOWCASE, TRANSLATIONS } from '../data/divoraData';

interface ReelsShowcaseProps {
  lang: Lang;
}

export const ReelsShowcase: React.FC<ReelsShowcaseProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].reels;

  return (
    <section id="reels" className="relative bg-white py-20 sm:py-28 border-t border-zinc-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.25em] text-purple-700 uppercase">
              <Instagram className="h-3.5 w-3.5" />
              <span>{t.eyebrow}</span>
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-zinc-950">
              {t.title}
            </h2>
          </div>

          <a
            href={BRAND_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-2xl border border-zinc-950 bg-zinc-950 px-5 py-3 text-xs sm:text-sm font-extrabold text-white transition hover:bg-purple-700 hover:border-purple-700"
          >
            <Instagram className="h-4 w-4" />
            <span>{t.followUs}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {REELS_SHOWCASE.map((reel, idx) => (
            <motion.a
              key={reel.id}
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group relative aspect-[9/16] overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100 shadow-sm transition hover:border-purple-500 hover:shadow-[0_18px_38px_rgba(124,58,237,0.18)]"
            >
              <img
                src={reel.image}
                alt={reel.caption}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/25" />

              {/* Top tag + Play */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-zinc-950 backdrop-blur-md">
                  {lang === 'ar' ? reel.tagAr : reel.tagEn}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-600/95 text-white shadow-lg transition group-hover:scale-110">
                  <Play className="h-3.5 w-3.5 fill-current" />
                </span>
              </div>

              {/* Bottom caption & IG stats */}
              <div className="absolute bottom-3 left-3 right-3 space-y-2">
                {reel.collab && (
                  <span className="inline-block rounded-md bg-white/20 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                    {reel.collab}
                  </span>
                )}
                <p className="text-xs font-semibold text-white line-clamp-2 leading-snug">
                  {reel.caption}
                </p>
                <div className="flex items-center gap-3 text-[11px] font-bold text-zinc-200">
                  <span className="inline-flex items-center gap-1">
                    <Heart className="h-3 w-3 text-fuchsia-400" />
                    {reel.likes}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MessageCircle className="h-3 w-3 text-purple-300" />
                    {reel.comments}
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
