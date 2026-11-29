import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';
import { siteContent, getPhotoById } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

// Well-spaced spatial layout across 2 balanced rows (no overlapping cards)
const UNIVERSE_SLOTS = [
  { x: '-38%', y: '-22%', yFrom: 40, rot: -3 },
  { x: '-19%', y: '-26%', yFrom: -30, rot: 2 },
  { x: '0%', y: '-20%', yFrom: 35, rot: -1.5 },
  { x: '19%', y: '-26%', yFrom: -25, rot: 2.5 },
  { x: '38%', y: '-20%', yFrom: 40, rot: -2.5 },
  { x: '-38%', y: '22%', yFrom: -35, rot: 2.5 },
  { x: '-19%', y: '26%', yFrom: 30, rot: -2 },
  { x: '0%', y: '22%', yFrom: -30, rot: 1.5 },
  { x: '19%', y: '26%', yFrom: 35, rot: -2.5 },
  { x: '38%', y: '22%', yFrom: -25, rot: 3 },
];

/**
 * MemoryUniverse — Phase 5: "our little universe."
 * Light, airy Pearl & Lilac photographic constellation using GSAP ScrollTrigger depth motion.
 * - Zero overlapping cards
 * - Reliable click/tap opening an accessible React Portal lightbox modal
 */
export default function MemoryUniverse({ reducedMotion = false }) {
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const { eyebrow, heading, subtitle, photoIds } = siteContent.memoryUniverse;
  const photos = photoIds.map(getPhotoById);

  React.useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const slot = UNIVERSE_SLOTS[idx % UNIVERSE_SLOTS.length];

        gsap.fromTo(
          el,
          {
            y: slot.yFrom,
            scale: 0.9 + (idx % 3) * 0.03,
            rotation: slot.rot * 1.8,
            opacity: 0.4,
          },
          {
            y: 0,
            scale: 1,
            rotation: slot.rot,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'bottom 25%',
              scrub: 1,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="universe"
      className="relative py-24 md:py-32 px-5 sm:px-8 bg-[#F4F0F5] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-10 md:mb-14 space-y-2">
          <span className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#87788D] block">
            {eyebrow}
          </span>
          <h2 className="font-editorial-italic text-4xl sm:text-5xl md:text-6xl text-[#514753]">
            {heading}
          </h2>
          <p className="text-sm sm:text-base text-[#87788D]">{subtitle}</p>
        </div>

        {/* Desktop Non-Overlapping Perspective Constellation */}
        <div className="hidden md:block relative h-[640px] w-full">
          {photos.map((photo, idx) => {
            const slot = UNIVERSE_SLOTS[idx % UNIVERSE_SLOTS.length];
            return (
              <button
                key={photo.id}
                type="button"
                ref={(el) => (itemRefs.current[idx] = el)}
                onClick={() => setSelectedPhoto(photo)}
                style={{
                  left: `calc(50% + ${slot.x})`,
                  top: `calc(50% + ${slot.y})`,
                  transform: 'translate(-50%, -50%)',
                }}
                className="group absolute z-20 w-[180px] lg:w-[205px] bg-[#FCFBF9] p-1 pb-3 border border-[#C5B6CC]/65 shadow-[0_18px_40px_-12px_rgba(81,71,83,0.16)] hover:z-40 hover:scale-105 transition-transform duration-300 cursor-pointer text-left"
              >
                <div className={`${photo.ratio} max-h-[245px] w-full overflow-hidden bg-[#E6DCEB]`}>
                  <img
                    src={photo.thumbnail}
                    alt={photo.caption || 'Memory'}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: photo.objectPosition }}
                  />
                </div>
                <span className="block font-mono-meta text-[9px] tracking-[0.15em] uppercase text-[#87788D] mt-2 truncate">
                  {photo.caption || `Memory ${idx + 1}`}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile Clean 2-Column Interactive Grid */}
        <div className="grid md:hidden grid-cols-2 gap-3.5 relative z-20">
          {photos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              className="bg-[#FCFBF9] p-1.5 pb-3 border border-[#C5B6CC]/65 shadow-[0_12px_28px_-10px_rgba(81,71,83,0.12)] text-left cursor-pointer"
            >
              <div className={`${photo.ratio} w-full overflow-hidden bg-[#E6DCEB]`}>
                <img
                  src={photo.thumbnail}
                  alt={photo.caption || 'Memory'}
                  loading="lazy"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: photo.objectPosition }}
                />
              </div>
              <span className="block font-mono-meta text-[9px] tracking-[0.14em] uppercase text-[#87788D] mt-1.5 truncate">
                {photo.caption || `Memory ${idx + 1}`}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Portal Lightbox Detail Modal */}
      {selectedPhoto &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.caption || 'Memory detail'}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-[100] bg-[#514753]/60 backdrop-blur-sm flex items-center justify-center p-5"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full bg-[#FCFBF9] border border-[#C5B6CC] p-5 sm:p-7 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photograph"
                className="absolute top-4 right-4 w-8 h-8 border border-[#C5B6CC] flex items-center justify-center text-[#514753] hover:bg-[#E6DCEB] transition-colors cursor-pointer"
              >
                <X size={15} />
              </button>

              <div
                className={`${selectedPhoto.ratio} max-h-[62vh] w-full mx-auto overflow-hidden bg-[#E6DCEB] mb-4`}
              >
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.caption || 'Memory'}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: selectedPhoto.objectPosition }}
                />
              </div>

              <div className="space-y-1">
                {selectedPhoto.date && (
                  <span className="font-mono-meta text-[10px] tracking-[0.18em] uppercase text-[#87788D] block">
                    {selectedPhoto.date}
                  </span>
                )}
                <p className="font-editorial-italic text-2xl text-[#514753]">
                  {selectedPhoto.caption || 'A favorite moment'}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
