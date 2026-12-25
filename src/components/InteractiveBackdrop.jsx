import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const InteractiveBackdrop = () => {
  const canvasRef = useRef(null);
  const { scrollYProgress } = useScroll();

  const glowTopY = useTransform(scrollYProgress, [0, 1], ['-6%', '34%']);
  const glowTopX = useTransform(scrollYProgress, [0, 0.5, 1], ['22%', '68%', '30%']);
  const glowBottomY = useTransform(scrollYProgress, [0, 1], ['64%', '16%']);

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
      const count = width < 768 ? 28 : 58;
      nodes = Array.from({ length: count }, () => {
        const layer = Math.random() > 0.35 ? 1 : 0.45;
        const hx = Math.random() * width;
        const hy = Math.random() * height;
        return {
          hx,
          hy,
          x: width * 0.5 + (Math.random() - 0.5) * width * 1.1,
          y: height * 0.5 + (Math.random() - 0.5) * height * 1.1,
          vx: (Math.random() - 0.5) * 0.38,
          vy: (Math.random() - 0.5) * 0.38,
          r: (Math.random() * 1.4 + 1.0) * (layer === 1 ? 1.1 : 0.85),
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
          n.hx += (Math.random() - 0.5) * 0.24;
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
          ctx.strokeStyle = `rgba(21, 128, 61, ${0.18 * n.layer})`;
          ctx.lineWidth = n.r * 0.85;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle =
          n.layer === 1 ? 'rgba(21, 128, 61, 0.25)' : 'rgba(63, 63, 70, 0.20)';
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j += 1) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 125) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(63, 63, 70, ${(1 - dist / 125) * 0.13})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const pDist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (pDist < 170) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(21, 128, 61, ${(1 - pDist / 170) * 0.28})`;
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
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <motion.div
        style={{ top: glowTopY, left: glowTopX }}
        className="absolute w-[620px] h-[620px] -translate-x-1/2 rounded-full bg-white/50 blur-[140px]"
      />
      <motion.div
        style={{ top: glowBottomY, right: '8%' }}
        className="absolute w-[480px] h-[480px] rounded-full bg-emerald-200/40 blur-[140px]"
      />

      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
};

export default InteractiveBackdrop;
