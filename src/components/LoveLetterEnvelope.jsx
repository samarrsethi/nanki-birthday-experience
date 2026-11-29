import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteContent } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

/**
 * LoveLetterEnvelope — Kinetic Typography -> Lavender Particles -> Physical Envelope -> Paper Extraction
 * Deterministic scroll-scrubbed sequence (100% reversible):
 * 1. "Happy Birthday," reveals via smooth horizontal text mask; "Seerat." enters beneath in italic serif
 * 2. Typography dissolves into deterministic Canvas lavender particles (#C5B6CC / #87788D / #514753)
 * 3. Particles guide into the exact silhouette of a stationery envelope (outline + diagonal V-flap)
 * 4. Particle envelope transitions seamlessly into the solid physical paper envelope
 * 5. Flap opens in 3D, paper slides upward ABOVE the envelope (zIndex 35), envelope disappears
 * 6. Opening lines reveal progressively, then pinned scene releases into natural letter scrolling
 */
export default function LoveLetterEnvelope({ reducedMotion = false }) {
  const pinSectionRef = useRef(null);
  const canvasRef = useRef(null);
  const introTitleRef = useRef(null);
  const line1MaskRef = useRef(null);
  const line2MaskRef = useRef(null);
  const envelopeShellRef = useRef(null);
  const flapRef = useRef(null);
  const paperRef = useRef(null);
  const sealRef = useRef(null);
  const lineRefs = useRef([]);

  const { eyebrow, heading, salutation, openingLines, remainingParagraphs, signoff } =
    siteContent.loveLetter;

  useEffect(() => {
    if (reducedMotion || !pinSectionRef.current) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];

    // Sample deterministic start (Typography) and target (Envelope) particle coordinates
    const buildParticlePairs = () => {
      const stageRect = pinSectionRef.current.getBoundingClientRect();
      width = Math.max(320, Math.floor(stageRect.width));
      height = Math.max(380, Math.floor(stageRect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // 1. Sample text pixels for "Happy Birthday," + "Seerat."
      const offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      const octx = offscreen.getContext('2d');

      const centerY = height * 0.5;
      const line1Size = Math.max(28, Math.min(62, width * 0.055));
      const line2Size = Math.max(36, Math.min(82, width * 0.075));

      octx.fillStyle = '#514753';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.font = `400 ${line1Size}px "Cormorant Garamond", Georgia, serif`;
      octx.fillText('Happy Birthday,', width / 2, centerY - line1Size * 0.65);

      octx.font = `italic 500 ${line2Size}px "Cormorant Garamond", Georgia, serif`;
      octx.fillText('Seerat.', width / 2, centerY + line2Size * 0.45);

      const textData = octx.getImageData(0, 0, width, height).data;
      const textPoints = [];
      const step = isMobile ? 6 : 4;

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const alpha = textData[(y * width + x) * 4 + 3];
          if (alpha > 110) {
            textPoints.push({ x, y });
          }
        }
      }

      // 2. Build envelope silhouette target points matching the physical envelope dimensions
      const envW = isMobile ? 300 : width < 1024 ? 400 : 460;
      const envH = isMobile ? 195 : width < 1024 ? 245 : 275;
      const envLeft = (width - envW) / 2;
      const envTop = centerY - envH / 2 + 24;

      octx.clearRect(0, 0, width, height);
      octx.strokeStyle = '#514753';
      octx.lineWidth = isMobile ? 3 : 4;
      // Outer envelope rectangle
      octx.strokeRect(envLeft, envTop, envW, envH);
      // Top V-flap lines
      octx.beginPath();
      octx.moveTo(envLeft, envTop);
      octx.lineTo(envLeft + envW / 2, envTop + envH * 0.56);
      octx.lineTo(envLeft + envW, envTop);
      // Bottom pocket diagonal folds
      octx.moveTo(envLeft, envTop + envH);
      octx.lineTo(envLeft + envW * 0.36, envTop + envH * 0.46);
      octx.moveTo(envLeft + envW, envTop + envH);
      octx.lineTo(envLeft + envW * 0.64, envTop + envH * 0.46);
      octx.stroke();

      const envData = octx.getImageData(0, 0, width, height).data;
      const envPoints = [];
      const envStep = isMobile ? 5 : 3;

      for (let y = Math.floor(envTop - 4); y < Math.ceil(envTop + envH + 4); y += envStep) {
        for (let x = Math.floor(envLeft - 4); x < Math.ceil(envLeft + envW + 4); x += envStep) {
          if (x < 0 || y < 0 || x >= width || y >= height) continue;
          const alpha = envData[(y * width + x) * 4 + 3];
          if (alpha > 90) {
            envPoints.push({ x, y });
          }
        }
      }

      // Pair points deterministically (cap count for smooth 60fps mobile/desktop)
      const maxCount = isMobile ? 240 : 620;
      const count = Math.min(maxCount, Math.max(textPoints.length, envPoints.length));
      const palette = ['#C5B6CC', '#9E8CA8', '#87788D', '#514753'];

      particles = [];
      for (let i = 0; i < count; i++) {
        const tp = textPoints[Math.floor((i / count) * textPoints.length)] || { x: width / 2, y: centerY };
        const ep = envPoints[Math.floor((i / count) * envPoints.length)] || { x: width / 2, y: centerY };
        // Deterministic pseudo-random arc offsets based on index
        const seed1 = Math.sin(i * 12.9898) * 43758.5453;
        const r1 = seed1 - Math.floor(seed1);
        const seed2 = Math.sin(i * 78.233) * 43758.5453;
        const r2 = seed2 - Math.floor(seed2);

        particles.push({
          sx: tp.x,
          sy: tp.y,
          tx: ep.x,
          ty: ep.y,
          arcX: (r1 - 0.5) * (isMobile ? 48 : 85),
          arcY: (r2 - 0.5) * (isMobile ? 40 : 70),
          depth: 0.7 + r1 * 0.75,
          size: (isMobile ? 1.4 : 1.75) * (0.8 + r2 * 0.5),
          color: palette[i % palette.length],
        });
      }
    };

    buildParticlePairs();

    // Deterministic render helper driven by morphProgress [0..1] and canvasOpacity [0..1]
    const renderParticles = (morphProgress, canvasAlpha) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      if (canvasAlpha <= 0.01) return;

      // Smooth cubic ease
      const t =
        morphProgress < 0.5
          ? 4 * morphProgress * morphProgress * morphProgress
          : 1 - Math.pow(-2 * morphProgress + 2, 3) / 2;
      const arc = Math.sin(morphProgress * Math.PI);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const x = p.sx + (p.tx - p.sx) * t + p.arcX * arc;
        const y = p.sy + (p.ty - p.sy) * t + p.arcY * arc;
        const radius = p.size * (1 + arc * 0.35 * p.depth);

        ctx.fillStyle = p.color;
        ctx.globalAlpha = canvasAlpha * (0.65 + 0.35 * (1 - arc * 0.3));
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const particleState = { morph: 0, alpha: 0 };

    const ctxGsap = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinSectionRef.current,
          start: 'top top',
          end: isMobile ? '+=230%' : '+=290%',
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          onRefresh: () => {
            buildParticlePairs();
            renderParticles(particleState.morph, particleState.alpha);
          },
        },
      });

      // Initial states
      gsap.set(line1MaskRef.current, { clipPath: 'inset(0 100% 0 0)', opacity: 1 });
      gsap.set(line2MaskRef.current, { yPercent: 105, opacity: 0 });
      gsap.set(envelopeShellRef.current, { opacity: 0, scale: 0.96, y: 0 });
      gsap.set(paperRef.current, { y: 16, scale: 0.78, opacity: 0, zIndex: 6 });

      // STEP 1 & 2 (0.00 -> 0.16): Reveal "Happy Birthday," horizontally + "Seerat." italic serif
      tl.to(
        line1MaskRef.current,
        { clipPath: 'inset(0 0% 0 0)', duration: 0.1, ease: 'power2.out' },
        0
      ).to(
        line2MaskRef.current,
        { yPercent: 0, opacity: 1, duration: 0.1, ease: 'power3.out' },
        0.05
      );

      // STEP 3 & 4 (0.18 -> 0.28): Typography dissolves into dense lavender particles
      tl.to(
        introTitleRef.current,
        { opacity: 0, scale: 0.98, duration: 0.09, ease: 'power2.in' },
        0.18
      ).to(
        particleState,
        {
          alpha: 1,
          duration: 0.09,
          onUpdate: () => renderParticles(particleState.morph, particleState.alpha),
        },
        0.18
      );

      // STEP 5 & 6 (0.24 -> 0.44): Particles deterministically morph into stationery envelope shape
      tl.to(
        particleState,
        {
          morph: 1,
          duration: 0.2,
          ease: 'none',
          onUpdate: () => renderParticles(particleState.morph, particleState.alpha),
        },
        0.24
      );

      // STEP 7 (0.44 -> 0.54): Particle envelope transitions seamlessly into solid paper envelope
      tl.to(
        particleState,
        {
          alpha: 0,
          duration: 0.09,
          onUpdate: () => renderParticles(particleState.morph, particleState.alpha),
        },
        0.44
      ).to(
        envelopeShellRef.current,
        { opacity: 1, scale: 1, duration: 0.1, ease: 'power2.out' },
        0.44
      );

      // STEP 8 (0.54 -> 0.78): Wax seal fades, flap opens, paper rises ABOVE envelope, envelope disappears
      tl.to(sealRef.current, { opacity: 0, scale: 0.7, duration: 0.06 }, 0.54)
        .to(
          flapRef.current,
          {
            rotateX: -180,
            duration: 0.12,
            ease: 'power2.inOut',
            onUpdate: function () {
              if (flapRef.current) {
                flapRef.current.style.zIndex = this.progress() > 0.45 ? '1' : '15';
              }
            },
          },
          0.55
        )
        .to(
          paperRef.current,
          {
            y: -48,
            scale: 0.94,
            opacity: 1,
            duration: 0.14,
            ease: 'power2.out',
            onStart: () => {
              if (paperRef.current) paperRef.current.style.zIndex = '6';
            },
            onComplete: () => {
              if (paperRef.current) paperRef.current.style.zIndex = '35';
            },
            onReverseComplete: () => {
              if (paperRef.current) paperRef.current.style.zIndex = '6';
            },
          },
          0.64
        )
        .to(
          envelopeShellRef.current,
          {
            opacity: 0,
            scale: 0.85,
            y: 90,
            duration: 0.12,
            ease: 'power2.inOut',
          },
          0.74
        )
        .to(
          paperRef.current,
          {
            y: 12,
            scale: 1,
            duration: 0.12,
            ease: 'power3.out',
            onStart: () => {
              if (paperRef.current) paperRef.current.style.zIndex = '35';
            },
          },
          0.75
        );

      // STEP 9 (0.82 -> 0.96): Opening lines reveal progressively, then hold cleanly
      const lines = lineRefs.current.filter(Boolean);
      if (lines.length > 0) {
        tl.fromTo(
          lines,
          { opacity: 0.28, y: 8 },
          { opacity: 1, y: 0, stagger: 0.03, duration: 0.12, ease: 'power2.out' },
          0.82
        );
      }
      tl.to({}, { duration: 0.04 }, 0.96);
    }, pinSectionRef);

    return () => ctxGsap.revert();
  }, [reducedMotion]);

  return (
    <section id="love-letter" className="relative bg-[#FCFBF9] text-[#514753]">
      {/* Pinned Kinetic Typography -> Particle Morph -> Envelope -> Paper Extraction Stage */}
      <div
        ref={pinSectionRef}
        className="relative min-h-[100svh] w-full flex flex-col items-center justify-center px-5 pt-20 pb-8 overflow-hidden"
      >
        {/* Deterministic Canvas Particle Overlay */}
        {!reducedMotion && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none z-20"
          />
        )}

        {/* Top Section Eyebrow */}
        <div className="text-center mb-10 sm:mb-14 space-y-2 relative z-40">
          <span className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#87788D] block">
            {eyebrow}
          </span>
          <h2 className="font-editorial text-2xl sm:text-4xl text-[#514753]">{heading}</h2>
        </div>

        {/* Center Stage */}
        <div className="relative w-full max-w-2xl h-[360px] sm:h-[400px] md:h-[420px] flex items-center justify-center envelope-perspective">
          {/* Kinetic Intro Typography (dissolves into particles) */}
          {!reducedMotion && (
            <div
              ref={introTitleRef}
              className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none z-30 select-none"
            >
              <div ref={line1MaskRef} className="font-editorial text-4xl sm:text-5xl md:text-6xl text-[#514753]">
                Happy Birthday,
              </div>
              <div className="overflow-hidden mt-1">
                <div
                  ref={line2MaskRef}
                  className="font-editorial-italic text-5xl sm:text-6xl md:text-7xl text-[#514753]"
                >
                  Seerat.
                </div>
              </div>
            </div>
          )}

          {/* Emerging Paper Sheet */}
          <div
            ref={paperRef}
            style={{ zIndex: reducedMotion ? 35 : 6 }}
            className="absolute left-1/2 -translate-x-1/2 w-[290px] sm:w-[440px] md:w-[540px] bg-[#FCFBF9] border border-[#C5B6CC]/65 p-6 sm:p-9 md:p-11 shadow-[0_24px_60px_-12px_rgba(81,71,83,0.16)]"
          >
            <p
              ref={(el) => (lineRefs.current[0] = el)}
              className="font-editorial-italic text-2xl sm:text-3xl text-[#514753] mb-4"
            >
              {salutation}
            </p>

            <div className="space-y-3.5">
              {openingLines.map((line, idx) => (
                <p
                  key={idx}
                  ref={(el) => (lineRefs.current[idx + 1] = el)}
                  className="text-sm sm:text-base md:text-[17px] leading-[1.75] text-[#514753]"
                >
                  {line}
                </p>
              ))}
            </div>
          </div>

          {/* Physical Paper Envelope */}
          <div
            ref={envelopeShellRef}
            className="relative w-[300px] sm:w-[400px] md:w-[460px] h-[195px] sm:h-[245px] md:h-[275px] preserve-3d pointer-events-none"
          >
            <div
              className="absolute inset-0 bg-[#E6DCEB] border border-[#C5B6CC]/70 shadow-[0_20px_50px_rgba(81,71,83,0.12)]"
              style={{ zIndex: 1 }}
            />

            <div style={{ zIndex: 10 }} className="absolute inset-0 overflow-hidden">
              <div
                className="absolute inset-0 bg-[#F4F0F5] border-t border-[#C5B6CC]/50"
                style={{
                  clipPath: 'polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)',
                }}
              />
              <div
                className="absolute inset-0 bg-[#E6DCEB]/80"
                style={{
                  clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
                }}
              />
            </div>

            <div
              ref={flapRef}
              style={{
                zIndex: 15,
                transformOrigin: 'top center',
              }}
              className="absolute top-0 left-0 right-0 h-[56%] preserve-3d"
            >
              <div
                className="w-full h-full bg-[#ECE4F1] border-b border-[#C5B6CC]/60 shadow-sm"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                }}
              />
            </div>

            <div
              ref={sealRef}
              style={{ zIndex: 18 }}
              className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#C5B6CC] border border-[#FCFBF9] shadow-md flex items-center justify-center"
            >
              <span className="font-editorial-italic text-sm text-[#FCFBF9]">s</span>
            </div>
          </div>
        </div>
      </div>

      {/* Natural Scroll Continuation */}
      <div className="relative z-20 max-w-[540px] mx-auto px-5 pb-24 -mt-10 sm:-mt-14">
        <div className="bg-[#FCFBF9] border border-[#C5B6CC]/65 p-6 sm:p-9 md:p-11 shadow-[0_24px_60px_-12px_rgba(81,71,83,0.12)] space-y-5">
          {remainingParagraphs.map((para, idx) => (
            <p
              key={idx}
              className="text-sm sm:text-base md:text-[17px] leading-[1.75] text-[#514753]"
            >
              {para}
            </p>
          ))}

          <div className="pt-6 border-t border-[#E6DCEB] flex items-center justify-between">
            <span className="font-editorial-italic text-2xl text-[#514753]">{signoff}</span>
            <span className="font-mono-meta text-[10px] tracking-[0.18em] uppercase text-[#87788D]">
              {siteContent.birthdayDate}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
