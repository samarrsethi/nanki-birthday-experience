import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { X } from 'lucide-react';
import { siteContent, getPhotoById } from '../data/content';

/**
 * HiddenSurprise — Phase 9
 * Subtle trigger: "psst... there's one more thing."
 * Clicking reveals a small sealed envelope that opens physically,
 * extracting a photograph and expanding into an intimate birthday message.
 */
export default function HiddenSurprise() {
  const [isOpen, setIsOpen] = useState(false);
  const modalRef = useRef(null);
  const flapRef = useRef(null);
  const photoRef = useRef(null);
  const msgRef = useRef(null);

  const { triggerText, photoId, messageLines } = siteContent.hiddenSurprise;
  const photo = getPhotoById(photoId);

  useEffect(() => {
    if (!isOpen || !modalRef.current) return;

    const tl = gsap.timeline();
    tl.fromTo(modalRef.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' })
      .to(flapRef.current, { rotateX: -180, duration: 0.55, ease: 'power2.inOut' }, 0.25)
      .fromTo(
        photoRef.current,
        { y: 40, scale: 0.72, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.75, ease: 'power3.out' },
        0.5
      )
      .fromTo(
        msgRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
        0.75
      );

    return () => tl.kill();
  }, [isOpen]);

  return (
    <div className="py-12 text-center bg-[#FCFBF9]">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="font-editorial-italic text-lg sm:text-xl text-[#87788D] hover:text-[#514753] underline underline-offset-4 decoration-[#C5B6CC] transition-colors cursor-pointer"
      >
        {triggerText}
      </button>

      {isOpen && (
        <div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-label="Birthday surprise"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[85] bg-[#FCFBF9]/95 backdrop-blur-md flex items-center justify-center p-5 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full text-center space-y-6 py-8"
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close surprise"
              className="fixed top-6 right-6 w-9 h-9 border border-[#C5B6CC] bg-[#FCFBF9] flex items-center justify-center text-[#514753] hover:bg-[#E6DCEB] transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>

            {/* Small opening envelope indicator */}
            <div className="relative w-24 h-14 mx-auto envelope-perspective">
              <div className="absolute inset-0 bg-[#E6DCEB] border border-[#C5B6CC]" />
              <div
                ref={flapRef}
                style={{ transformOrigin: 'top center' }}
                className="absolute top-0 left-0 right-0 h-8 bg-[#C5B6CC]/60 preserve-3d"
              />
            </div>

            {/* Emerging Full Photograph */}
            <div
              ref={photoRef}
              className={`${photo.ratio} max-h-[54vh] w-auto mx-auto overflow-hidden bg-[#E6DCEB] border border-[#C5B6CC] shadow-[0_24px_60px_-15px_rgba(81,71,83,0.22)]`}
            >
              <img
                src={photo.src}
                alt="Birthday surprise"
                className="w-full h-full object-cover"
                style={{ objectPosition: photo.objectPosition }}
              />
            </div>

            {/* Editable Birthday Message */}
            <div ref={msgRef} className="space-y-2 max-w-md mx-auto">
              {messageLines.map((line, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? 'font-editorial-italic text-2xl sm:text-3xl text-[#514753]'
                      : 'text-base sm:text-lg text-[#87788D] leading-relaxed'
                  }
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
