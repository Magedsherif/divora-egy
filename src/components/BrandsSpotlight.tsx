import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { LOCAL_BRANDS, Lang, TRANSLATIONS } from '../data/divoraData';

interface BrandsSpotlightProps {
  lang: Lang;
  activeBrand: string;
  onSelectBrand: (brandId: string) => void;
}

export const BrandsSpotlight: React.FC<BrandsSpotlightProps> = ({
  lang,
  activeBrand,
  onSelectBrand,
}) => {
  const t = TRANSLATIONS[lang].brands;

  return (
    <section id="brands" className="relative bg-white py-20 sm:py-28 border-t border-zinc-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.25em] text-purple-700 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.eyebrow}</span>
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-zinc-950">
              {t.title}
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-zinc-600">
            {t.subtitle}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LOCAL_BRANDS.map((brand, index) => {
            const isSelected = activeBrand === brand.id;
            return (
              <motion.button
                type="button"
                key={brand.id}
                onClick={() => onSelectBrand(brand.id)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={`group relative overflow-hidden rounded-3xl border text-start transition-all duration-300 ${
                  isSelected
                    ? 'border-purple-600 shadow-[0_18px_40px_rgba(124,58,237,0.18)]'
                    : 'border-zinc-200 hover:border-purple-400 hover:shadow-[0_16px_36px_rgba(10,10,13,0.08)]'
                } bg-white p-4`}
              >
                <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-2xl bg-zinc-100">
                  <img
                    src={brand.featuredImage}
                    alt={brand.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <span
                    className="absolute top-3 left-3 rounded-full px-3 py-1 text-[10px] font-extrabold tracking-widest text-white uppercase backdrop-blur-md"
                    style={{ backgroundColor: `${brand.accent}D9` }}
                  >
                    {brand.dropLabel}
                  </span>
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-extrabold tracking-wide text-white">
                        {brand.name}
                      </h3>
                      <p className="text-xs font-medium text-purple-200">{brand.handle}</p>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white transition group-hover:bg-purple-600 group-hover:border-purple-400">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 px-1">
                  <p className="text-xs sm:text-sm text-zinc-700 font-medium line-clamp-2">
                    {lang === 'ar' ? brand.taglineAr : brand.taglineEn}
                  </p>
                  <span className="shrink-0 rounded-lg border border-zinc-200 bg-zinc-100 px-2.5 py-1 text-[11px] font-bold text-purple-700">
                    {lang === 'ar' ? brand.categoryAr : brand.categoryEn}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
