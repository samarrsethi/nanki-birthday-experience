/**
 * content.js — Central configurable content for Harseerat (Nanki)
 * All 26 real photographs (memory-01..memory-26) are organized in:
 *   /memories/originals/
 *   /memories/optimized/
 *   /memories/thumbnails/
 * Edit titles, captions, dates, or letters here without touching animation code.
 */
export const siteContent = {
  fullName: 'Harseerat',
  nickname: 'Nanki',
  birthdayDate: 'December 1',
  senderName: 'Samar',
  audioSrc: '/music/our-song.mp3',

  /* Complete 26-Photo Registry */
  photos: [
    { id: 'memory-01', src: '/memories/optimized/memory-01.webp', thumbnail: '/memories/thumbnails/memory-01.webp', original: '/memories/originals/memory-01.jpg', ratio: 'aspect-[9/16]', title: '', caption: 'Us', date: '', category: 'featured', featured: true, objectPosition: 'center top' },
    { id: 'memory-02', src: '/memories/optimized/memory-02.webp', thumbnail: '/memories/thumbnails/memory-02.webp', original: '/memories/originals/memory-02.jpg', ratio: 'aspect-[3/4]', title: '', caption: 'Together', date: '', category: 'memory', featured: false, objectPosition: 'center top' },
    { id: 'memory-03', src: '/memories/optimized/memory-03.webp', thumbnail: '/memories/thumbnails/memory-03.webp', original: '/memories/originals/memory-03.jpg', ratio: 'aspect-[3/4]', title: '', caption: 'Candid smiles', date: '', category: 'memory', featured: true, objectPosition: 'center top' },
    { id: 'memory-04', src: '/memories/optimized/memory-04.webp', thumbnail: '/memories/thumbnails/memory-04.webp', original: '/memories/originals/memory-04.jpg', ratio: 'aspect-[3/4]', title: '', caption: 'Warmth', date: '', category: 'memory', featured: false, objectPosition: 'center top' },
    { id: 'memory-05', src: '/memories/optimized/memory-05.webp', thumbnail: '/memories/thumbnails/memory-05.webp', original: '/memories/originals/memory-05.jpg', ratio: 'aspect-[3/4]', title: '', caption: 'Quiet moments', date: '', category: 'memory', featured: false, objectPosition: 'center top' },
    { id: 'memory-06', src: '/memories/optimized/memory-06.webp', thumbnail: '/memories/thumbnails/memory-06.webp', original: '/memories/originals/memory-06.jpg', ratio: 'aspect-[3/4]', title: '', caption: 'Unplanned days', date: '', category: 'memory', featured: false, objectPosition: 'center top' },
    { id: 'memory-07', src: '/memories/optimized/memory-07.webp', thumbnail: '/memories/thumbnails/memory-07.webp', original: '/memories/originals/memory-07.jpg', ratio: 'aspect-[3/4]', title: '', caption: 'Golden light', date: '', category: 'memory', featured: true, objectPosition: 'center top' },
    { id: 'memory-08', src: '/memories/optimized/memory-08.webp', thumbnail: '/memories/thumbnails/memory-08.webp', original: '/memories/originals/memory-08.jpg', ratio: 'aspect-[3/4]', title: '', caption: 'Pure joy', date: '', category: 'memory', featured: false, objectPosition: 'center top' },
    { id: 'memory-09', src: '/memories/optimized/memory-09.webp', thumbnail: '/memories/thumbnails/memory-09.webp', original: '/memories/originals/memory-09.jpg', ratio: 'aspect-[3/4]', title: '', caption: 'Every detail', date: '', category: 'memory', featured: false, objectPosition: 'center top' },
    { id: 'memory-10', src: '/memories/optimized/memory-10.webp', thumbnail: '/memories/thumbnails/memory-10.webp', original: '/memories/originals/memory-10.jpg', ratio: 'aspect-[4/3]', title: '', caption: 'Simple days', date: '', category: 'memory', featured: true, objectPosition: 'center top' },
    { id: 'memory-11', src: '/memories/optimized/memory-11.webp', thumbnail: '/memories/thumbnails/memory-11.webp', original: '/memories/originals/memory-11.jpg', ratio: 'aspect-[3/4]', title: '', caption: 'Always smiling', date: '', category: 'memory', featured: false, objectPosition: 'center top' },
    { id: 'memory-12', src: '/memories/optimized/memory-12.webp', thumbnail: '/memories/thumbnails/memory-12.webp', original: '/memories/originals/memory-12.jpg', ratio: 'aspect-[3/2]', title: '', caption: 'Evening glow', date: '', category: 'portrait', featured: true, objectPosition: 'center center' },
    { id: 'memory-13', src: '/memories/optimized/memory-13.webp', thumbnail: '/memories/thumbnails/memory-13.webp', original: '/memories/originals/memory-13.jpg', ratio: 'aspect-[3/4]', title: '', caption: 'Playful days', date: '', category: 'portrait', featured: false, objectPosition: 'center top' },
    { id: 'memory-14', src: '/memories/optimized/memory-14.webp', thumbnail: '/memories/thumbnails/memory-14.webp', original: '/memories/originals/memory-14.jpg', ratio: 'aspect-video', title: '', caption: 'Sunny afternoon', date: '', category: 'portrait', featured: true, objectPosition: 'center center' },
    { id: 'memory-15', src: '/memories/optimized/memory-15.webp', thumbnail: '/memories/thumbnails/memory-15.webp', original: '/memories/originals/memory-15.jpg', ratio: 'aspect-[3/4]', title: '', caption: 'Close-up', date: '', category: 'portrait', featured: false, objectPosition: 'center center' },
    { id: 'memory-16', src: '/memories/optimized/memory-16.webp', thumbnail: '/memories/thumbnails/memory-16.webp', original: '/memories/originals/memory-16.jpg', ratio: 'aspect-[3/4]', title: '', caption: 'Winter walk', date: '', category: 'portrait', featured: true, objectPosition: 'center top' },
    { id: 'memory-17', src: '/memories/optimized/memory-17.webp', thumbnail: '/memories/thumbnails/memory-17.webp', original: '/memories/originals/memory-17.jpg', ratio: 'aspect-[3/4]', title: '', caption: 'Team spirit', date: '', category: 'memory', featured: false, objectPosition: 'center top' },
    { id: 'memory-18', src: '/memories/optimized/memory-18.webp', thumbnail: '/memories/thumbnails/memory-18.webp', original: '/memories/originals/memory-18.jpg', ratio: 'aspect-[3/4]', title: '', caption: 'Behind the scenes', date: '', category: 'memory', featured: true, objectPosition: 'center top' },
    { id: 'memory-19', src: '/memories/optimized/memory-19.webp', thumbnail: '/memories/thumbnails/memory-19.webp', original: '/memories/originals/memory-19.jpg', ratio: 'aspect-[3/4]', title: '', caption: 'Out on a ride', date: '', category: 'memory', featured: true, objectPosition: 'center top' },
    { id: 'memory-20', src: '/memories/optimized/memory-20.webp', thumbnail: '/memories/thumbnails/memory-20.webp', original: '/memories/originals/memory-20.jpg', ratio: 'aspect-[3/4]', title: '', caption: 'Standing tall', date: '', category: 'memory', featured: false, objectPosition: 'center top' },
    { id: 'memory-21', src: '/memories/optimized/memory-21.webp', thumbnail: '/memories/thumbnails/memory-21.webp', original: '/memories/originals/memory-21.jpg', ratio: 'aspect-[9/16]', title: '', caption: 'Classroom laughs', date: '', category: 'memory', featured: false, objectPosition: 'center top' },
    { id: 'memory-22', src: '/memories/optimized/memory-22.webp', thumbnail: '/memories/thumbnails/memory-22.webp', original: '/memories/originals/memory-22.jpg', ratio: 'aspect-video', title: '', caption: 'Blue skies', date: '', category: 'memory', featured: true, objectPosition: 'center center' },
    { id: 'memory-23', src: '/memories/optimized/memory-23.webp', thumbnail: '/memories/thumbnails/memory-23.webp', original: '/memories/originals/memory-23.jpg', ratio: 'aspect-[9/16]', title: '', caption: 'School grounds', date: '', category: 'memory', featured: false, objectPosition: 'center top' },
    { id: 'memory-24', src: '/memories/optimized/memory-24.webp', thumbnail: '/memories/thumbnails/memory-24.webp', original: '/memories/originals/memory-24.jpg', ratio: 'aspect-[9/16]', title: '', caption: 'Celebration night', date: '', category: 'memory', featured: true, objectPosition: 'center top' },
    { id: 'memory-25', src: '/memories/optimized/memory-25.webp', thumbnail: '/memories/thumbnails/memory-25.webp', original: '/memories/originals/memory-25.jpg', ratio: 'aspect-[3/4]', title: '', caption: 'On the bridge', date: '', category: 'memory', featured: false, objectPosition: 'center top' },
    { id: 'memory-26', src: '/memories/optimized/memory-26.webp', thumbnail: '/memories/thumbnails/memory-26.webp', original: '/memories/originals/memory-26.jpg', ratio: 'aspect-[3/4]', title: '', caption: 'Signed shirts', date: '', category: 'memory', featured: true, objectPosition: 'center top' },
  ],

  /* 18-Photo Rhythmic Cinematic Intro Montage */
  introMontage: [
    { id: 'memory-14', pauseMs: 850, rot: -2.2, align: 'center' },
    { id: 'memory-19', pauseMs: 650, rot: 2.5, align: 'left' },
    { id: 'memory-16', pauseMs: 650, rot: -1.8, align: 'right' },
    { id: 'memory-24', pauseMs: 1200, rot: 1.4, align: 'center' },
    { id: 'memory-18', pauseMs: 620, rot: -2.6, align: 'left' },
    { id: 'memory-22', pauseMs: 620, rot: 2.1, align: 'right' },
    { id: 'memory-26', pauseMs: 1150, rot: -1.4, align: 'center' },
    { id: 'memory-12', pauseMs: 700, rot: 2.0, align: 'left' },
    { id: 'memory-20', pauseMs: 620, rot: -2.0, align: 'right' },
    { id: 'memory-13', pauseMs: 620, rot: 1.6, align: 'center' },
    { id: 'memory-25', pauseMs: 650, rot: -1.5, align: 'left' },
    { id: 'memory-21', pauseMs: 650, rot: 2.4, align: 'right' },
    { id: 'memory-17', pauseMs: 1100, rot: -1.2, align: 'center' },
    { id: 'memory-23', pauseMs: 650, rot: 1.8, align: 'left' },
    { id: 'memory-15', pauseMs: 650, rot: -2.0, align: 'right' },
    { id: 'memory-10', pauseMs: 950, rot: 1.0, align: 'center' },
    { id: 'memory-03', pauseMs: 950, rot: -1.2, align: 'center' },
    { id: 'memory-01', pauseMs: 1850, rot: 0, align: 'center', isHeroFinal: true },
  ],

  hero: {
    kicker: 'December 1 · For Harseerat',
    titleLine1: 'Happy Birthday,',
    titleLine2: 'Harseerat.',
    subtitle: 'To my favorite person in the world, Nanki—wishing you a birthday as warm, bright, and deeply loved as you make every day feel.',
    heroPhotoId: 'memory-01',
  },

  /* Priority 4: Scroll-Illuminated Wishes */
  illuminatedWishes: {
    eyebrow: '01 / FOR YOUR NEW YEAR',
    messages: [
      'i hope this year brings you happiness.',
      'i hope every ordinary day gives you something to smile about.',
      'i hope you find beautiful moments in unexpected places.',
      "i hope everything you've been working toward comes a little closer.",
      'and i hope you always know how special you are.',
    ],
    photoIds: ['memory-16', 'memory-14'],
  },

  marqueeWords: [
    'HAPPY BIRTHDAY HARSEERAT',
    'DECEMBER 1',
    'NANKI',
    'PURE JOY',
    'FAVORITE MEMORIES',
    'ALWAYS CELEBRATING YOU',
  ],

  /* Priority 4: Scroll-Controlled Memory Slider (6 Scenes, Smoothie Slider inspired) */
  memorySlider: [
    {
      num: '01',
      photoId: 'memory-14',
      title: 'Bright Mornings',
      date: 'Memory 01',
      caption: 'Effortless smiles and the kind of warmth that makes every ordinary day feel special.',
      bgColor: '#FCFBF9',
    },
    {
      num: '02',
      photoId: 'memory-24',
      title: 'Evening Celebrations',
      date: 'Memory 02',
      caption: 'Dressed up, laughing between photos, and soaking in every minute together.',
      bgColor: '#F4F0F5',
    },
    {
      num: '03',
      photoId: 'memory-19',
      title: 'Unscripted Rides',
      date: 'Memory 03',
      caption: 'No destination needed—just open roads, wind, and my favorite company.',
      bgColor: '#EAE3EE',
    },
    {
      num: '04',
      photoId: 'memory-26',
      title: 'Signed With Wishes',
      date: 'Memory 04',
      caption: 'Milestones, ink-covered shirts, and memories we will always smile looking back on.',
      bgColor: '#F2ECF5',
    },
    {
      num: '05',
      photoId: 'memory-12',
      title: 'Golden Glow',
      date: 'Memory 05',
      caption: 'Soft light, quiet grace, and a frame that still stops time.',
      bgColor: '#F7F3F8',
    },
    {
      num: '06',
      photoId: 'memory-18',
      title: 'Side by Side',
      date: 'Memory 06',
      caption: 'Behind-the-scenes laughter that turned simple days into my favorite chapters.',
      bgColor: '#FCFBF9',
    },
  ],

  /* Priority 6: 6 Varied Editorial Photo Showcases */
  photoShowcases: [
    {
      id: 'sc-01',
      number: '01',
      title: 'The Joy You Carry',
      date: '',
      caption: 'Bright mornings and effortless smiles that make everything lighter.',
      photoIds: ['memory-14'],
      motion: 'expand-left',
    },
    {
      id: 'sc-02',
      number: '02',
      title: 'Side by Side',
      date: '',
      caption: 'Two frames from the days that felt easy just being together.',
      photoIds: ['memory-24', 'memory-18'],
      motion: 'overlap-separate',
    },
    {
      id: 'sc-03',
      number: '03',
      title: 'Unscripted Rides',
      date: '',
      caption: 'No destination needed—just good company and open roads.',
      photoIds: ['memory-19'],
      motion: 'expand-wide',
    },
    {
      id: 'sc-04',
      number: '04',
      title: 'Frames in Motion',
      date: '',
      caption: 'A sequence of small moments we will always smile looking back on.',
      photoIds: ['memory-17', 'memory-21', 'memory-23', 'memory-25'],
      motion: 'horizontal-strip',
    },
    {
      id: 'sc-05',
      number: '05',
      title: 'Signed With Wishes',
      date: '',
      caption: 'Every laugh, celebration, and milestone along the way.',
      photoIds: ['memory-26', 'memory-20', 'memory-13'],
      motion: 'layered-collage',
    },
    {
      id: 'sc-06',
      number: '06',
      title: 'Golden Light',
      date: '',
      caption: 'Carrying all that warmth straight into your new year.',
      photoIds: ['memory-12'],
      motion: 'shrink-transition',
    },
  ],

  /* Priority 5: Memory Universe ("our little universe.") */
  memoryUniverse: {
    eyebrow: '03 / OUR LITTLE UNIVERSE',
    heading: 'our little universe.',
    subtitle: 'Scroll to drift through our favorite frames. Tap any photograph to open it closer.',
    photoIds: [
      'memory-02',
      'memory-04',
      'memory-07',
      'memory-11',
      'memory-15',
      'memory-16',
      'memory-19',
      'memory-22',
      'memory-24',
      'memory-26',
    ],
  },

  /* Priority 7: Physical Birthday Love Letter */
  loveLetter: {
    eyebrow: '04 / A BIRTHDAY LETTER',
    heading: 'For Nanki, on December 1.',
    salutation: 'Dear Harseerat,',
    openingLines: [
      'Happy birthday, Nanki. Before this day gets busy, I wanted to put together a little place just to celebrate you.',
      'There is something genuinely rare about the warmth you bring into the world—the way you make ordinary afternoons feel memorable, and how effortlessly you make the people around you smile.',
    ],
    remainingParagraphs: [
      'Looking back through all of these photographs, every single frame reminds me how much laughter, kindness, and light you carry. From candid snapshots to dressed-up evenings and simple walks, you have a way of turning everyday moments into something worth remembering.',
      'For the year ahead, I wish you calm mornings, adventures that excite you, goals that come within reach, and a life full of people who celebrate you the way you deserve.',
    ],
    signoff: 'Happy birthday once again, Samar',
  },

  /* Priority 9: Hidden Birthday Surprise */
  hiddenSurprise: {
    triggerText: "psst... there's one more thing.",
    photoId: 'memory-22',
    messageLines: [
      'happy birthday once again, nanki.',
      'i hope this year brings you more reasons to smile than you can count.',
    ],
  },

  /* Priority 10: Full-Circle Finale */
  finale: {
    photoIds: ['memory-01', 'memory-14', 'memory-19', 'memory-24', 'memory-16', 'memory-26'],
    closingNote: 'happy birthday once again, nanki.',
    replayLabel: 'watch our little film again',
  },
};

export function getPhotoById(id) {
  return siteContent.photos.find((p) => p.id === id) || siteContent.photos[0];
}
