import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Globe, Menu, X } from 'lucide-react';
import { DivoraLogo } from './DivoraLogo';
import { Lang, TRANSLATIONS } from '../data/divoraData';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: (tab?: 'bag' | 'wishlist') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  cartCount,
  wishlistCount,
  onOpenCart,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#brands', label: t.brands },
    { href: '#drops', label: t.drops },
    { href: '#offers', label: t.offers },
    { href: '#builder', label: t.builder },
    { href: '#reels', label: t.reels },
    { href: '#showroom', label: t.showroom },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3 sm:px-6">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
          scrolled
            ? 'bg-white/92 backdrop-blur-xl shadow-[0_10px_35px_rgba(10,10,13,0.08)] border border-zinc-200'
            : 'bg-white/80 backdrop-blur-md border border-zinc-200/80 shadow-sm'
        }`}
      >
        <a href="#top" className="shrink-0 focus:outline-none">
          <DivoraLogo size="sm" showSubtitle={false} variant="dark" />
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-6 text-sm font-semibold text-zinc-600">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative py-1 transition-colors hover:text-zinc-950 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-purple-600 after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle language"
            className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-100 px-2.5 sm:px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold tracking-wider text-zinc-800 transition hover:border-purple-400 hover:bg-purple-50 hover:text-purple-800"
          >
            <Globe className="h-3.5 w-3.5 text-purple-600" />
            <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenCart('wishlist')}
            aria-label={t.wishlist}
            className="relative inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-zinc-100 p-2 sm:p-2.5 text-zinc-700 transition hover:border-purple-400 hover:bg-purple-50 hover:text-zinc-950"
          >
            <Heart className="h-4 w-4" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-purple-600 px-1 text-[10px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenCart('bag')}
            aria-label={t.cart}
            className="relative inline-flex items-center gap-1.5 sm:gap-2 rounded-xl bg-zinc-950 px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-xs sm:text-sm font-bold text-white shadow-sm transition hover:bg-purple-700"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">{t.cart}</span>
            <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white/15 px-1.5 text-[11px] font-extrabold">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-xl border border-zinc-200 bg-zinc-100 p-2 text-zinc-800"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-auto mt-2 max-w-7xl rounded-2xl glass-panel p-4 lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-2 text-sm font-semibold">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-center text-zinc-800 hover:border-purple-400 hover:bg-purple-50 hover:text-zinc-950"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
