import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const InteractiveBackdrop = () => {
  const canvasRef = useRef(null);
  const { scrollYProgress } = useScroll();

  const glowTopY = useTransform(scrollYProgress, [0, 1], ['-8%', '32%']);
  const glowTopX = useTransform(scrollYProgress, [0, 0.5, 1], ['22%', '68%', '30%']);
  const glowBottomY = useTransform(scrollYProgress, [0, 1], ['62%', '14%']);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = null;
    let width = 0;
    let height = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let nodes = [];

    const initNodes = () => {
      const count = width < 768 ? 26 : 54;
      nodes = Array.from({ length: count }, () => {
        const layer = Math.random() > 0.35 ? 1 : 0.45;
        const hx = Math.random() * width;
        const hy = Math.random() * height;
        return {
          hx,
          hy,
          x: width * 0.5 + (Math.random() - 0.5) * width * 1.1,
          y: height * 0.5 + (Math.random() - 0.5) * height * 1.1,
          vx: (Math.random() - 0.5) * 0.36,
          vy: (Math.random() - 0.5) * 0.36,
          r: (Math.random() * 1.3 + 0.9) * (layer === 1 ? 1.1 : 0.85),
          layer,
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      scrollVelocity *= 0.88;
      const clampedVel = Math.max(-22, Math.min(22, scrollVelocity));

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];

        if (!reducedMotion) {
          n.hx += (Math.random() - 0.5) * 0.22;
          n.hy += -clampedVel * 0.14 * n.layer;

          if (n.hx < -10) n.hx = width + 10;
          if (n.hx > width + 10) n.hx = -10;
          if (n.hy < -10) n.hy = height + 10;
          if (n.hy > height + 10) n.hy = -10;

          n.vx += (n.hx - n.x) * 0.015;
          n.vy += (n.hy - n.y) * 0.015;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 28 && dist < 185) {
              const pull = ((185 - dist) / 185) * 0.22 * n.layer;
              n.vx += (dx / dist) * pull;
              n.vy += (dy / dist) * pull;
            }
          }

          n.vx *= 0.86;
          n.vy *= 0.86;
          n.x += n.vx;
          n.y += n.vy;
        } else {
          n.x = n.hx;
          n.y = n.hy;
        }

        if (!reducedMotion && Math.abs(clampedVel) > 1.2) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(n.x, n.y + clampedVel * 0.55 * n.layer);
          ctx.strokeStyle = `rgba(96, 165, 250, ${0.24 * n.layer})`;
          ctx.lineWidth = n.r * 0.85;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle =
          n.layer === 1 ? 'rgba(96, 165, 250, 0.34)' : 'rgba(34, 211, 238, 0.18)';
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j += 1) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(148, 163, 184, ${(1 - dist / 130) * 0.11})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const pDist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (pDist < 175) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(96, 165, 250, ${(1 - pDist / 175) * 0.34})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      if (!reducedMotion) {
        animationFrameId = window.requestAnimationFrame(draw);
      }
    };

    const onMouseMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onMouseLeave = () => {
      pointer.active = false;
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      scrollVelocity += (currentY - lastScrollY) * 0.24;
      lastScrollY = currentY;
    };

    resize();
    draw();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#09090b]">
      {/* Subtle architectural grid overlay */}
      <div className="absolute inset-0 subtle-grid-bg opacity-45 [mask-image:radial-gradient(ellipse_at_50%_30%,black_30%,transparent_80%)]" />

      {/* Atmospheric ambient glows */}
      <motion.div
        style={{ top: glowTopY, left: glowTopX }}
        className="absolute w-[620px] h-[620px] -translate-x-1/2 rounded-full bg-blue-600/12 blur-[150px]"
      />
      <motion.div
        style={{ top: glowBottomY, right: '6%' }}
        className="absolute w-[480px] h-[480px] rounded-full bg-cyan-500/10 blur-[150px]"
      />
      <div className="absolute bottom-[-140px] left-[8%] w-[420px] h-[420px] rounded-full bg-emerald-500/8 blur-[150px]" />

      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
};

export default InteractiveBackdrop;
