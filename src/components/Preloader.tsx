import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DivoraLogo } from './DivoraLogo';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 1150;

    let rafId = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          setTimeout(onComplete, 420);
        }, 140);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white text-zinc-950"
        >
          <div className="pointer-events-none absolute inset-0 cyber-grid opacity-60" />
          <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-purple-200/50 blur-[120px]" />

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="relative z-10 flex flex-col items-center gap-6"
          >
            <DivoraLogo size="lg" variant="dark" />

            <div className="flex flex-col items-center gap-2">
              <div className="h-[2px] w-56 overflow-hidden rounded-full bg-zinc-200">
                <motion.div
                  className="h-full bg-gradient-to-r from-zinc-950 via-purple-600 to-violet-700"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex w-56 items-center justify-between text-[11px] font-bold tracking-[0.22em] text-zinc-500 uppercase">
                <span>NEW DAMIETTA</span>
                <span>{String(progress).padStart(2, '0')}%</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
