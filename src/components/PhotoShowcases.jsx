import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteContent, getPhotoById } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

/**
 * PhotoShowcases — Scroll-Controlled Cinematic Memory Slider
 * Inspired by the Smoothie Slider & Oat Milk hero-object motion references:
 * - Full-screen 100svh pinned stage controlled purely by natural scrolling (scrub)
 * - Synchronized photograph 3D movement, masked title reveal, letter-spacing shift,
 *   and smooth Pearl & Lilac background color transitions
 * - Fully reversible when scrolling backward
 * - Mobile-first shorter pin distance & reduced-motion fallback
 */
export default function PhotoShowcases({ reducedMotion = false }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const photoRefs = useRef([]);
  const titleRefs = useRef([]);
  const metaRefs = useRef([]);
  const progressDotRefs = useRef([]);

  const scenes = siteContent.memorySlider || [];

  React.useEffect(() => {
    if (reducedMotion || !sectionRef.current || scenes.length === 0) return;

    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      const scrollDistance = isMobile
        ? `+=${scenes.length * 46}%`
        : `+=${scenes.length * 72}%`;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: scrollDistance,
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
        },
      });

      // Set initial stage background and scene states
      gsap.set(stageRef.current, { backgroundColor: scenes[0].bgColor });

      scenes.forEach((_, idx) => {
        const photoEl = photoRefs.current[idx];
        const titleEl = titleRefs.current[idx];
        const metaEl = metaRefs.current[idx];
        const dotEl = progressDotRefs.current[idx];

        if (idx === 0) {
          gsap.set(photoEl, { xPercent: 0, scale: 1, clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, zIndex: 20 });
          gsap.set(titleEl, { yPercent: 0, letterSpacing: '0em', opacity: 1 });
          gsap.set(metaEl, { y: 0, opacity: 1 });
          if (dotEl) gsap.set(dotEl, { scaleX: 1, opacity: 1 });
        } else {
          gsap.set(photoEl, {
            xPercent: isMobile ? 6 : 8,
            scale: 0.96,
            clipPath: 'inset(0% 0% 0% 100%)',
            opacity: 1,
            zIndex: 20 + idx,
          });
          gsap.set(titleEl, { yPercent: 105, letterSpacing: '0.04em', opacity: 0 });
          gsap.set(metaEl, { y: 14, opacity: 0 });
          if (dotEl) gsap.set(dotEl, { scaleX: 0.35, opacity: 0.35 });
        }
      });

      // Zero-blank-frame overlapping wipe transitions
      scenes.forEach((scene, idx) => {
        if (idx === scenes.length - 1) return;

        const nextScene = scenes[idx + 1];
        const currPhoto = photoRefs.current[idx];
        const currTitle = titleRefs.current[idx];
        const currMeta = metaRefs.current[idx];
        const currDot = progressDotRefs.current[idx];

        const nextPhoto = photoRefs.current[idx + 1];
        const nextTitle = titleRefs.current[idx + 1];
        const nextMeta = metaRefs.current[idx + 1];
        const nextDot = progressDotRefs.current[idx + 1];

        const t = idx * 1.0;

        // 1. Current photo stays visible underneath, scaling softly back as next photo wipes over it
        tl.to(
          currPhoto,
          {
            xPercent: isMobile ? -6 : -8,
            scale: 0.94,
            duration: 0.65,
            ease: 'power2.inOut',
          },
          t + 0.1
        )
          // Only fade outgoing photo AFTER incoming photo has completely wiped in
          .to(
            currPhoto,
            { opacity: 0, duration: 0.12 },
            t + 0.72
          )
          .to(
            currTitle,
            {
              yPercent: -105,
              letterSpacing: '0.03em',
              opacity: 0,
              duration: 0.45,
              ease: 'power2.in',
            },
            t + 0.1
          )
          .to(
            currMeta,
            {
              y: -12,
              opacity: 0,
              duration: 0.38,
              ease: 'power2.in',
            },
            t + 0.1
          )
          // 2. Smooth background accent shift
          .to(
            stageRef.current,
            {
              backgroundColor: nextScene.bgColor,
              duration: 0.68,
              ease: 'none',
            },
            t + 0.12
          )
          // 3. Incoming photo wipes cleanly OVER the outgoing photo (zero blank frames)
          .to(
            nextPhoto,
            {
              xPercent: 0,
              scale: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.68,
              ease: 'power3.out',
            },
            t + 0.12
          )
          // 4. Next title reveals from mask
          .to(
            nextTitle,
            {
              yPercent: 0,
              letterSpacing: '0em',
              opacity: 1,
              duration: 0.58,
              ease: 'power3.out',
            },
            t + 0.3
          )
          .to(
            nextMeta,
            {
              y: 0,
              opacity: 1,
              duration: 0.48,
              ease: 'power2.out',
            },
            t + 0.36
          );

        if (currDot && nextDot) {
          tl.to(currDot, { scaleX: 0.35, opacity: 0.35, duration: 0.4 }, t + 0.25).to(
            nextDot,
            { scaleX: 1, opacity: 1, duration: 0.4 },
            t + 0.35
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, scenes]);

  if (reducedMotion) {
    return (
      <section id="chapters" className="py-20 px-5 sm:px-8 bg-[#F4F0F5]">
        <div className="max-w-5xl mx-auto space-y-14">
          {scenes.map((sc) => {
            const p = getPhotoById(sc.photoId);
            return (
              <article key={sc.num} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className={`${p.ratio} max-h-[60vh] mx-auto overflow-hidden bg-[#FCFBF9] p-2 border border-[#C5B6CC]/60`}>
                  <img src={p.src} alt={sc.title} className="w-full h-full object-cover" style={{ objectPosition: p.objectPosition }} />
                </div>
                <div className="space-y-2">
                  <span className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#87788D]">{sc.num} · {sc.date}</span>
                  <h3 className="font-editorial text-4xl text-[#514753]">{sc.title}</h3>
                  <p className="text-[#87788D]">{sc.caption}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} id="chapters" className="relative">
      <div
        ref={stageRef}
        className="relative h-[100svh] w-full flex flex-col justify-between overflow-hidden px-5 sm:px-10 pt-20 pb-8"
        style={{ perspective: '1200px' }}
      >
        {/* Top Eyebrow */}
        <div className="max-w-6xl mx-auto w-full flex items-center justify-between font-mono-meta text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#87788D]">
          <span>02 / MEMORY SLIDER</span>
          <span className="hidden sm:inline">Scroll to move through memories</span>
        </div>

        {/* Center Hero Object + Synchronized Editorial Typography */}
        <div className="relative flex-1 max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-center min-h-0 my-2">
          {/* Left / Top: Dominant Hero Photograph constrained cleanly inside its column */}
          <div className="md:col-span-7 relative h-[44vh] sm:h-[54vh] md:h-[64vh] flex items-center justify-center overflow-hidden">
            {scenes.map((sc, idx) => {
              const photo = getPhotoById(sc.photoId);
              return (
                <div
                  key={sc.num}
                  ref={(el) => (photoRefs.current[idx] = el)}
                  className="absolute inset-0 flex items-center justify-center p-2 will-change-transform"
                >
                  <div className="bg-[#FCFBF9] p-1.5 border border-[#C5B6CC]/65 shadow-[0_28px_65px_-18px_rgba(81,71,83,0.24)] max-w-full max-h-full">
                    <img
                      src={photo.src}
                      alt={sc.title}
                      loading="eager"
                      className="block max-w-full max-h-[38vh] sm:max-h-[48vh] md:max-h-[58vh] w-auto h-auto object-contain"
                      style={{ objectPosition: photo.objectPosition }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right / Bottom: Synchronized Masked Title + Date + Caption */}
          <div className="md:col-span-5 relative min-h-[160px] sm:min-h-[200px] flex items-center">
            {scenes.map((sc, idx) => (
              <div key={sc.num} className="absolute inset-x-0 space-y-3 text-center md:text-left">
                <div className="overflow-hidden">
                  <h2
                    ref={(el) => (titleRefs.current[idx] = el)}
                    className="font-editorial text-3xl sm:text-5xl md:text-6xl text-[#514753] leading-[1.05]"
                  >
                    {sc.title}
                  </h2>
                </div>

                <div ref={(el) => (metaRefs.current[idx] = el)} className="space-y-2">
                  <span className="font-mono-meta text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#87788D] block">
                    {sc.num} / 0{scenes.length} · {sc.date}
                  </span>
                  <p className="text-sm sm:text-base md:text-lg text-[#87788D] max-w-md mx-auto md:mx-0 leading-relaxed">
                    {sc.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Minimal Scene Indicator Rail */}
        <div className="max-w-xs mx-auto w-full flex items-center justify-center gap-2 pt-2">
          {scenes.map((sc, idx) => (
            <span
              key={sc.num}
              ref={(el) => (progressDotRefs.current[idx] = el)}
              className="h-[2px] w-8 bg-[#514753] origin-center"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
