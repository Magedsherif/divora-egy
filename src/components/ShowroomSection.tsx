import React from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Clock,
  Truck,
  Instagram,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { BRAND_INFO, Lang, TRANSLATIONS } from '../data/divoraData';

interface ShowroomSectionProps {
  lang: Lang;
}

export const ShowroomSection: React.FC<ShowroomSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].showroom;

  const mapQuery = encodeURIComponent('Elbishbishy Street New Damietta Egypt');
  const mapOpenUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  return (
    <section id="showroom" className="relative bg-[#FAFAFA] py-20 sm:py-28 border-t border-zinc-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12">
          <p className="mb-2 inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.25em] text-purple-700 uppercase">
            <MapPin className="h-3.5 w-3.5" />
            <span>{t.eyebrow}</span>
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-zinc-950">
            {t.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-zinc-600">
            {t.subtitle}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-stretch">
          {/* Showroom Photo + Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7 overflow-hidden rounded-3xl bg-white border border-zinc-200 p-3 shadow-sm flex flex-col justify-between"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-zinc-100">
              <img
                src="/images/hero-showroom.jpg"
                alt="DIVORA New Damietta Showroom"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-purple-700 px-4 py-1.5 text-xs font-extrabold text-white">
                  DIVORA SHOWROOM • NEW DAMIETTA
                </span>
                <span className="rounded-full border border-white/25 bg-black/65 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                  Elbishbishy Street
                </span>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 pt-4 px-2 pb-2">
              {[t.feature1, t.feature2, t.feature3].map((feat) => (
                <div
                  key={feat}
                  className="flex items-center gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-xs font-bold text-zinc-800"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-purple-600" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Info & Interactive Map Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08 }}
            className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-white border border-zinc-200 p-6 shadow-sm space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-500">{t.addressLabel}</p>
                  <p className="text-base font-extrabold text-zinc-950">{t.addressValue}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-500">{t.hoursLabel}</p>
                  <p className="text-sm sm:text-base font-bold text-zinc-950">{t.hoursValue}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <Truck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-500">{t.shippingLabel}</p>
                  <p className="text-sm font-semibold text-zinc-700">{t.shippingValue}</p>
                </div>
              </div>
            </div>

            {/* Clean Light OpenStreetMap Embed */}
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 h-44">
              <iframe
                title="DIVORA New Damietta Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=31.6500%2C31.4250%2C31.6950%2C31.4550&layer=mapnik"
                className="h-full w-full"
                loading="lazy"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-zinc-950 px-4 py-3 text-xs sm:text-sm font-extrabold text-white transition hover:bg-purple-700"
              >
                <Instagram className="h-4 w-4" />
                <span>{t.dmBtn}</span>
              </a>
              <a
                href={mapOpenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-zinc-300 bg-zinc-50 px-4 py-3 text-xs sm:text-sm font-bold text-zinc-900 transition hover:border-purple-500 hover:bg-purple-50"
              >
                <span>{t.mapBtn}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
