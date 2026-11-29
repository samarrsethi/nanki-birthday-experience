import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteContent } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

/**
 * LoveLetterEnvelope — Physical Stationery & Full-Page Paper Extraction
 * - Envelope enters cleanly from the dispersed typography particles above it
 * - Flap opens in 3D, paper slides upward ABOVE the envelope (zIndex 35)
 * - Envelope recedes & disappears so the letter is unobstructed and legible
 * - Opening lines reveal progressively, then pin releases into natural scroll
 */
export default function LoveLetterEnvelope({ reducedMotion = false }) {
  const pinSectionRef = useRef(null);
  const envelopeShellRef = useRef(null);
  const flapRef = useRef(null);
  const paperRef = useRef(null);
  const sealRef = useRef(null);
  const lineRefs = useRef([]);

  const { eyebrow, heading, salutation, openingLines, remainingParagraphs, signoff } =
    siteContent.loveLetter;

  React.useEffect(() => {
    if (reducedMotion || !pinSectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinSectionRef.current,
          start: 'top top',
          end: '+=115%',
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
        },
      });

      // 0.00 -> 0.16: Envelope lifts into focus
      tl.fromTo(
        envelopeShellRef.current,
        { y: 36, opacity: 0.35, scale: 0.94 },
        { y: 0, opacity: 1, scale: 1, duration: 0.16, ease: 'power2.out' },
        0
      );

      // 0.14 -> 0.32: Wax seal fades & top flap opens in 3D
      tl.to(sealRef.current, { opacity: 0, scale: 0.7, duration: 0.1 }, 0.12);
      tl.to(
        flapRef.current,
        {
          rotateX: -180,
          duration: 0.2,
          ease: 'power2.inOut',
          onUpdate: function () {
            if (flapRef.current) {
              flapRef.current.style.zIndex = this.progress() > 0.45 ? '1' : '15';
            }
          },
        },
        0.14
      );

      // 0.30 -> 0.54: Paper pops UP out of pocket & switches ABOVE envelope (zIndex 35)
      tl.fromTo(
        paperRef.current,
        { y: 16, scale: 0.78, opacity: 0 },
        {
          y: -48,
          scale: 0.94,
          opacity: 1,
          duration: 0.24,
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
        0.3
      );

      // 0.52 -> 0.72: Envelope disappears while paper settles centered below heading
      tl.to(
        envelopeShellRef.current,
        {
          opacity: 0,
          scale: 0.84,
          y: 90,
          duration: 0.2,
          ease: 'power2.inOut',
        },
        0.52
      );

      tl.to(
        paperRef.current,
        {
          y: 12,
          scale: 1,
          boxShadow: '0 32px 80px -16px rgba(81, 71, 83, 0.22)',
          duration: 0.22,
          ease: 'power3.out',
          onStart: () => {
            if (paperRef.current) paperRef.current.style.zIndex = '35';
          },
        },
        0.54
      );

      // 0.60 -> 0.80: Opening lines reveal progressively, then hold cleanly at 100%
      const lines = lineRefs.current.filter(Boolean);
      if (lines.length > 0) {
        tl.fromTo(
          lines,
          { opacity: 0.3, y: 8 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.04,
            duration: 0.16,
            ease: 'power2.out',
          },
          0.6
        );
      }

      tl.to({}, { duration: 0.2 }, 0.8);
    }, pinSectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="love-letter" className="relative bg-[#F4F0F5] text-[#514753]">
      {/* Pinned Envelope & Paper Extraction Stage */}
      <div
        ref={pinSectionRef}
        className="relative min-h-[84svh] w-full flex flex-col items-center justify-center px-5 pt-24 pb-6 overflow-hidden"
      >
        <div className="text-center mb-12 sm:mb-16 space-y-2 relative z-40">
          <span className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#87788D] block">
            {eyebrow}
          </span>
          <h2 className="font-editorial text-3xl md:text-5xl text-[#514753]">{heading}</h2>
        </div>

        {/* 3D Perspective Stage */}
        <div className="relative w-full max-w-2xl h-[360px] sm:h-[400px] md:h-[420px] flex items-center justify-center envelope-perspective">
          {/* Emerging Paper Sheet (wider & more readable) */}
          <div
            ref={paperRef}
            style={{ zIndex: reducedMotion ? 35 : 6 }}
            className="absolute left-1/2 -translate-x-1/2 w-[310px] sm:w-[520px] md:w-[660px] bg-[#FCFBF9] border border-[#C5B6CC]/65 p-7 sm:p-10 md:p-12 shadow-[0_28px_70px_-14px_rgba(81,71,83,0.18)]"
          >
            <p
              ref={(el) => (lineRefs.current[0] = el)}
              className="font-editorial-italic text-2xl sm:text-3xl md:text-4xl text-[#514753] mb-4"
            >
              {salutation}
            </p>

            <div className="space-y-4">
              {openingLines.map((line, idx) => (
                <p
                  key={idx}
                  ref={(el) => (lineRefs.current[idx + 1] = el)}
                  className="text-base sm:text-lg md:text-[19px] leading-[1.82] text-[#514753]"
                >
                  {line}
                </p>
              ))}
            </div>
          </div>

          {/* Physical Envelope Assembly */}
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
                className="absolute inset-0 bg-[#FCFBF9] border-t border-[#C5B6CC]/50"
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
              <span className="font-editorial-italic text-sm text-[#FCFBF9]">n</span>
            </div>
          </div>
        </div>
      </div>

      {/* Natural Scroll Continuation (matches wider 660px sheet) */}
      <div className="relative z-20 max-w-[660px] mx-auto px-5 pb-24 -mt-12 sm:-mt-16">
        <div className="bg-[#FCFBF9] border border-[#C5B6CC]/65 p-7 sm:p-10 md:p-12 shadow-[0_24px_60px_-12px_rgba(81,71,83,0.12)] space-y-5">
          {remainingParagraphs.map((para, idx) => (
            <p
              key={idx}
              className="text-base sm:text-lg md:text-[19px] leading-[1.82] text-[#514753]"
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
