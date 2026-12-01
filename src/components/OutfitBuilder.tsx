import React, { useMemo, useState } from 'react';
import { Layers, Sparkles, Check, ShoppingBag } from 'lucide-react';
import { Lang, PRODUCTS, Product, TRANSLATIONS } from '../data/divoraData';

interface OutfitBuilderProps {
  lang: Lang;
  onAddBundle: (items: { product: Product; size: string; color: string }[]) => void;
}

export const OutfitBuilder: React.FC<OutfitBuilderProps> = ({ lang, onAddBundle }) => {
  const t = TRANSLATIONS[lang].builder;
  const egp = TRANSLATIONS[lang].catalog.egp;

  const tops = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          p.category === 'hoodies' ||
          p.category === 'jackets' ||
          p.category === 'knitwear'
      ),
    []
  );
  const bottoms = useMemo(() => PRODUCTS.filter((p) => p.category === 'bottoms'), []);
  const accessories = useMemo(
    () => PRODUCTS.filter((p) => p.category === 'accessories'),
    []
  );

  const [topId, setTopId] = useState(tops[0]?.id || '');
  const [bottomId, setBottomId] = useState(bottoms[0]?.id || '');
  const [accId, setAccId] = useState(accessories[0]?.id || '');
  const [addedFlash, setAddedFlash] = useState(false);

  const selectedTop = tops.find((p) => p.id === topId) || tops[0];
  const selectedBottom = bottoms.find((p) => p.id === bottomId) || bottoms[0];
  const selectedAcc = accessories.find((p) => p.id === accId) || accessories[0];

  const rawTotal =
    (selectedTop?.priceEGP || 0) +
    (selectedBottom?.priceEGP || 0) +
    (selectedAcc?.priceEGP || 0);
  const discount = Math.round(rawTotal * 0.1);
  const finalTotal = rawTotal - discount;

  const handleAddFullFit = () => {
    const bundle = [selectedTop, selectedBottom, selectedAcc]
      .filter(Boolean)
      .map((p) => ({
        product: p,
        size: p.sizes[0],
        color: lang === 'ar' ? p.colors[0].nameAr : p.colors[0].nameEn,
      }));
    onAddBundle(bundle);
    setAddedFlash(true);
    setTimeout(() => setAddedFlash(false), 2200);
  };

  return (
    <section id="builder" className="relative bg-[#FAFAFA] py-20 sm:py-28 border-t border-zinc-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.25em] text-purple-700 uppercase">
              <Layers className="h-3.5 w-3.5" />
              <span>{t.eyebrow}</span>
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-zinc-950">
              {t.title}
            </h2>
          </div>
          <p className="max-w-lg text-sm sm:text-base text-zinc-600">{t.subtitle}</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Left: 3 Step Selectors */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Tops */}
            <div className="rounded-3xl bg-white border border-zinc-200 p-5 space-y-3 shadow-sm">
              <h3 className="text-sm font-extrabold text-purple-700">{t.stepTop}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {tops.slice(0, 6).map((item) => {
                  const active = item.id === selectedTop?.id;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => setTopId(item.id)}
                      className={`flex items-center gap-2.5 rounded-2xl border p-2 text-start transition ${
                        active
                          ? 'border-purple-600 bg-purple-50/75 shadow-sm'
                          : 'border-zinc-200 bg-zinc-50 hover:border-zinc-300'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.nameEn}
                        className="h-12 w-10 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-purple-700">{item.brand}</p>
                        <p className="truncate text-xs font-bold text-zinc-950">
                          {lang === 'ar' ? item.nameAr : item.nameEn}
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          {item.priceEGP} {egp}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Bottoms */}
            <div className="rounded-3xl bg-white border border-zinc-200 p-5 space-y-3 shadow-sm">
              <h3 className="text-sm font-extrabold text-purple-700">{t.stepBottom}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {bottoms.map((item) => {
                  const active = item.id === selectedBottom?.id;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => setBottomId(item.id)}
                      className={`flex items-center gap-2.5 rounded-2xl border p-2 text-start transition ${
                        active
                          ? 'border-purple-600 bg-purple-50/75 shadow-sm'
                          : 'border-zinc-200 bg-zinc-50 hover:border-zinc-300'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.nameEn}
                        className="h-12 w-10 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-purple-700">{item.brand}</p>
                        <p className="truncate text-xs font-bold text-zinc-950">
                          {lang === 'ar' ? item.nameAr : item.nameEn}
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          {item.priceEGP} {egp}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Accessories */}
            <div className="rounded-3xl bg-white border border-zinc-200 p-5 space-y-3 shadow-sm">
              <h3 className="text-sm font-extrabold text-purple-700">{t.stepAcc}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {accessories.map((item) => {
                  const active = item.id === selectedAcc?.id;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => setAccId(item.id)}
                      className={`flex items-center gap-2.5 rounded-2xl border p-2 text-start transition ${
                        active
                          ? 'border-purple-600 bg-purple-50/75 shadow-sm'
                          : 'border-zinc-200 bg-zinc-50 hover:border-zinc-300'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.nameEn}
                        className="h-12 w-10 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-purple-700">{item.brand}</p>
                        <p className="truncate text-xs font-bold text-zinc-950">
                          {lang === 'ar' ? item.nameAr : item.nameEn}
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          {item.priceEGP} {egp}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Live Fit Visual Trio & Pricing */}
          <div className="lg:col-span-5 rounded-3xl bg-white border border-zinc-200 p-6 shadow-[0_20px_50px_rgba(10,10,13,0.07)] space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-zinc-950">{t.bundleSummary}</h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 border border-purple-200 px-3 py-1 text-xs font-bold text-purple-800">
                <Sparkles className="h-3 w-3" />
                -10%
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {[selectedTop, selectedBottom, selectedAcc].map(
                (piece, idx) =>
                  piece && (
                    <div
                      key={`${piece.id}-${idx}`}
                      className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50"
                    >
                      <div className="aspect-[3/4]">
                        <img
                          src={piece.image}
                          alt={piece.nameEn}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="p-2">
                        <p className="text-[10px] font-extrabold text-purple-700">
                          {piece.brand}
                        </p>
                        <p className="truncate text-[11px] font-semibold text-zinc-900">
                          {piece.priceEGP} {egp}
                        </p>
                      </div>
                    </div>
                  )
              )}
            </div>

            <div className="space-y-2 border-t border-zinc-200 pt-4 text-sm">
              <div className="flex items-center justify-between text-zinc-600">
                <span>{t.bundleDiscount}</span>
                <span className="font-bold text-emerald-600">
                  -{discount} {egp}
                </span>
              </div>
              <div className="flex items-center justify-between text-lg font-extrabold text-zinc-950">
                <span>{t.totalAfter}</span>
                <span className="font-display text-2xl text-purple-700">
                  {finalTotal} {egp}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddFullFit}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-zinc-950 py-4 text-sm font-extrabold text-white shadow-md transition hover:bg-purple-700"
            >
              {addedFlash ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>{t.addedBundle}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  <span>{t.addBundle}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
