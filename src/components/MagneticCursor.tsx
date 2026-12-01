import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useScroll } from 'framer-motion';

export const MagneticCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { damping: 28, stiffness: 320, mass: 0.45 });
  const smoothY = useSpring(cursorY, { damping: 28, stiffness: 320, mass: 0.45 });

  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    setEnabled(isFinePointer);
    if (!isFinePointer) return;

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, select, [data-cursor="pointer"]')
      );
      setHoveringInteractive(interactive);
    };

    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Top scroll progress hairline */}
      <motion.div
        style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
        className="fixed top-0 left-0 right-0 z-[80] h-[2.5px] bg-gradient-to-r from-zinc-950 via-purple-600 to-violet-700"
      />

      {enabled && (
        <motion.div
          style={{
            translateX: smoothX,
            translateY: smoothY,
          }}
          animate={{
            width: hoveringInteractive ? 42 : 20,
            height: hoveringInteractive ? 42 : 20,
            borderColor: hoveringInteractive
              ? 'rgba(124, 58, 237, 0.75)'
              : 'rgba(10, 10, 13, 0.35)',
            backgroundColor: hoveringInteractive
              ? 'rgba(124, 58, 237, 0.08)'
              : 'transparent',
          }}
          transition={{ duration: 0.15 }}
          className="pointer-events-none fixed top-0 left-0 z-[70] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px]"
        />
      )}
    </>
  );
};
