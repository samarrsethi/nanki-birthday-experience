import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { getPhotoById } from '../data/content';

gsap.registerPlugin(ScrollTrigger, Flip);

/**
 * Curated physical print positions for the Odette Vale / Pottery Studio-inspired section:
 * - Enter from distinct directions & angles
 * - Assemble into an overlapping composed collage
 * - Separate to reveal dates & personal captions
 * - Featured print (memory-19) expands into a fullscreen memory scene, then transitions out
 */
const PRINT_CONFIGS = [
  {
    id: 'memory-14',
    num: '01',
    date: 'Chapter I',
    caption: 'Bright mornings and effortless smiles.',
    enter: { x: '-42vw', y: '-18vh', rot: -16 },
    assemble: { x: '-14vw', y: '-8vh', rot: -5.5 },
    separate: { x: '-26vw', y: '-14vh', rot: -2 },
    mobileEnter: { x: '-35vw', y: '-14vh', rot: -12 },
    mobileAssemble: { x: '-16vw', y: '-10vh', rot: -4 },
    mobileSeparate: { x: '-20vw', y: '-18vh', rot: -2 },
    sizeClass: 'w-[140px] sm:w-[200px] md:w-[240px]',
  },
  {
    id: 'memory-24',
    num: '02',
    date: 'Chapter II',
    caption: 'Dressed up for the moments worth keeping.',
    enter: { x: '38vw', y: '-24vh', rot: 14 },
    assemble: { x: '13vw', y: '-10vh', rot: 4.5 },
    separate: { x: '25vw', y: '-15vh', rot: 2 },
    mobileEnter: { x: '35vw', y: '-18vh', rot: 12 },
    mobileAssemble: { x: '15vw', y: '-11vh', rot: 4 },
    mobileSeparate: { x: '19vw', y: '-19vh', rot: 2 },
    sizeClass: 'w-[125px] sm:w-[165px] md:w-[195px]',
  },
  {
    id: 'memory-19',
    num: '03',
    date: 'Featured Memory',
    caption: 'Open roads, unscripted rides, and favorite company.',
    enter: { x: '0vw', y: '34vh', rot: -8 },
    assemble: { x: '0vw', y: '0vh', rot: -1.5 },
    separate: { x: '0vw', y: '2vh', rot: 0 },
    mobileEnter: { x: '0vw', y: '28vh', rot: -6 },
    mobileAssemble: { x: '0vw', y: '0vh', rot: -1 },
    mobileSeparate: { x: '0vw', y: '0vh', rot: 0 },
    sizeClass: 'w-[150px] sm:w-[210px] md:w-[250px]',
    isFeatured: true,
  },
  {
    id: 'memory-26',
    num: '04',
    date: 'Chapter IV',
    caption: 'Signed shirts and milestones shared together.',
    enter: { x: '-36vw', y: '28vh', rot: 12 },
    assemble: { x: '-16vw', y: '11vh', rot: 3.5 },
    separate: { x: '-27vw', y: '16vh', rot: 1.5 },
    mobileEnter: { x: '-32vw', y: '24vh', rot: 10 },
    mobileAssemble: { x: '-16vw', y: '12vh', rot: 3 },
    mobileSeparate: { x: '-20vw', y: '18vh', rot: 1 },
    sizeClass: 'w-[125px] sm:w-[175px] md:w-[210px]',
  },
  {
    id: 'memory-12',
    num: '05',
    date: 'Chapter V',
    caption: 'Warm evening light and quiet grace.',
    enter: { x: '40vw', y: '26vh', rot: -13 },
    assemble: { x: '15vw', y: '12vh', rot: -4 },
    separate: { x: '26vw', y: '17vh', rot: -1.5 },
    mobileEnter: { x: '34vw', y: '22vh', rot: -10 },
    mobileAssemble: { x: '15vw', y: '13vh', rot: -3 },
    mobileSeparate: { x: '19vw', y: '19vh', rot: -1 },
    sizeClass: 'w-[140px] sm:w-[195px] md:w-[235px]',
  },
];

/**
 * PhotoShowcases — Odette Vale / Pottery Studio Editorial Memory Section
 * 1. Physical printed photographs with subtle Pearl-white paper borders & realistic shadows
 * 2. Overlapping editorial angles entering from distinct directions
 * 3. Scrubbed assembly -> separation revealing dates & personal captions
 * 4. Featured photograph expands smoothly into a fullscreen memory scene, then transitions out
 * 5. Optional click-to-inspect via GSAP Flip for subtle microinteraction
 */
