import React from 'react';
import { Instagram, MapPin } from 'lucide-react';
import { BRAND_INFO, Lang, TRANSLATIONS } from '../data/divoraData';
import { DivoraLogo } from './DivoraLogo';

interface FooterProps {
  lang: Lang;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].footer;
  const nav = TRANSLATIONS[lang].nav;

  return (
    <footer className="relative overflow-hidden border-t border-zinc-200 bg-white pt-16 pb-10 text-zinc-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
        <div className="grid gap-8 md:grid-cols-12 items-start">
          <div className="md:col-span-5 space-y-4">
            <DivoraLogo size="md" variant="dark" />
            <p className="max-w-sm text-sm text-zinc-600 leading-relaxed">{t.tagline}</p>
            <div className="flex items-center gap-2 text-xs font-bold text-purple-700">
              <MapPin className="h-4 w-4 text-purple-600" />
              <span>{lang === 'ar' ? BRAND_INFO.locationAr : BRAND_INFO.locationEn}</span>
            </div>
          </div>

          <div className="md:col-span-4 grid grid-cols-2 gap-3 text-sm font-semibold text-zinc-700">
            <a href="#brands" className="hover:text-purple-700 transition">
              {nav.brands}
            </a>
            <a href="#drops" className="hover:text-purple-700 transition">
              {nav.drops}
            </a>
            <a href="#offers" className="hover:text-purple-700 transition">
              {nav.offers}
            </a>
            <a href="#builder" className="hover:text-purple-700 transition">
              {nav.builder}
            </a>
            <a href="#reels" className="hover:text-purple-700 transition">
              {nav.reels}
            </a>
            <a href="#showroom" className="hover:text-purple-700 transition">
              {nav.showroom}
            </a>
          </div>

          <div className="md:col-span-3 flex md:justify-end">
            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border border-zinc-950 bg-zinc-950 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-purple-700 hover:border-purple-700"
            >
              <Instagram className="h-4 w-4" />
              <span>{BRAND_INFO.handle}</span>
            </a>
          </div>
        </div>

        {/* Monumental background wordmark */}
        <div className="select-none overflow-hidden text-center" dir="ltr">
          <span className="font-display block text-[15vw] leading-none font-extrabold tracking-[0.08em] text-zinc-950/[0.04]">
            DIVORA
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-zinc-200 pt-6 text-xs text-zinc-500">
          <p>{t.rights}</p>
          <p className="font-mono font-bold text-purple-700">WE MAKE YOUR MOVE ⚡</p>
        </div>
      </div>
    </footer>
  );
};
