import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingBag,
  Eye,
  Ruler,
  X,
  RotateCcw,
  Check,
} from 'lucide-react';
import {
  CategoryId,
  LOCAL_BRANDS,
  Lang,
  PRODUCTS,
  Product,
  TRANSLATIONS,
} from '../data/divoraData';

interface DropsCatalogProps {
  lang: Lang;
  activeBrand: string;
  onChangeBrand: (brand: string) => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, size: string, colorName: string) => void;
}

export const DropsCatalog: React.FC<DropsCatalogProps> = ({
  lang,
  activeBrand,
  onChangeBrand,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
}) => {
  const t = TRANSLATIONS[lang].catalog;

  const [category, setCategory] = useState<CategoryId>('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'asc' | 'desc'>('featured');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [selectedColors, setSelectedColors] = useState<Record<string, number>>({});
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const categories: CategoryId[] = [
    'all',
    'hoodies',
    'jackets',
    'knitwear',
    'bottoms',
    'accessories',
  ];

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchCat = category === 'all' || p.category === category;
      const matchBrand = activeBrand === 'ALL' || p.brand === activeBrand;
      const matchSearch =
        !q ||
        p.nameEn.toLowerCase().includes(q) ||
        p.nameAr.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.descriptionEn.toLowerCase().includes(q) ||
        p.descriptionAr.toLowerCase().includes(q);
      return matchCat && matchBrand && matchSearch;
    });

    if (sortBy === 'asc') return [...list].sort((a, b) => a.priceEGP - b.priceEGP);
    if (sortBy === 'desc') return [...list].sort((a, b) => b.priceEGP - a.priceEGP);
    return list;
  }, [category, activeBrand, search, sortBy]);

  const getActiveSize = (p: Product) => selectedSizes[p.id] || p.sizes[0];
  const getActiveColorIdx = (p: Product) => selectedColors[p.id] ?? 0;

  return (
    <section id="drops" className="relative bg-[#FAFAFA] py-20 sm:py-28 border-t border-zinc-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading */}
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 text-xs font-extrabold tracking-[0.25em] text-purple-700 uppercase">
              {t.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-zinc-950">
              {t.title}
            </h2>
          </div>
          <p className="max-w-lg text-sm sm:text-base text-zinc-600">{t.subtitle}</p>
        </div>

        {/* Filter Bar */}
        <div className="mb-8 space-y-4 rounded-3xl bg-white border border-zinc-200 shadow-sm p-4 sm:p-5">
          {/* Category Tabs with Framer Motion layoutId */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`relative rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition ${
                    active ? 'text-white' : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="categoryPill"
                      transition={{ type: 'spring', bounce: 0.25, duration: 0.45 }}
                      className="absolute inset-0 rounded-xl bg-zinc-950 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{t.categories[cat]}</span>
                </button>
              );
            })}
          </div>

          {/* Brand Pills + Search + Sort */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between pt-3 border-t border-zinc-200">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => onChangeBrand('ALL')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  activeBrand === 'ALL'
                    ? 'bg-zinc-950 text-white'
                    : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-purple-400'
                }`}
              >
                {t.allBrands}
              </button>
              {LOCAL_BRANDS.map((b) => (
                <button
                  type="button"
                  key={b.id}
                  onClick={() => onChangeBrand(b.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    activeBrand === b.id
                      ? 'bg-purple-700 text-white'
                      : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-purple-400'
                  }`}
                >
                  {b.name}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 sm:items-center">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 -translate-y-1/2 left-3 h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full sm:w-64 rounded-xl border border-zinc-200 bg-zinc-50 pl-9 pr-3 py-2 text-xs sm:text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-purple-600 focus:bg-white focus:outline-none"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'featured' | 'asc' | 'desc')}
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs sm:text-sm font-semibold text-zinc-800 focus:border-purple-600 focus:bg-white focus:outline-none"
              >
                <option value="featured">{t.sortFeatured}</option>
                <option value="asc">{t.sortPriceAsc}</option>
                <option value="desc">{t.sortPriceDesc}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl bg-white border border-zinc-200 p-12 text-center space-y-4 shadow-sm">
            <p className="text-zinc-700 font-semibold">{t.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                onChangeBrand('ALL');
                setSearch('');
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-bold text-white hover:bg-purple-700"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{t.resetFilters}</span>
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => {
              const wished = wishlistIds.includes(product.id);
              const activeSize = getActiveSize(product);
              const colorIdx = getActiveColorIdx(product);
              const activeColor = product.colors[colorIdx] || product.colors[0];

              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl bg-white border border-zinc-200 p-3 shadow-sm transition duration-300 hover:border-purple-400 hover:shadow-[0_18px_42px_rgba(10,10,13,0.09)]"
                >
                  <div>
                    <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-zinc-100">
                      <img
                        src={product.image}
                        alt={lang === 'ar' ? product.nameAr : product.nameEn}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />

                      {/* Badges */}
                      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                        {product.badge ? (
                          <span
                            className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-white ${
                              product.badge === '20% SALE'
                                ? 'bg-purple-700'
                                : product.badge === 'BUY 2 GET 1'
                                ? 'bg-emerald-600'
                                : 'bg-zinc-950'
                            }`}
                          >
                            {product.badge}
                          </span>
                        ) : (
                          <span />
                        )}

                        <button
                          type="button"
                          onClick={() => onToggleWishlist(product.id)}
                          aria-label="Toggle wishlist"
                          className={`flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md transition ${
                            wished
                              ? 'bg-purple-600 text-white'
                              : 'bg-white/90 text-zinc-900 hover:bg-purple-600 hover:text-white'
                          }`}
                        >
                          <Heart className={`h-4 w-4 ${wished ? 'fill-current' : ''}`} />
                        </button>
                      </div>

                      {/* Quick View overlay button */}
                      <button
                        type="button"
                        onClick={() => {
                          setShowSizeGuide(false);
                          setQuickViewProduct(product);
                        }}
                        className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-center gap-1.5 rounded-xl bg-white/95 py-2 text-xs font-bold text-zinc-950 shadow-md opacity-100 sm:opacity-0 backdrop-blur-md transition duration-300 sm:group-hover:opacity-100 hover:bg-zinc-950 hover:text-white"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>{t.quickView}</span>
                      </button>
                    </div>

                    {/* Product Meta */}
                    <div className="mt-3 space-y-2 px-1">
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="text-purple-700 uppercase tracking-wider">
                          {product.brand}
                        </span>
                        <span className="text-zinc-500">
                          {lang === 'ar' ? product.fitAr : product.fitEn}
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-zinc-950 leading-snug line-clamp-2">
                        {lang === 'ar' ? product.nameAr : product.nameEn}
                      </h3>

                      {/* Color swatches */}
                      <div className="flex items-center gap-1.5 pt-0.5">
                        {product.colors.map((c, idx) => (
                          <button
                            type="button"
                            key={c.nameEn}
                            onClick={() =>
                              setSelectedColors((prev) => ({ ...prev, [product.id]: idx }))
                            }
                            title={lang === 'ar' ? c.nameAr : c.nameEn}
                            className={`h-4 w-4 rounded-full border transition ${
                              idx === colorIdx
                                ? 'border-zinc-950 scale-110 ring-2 ring-purple-600/50'
                                : 'border-zinc-300 opacity-80 hover:opacity-100'
                            }`}
                            style={{ backgroundColor: c.hex }}
                          />
                        ))}
                        <span className="text-[11px] text-zinc-500 ms-1">
                          {lang === 'ar' ? activeColor.nameAr : activeColor.nameEn}
                        </span>
                      </div>

                      {/* Quick size selector */}
                      <div className="flex flex-wrap gap-1 pt-1">
                        {product.sizes.map((sz) => (
                          <button
                            type="button"
                            key={sz}
                            onClick={() =>
                              setSelectedSizes((prev) => ({ ...prev, [product.id]: sz }))
                            }
                            className={`rounded-lg px-2 py-0.5 text-[11px] font-bold transition ${
                              activeSize === sz
                                ? 'bg-zinc-950 text-white'
                                : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-purple-400'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Price + Add to Bag */}
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-zinc-200 pt-3 px-1">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-display text-lg font-extrabold text-zinc-950">
                          {product.priceEGP}
                        </span>
                        <span className="text-xs font-bold text-purple-700">{t.egp}</span>
                      </div>
                      {product.originalPriceEGP && (
                        <span className="text-xs text-zinc-400 line-through">
                          {product.originalPriceEGP} {t.egp}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onAddToCart(
                          product,
                          activeSize,
                          lang === 'ar' ? activeColor.nameAr : activeColor.nameEn
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 py-2 text-xs font-extrabold text-white transition hover:bg-purple-700 active:scale-95"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>{t.quickAdd}</span>
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
            onClick={() => setQuickViewProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-3xl overflow-hidden rounded-3xl border border-zinc-200 bg-white text-zinc-950 shadow-2xl md:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow-md hover:bg-zinc-950 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[3/4] bg-zinc-100">
                <img
                  src={quickViewProduct.image}
                  alt={quickViewProduct.nameEn}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 space-y-5">
                <div className="space-y-3">
                  <span className="inline-block rounded-full bg-purple-100 border border-purple-200 px-3 py-1 text-xs font-extrabold text-purple-800">
                    {quickViewProduct.brand}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-950">
                    {lang === 'ar' ? quickViewProduct.nameAr : quickViewProduct.nameEn}
                  </h3>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-2xl font-extrabold text-purple-700">
                      {quickViewProduct.priceEGP} {t.egp}
                    </span>
                    {quickViewProduct.originalPriceEGP && (
                      <span className="text-sm text-zinc-400 line-through">
                        {quickViewProduct.originalPriceEGP} {t.egp}
                      </span>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-600">
                    {lang === 'ar'
                      ? quickViewProduct.descriptionAr
                      : quickViewProduct.descriptionEn}
                  </p>

                  {/* Size picker + guide toggle */}
                  <div className="pt-2 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-zinc-700">{t.selectSize}</span>
                      <button
                        type="button"
                        onClick={() => setShowSizeGuide((v) => !v)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-purple-700 hover:underline"
                      >
                        <Ruler className="h-3.5 w-3.5" />
                        <span>{t.sizeGuide}</span>
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {quickViewProduct.sizes.map((sz) => {
                        const active = getActiveSize(quickViewProduct) === sz;
                        return (
                          <button
                            type="button"
                            key={sz}
                            onClick={() =>
                              setSelectedSizes((prev) => ({
                                ...prev,
                                [quickViewProduct.id]: sz,
                              }))
                            }
                            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                              active
                                ? 'bg-zinc-950 text-white'
                                : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-purple-500'
                            }`}
                          >
                            {sz}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {showSizeGuide && (
                    <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-3 text-[11px] text-zinc-700">
                      <div className="grid grid-cols-3 font-bold text-purple-700 pb-1 border-b border-zinc-200">
                        <span>Size</span>
                        <span>Chest (cm)</span>
                        <span>Length (cm)</span>
                      </div>
                      <div className="grid grid-cols-3 py-1">
                        <span>M</span>
                        <span>116</span>
                        <span>70</span>
                      </div>
                      <div className="grid grid-cols-3 py-1">
                        <span>L</span>
                        <span>122</span>
                        <span>73</span>
                      </div>
                      <div className="grid grid-cols-3 py-1">
                        <span>XL</span>
                        <span>128</span>
                        <span>76</span>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const colorIdx = getActiveColorIdx(quickViewProduct);
                    const c = quickViewProduct.colors[colorIdx] || quickViewProduct.colors[0];
                    onAddToCart(
                      quickViewProduct,
                      getActiveSize(quickViewProduct),
                      lang === 'ar' ? c.nameAr : c.nameEn
                    );
                    setQuickViewProduct(null);
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-zinc-950 py-3.5 text-sm font-extrabold text-white transition hover:bg-purple-700"
                >
                  <Check className="h-4 w-4" />
                  <span>{t.quickAdd}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
