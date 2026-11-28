import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteContent, getPhotoById } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

/**
 * PhotoShowcases — Phase 4: 6 Varied Editorial Showcases
 * Each showcase has a distinct scrubbed motion identity:
 * 01: Enters from left & expands
 * 02: Two photographs overlap, then separate
 * 03: Expands via clip-path into wide/fullscreen frame
 * 04: Horizontal photographic sequence
 * 05: Layered photo collage
 * 06: Wide image shrinks smoothly into the next scene
 */
export default function PhotoShowcases({ reducedMotion = false }) {
  const containerRef = useRef(null);

  const showcases = siteContent.photoShowcases || [];

  React.useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // 01: Enters from left and expands
      gsap.fromTo(
        '.sc-expand-left',
        { xPercent: -18, scale: 0.88, opacity: 0.4 },
        {
          xPercent: 0,
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#sc-01',
            start: 'top 85%',
            end: 'top 30%',
            scrub: 0.8,
          },
        }
      );

      // 02: Two photographs overlap, then separate
      gsap.fromTo(
        '.sc-sep-left',
        { xPercent: 20, rotation: -6, scale: 0.92 },
        {
          xPercent: 0,
          rotation: -1.5,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#sc-02',
            start: 'top 85%',
            end: 'top 30%',
            scrub: 0.9,
          },
        }
      );
      gsap.fromTo(
        '.sc-sep-right',
        { xPercent: -20, rotation: 6, scale: 0.92 },
        {
          xPercent: 0,
          rotation: 1.5,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#sc-02',
            start: 'top 85%',
            end: 'top 30%',
            scrub: 0.9,
          },
        }
      );

      // 03: Expands via clip-path to wide frame
      gsap.fromTo(
        '.sc-expand-wide',
        { clipPath: 'inset(12% 16% 12% 16%)', scale: 0.92 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#sc-03',
            start: 'top 85%',
            end: 'top 25%',
            scrub: 0.8,
          },
        }
      );

      // 04: Horizontal photographic sequence
      gsap.fromTo(
        '.sc-hstrip-track',
        { xPercent: 10 },
        {
          xPercent: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: '#sc-04',
            start: 'top 85%',
            end: 'bottom 20%',
            scrub: 1,
          },
        }
      );

      // 05: Layered photo collage
      gsap.utils.toArray('.sc-collage-item').forEach((el, i) => {
        const yOff = i === 0 ? -24 : i === 1 ? 30 : 12;
        gsap.fromTo(
          el,
          { y: yOff * 2.5, opacity: 0.45, scale: 0.94 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '#sc-05',
              start: 'top 85%',
              end: 'top 30%',
              scrub: 0.9,
            },
          }
        );
      });

      // 06: Full-width frame shrinks smoothly into next scene
      gsap.fromTo(
        '.sc-shrink-next',
        { scale: 1.08, y: -12 },
        {
          scale: 0.92,
          y: 24,
          ease: 'none',
          scrollTrigger: {
            trigger: '#sc-06',
            start: 'top 75%',
            end: 'bottom 25%',
            scrub: 0.9,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={containerRef}
      id="chapters"
      className="py-24 md:py-36 px-5 sm:px-8 bg-[#FCFBF9] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto space-y-28 md:space-y-36">
        {/* Section Heading */}
        <div className="max-w-xl space-y-2 border-b border-[#E6DCEB] pb-6">
          <span className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#87788D] block">
            02 / MEMORIES
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl text-[#514753]">
            Six frames from <span className="font-editorial-italic">our story.</span>
          </h2>
        </div>

        {showcases.map((sc) => {
          const photos = sc.photoIds.map(getPhotoById);

          if (sc.motion === 'expand-left') {
            const p = photos[0];
            return (
              <article key={sc.id} id={sc.id} className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
                <div className="md:col-span-7 sc-expand-left">
                  <div className={`${p.ratio} max-h-[68vh] w-full max-w-md mx-auto md:mx-0 overflow-hidden bg-[#E6DCEB] border border-[#C5B6CC]/50`}>
                    <img src={p.src} alt={sc.title} loading="lazy" className="w-full h-full object-cover" style={{ objectPosition: p.objectPosition }} />
                  </div>
                </div>
                <div className="md:col-span-5 space-y-3">
                  <span className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#87788D]">{sc.number} / 06</span>
                  <h3 className="font-editorial text-3xl sm:text-4xl text-[#514753]">{sc.title}</h3>
                  <p className="text-[#87788D] text-base sm:text-lg leading-relaxed">{sc.caption}</p>
                </div>
              </article>
            );
          }

          if (sc.motion === 'overlap-separate') {
            const [p1, p2] = photos;
            return (
              <article key={sc.id} id={sc.id} className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
                <div className="md:col-span-4 space-y-3 md:order-1">
                  <span className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#87788D]">{sc.number} / 06</span>
                  <h3 className="font-editorial text-3xl sm:text-4xl text-[#514753]">{sc.title}</h3>
                  <p className="text-[#87788D] text-base sm:text-lg leading-relaxed">{sc.caption}</p>
                </div>
                <div className="md:col-span-8 md:order-2 grid grid-cols-2 gap-4 sm:gap-6 items-center">
                  <div className={`sc-sep-left ${p1.ratio} overflow-hidden bg-[#E6DCEB] border border-[#C5B6CC]/50 shadow-lg`}>
                    <img src={p1.src} alt={sc.title} loading="lazy" className="w-full h-full object-cover" style={{ objectPosition: p1.objectPosition }} />
                  </div>
                  <div className={`sc-sep-right ${p2.ratio} overflow-hidden bg-[#E6DCEB] border border-[#C5B6CC]/50 shadow-lg mt-8`}>
                    <img src={p2.src} alt={sc.title} loading="lazy" className="w-full h-full object-cover" style={{ objectPosition: p2.objectPosition }} />
                  </div>
                </div>
              </article>
            );
          }

          if (sc.motion === 'expand-wide') {
            const p = photos[0];
            return (
              <article key={sc.id} id={sc.id} className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <span className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#87788D]">{sc.number} / 06</span>
                    <h3 className="font-editorial text-3xl sm:text-4xl text-[#514753]">{sc.title}</h3>
                  </div>
                  <p className="text-[#87788D] text-sm sm:text-base max-w-md">{sc.caption}</p>
                </div>
                <div className="sc-expand-wide w-full max-w-lg mx-auto overflow-hidden bg-[#E6DCEB] border border-[#C5B6CC]/50">
                  <div className={`${p.ratio} w-full max-h-[72vh]`}>
                    <img src={p.src} alt={sc.title} loading="lazy" className="w-full h-full object-cover" style={{ objectPosition: p.objectPosition }} />
                  </div>
                </div>
              </article>
            );
          }

          if (sc.motion === 'horizontal-strip') {
            return (
              <article key={sc.id} id={sc.id} className="space-y-8 overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <span className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#87788D]">{sc.number} / 06</span>
                    <h3 className="font-editorial text-3xl sm:text-4xl text-[#514753]">{sc.title}</h3>
                  </div>
                  <p className="text-[#87788D] text-sm sm:text-base max-w-md">{sc.caption}</p>
                </div>
                <div className="sc-hstrip-track flex gap-5 sm:gap-7 items-center w-max">
                  {photos.map((p) => (
                    <div key={p.id} className={`${p.ratio} w-[210px] sm:w-[260px] shrink-0 overflow-hidden bg-[#E6DCEB] border border-[#C5B6CC]/50`}>
                      <img src={p.src} alt={p.caption || sc.title} loading="lazy" className="w-full h-full object-cover" style={{ objectPosition: p.objectPosition }} />
                    </div>
                  ))}
                </div>
              </article>
            );
          }

          if (sc.motion === 'layered-collage') {
            return (
              <article key={sc.id} id={sc.id} className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-8 grid grid-cols-3 gap-3 sm:gap-5 items-end">
                  {photos.map((p, i) => (
                    <div key={p.id} className={`sc-collage-item ${p.ratio} overflow-hidden bg-[#E6DCEB] border border-[#C5B6CC]/50 ${i === 1 ? 'mb-6' : ''}`}>
                      <img src={p.src} alt={p.caption || sc.title} loading="lazy" className="w-full h-full object-cover" style={{ objectPosition: p.objectPosition }} />
                    </div>
                  ))}
                </div>
                <div className="md:col-span-4 space-y-3">
                  <span className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#87788D]">{sc.number} / 06</span>
                  <h3 className="font-editorial text-3xl sm:text-4xl text-[#514753]">{sc.title}</h3>
                  <p className="text-[#87788D] text-base sm:text-lg leading-relaxed">{sc.caption}</p>
                </div>
              </article>
            );
          }

          // shrink-transition
          const p = photos[0];
          return (
            <article key={sc.id} id={sc.id} className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
              <div className="md:col-span-5 space-y-3">
                <span className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#87788D]">{sc.number} / 06</span>
                <h3 className="font-editorial text-3xl sm:text-4xl text-[#514753]">{sc.title}</h3>
                <p className="text-[#87788D] text-base sm:text-lg leading-relaxed">{sc.caption}</p>
              </div>
              <div className="md:col-span-7 sc-shrink-next">
                <div className={`${p.ratio} max-h-[68vh] w-full max-w-md mx-auto overflow-hidden bg-[#E6DCEB] border border-[#C5B6CC]/50`}>
                  <img src={p.src} alt={sc.title} loading="lazy" className="w-full h-full object-cover" style={{ objectPosition: p.objectPosition }} />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