export default function PhotoShowcases({ reducedMotion = false }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const printRefs = useRef([]);
  const metaRefs = useRef([]);
  const fullscreenRef = useRef(null);
  const fullscreenCaptionRef = useRef(null);
  const headerRef = useRef(null);

  const [flippedId, setFlippedId] = useState(null);

  React.useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      const scrollDistance = isMobile ? '+=230%' : '+=300%';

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

      // Initialize prints at their directional entry positions
      PRINT_CONFIGS.forEach((cfg, idx) => {
        const el = printRefs.current[idx];
        const metaEl = metaRefs.current[idx];
        if (!el) return;

        const enter = isMobile ? cfg.mobileEnter : cfg.enter;
        gsap.set(el, {
          x: enter.x,
          y: enter.y,
          rotation: enter.rot,
          scale: 0.85,
          opacity: 0,
          zIndex: cfg.isFeatured ? 25 : 10 + idx,
        });

        if (metaEl) {
          gsap.set(metaEl, { opacity: 0, y: 10 });
        }
      });

      gsap.set(fullscreenRef.current, {
        opacity: 0,
        scale: 0.72,
        clipPath: 'inset(14% 18% 14% 18%)',
        pointerEvents: 'none',
      });
      gsap.set(fullscreenCaptionRef.current, { opacity: 0, y: 18 });

      // BEAT 1 (0.00 -> 0.28): Enter from different directions & assemble into overlapping collage
      PRINT_CONFIGS.forEach((cfg, idx) => {
        const el = printRefs.current[idx];
        if (!el) return;
        const assemble = isMobile ? cfg.mobileAssemble : cfg.assemble;

        tl.to(
          el,
          {
            x: assemble.x,
            y: assemble.y,
            rotation: assemble.rot,
            scale: 1,
            opacity: 1,
            duration: 0.28,
            ease: 'power2.out',
          },
          0.02 * idx
        );
      });

      // BEAT 2 (0.30 -> 0.56): Separate prints & reveal dates + personal captions
      PRINT_CONFIGS.forEach((cfg, idx) => {
        const el = printRefs.current[idx];
        const metaEl = metaRefs.current[idx];
        if (!el) return;
        const sep = isMobile ? cfg.mobileSeparate : cfg.separate;

        tl.to(
          el,
          {
            x: sep.x,
            y: sep.y,
            rotation: sep.rot,
            duration: 0.26,
            ease: 'power2.inOut',
          },
          0.32
        );

        if (metaEl) {
          tl.to(
            metaEl,
            {
              opacity: 1,
              y: 0,
              duration: 0.16,
              ease: 'power2.out',
            },
            0.42 + idx * 0.02
          );
        }
      });

      // BEAT 3 (0.58 -> 0.84): Supporting prints drift aside; featured print expands to fullscreen scene
      PRINT_CONFIGS.forEach((cfg, idx) => {
        const el = printRefs.current[idx];
        if (!el) return;

        if (!cfg.isFeatured) {
          tl.to(
            el,
            {
              opacity: 0,
              scale: 0.85,
              y: idx < 2 ? '-28vh' : '28vh',
              duration: 0.2,
              ease: 'power2.in',
            },
            0.58
          );
        } else {
          tl.to(
            el,
            {
              scale: 1.25,
              opacity: 0,
              duration: 0.18,
              ease: 'power2.in',
            },
            0.58
          );
        }
      });

      tl.to(
        headerRef.current,
        { opacity: 0, y: -16, duration: 0.15 },
        0.6
      )
        .to(
          fullscreenRef.current,
          {
            opacity: 1,
            scale: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.24,
            ease: 'power3.out',
          },
          0.62
        )
        .to(
          fullscreenCaptionRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.16,
            ease: 'power2.out',
          },
          0.74
        );

      // BEAT 4 (0.86 -> 1.00): Fullscreen photograph shrinks & transitions smoothly into Memory Universe
      tl.to(
        fullscreenRef.current,
        {
          scale: 0.88,
          y: -30,
          opacity: 0.15,
          duration: 0.16,
          ease: 'power2.inOut',
        },
        0.86
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // GSAP Flip subtle focus toggle on click when browsing
  const handlePrintClick = (idx) => {
    const el = printRefs.current[idx];
    if (!el || reducedMotion) return;

    const state = Flip.getState(el);
    const nextId = flippedId === idx ? null : idx;
    setFlippedId(nextId);

    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.45,
        ease: 'power3.out',
        scale: true,
      });
    });
  };

  const featuredPhoto = getPhotoById('memory-19');

  if (reducedMotion) {
    return (
      <section id="chapters" className="py-20 px-5 sm:px-8 editorial-paper-surface">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="space-y-2">
            <span className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#87788D]">
              02 / PRINTED MEMORIES
            </span>
            <h2 className="font-editorial text-4xl text-[#514753]">
              Collected moments on <span className="font-editorial-italic">paper.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {PRINT_CONFIGS.map((cfg) => {
              const p = getPhotoById(cfg.id);
              return (
                <figure
                  key={cfg.id}
                  className="bg-[#FCFBF9] p-2.5 pb-5 border border-[#C5B6CC]/60 shadow-[0_18px_40px_-14px_rgba(81,71,83,0.18)]"
                >
                  <div className={`${p.ratio} w-full overflow-hidden bg-[#E6DCEB]`}>
                    <img
                      src={p.src}
                      alt={cfg.caption}
                      className="w-full h-full object-cover"
                      style={{ objectPosition: p.objectPosition }}
                    />
                  </div>
                  <figcaption className="mt-3 space-y-1 px-1">
                    <span className="font-mono-meta text-[10px] tracking-[0.16em] uppercase text-[#87788D] block">
                      {cfg.num} · {cfg.date}
                    </span>
                    <span className="font-editorial-italic text-lg text-[#514753] block">
                      {cfg.caption}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} id="chapters" className="relative editorial-paper-surface">
      <div
        ref={stageRef}
        className="relative h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden px-4 sm:px-8"
      >
        {/* Editorial Section Header */}
        <div
          ref={headerRef}
          className="absolute top-20 sm:top-24 left-0 right-0 z-30 text-center px-5 pointer-events-none"
        >
          <span className="font-mono-meta text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#87788D] block">
            02 / PRINTED MEMORIES
          </span>
          <h2 className="font-editorial text-3xl sm:text-5xl text-[#514753] mt-1">
            Collected moments on <span className="font-editorial-italic">paper.</span>
          </h2>
        </div>

        {/* Physical Printed Photographs Stage */}
        <div className="relative w-full max-w-5xl h-[62vh] flex items-center justify-center">
          {PRINT_CONFIGS.map((cfg, idx) => {
            const photo = getPhotoById(cfg.id);
            const isFocused = flippedId === idx;

            return (
              <figure
                key={cfg.id}
                ref={(el) => (printRefs.current[idx] = el)}
                onClick={() => handlePrintClick(idx)}
                className={`absolute ${cfg.sizeClass} ${
                  isFocused ? 'z-40 scale-110' : ''
                } bg-[#FCFBF9] p-2 sm:p-2.5 pb-4 sm:pb-6 border border-[#C5B6CC]/70 shadow-[0_24px_55px_-16px_rgba(81,71,83,0.22),0_4px_12px_rgba(81,71,83,0.08)] cursor-pointer select-none will-change-transform`}
              >
                <div className={`${photo.ratio} max-h-[34vh] sm:max-h-[40vh] w-full overflow-hidden bg-[#E6DCEB]`}>
                  <img
                    src={photo.src}
                    alt={cfg.caption}
                    loading="eager"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: photo.objectPosition }}
                  />
                </div>

                {/* Date & Personal Caption (revealed on separation) */}
                <figcaption
                  ref={(el) => (metaRefs.current[idx] = el)}
                  className="mt-2.5 px-0.5 space-y-0.5"
                >
                  <span className="font-mono-meta text-[9px] sm:text-[10px] tracking-[0.16em] uppercase text-[#87788D] block">
                    {cfg.num} · {cfg.date}
                  </span>
                  <span className="font-editorial-italic text-sm sm:text-base text-[#514753] leading-snug block">
                    {cfg.caption}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Beat 3 & 4: Fullscreen Memory Expansion */}
        <div
          ref={fullscreenRef}
          className="fixed inset-0 z-30 flex items-center justify-center bg-[#FCFBF9]/95 px-4 sm:px-10 py-20"
        >
          <div className="relative max-w-4xl w-full h-[72vh] flex flex-col items-center justify-center">
            <div className={`${featuredPhoto.ratio} h-full max-w-full overflow-hidden bg-[#E6DCEB] border border-[#C5B6CC]/60 shadow-[0_30px_70px_-20px_rgba(81,71,83,0.28)]`}>
              <img
                src={featuredPhoto.src}
                alt="Featured memory"
                className="w-full h-full object-cover"
                style={{ objectPosition: featuredPhoto.objectPosition }}
              />
            </div>

            <div
              ref={fullscreenCaptionRef}
              className="mt-5 text-center space-y-1"
            >
              <span className="font-mono-meta text-[10px] tracking-[0.2em] uppercase text-[#87788D] block">
                03 / FEATURED MEMORY
              </span>
              <p className="font-editorial-italic text-2xl sm:text-3xl text-[#514753]">
                Open roads, unscripted rides, and favorite company.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
