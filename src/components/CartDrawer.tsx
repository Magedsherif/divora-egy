import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  Heart,
  Tag,
  CheckCircle2,
  Copy,
  Instagram,
} from 'lucide-react';
import {
  BRAND_INFO,
  Lang,
  PRODUCTS,
  Product,
  TRANSLATIONS,
} from '../data/divoraData';

export interface CartItem {
  key: string;
  product: Product;
  size: string;
  color: string;
  qty: number;
}

type ShippingZone = 'pickup' | 'newDamietta' | 'damietta' | 'egypt';

interface CartDrawerProps {
  lang: Lang;
  isOpen: boolean;
  activeTab: 'bag' | 'wishlist';
  onChangeTab: (tab: 'bag' | 'wishlist') => void;
  onClose: () => void;
  cart: CartItem[];
  wishlistIds: string[];
  promoCode: string;
  onChangePromoCode: (code: string) => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onToggleWishlist: (id: string) => void;
  onQuickAddFromWishlist: (p: Product) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  lang,
  isOpen,
  activeTab,
  onChangeTab,
  onClose,
  cart,
  wishlistIds,
  promoCode,
  onChangePromoCode,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onToggleWishlist,
  onQuickAddFromWishlist,
}) => {
  const t = TRANSLATIONS[lang].cart;
  const egp = TRANSLATIONS[lang].catalog.egp;

  const [promoInput, setPromoInput] = useState(promoCode);
  useEffect(() => {
    setPromoInput(promoCode);
  }, [promoCode]);

  const [zone, setZone] = useState<ShippingZone>('newDamietta');
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'instapay' | 'vodafone'>('cod');
  const [orderRef, setOrderRef] = useState<string | null>(null);
  const [copiedSlip, setCopiedSlip] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.product.priceEGP * item.qty, 0);

  // Promo calculation
  let discount = 0;
  const cleanCode = promoCode.trim().toUpperCase();
  if (cleanCode === 'DIVORA20') {
    discount = Math.round(subtotal * 0.2);
  } else if (cleanCode === 'FIT10') {
    discount = Math.round(subtotal * 0.1);
  } else if (cleanCode === 'FRIENDS3') {
    const totalPieces = cart.reduce((s, i) => s + i.qty, 0);
    if (totalPieces >= 3) {
      const unitPrices = cart
        .flatMap((i) => Array(i.qty).fill(i.product.priceEGP) as number[])
        .sort((a, b) => a - b);
      discount = unitPrices[0] || 0;
    }
  }

  const shippingCost =
    cart.length === 0
      ? 0
      : zone === 'pickup'
      ? 0
      : zone === 'newDamietta'
      ? 40
      : zone === 'damietta'
      ? 60
      : 90;

  const finalTotal = Math.max(0, subtotal - discount + shippingCost);

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  const buildOrderSlip = (refId: string) => {
    const lines = cart.map(
      (i) =>
        `• ${i.product.brand} - ${i.product.nameEn} (${i.size} / ${i.color}) x${i.qty} = ${
          i.product.priceEGP * i.qty
        } EGP`
    );
    return [
      `DIVORA ORDER #${refId}`,
      `Name: ${fullName || 'Guest'}`,
      `Phone: ${phone || '-'}`,
      `Zone: ${zone} | Address: ${address || 'Showroom Pickup'}`,
      `Payment: ${paymentMethod.toUpperCase()}`,
      `---`,
      ...lines,
      `---`,
      `Discount (${cleanCode || 'NONE'}): -${discount} EGP`,
      `Shipping: ${shippingCost} EGP`,
      `TOTAL: ${finalTotal} EGP`,
    ].join('\n');
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `DVR-${Math.floor(10000 + Math.random() * 90000)}`;
    setOrderRef(refId);
  };

  const handleCopySlip = () => {
    if (!orderRef) return;
    navigator.clipboard?.writeText(buildOrderSlip(orderRef)).catch(() => {});
    setCopiedSlip(true);
    setTimeout(() => setCopiedSlip(false), 2200);
  };

  const handleResetAfterOrder = () => {
    setOrderRef(null);
    setCheckoutMode(false);
    onClearCart();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex justify-end bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: lang === 'ar' ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: lang === 'ar' ? '-100%' : '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-s border-zinc-200 bg-white text-zinc-950 shadow-2xl"
          >
            {/* Header + Tabs */}
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCheckoutMode(false);
                    onChangeTab('bag');
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                    activeTab === 'bag'
                      ? 'bg-zinc-950 text-white'
                      : 'bg-zinc-100 text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>
                    {t.title} ({cart.reduce((s, i) => s + i.qty, 0)})
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCheckoutMode(false);
                    onChangeTab('wishlist');
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                    activeTab === 'wishlist'
                      ? 'bg-purple-700 text-white'
                      : 'bg-zinc-100 text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  <Heart className="h-3.5 w-3.5" />
                  <span>
                    {t.wishlistTitle} ({wishlistProducts.length})
                  </span>
                </button>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-zinc-700 hover:bg-zinc-950 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {activeTab === 'wishlist' ? (
                wishlistProducts.length === 0 ? (
                  <p className="py-16 text-center text-sm text-zinc-500">{t.emptyWishlist}</p>
                ) : (
                  wishlistProducts.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-3"
                    >
                      <img
                        src={p.image}
                        alt={p.nameEn}
                        className="h-16 w-14 rounded-xl object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-bold text-purple-700">{p.brand}</p>
                        <p className="truncate text-sm font-bold text-zinc-950">
                          {lang === 'ar' ? p.nameAr : p.nameEn}
                        </p>
                        <p className="text-xs font-semibold text-zinc-600">
                          {p.priceEGP} {egp}
                        </p>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <button
                          type="button"
                          onClick={() => onQuickAddFromWishlist(p)}
                          className="rounded-lg bg-zinc-950 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-purple-700"
                        >
                          + {TRANSLATIONS[lang].catalog.quickAdd}
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleWishlist(p.id)}
                          className="text-[11px] text-zinc-500 hover:text-rose-600"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))
                )
              ) : orderRef ? (
                <div className="space-y-4 rounded-3xl border border-emerald-200 bg-emerald-50/70 p-5 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                  <h3 className="text-xl font-extrabold text-zinc-950">{t.orderSuccessTitle}</h3>
                  <p className="font-mono text-sm font-bold text-purple-700">#{orderRef}</p>
                  <p className="text-xs leading-relaxed text-zinc-600">{t.orderSuccessDesc}</p>
                  <pre className="max-h-40 overflow-auto rounded-xl border border-zinc-200 bg-white p-3 text-start text-[11px] text-zinc-800" dir="ltr">
                    {buildOrderSlip(orderRef)}
                  </pre>
                  <div className="grid gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopySlip}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white py-3 text-xs font-extrabold text-zinc-950 hover:bg-zinc-100"
                    >
                      <Copy className="h-4 w-4" />
                      <span>{copiedSlip ? 'Copied!' : t.copyOrder}</span>
                    </button>
                    <a
                      href={BRAND_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 py-3 text-xs font-extrabold text-white hover:bg-purple-700"
                    >
                      <Instagram className="h-4 w-4" />
                      <span>{t.sendToIg}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleResetAfterOrder}
                      className="text-xs font-bold text-zinc-600 hover:text-zinc-950 pt-1"
                    >
                      {t.backToShop}
                    </button>
                  </div>
                </div>
              ) : checkoutMode ? (
                <form onSubmit={handleConfirmOrder} className="space-y-4">
                  <h3 className="text-base font-extrabold text-zinc-950">{t.checkoutTitle}</h3>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.fullName}
                    className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-purple-600 focus:bg-white focus:outline-none"
                  />
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.phone}
                    className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-purple-600 focus:bg-white focus:outline-none"
                  />
                  <input
                    required={zone !== 'pickup'}
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={t.address}
                    className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-purple-600 focus:bg-white focus:outline-none"
                  />

                  <div className="space-y-2">
                    <p className="text-xs font-bold text-zinc-600">{t.paymentMethod}</p>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          ['cod', t.cod],
                          ['instapay', t.instapay],
                          ['vodafone', t.vodafone],
                        ] as const
                      ).map(([id, label]) => (
                        <button
                          type="button"
                          key={id}
                          onClick={() => setPaymentMethod(id)}
                          className={`rounded-xl border px-2 py-2 text-[11px] font-bold transition ${
                            paymentMethod === id
                              ? 'border-purple-600 bg-purple-50 text-purple-900'
                              : 'border-zinc-200 bg-zinc-50 text-zinc-600'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-2xl bg-zinc-950 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-purple-700"
                  >
                    {t.confirmOrder} ({finalTotal} {egp})
                  </button>
                </form>
              ) : cart.length === 0 ? (
                <p className="py-16 text-center text-sm text-zinc-500">{t.emptyCart}</p>
              ) : (
                <>
                  {cart.map((item) => (
                    <div
                      key={item.key}
                      className="flex gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-3"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.nameEn}
                        className="h-20 w-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="truncate text-xs font-extrabold text-purple-700">
                            {item.product.brand}
                          </p>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            className="text-zinc-400 hover:text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="truncate text-sm font-bold text-zinc-950">
                          {lang === 'ar' ? item.product.nameAr : item.product.nameEn}
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          {item.size} • {item.color}
                        </p>
                        <div className="flex items-center justify-between pt-1">
                          <div className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-2 py-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              className="text-zinc-700 hover:text-zinc-950"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="text-xs font-bold text-zinc-950">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              className="text-zinc-700 hover:text-zinc-950"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm font-extrabold text-zinc-950">
                            {item.product.priceEGP * item.qty} {egp}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Promo Code */}
                  <div className="flex gap-2 pt-2">
                    <div className="relative flex-1">
                      <Tag className="pointer-events-none absolute top-1/2 -translate-y-1/2 left-3 h-3.5 w-3.5 text-purple-600" />
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder={t.promoPlaceholder}
                        className="w-full rounded-xl border border-zinc-300 bg-zinc-50 pl-9 pr-3 py-2 text-xs text-zinc-950 placeholder:text-zinc-400 focus:border-purple-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => onChangePromoCode(promoInput)}
                      className="rounded-xl bg-purple-700 px-4 py-2 text-xs font-bold text-white hover:bg-purple-800"
                    >
                      {t.apply}
                    </button>
                  </div>

                  {/* Shipping zone */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-600">{t.shippingZone}</label>
                    <select
                      value={zone}
                      onChange={(e) => setZone(e.target.value as ShippingZone)}
                      className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2.5 text-xs font-semibold text-zinc-950 focus:border-purple-600 focus:bg-white focus:outline-none"
                    >
                      <option value="pickup">{t.zones.pickup}</option>
                      <option value="newDamietta">{t.zones.newDamietta}</option>
                      <option value="damietta">{t.zones.damietta}</option>
                      <option value="egypt">{t.zones.egypt}</option>
                    </select>
                  </div>
                </>
              )}
            </div>

            {/* Footer totals */}
            {activeTab === 'bag' && cart.length > 0 && !checkoutMode && !orderRef && (
              <div className="border-t border-zinc-200 bg-zinc-50 p-5 space-y-3">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-zinc-600">
                    <span>{t.subtotal}</span>
                    <span>
                      {subtotal} {egp}
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-bold">
                      <span>
                        {t.discount} ({cleanCode})
                      </span>
                      <span>
                        -{discount} {egp}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-zinc-600">
                    <span>{t.shipping}</span>
                    <span>
                      {shippingCost} {egp}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-extrabold text-zinc-950 pt-1.5 border-t border-zinc-200">
                    <span>{t.total}</span>
                    <span className="text-purple-700">
                      {finalTotal} {egp}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setCheckoutMode(true)}
                  className="w-full rounded-2xl bg-zinc-950 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-purple-700"
                >
                  {t.checkoutBtn}
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
