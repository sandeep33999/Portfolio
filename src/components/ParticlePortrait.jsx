import { useEffect, useRef, useState } from 'react';

const ParticlePortrait = ({ src, alt }) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const shatterTriggerRef = useRef(null);
  const settledRef = useRef(false);
  const [settled, setSettled] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || !src) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      return undefined;
    }

    const updateSettled = (next) => {
      if (settledRef.current !== next) {
        settledRef.current = next;
        setSettled(next);
      }
    };

    let animationId = null;
    let width = 0;
    let height = 0;
    let particles = [];
    const pointer = { x: -9999, y: -9999, active: false };
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    const buildParticles = () => {
      if (!img.complete || img.naturalWidth === 0) return;

      const rect = container.getBoundingClientRect();
      width = Math.max(260, Math.round(rect.width));
      height = Math.max(280, Math.round(rect.height));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      const octx = offscreen.getContext('2d');

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const boxRatio = width / height;
      let drawW = width;
      let drawH = height;
      let offsetX = 0;
      let offsetY = 0;

      if (imgRatio > boxRatio) {
        drawW = height * imgRatio;
        offsetX = (width - drawW) / 2;
      } else {
        drawH = width / imgRatio;
        offsetY = (height - drawH) / 2;
      }

      octx.drawImage(img, offsetX, offsetY, drawW, drawH);
      const imageData = octx.getImageData(0, 0, width, height).data;

      const gap = 4;
      const nextParticles = [];

      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const i = (y * width + x) * 4;
          const a = imageData[i + 3];
          if (a < 40) continue;

          const r = imageData[i];
          const g = imageData[i + 1];
          const b = imageData[i + 2];

          const angle = Math.random() * Math.PI * 2;
          const radius = 100 + Math.random() * 220;

          nextParticles.push({
            tx: x,
            ty: y,
            x: x + Math.cos(angle) * radius,
            y: y + Math.sin(angle) * radius,
            vx: (Math.random() - 0.5) * 4,
            vy: (Math.random() - 0.5) * 4,
            color: `rgb(${r},${g},${b})`,
            size: gap * 0.9,
            ease: 0.065 + Math.random() * 0.045,
          });
        }
      }

      particles = nextParticles;
      updateSettled(false);
    };

    const scatterParticles = () => {
      updateSettled(false);
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const angle = Math.random() * Math.PI * 2;
        const burst = 6 + Math.random() * 16;
        p.vx += Math.cos(angle) * burst;
        p.vy += Math.sin(angle) * burst;
      }
    };

    shatterTriggerRef.current = scatterParticles;

    const animate = () => {
      if (!settledRef.current) {
        ctx.clearRect(0, 0, width, height);

        let maxOffset = 0;

        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            const radius = 78;
            if (dist < radius && dist > 0.5) {
              const force = ((radius - dist) / radius) * 5.6;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          const ax = (p.tx - p.x) * p.ease;
          const ay = (p.ty - p.y) * p.ease;
          p.vx = (p.vx + ax) * 0.82;
          p.vy = (p.vy + ay) * 0.82;
          p.x += p.vx;
          p.y += p.vy;

          const diff = Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y);
          if (diff > maxOffset) maxOffset = diff;

          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }

        if (!pointer.active && maxOffset < 1.1 && particles.length > 0) {
          updateSettled(true);
        }
      }

      animationId = window.requestAnimationFrame(animate);
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      updateSettled(false);
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    img.onload = () => {
      buildParticles();
      if (!animationId) animate();
    };
    if (img.complete) {
      buildParticles();
      animate();
    }

    const onResize = () => buildParticles();
    window.addEventListener('resize', onResize);
    canvas.addEventListener('mousemove', onPointerMove);
    canvas.addEventListener('mouseleave', onPointerLeave);

    return () => {
      if (animationId) window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('mousemove', onPointerMove);
      canvas.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [src]);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[440px] aspect-[4/4.3] rounded-3xl panel-surface p-3 overflow-hidden"
    >
      <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#0f1016] ring-1 ring-white/10">
        <img
          src={src}
          alt={alt}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 pointer-events-none ${
            settled ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <canvas
          ref={canvasRef}
          onClick={() => shatterTriggerRef.current && shatterTriggerRef.current()}
          className={`relative z-10 w-full h-full block cursor-crosshair transition-opacity ${
            settled ? 'opacity-0 duration-500' : 'opacity-100 duration-150'
          }`}
        />
      </div>
    </div>
  );
};

export default ParticlePortrait;
