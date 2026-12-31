import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Refined ambient depth layer + live scroll-progress rail.
 * Dark mode combines obsidian architectural hairlines, whisper-quiet multi-hue
 * atmospheric mist, pointer-tracking spotlight, and a subtle scan gleam.
 */
const ThemeAtmosphere = () => {
  const [cursor, setCursor] = useState({ x: 60, y: 20 });
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (!window.matchMedia('(hover: hover)').matches) return undefined;

    let rafId = null;
    const onMove = (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        setCursor({
          x: Math.round((e.clientX / window.innerWidth) * 100),
          y: Math.round((e.clientY / window.innerHeight) * 100),
        });
        rafId = null;
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Luminous scroll progress rail fixed along the viewport top */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="pointer-events-none fixed top-0 left-0 right-0 h-[2px] z-50 bg-[#0c0d10] dark:bg-gradient-to-r dark:from-sky-400 dark:via-indigo-300 dark:to-violet-300 opacity-85"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-0 dark:opacity-100 transition-opacity duration-500"
      >
        {/* Whisper-quiet multi-hue atmospheric mist on obsidian */}
        <div
          className="dark-aurora-a absolute -top-40 left-[18%] w-[62vw] h-[52vh] rounded-full blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, rgba(56, 189, 248, 0.085) 0%, rgba(139, 92, 246, 0.04) 45%, transparent 72%)',
          }}
        />
        <div
          className="dark-aurora-b absolute bottom-[-14%] right-[4%] w-[48vw] h-[48vh] rounded-full blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, rgba(56, 189, 248, 0.04) 50%, transparent 74%)',
          }}
        />

        {/* Architectural hairline grid */}
        <div className="dark-grid-layer absolute inset-0" />

        {/* Interactive pointer-tracking cool spotlight */}
        <div
          className="absolute inset-0 transition-[background] duration-300 ease-out"
          style={{
            background: `radial-gradient(560px circle at ${cursor.x}% ${cursor.y}%, rgba(125, 211, 252, 0.048), transparent 68%)`,
          }}
        />

        {/* Slow subtle horizontal scan gleam */}
        <div
          className="dark-scan-beam absolute left-0 right-0 h-[1px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 5%, rgba(125, 211, 252, 0.22) 50%, transparent 95%)',
          }}
        />
      </div>
    </>
  );
};

export default ThemeAtmosphere;
