import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * ParticleContact — Interactive Particle Typography
 * - Assembles completely BEFORE reaching viewport center (start: "top 92%", end: "top 52%")
 * - Remains fully formed & readable while hovering/interacting
 * - Soft localized cursor repulsion field + damped spring return (touch ripple on mobile)
 * - Optional downward dispersion exit ONLY when scrolling past the section (reversible)
 * - Palette: #FCFBF9 background, #514753 main particles, #A38CB4 accent particles
 */
export default function ParticleContact({
  text = 'Happy Birthday, Seerat.',
  enableExitFlow = false,
  reducedMotion = false,
}) {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;

    const section = sectionRef.current;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!section || !container || !canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    let particles = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;

    // Scroll-controlled state (deterministic, zero React re-renders)
    const scrollState = {
      assemble: 1, // 0 = scattered entry, 1 = 100% formed
      exit: 0,     // 0 = formed, 1 = dispersed downward
    };

    const pointer = {
      x: -9999,
      y: -9999,
      radius: isMobile ? 65 : 82,
      active: false,
    };

    const buildParticles = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(130, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const fontSize = Math.max(24, Math.min(64, Math.floor(width / (text.length * 0.5))));
      ctx.font = `italic 500 ${fontSize}px "Cormorant Garamond", Georgia, serif`;
      ctx.fillStyle = '#514753';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, width / 2, height / 2);

      const data = ctx.getImageData(0, 0, width, height).data;
      particles = [];
      const step = isMobile ? 4 : 3;

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const alpha = data[(y * width + x) * 4 + 3];
          if (alpha > 110) {
            const idx = particles.length;
            const s1 = Math.sin(idx * 12.9898) * 43758.5453;
            const r1 = s1 - Math.floor(s1);
            const s2 = Math.sin(idx * 78.233) * 43758.5453;
            const r2 = s2 - Math.floor(s2);

            particles.push({
              ox: x,
              oy: y,
              x,
              y,
              vx: 0,
              vy: 0,
              entryX: (r1 - 0.5) * 90,
              entryY: -35 - r2 * 65,
              exitX: (r1 - 0.5) * 110,
              exitY: 75 + r2 * 130,
              size: isMobile ? 1.35 : 1.65,
              color: idx % 4 === 0 ? '#A38CB4' : '#514753',
              baseAlpha: Math.min(1, alpha / 255),
            });
          }
        }
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    buildParticles();

    // GSAP ScrollTrigger ONLY for pre-center assembly & post-section downward exit
    const ctxGsap = gsap.context(() => {
      gsap.fromTo(
        scrollState,
        { assemble: 0 },
        {
          assemble: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 92%',
            end: 'top 52%',
            scrub: 0.65,
          },
        }
      );

      if (enableExitFlow) {
        gsap.fromTo(
          scrollState,
          { exit: 0 },
          {
            exit: 1,
            ease: 'power2.in',
            scrollTrigger: {
              trigger: section,
              start: 'bottom 58%',
              end: 'bottom 15%',
              scrub: 0.75,
            },
          }
        );
      }
    }, sectionRef);

    let resizeTimer = null;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(buildParticles, 160);
    };
    window.addEventListener('resize', onResize);

    // Desktop soft repulsion
    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onMouseLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    // Mobile subtle touch ripple
    const onTouch = (e) => {
      if (!e.touches || !e.touches[0]) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.touches[0].clientX - rect.left;
      pointer.y = e.touches[0].clientY - rect.top;
      pointer.active = true;
    };

    const onTouchEnd = () => {
      pointer.active = false;
    };

    canvas.addEventListener('mousemove', onMouseMove, { passive: true });
    canvas.addEventListener('mouseleave', onMouseLeave);
    canvas.addEventListener('touchstart', onTouch, { passive: true });
    canvas.addEventListener('touchmove', onTouch, { passive: true });
    canvas.addEventListener('touchend', onTouchEnd);

    const render = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const entryScatter = 1 - scrollState.assemble;
      const exitScatter = scrollState.exit;
      const globalAlpha = Math.max(0, (0.25 + 0.75 * scrollState.assemble) * (1 - exitScatter * 0.85));

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Target home position adjusted smoothly by entrance & exit scroll progress
        const targetX = p.ox + p.entryX * entryScatter + p.exitX * exitScatter;
        const targetY = p.oy + p.entryY * entryScatter + p.exitY * exitScatter;

        // Localized soft repulsion field while formed
        if (pointer.active && scrollState.assemble > 0.7 && exitScatter < 0.3) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < pointer.radius && dist > 0.001) {
            const strength = (pointer.radius - dist) / pointer.radius;
            const angle = Math.atan2(dy, dx);
            const push = strength * strength * (isMobile ? 4.5 : 6.2);
            p.vx += Math.cos(angle) * push;
            p.vy += Math.sin(angle) * push;
          }
        }

        // Damped spring return to target home position
        p.vx += (targetX - p.x) * 0.11;
        p.vy += (targetY - p.y) * 0.11;
        p.vx *= 0.84;
        p.vy *= 0.84;

        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.baseAlpha * globalAlpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
      canvas.removeEventListener('touchstart', onTouch);
      canvas.removeEventListener('touchmove', onTouch);
      canvas.removeEventListener('touchend', onTouchEnd);
      ctxGsap.revert();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [text, enableExitFlow, reducedMotion]);

  if (reducedMotion) {
    return (
      <div className="py-16 text-center bg-[#FCFBF9]">
        <h2 className="font-editorial-italic text-4xl sm:text-5xl text-[#514753]">{text}</h2>
      </div>
    );
  }

  return (
    <div ref={sectionRef} className="w-full flex flex-col items-center bg-[#FCFBF9]">
      <div
        ref={containerRef}
        aria-label={text}
        className="relative w-full max-w-5xl h-32 sm:h-40 flex items-center justify-center select-none"
      >
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>
      <span className="font-mono-meta text-[10px] tracking-[0.2em] uppercase text-[#87788D] hidden md:inline">
        hover softly across the letters
      </span>
    </div>
  );
}
