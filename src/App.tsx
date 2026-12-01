import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Lang, Product } from './data/divoraData';
import { Preloader } from './components/Preloader';
import { MagneticCursor } from './components/MagneticCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandsSpotlight } from './components/BrandsSpotlight';
import { DropsCatalog } from './components/DropsCatalog';
import { OffersSection } from './components/OffersSection';
import { OutfitBuilder } from './components/OutfitBuilder';
import { ReelsShowcase } from './components/ReelsShowcase';
import { ShowroomSection } from './components/ShowroomSection';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { Footer } from './components/Footer';

export function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [ready, setReady] = useState(false);
  const [activeBrand, setActiveBrand] = useState<string>('ALL');

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('divora_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('divora_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [promoCode, setPromoCode] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<'bag' | 'wishlist'>('bag');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('divora_cart', JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('divora_wishlist', JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleAddToCart = (product: Product, size: string, color: string) => {
    const key = `${product.id}__${size}__${color}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { key, product, size, color, qty: 1 }];
    });
    showToast(
      lang === 'ar'
        ? `تمت إضافة ${product.nameAr} للسلة ⚡`
        : `Added ${product.nameEn} to bag ⚡`
    );
  };

  const handleAddBundle = (items: { product: Product; size: string; color: string }[]) => {
    setCart((prev) => {
      const next = [...prev];
      items.forEach(({ product, size, color }) => {
        const key = `${product.id}__${size}__${color}`;
        const existingIdx = next.findIndex((i) => i.key === key);
        if (existingIdx >= 0) {
          next[existingIdx] = { ...next[existingIdx], qty: next[existingIdx].qty + 1 };
        } else {
          next.push({ key, product, size, color, qty: 1 });
        }
      });
      return next;
    });
    setPromoCode((prev) => prev || 'FIT10');
    setDrawerTab('bag');
    setDrawerOpen(true);
    showToast(
      lang === 'ar'
        ? 'تمت إضافة الطقم مع خصم ١٠٪ (FIT10) ⚡'
        : 'Full Fit added with 10% bundle discount (FIT10) ⚡'
    );
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleJumpToBrand = (brandId: string) => {
    setActiveBrand(brandId);
    const el = document.getElementById('drops');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleApplyPromoCode = (code: string) => {
    setPromoCode(code);
    setDrawerTab('bag');
    setDrawerOpen(true);
    showToast(
      lang === 'ar' ? `تم تفعيل كود الخصم ${code}` : `Promo code ${code} applied`
    );
  };

  const totalBagCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="relative min-h-screen bg-[#FAFAFA] text-zinc-950">
      <div className="film-grain" aria-hidden="true" />
      <MagneticCursor />
      {!ready && <Preloader onComplete={() => setReady(true)} />}

      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
        cartCount={totalBagCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={(tab = 'bag') => {
          setDrawerTab(tab);
          setDrawerOpen(true);
        }}
      />

      <main>
        <HeroSection lang={lang} onJumpToBrand={handleJumpToBrand} />
        <BrandsSpotlight
          lang={lang}
          activeBrand={activeBrand}
          onSelectBrand={handleJumpToBrand}
        />
        <DropsCatalog
          lang={lang}
          activeBrand={activeBrand}
          onChangeBrand={setActiveBrand}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
        />
        <OffersSection lang={lang} onApplyPromoCode={handleApplyPromoCode} />
        <OutfitBuilder lang={lang} onAddBundle={handleAddBundle} />
        <ReelsShowcase lang={lang} />
        <ShowroomSection lang={lang} />
      </main>

      <Footer lang={lang} />

      <CartDrawer
        lang={lang}
        isOpen={drawerOpen}
        activeTab={drawerTab}
        onChangeTab={setDrawerTab}
        onClose={() => setDrawerOpen(false)}
        cart={cart}
        wishlistIds={wishlistIds}
        promoCode={promoCode}
        onChangePromoCode={setPromoCode}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onToggleWishlist={handleToggleWishlist}
        onQuickAddFromWishlist={(p) =>
          handleAddToCart(
            p,
            p.sizes[0],
            lang === 'ar' ? p.colors[0].nameAr : p.colors[0].nameEn
          )
        }
      />

      {/* Floating Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 flex items-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-950 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-xl"
          >
            <CheckCircle2 className="h-4 w-4 text-purple-400" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
