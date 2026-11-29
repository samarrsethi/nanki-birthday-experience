import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Volume2, VolumeX } from 'lucide-react';

import { siteContent, getPhotoById } from './data/content';
import { ambientAudio } from './utils/ambientAudio';
import PreloaderIntro from './components/PreloaderIntro';
import PhotoShowcases from './components/PhotoShowcases';
import MemoryUniverse from './components/MemoryUniverse';
import LoveLetterEnvelope from './components/LoveLetterEnvelope';
import HeartSnakeCursor from './components/HeartSnakeCursor';
import HiddenSurprise from './components/HiddenSurprise';
import ParticleContact from './components/ParticleContact';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [introKey, setIntroKey] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [activeNav, setActiveNav] = useState('story');
  const [reducedMotion, setReducedMotion] = useState(false);

  const mainRef = useRef(null);
  const progressRef = useRef(null);
  const lenisRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (!introDone || reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    setTimeout(() => ScrollTrigger.refresh(), 140);

    let resizeTimer = null;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 180);
    };
    window.addEventListener('resize', onResize);

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [introDone, reducedMotion]);

  useEffect(() => {
    if (!introDone) return;

    const ctx = gsap.context(() => {
      if (reducedMotion) return;

      // 1. Top 1px progress bar
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
            },
          }
        );
      }

      // 2. Hero entrance & continuous scroll exit
      gsap.fromTo(
        '.hero-stagger',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: 'power3.out' }
      );

      gsap.to('.hero-text-exit', {
        y: -50,
        opacity: 0.3,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-photo-parallax', {
        y: 88,
        scale: 0.92,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // 3. Scroll-Illuminated Wishes (#BEB2C4 -> #514753) + coordinated portraits
      gsap.fromTo(
        '.wish-word',
        { color: '#BEB2C4' },
        {
          color: '#514753',
          stagger: 0.03,
          ease: 'none',
          scrollTrigger: {
            trigger: '#story',
            start: 'top 68%',
            end: 'bottom 72%',
            scrub: 0.65,
          },
        }
      );

      const storyPhotos = gsap.utils.toArray('.illum-photo');
      if (storyPhotos[0]) {
        gsap.fromTo(
          storyPhotos[0],
          { xPercent: 18, y: 26, rotation: -3, scale: 0.94 },
          {
            xPercent: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '#story',
              start: 'top 75%',
              end: 'bottom 60%',
              scrub: 0.9,
            },
          }
        );
      }
      if (storyPhotos[1]) {
        gsap.fromTo(
          storyPhotos[1],
          { xPercent: -18, y: 42, rotation: 4, scale: 0.92 },
          {
            xPercent: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '#story',
              start: 'top 75%',
              end: 'bottom 60%',
              scrub: 0.9,
            },
          }
        );
      }

      // 4. Full-Circle Finale: Intro photographs return from different directions into an editorial collage
      gsap.utils.toArray('.finale-return-card').forEach((card, i) => {
        const dirs = [
          { x: -130, y: -60, rot: -12 },
          { x: 0, y: -90, rot: 7 },
          { x: 130, y: -50, rot: 11 },
          { x: -110, y: 70, rot: -9 },
          { x: 20, y: 95, rot: 6 },
          { x: 120, y: 65, rot: 10 },
        ];
        const d = dirs[i % dirs.length];

        gsap.fromTo(
          card,
          { x: d.x, y: d.y, rotation: d.rot, scale: 0.86, opacity: 0.15 },
          {
            x: 0,
            y: 0,
            rotation: (i % 2 === 0 ? -1 : 1) * 1.5,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.finale-collage',
              start: 'top 82%',
              end: 'center 48%',
              scrub: 1,
            },
          }
        );
      });

      // Masked reveal: HAPPY -> BIRTHDAY -> HARSEERAT
      const finaleTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.finale-headline-block',
          start: 'top 78%',
          toggleActions: 'play none none reverse',
        },
      });

      finaleTl
        .fromTo(
          '.finale-line-happy',
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.65, ease: 'power3.out' }
        )
        .fromTo(
          '.finale-line-birthday',
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.65, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          '.finale-line-harseerat',
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.75, ease: 'power3.out' },
          '-=0.35'
        )
        .to(
          '.birthday-highlight-mark',
          { backgroundSize: '100% 42%', duration: 0.8, ease: 'power2.out' },
          '-=0.25'
        )
        .fromTo(
          '.finale-closing-note',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: 'power2.out' },
          '-=0.4'
        );

      // Active nav link tracking
      ['story', 'chapters', 'universe', 'love-letter', 'finale'].forEach((id) => {
        const sec = document.getElementById(id);
        if (!sec) return;
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 50%',
          end: 'bottom 50%',
          onEnter: () => setActiveNav(id),
          onEnterBack: () => setActiveNav(id),
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, [introDone, reducedMotion]);

  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -72, duration: 1.25 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleSound = () => {
    if (soundOn) {
      ambientAudio.stop();
      setSoundOn(false);
    } else {
      ambientAudio.start(siteContent.audioSrc);
      setSoundOn(true);
    }
  };

  const handleReplayFilm = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroKey((k) => k + 1);
    setIntroDone(false);
  };

  const heroPhoto = getPhotoById(siteContent.hero.heroPhotoId);
  const wishPhotos = siteContent.illuminatedWishes.photoIds.map(getPhotoById);
  const finalePhotos = siteContent.finale.photoIds.map(getPhotoById);

  return (
    <div ref={mainRef} className="relative bg-[#FCFBF9] text-[#514753] min-h-screen">
      {/* Refined Heart Cursor & Snake Scroll Trail (desktop only) */}
      <HeartSnakeCursor />

      {/* Subtle Paper Grain */}
      <div className="paper-grain" aria-hidden="true" />

      {/* Phase 2: 15–20s Cinematic Intro */}
      {!introDone && (
        <PreloaderIntro
          key={introKey}
          reducedMotion={reducedMotion}
          onSoundChoice={(enabled) => setSoundOn(enabled)}
          onComplete={() => setIntroDone(true)}
        />
      )}

      {/* Fixed Editorial Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#FCFBF9]/85 backdrop-blur-md border-b border-[#E6DCEB]">
        <div className="max-w-6xl mx-auto px-3 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => scrollToSection('#top')}
            className="font-editorial-italic text-lg sm:text-2xl text-[#514753] shrink-0 whitespace-nowrap cursor-pointer"
          >
            {siteContent.nickname}
          </button>

          <nav className="flex items-center gap-2 sm:gap-6 font-mono-meta text-[9.5px] sm:text-[11px] tracking-[0.04em] sm:tracking-[0.12em] uppercase">
            {[
              { id: 'story', label: 'Wishes' },
              { id: 'chapters', label: 'Memories' },
              { id: 'universe', label: 'Universe' },
              { id: 'love-letter', label: 'Letter' },
              { id: 'finale', label: 'Finale' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(`#${item.id}`)}
                className={`whitespace-nowrap transition-colors cursor-pointer ${
                  activeNav === item.id
                    ? 'text-[#514753] font-medium underline underline-offset-4 decoration-[#C5B6CC]'
                    : 'text-[#87788D] hover:text-[#514753]'
                }`}
              >
                {item.label}
              </button>
            ))}

            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundOn ? 'Mute ambient sound' : 'Play ambient sound'}
              className="p-1.5 text-[#87788D] hover:text-[#514753] transition-colors cursor-pointer shrink-0"
            >
              {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>
          </nav>
        </div>

        <div
          ref={progressRef}
          className="h-[1.5px] bg-[#C5B6CC] origin-left w-full"
          style={{ transform: 'scaleX(0)' }}
        />
      </header>

      {/* BIRTHDAY HERO (#top) */}
      <section
        id="top"
        className="relative min-h-[100svh] flex items-center pt-20 pb-10 px-5 sm:px-8 overflow-hidden bg-[#FCFBF9]"
      >
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-8 md:gap-12 items-center">
          <div className="hero-text-exit space-y-5 text-left">
            <p className="hero-stagger font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#87788D]">
              {siteContent.hero.kicker}
            </p>

            <h1 className="hero-stagger font-editorial text-[clamp(2.8rem,5.6vw,5.25rem)] leading-[1.02] tracking-[-0.02em] text-[#514753]">
              {siteContent.hero.titleLine1}
              <br />
              <span className="font-editorial-italic">{siteContent.hero.titleLine2}</span>
            </h1>

            <p className="hero-stagger text-base sm:text-lg text-[#87788D] max-w-md leading-relaxed">
              {siteContent.hero.subtitle}
            </p>

            <div className="hero-stagger pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('#story')}
                className="font-mono-meta text-[11px] tracking-[0.18em] uppercase text-[#514753] border-b border-[#C5B6CC] pb-1 hover:border-[#514753] transition-colors cursor-pointer"
              >
                Begin the celebration &darr;
              </button>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div
              className={`hero-photo-parallax w-[250px] sm:w-[300px] md:w-[350px] max-h-[76vh] ${heroPhoto.ratio} overflow-hidden bg-[#E6DCEB] border border-[#C5B6CC]/55 shadow-[0_28px_65px_-18px_rgba(81,71,83,0.2)]`}
            >
              <img
                src={heroPhoto.src}
                alt="Harseerat and Samar"
                className="w-full h-full object-cover"
                style={{ objectPosition: heroPhoto.objectPosition }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 01 / SCROLL-ILLUMINATED BIRTHDAY WISHES (#story) */}
      <section id="story" className="py-24 md:py-36 px-5 sm:px-8 bg-[#F4F0F5]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-16 items-start">
          <div className="space-y-6">
            <span className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#87788D] block">
              {siteContent.illuminatedWishes.eyebrow}
            </span>

            <div className="space-y-4">
              {siteContent.illuminatedWishes.messages.map((msg, mIdx) => (
                <p
                  key={mIdx}
                  className="font-editorial text-[clamp(1.45rem,2.7vw,2.25rem)] leading-[1.35] tracking-[-0.01em]"
                >
                  {msg.split(' ').map((word, wIdx) => (
                    <span key={wIdx} className="wish-word inline-block mr-[0.25em] text-[#BEB2C4]">
                      {word}
                    </span>
                  ))}
                </p>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 pt-2">
            {wishPhotos.map((p, idx) => (
              <figure key={p.id} className={`illum-photo ${idx === 1 ? 'mt-8 sm:mt-12' : ''}`}>
                <div className={`${p.ratio} w-full overflow-hidden bg-[#E6DCEB] border border-[#C5B6CC]/45`}>
                  <img
                    src={p.src}
                    alt={p.caption || 'Memory'}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: p.objectPosition }}
                  />
                </div>
                {p.caption && (
                  <figcaption className="font-mono-meta text-[10px] tracking-[0.16em] uppercase text-[#87788D] mt-2.5">
                    {p.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CONTINUOUS EDITORIAL MARQUEE */}
      <div className="py-6 border-y border-[#E6DCEB] bg-[#FCFBF9] overflow-hidden" aria-hidden="true">
        <div className="animate-marquee-slow">
          {[...siteContent.marqueeWords, ...siteContent.marqueeWords].map((word, idx) => (
            <div key={idx} className="flex items-center gap-8 mx-4">
              <span className="font-editorial-italic text-2xl sm:text-3xl text-[#87788D] tracking-wide">
                {word.toLowerCase()}
              </span>
              <span className="text-[#C5B6CC] text-xs">&bull;</span>
            </div>
          ))}
        </div>
      </div>

      {/* 02 / 6 VARIED EDITORIAL PHOTO SHOWCASES */}
      <PhotoShowcases reducedMotion={reducedMotion} />

      {/* 03 / MEMORY UNIVERSE ("our little universe.") */}
      <MemoryUniverse reducedMotion={reducedMotion} />

      {/* PRE-LETTER INTERACTIVE PARTICLE TYPOGRAPHY ("Happy Birthday, Seerat.") */}
      <section className="py-16 sm:py-24 px-5 bg-[#FCFBF9] border-t border-[#E6DCEB]">
        <ParticleContact
          text="Happy Birthday, Seerat."
          enableExitFlow
          reducedMotion={reducedMotion}
        />
      </section>

      {/* 04 / PHYSICAL BIRTHDAY LOVE LETTER */}
      <LoveLetterEnvelope reducedMotion={reducedMotion} />

      {/* 05 / FULL-CIRCLE BIRTHDAY FINALE */}
      <section
        id="finale"
        className="relative py-28 md:py-40 px-5 sm:px-8 bg-[#FCFBF9] text-center overflow-hidden"
      >
        <div className="max-w-5xl mx-auto">
          {/* Returning Intro Photographs Assemble into Editorial Collage (memory-01 hero callback) */}
          <div className="finale-collage grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-20 md:mb-24 items-center">
            {finalePhotos.map((p, idx) => (
              <div
                key={p.id}
                className={`finale-return-card bg-[#FFFFFF] p-1.5 sm:p-2 border border-[#C5B6CC]/55 shadow-[0_14px_34px_-12px_rgba(81,71,83,0.14)] ${
                  idx === 0 ? 'ring-1 ring-[#C5B6CC]' : ''
                }`}
              >
                <div className={`${p.ratio} w-full overflow-hidden bg-[#E6DCEB]`}>
                  <img
                    src={p.src}
                    alt={p.caption || `Memory ${idx + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: p.objectPosition }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Masked HAPPY -> BIRTHDAY -> HARSEERAT Reveal */}
          <div className="finale-headline-block max-w-3xl mx-auto space-y-5">
            <div className="space-y-1">
              <div className="overflow-hidden">
                <span className="finale-line-happy block font-mono-meta text-sm sm:text-base tracking-[0.35em] uppercase text-[#87788D]">
                  HAPPY
                </span>
              </div>
              <div className="overflow-hidden">
                <span className="finale-line-birthday block font-editorial text-4xl sm:text-5xl md:text-6xl tracking-[0.06em] uppercase text-[#514753]">
                  BIRTHDAY,
                </span>
              </div>
              <div className="overflow-hidden">
                <h2 className="finale-line-harseerat font-editorial-italic text-5xl sm:text-7xl md:text-8xl text-[#514753] leading-none">
                  <span className="birthday-highlight-mark">Harseerat.</span>
                </h2>
              </div>
            </div>

            <p className="finale-closing-note font-editorial-italic text-2xl sm:text-3xl text-[#87788D] pt-4">
              {siteContent.finale.closingNote}
            </p>

            <div className="pt-6">
              <button
                type="button"
                onClick={handleReplayFilm}
                className="px-7 py-3 border border-[#C5B6CC] bg-[#F4F0F5] text-[#514753] font-mono-meta text-[11px] tracking-[0.16em] uppercase hover:bg-[#E6DCEB] transition-colors cursor-pointer"
              >
                {siteContent.finale.replayLabel}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* HIDDEN BIRTHDAY SURPRISE */}
      <HiddenSurprise />

      {/* END INTERACTIVE DOT-PARTICLE MOMENT ("happy birthday, nanki.") */}
      <section className="py-16 sm:py-24 px-5 bg-[#FCFBF9]">
        <ParticleContact text="happy birthday, nanki." />
      </section>

      {/* DARK LAVENDER INFINITE MARQUEE */}
      <div className="py-6 border-y border-[#C5B6CC]/60 bg-[#F4F0F5] overflow-hidden" aria-hidden="true">
        <div className="animate-marquee-slow">
          {[
            'happy birthday, harseerat',
            'december 1',
            'happy birthday once again, nanki',
            'wishing you endless joy',
            'happy birthday, harseerat',
            'december 1',
            'happy birthday once again, nanki',
            'wishing you endless joy',
          ].map((phrase, idx) => (
            <div key={idx} className="flex items-center gap-8 mx-4">
              <span className="marquee-dark-lavender font-editorial-italic text-2xl sm:text-3xl tracking-wide">
                {phrase}
              </span>
              <span className="text-[#87788D] text-xs">&bull;</span>
            </div>
          ))}
        </div>
      </div>

      {/* CLEAN EDITORIAL FOOTER */}
      <footer className="py-10 px-5 sm:px-8 bg-[#FCFBF9] border-t border-[#E6DCEB]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-meta text-[11px] tracking-[0.16em] uppercase text-[#87788D]">
          <span>
            For {siteContent.fullName} ({siteContent.nickname}) · {siteContent.birthdayDate}
          </span>
          <button
            type="button"
            onClick={() => scrollToSection('#top')}
            className="text-[#514753] hover:underline underline-offset-4 cursor-pointer"
          >
            Back to top &uarr;
          </button>
        </div>
      </footer>
    </div>
  );
}
