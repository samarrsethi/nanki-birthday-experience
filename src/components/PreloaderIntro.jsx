import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { siteContent, getPhotoById } from '../data/content';
import { ambientAudio } from '../utils/ambientAudio';

/**
 * PreloaderIntro — Phase 2: Complete Polish
 * - Clean pearl-white screen: "for harseerat." -> "december 1."
 * - Enter with sound, Enter without sound, and Skip intro controls
 * - 18-photo rhythmic montage with rapid cuts, brief pauses, changing positions,
 *   scales, rotations, and physical stacking depth
 * - Final photograph connects visually to "HAPPY BIRTHDAY, HARSEERAT." hero
 */
export default function PreloaderIntro({ onComplete, onSoundChoice, reducedMotion = false }) {
  const [stage, setStage] = useState('gate'); // 'gate' | 'montage' | 'done'
  const [activeIdx, setActiveIdx] = useState(0);

  const overlayRef = useRef(null);
  const frameRefs = useRef([]);
  const timerRef = useRef(null);

  const montage = siteContent.introMontage || [];

  // Preload all montage images immediately so slides never flash blank on CDN
  useEffect(() => {
    montage.forEach((item) => {
      const photo = getPhotoById(item.id);
      if (photo?.src) {
        const img = new Image();
        img.src = photo.src;
      }
    });
  }, [montage]);

  useEffect(() => {
    if (stage !== 'montage') return;

    if (reducedMotion) {
      finishIntro();
      return;
    }

    let current = 0;
    const step = () => {
      const item = montage[current];
      const delay = item?.pauseMs || 800;

      timerRef.current = setTimeout(() => {
        if (current + 1 < montage.length) {
          current += 1;
          setActiveIdx(current);
          step();
        } else {
          finishIntro();
        }
      }, delay);
    };

    step();

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [stage, reducedMotion]);

  // Animate each emerging frame in the stack
  useEffect(() => {
    if (stage !== 'montage' || reducedMotion) return;
    const el = frameRefs.current[activeIdx];
    const item = montage[activeIdx];
    if (!el || !item) return;

    const isFinal = item.isHeroFinal;
    const xStart = item.align === 'left' ? -50 : item.align === 'right' ? 50 : 0;

    gsap.fromTo(
      el,
      {
        opacity: 0,
        scale: isFinal ? 0.92 : 1.14,
        x: xStart,
        y: isFinal ? 18 : -20,
        rotation: item.rot * 1.4,
        rotateY: item.align === 'left' ? 10 : item.align === 'right' ? -10 : 0,
      },
      {
        opacity: 1,
        scale: isFinal ? 1.03 : 1.02,
        x: 0,
        y: 0,
        rotation: item.rot,
        rotateY: 0,
        duration: isFinal ? 0.95 : 0.48,
        ease: isFinal ? 'power3.out' : 'power2.out',
      }
    );
  }, [activeIdx, stage, reducedMotion]);

  const finishIntro = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (overlayRef.current && !reducedMotion) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.inOut',
        onComplete: () => {
          setStage('done');
          onComplete?.();
        },
      });
    } else {
      setStage('done');
      onComplete?.();
    }
  };

  const handleEnter = (withSound) => {
    if (withSound) {
      ambientAudio.start(siteContent.audioSrc);
      onSoundChoice?.(true);
    } else {
      onSoundChoice?.(false);
    }

    if (reducedMotion) {
      finishIntro();
    } else {
      setActiveIdx(0);
      setStage('montage');
    }
  };

  if (stage === 'done') return null;

  const currentItem = montage[activeIdx];

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[70] bg-[#FCFBF9] text-[#514753] flex flex-col justify-between overflow-hidden"
    >
      {/* Subtle Lilac Wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 45%, rgba(230, 220, 235, 0.55), rgba(244, 240, 245, 0.2) 65%, transparent 100%)',
        }}
      />

      {/* Top Editorial Bar */}
      <div className="relative z-20 px-6 md:px-12 pt-6 flex items-center justify-between font-mono-meta text-[11px] tracking-[0.18em] uppercase text-[#87788D]">
        <span>for harseerat.</span>
        <span>
          {stage === 'montage'
            ? `${String(activeIdx + 1).padStart(2, '0')} / ${String(montage.length).padStart(2, '0')}`
            : 'december 1.'}
        </span>
      </div>

      {/* Center Stage */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6 py-4 min-h-0">
        {stage === 'gate' && (
          <div className="max-w-lg w-full text-center space-y-6">
            <div className="space-y-2">
              <p className="font-editorial-italic text-2xl text-[#87788D]">for harseerat.</p>
              <p className="font-mono-meta text-[11px] tracking-[0.22em] uppercase text-[#87788D]">
                december 1.
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-[#514753] leading-[1.06] pt-2">
                HAPPY BIRTHDAY, <span className="font-editorial-italic block sm:inline">Harseerat.</span>
              </h1>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleEnter(true)}
                className="w-full sm:w-auto px-7 py-3 bg-[#514753] text-[#FCFBF9] text-xs font-mono-meta tracking-[0.16em] uppercase hover:bg-[#3f3741] transition-colors cursor-pointer"
              >
                Enter with sound
              </button>
              <button
                type="button"
                onClick={() => handleEnter(false)}
                className="w-full sm:w-auto px-7 py-3 border border-[#C5B6CC] bg-[#F4F0F5] text-[#514753] text-xs font-mono-meta tracking-[0.16em] uppercase hover:bg-[#E6DCEB] transition-colors cursor-pointer"
              >
                Enter without sound
              </button>
            </div>
          </div>
        )}

        {stage === 'montage' && (
          <div className="relative w-full max-w-4xl h-[58vh] md:h-[66vh] flex items-center justify-center">
            {montage.slice(0, activeIdx + 1).map((item, idx) => {
              const photo = getPhotoById(item.id);
              const isCurrent = idx === activeIdx;
              const offsetClass =
                item.align === 'left'
                  ? '-translate-x-4 md:-translate-x-16'
                  : item.align === 'right'
                  ? 'translate-x-4 md:translate-x-16'
                  : '';

              return (
                <div
                  key={`${item.id}-${idx}`}
                  ref={(el) => (frameRefs.current[idx] = el)}
                  style={{ zIndex: idx + 1 }}
                  className={`absolute ${offsetClass} ${photo.ratio} h-[46vh] md:h-[58vh] max-w-[78vw] bg-[#FCFBF9] p-2 pb-6 border border-[#C5B6CC]/60 shadow-[0_24px_60px_-15px_rgba(81,71,83,0.22)] transition-opacity duration-500 ${
                    isCurrent ? 'opacity-100' : 'opacity-45'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.caption || 'Memory'}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: photo.objectPosition || 'center top' }}
                  />
                </div>
              );
            })}

            {currentItem?.isHeroFinal && (
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 z-50 text-center whitespace-nowrap">
                <p className="font-editorial text-2xl sm:text-3xl text-[#514753] tracking-wide uppercase">
                  HAPPY BIRTHDAY, HARSEERAT.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Bar & Skip */}
      <div className="relative z-20 px-6 md:px-12 pb-6 flex items-center justify-between">
        <span className="font-mono-meta text-[10px] tracking-[0.2em] uppercase text-[#87788D]">
          {stage === 'montage' ? getPhotoById(currentItem?.id)?.caption || 'for nanki' : 'for nanki'}
        </span>

        <button
          type="button"
          onClick={finishIntro}
          className="px-4 py-2 border border-[#C5B6CC] text-[#514753] font-mono-meta text-[11px] tracking-[0.16em] uppercase hover:bg-[#E6DCEB] transition-colors cursor-pointer"
        >
          Skip intro &rarr;
        </button>
      </div>

      {stage === 'montage' && (
        <div className="fixed bottom-0 left-0 right-0 h-[2px] bg-[#E6DCEB] z-30">
          <div
            className="h-full bg-[#514753] transition-all duration-500 ease-out"
            style={{ width: `${((activeIdx + 1) / montage.length) * 100}%` }}
          />
        </div>
      )}
    </div>
  );
}
