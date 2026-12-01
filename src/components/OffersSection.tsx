import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Tag, Copy, Check, Clock } from 'lucide-react';
import { Lang, TRANSLATIONS } from '../data/divoraData';

interface OffersSectionProps {
  lang: Lang;
  onApplyPromoCode: (code: string) => void;
}

export const OffersSection: React.FC<OffersSectionProps> = ({
  lang,
  onApplyPromoCode,
}) => {
  const t = TRANSLATIONS[lang].offers;
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(4 * 3600 + 42 * 60 + 19);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 4 * 3600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const handleApply = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    onApplyPromoCode(code);
    setTimeout(() => setCopiedCode(null), 2400);
  };

  return (
    <section id="offers" className="relative bg-white py-20 sm:py-28 border-t border-zinc-200">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.25em] text-purple-700 uppercase">
              <Flame className="h-3.5 w-3.5" />
              <span>{t.eyebrow}</span>
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-zinc-950">
              {t.title}
            </h2>
          </div>

          {/* Live Drop Countdown */}
          <div className="inline-flex items-center gap-3 rounded-2xl bg-zinc-950 px-4 py-2.5 text-white shadow-sm">
            <Clock className="h-4 w-4 text-purple-300" />
            <span className="text-xs font-semibold text-zinc-300">{t.endsIn}:</span>
            <span className="font-display text-base font-extrabold tracking-widest text-white" dir="ltr">
              {hrs}:{mins}:{secs}
            </span>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Friends Offer Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="relative overflow-hidden rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50/75 via-white to-zinc-50 p-6 sm:p-8 shadow-sm"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-extrabold text-white">
                BUY 2 GET 1 FREE
              </span>
              <span className="font-mono text-xs font-bold tracking-widest text-zinc-600">
                CODE: FRIENDS3
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 mb-3">
              {t.friendsTitle}
            </h3>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-6">
              {t.friendsDesc}
            </p>
            <button
              type="button"
              onClick={() => handleApply('FRIENDS3')}
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-emerald-700"
            >
              {copiedCode === 'FRIENDS3' ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>{t.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>{t.copyAndApply} (FRIENDS3)</span>
                </>
              )}
            </button>
          </motion.div>

          {/* 20% Showroom Sale Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08 }}
            className="relative overflow-hidden rounded-3xl border border-purple-200 bg-gradient-to-br from-purple-50/85 via-white to-zinc-50 p-6 sm:p-8 shadow-sm"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="rounded-full bg-purple-700 px-3 py-1 text-xs font-extrabold text-white">
                20% SHOWROOM SALE
              </span>
              <span className="font-mono text-xs font-bold tracking-widest text-purple-800">
                CODE: DIVORA20
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 mb-3">
              {t.saleTitle}
            </h3>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-6">
              {t.saleDesc}
            </p>
            <button
              type="button"
              onClick={() => handleApply('DIVORA20')}
              className="inline-flex items-center gap-2 rounded-2xl bg-zinc-950 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-purple-700"
            >
              {copiedCode === 'DIVORA20' ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>{t.copied}</span>
                </>
              ) : (
                <>
                  <Tag className="h-4 w-4" />
                  <span>{t.copyAndApply} (DIVORA20)</span>
                </>
              )}
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
