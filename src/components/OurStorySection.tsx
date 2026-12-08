import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import ourStoryFamily from '../assets/images/our-story-family.jpg';

const STORY_MOTES = [
  { left: '16%', top: '62%', size: 4, delay: '0s', warm: true },
  { left: '32%', top: '38%', size: 3, delay: '1.1s', warm: true },
  { left: '46%', top: '66%', size: 4, delay: '2.0s', warm: true },
  { left: '54%', top: '32%', size: 3, delay: '0.6s', warm: true },
  { left: '70%', top: '20%', size: 3, delay: '1.5s', warm: false },
  { left: '86%', top: '36%', size: 4, delay: '2.4s', warm: false },
  { left: '78%', top: '78%', size: 3, delay: '0.9s', warm: false },
  { left: '93%', top: '60%', size: 3, delay: '2.9s', warm: false },
];

/**
 * Symmetrical curved Mughal filigree finial straddling the top of the vertical divider
 * between the dining photo and the "Our Story" maroon panel (exact match to reference).
 */
const StoryCenterFinial: React.FC = () => (
  <svg
    viewBox="0 0 220 120"
    fill="none"
    aria-hidden="true"
    className="pointer-events-none select-none w-36 xl:w-44 h-auto"
  >
    <defs>
      <linearGradient id="finialGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF2CB" />
        <stop offset="50%" stopColor="#D8AF63" />
        <stop offset="100%" stopColor="#9C6E2A" />
      </linearGradient>
    </defs>
    {/* Left dark-maroon filigree backing extending slightly onto wall corner */}
    <path d="M12 0 H110 V106 C100 60 66 20 12 0 Z" fill="rgba(48, 8, 13, 0.88)" />
    {/* Right maroon backing */}
    <path d="M110 0 H208 C154 20 120 60 110 106 Z" fill="rgba(68, 9, 16, 0.92)" />

    {/* Outer symmetrical sweeping double arch strokes meeting at bottom tip */}
    <path
      d="M12 2 C66 20 100 60 110 106 C120 60 154 20 208 2"
      stroke="url(#finialGold)"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <path
      d="M26 2 C72 22 100 56 110 92 C120 56 148 22 194 2"
      stroke="url(#finialGold)"
      strokeWidth="1"
      strokeOpacity="0.65"
    />

    {/* Left Paisley & Floral Scrollwork */}
    <path
      d="M42 8 C58 10 68 20 60 28 C53 35 44 29 48 21 C51 16 57 17 58 21
         M68 16 C82 18 90 29 82 37 C75 43 66 36 71 29
         M84 34 C96 36 102 47 95 55 C89 60 82 54 86 47"
      stroke="url(#finialGold)"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    {/* Right Mirrored Paisley & Floral Scrollwork */}
    <path
      d="M178 8 C162 10 152 20 160 28 C167 35 176 29 172 21 C169 16 163 17 162 21
         M152 16 C138 18 130 29 138 37 C145 43 154 36 149 29
         M136 34 C124 36 118 47 125 55 C131 60 138 54 134 47"
      stroke="url(#finialGold)"
      strokeWidth="1.3"
      strokeLinecap="round"
    />

    {/* Center Drop Jewel */}
    <path
      d="M110 12 L117 24 L110 38 L103 24 Z"
      fill="url(#finialGold)"
      fillOpacity="0.82"
    />
    <circle cx="110" cy="106" r="2.6" fill="#FFF2CB" />
  </svg>
);

/**
 * Top-right curved Mughal filigree corner bracket matching the reference image.
 */
const StoryTopRightFiligree: React.FC = () => (
  <svg
    viewBox="0 0 150 135"
    fill="none"
    aria-hidden="true"
    className="pointer-events-none select-none w-24 sm:w-28 xl:w-32 h-auto"
  >
    <defs>
      <linearGradient id="storyTopRightGold" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFF2CB" />
        <stop offset="50%" stopColor="#D8AF63" />
        <stop offset="100%" stopColor="#9C6E2A" />
      </linearGradient>
    </defs>
    {/* Curved corner backing */}
    <path d="M18 0 H150 V126 C126 70 80 26 18 0 Z" fill="rgba(45, 5, 10, 0.72)" />
    {/* Outer & inner curved gold strokes */}
    <path
      d="M18 2 C80 26 126 70 148 126"
      stroke="url(#storyTopRightGold)"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <path
      d="M36 2 C90 26 128 66 148 112"
      stroke="url(#storyTopRightGold)"
      strokeWidth="1"
      strokeOpacity="0.65"
    />
    <path d="M18 2 H148 V126" stroke="url(#storyTopRightGold)" strokeWidth="1.4" />
    {/* Ornate Scroll Curls */}
    <path
      d="M66 10 C82 10 90 22 82 30 C75 36 66 30 70 22
         M96 20 C112 22 118 34 109 42 C102 47 94 40 99 33
         M116 42 C130 45 134 57 125 64 C118 68 112 61 117 54
         M130 68 C142 72 144 83 136 89 C130 93 125 86 130 80"
      stroke="url(#storyTopRightGold)"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <circle cx="132" cy="18" r="2.2" fill="#FFF2CB" />
  </svg>
);

/**
 * Vintage golden pen-and-ink etching of plowed wheat furrows, rural village hut,
 * and spreading shade tree along the bottom of the Our Story maroon panel.
 */
const OurStoryFarmEtching: React.FC = () => (
  <svg
    viewBox="0 0 640 165"
    fill="none"
    preserveAspectRatio="xMidYMax slice"
    aria-hidden="true"
    className="w-full h-full pointer-events-none select-none"
  >
    <defs>
      <linearGradient id="etchLineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#E6C789" stopOpacity="0.22" />
        <stop offset="45%" stopColor="#D4AE6E" stopOpacity="0.54" />
        <stop offset="100%" stopColor="#B88848" stopOpacity="0.8" />
      </linearGradient>
      <linearGradient id="etchGlow" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#D4AE6E" stopOpacity="0" />
        <stop offset="100%" stopColor="#6D2818" stopOpacity="0.38" />
      </linearGradient>
    </defs>

    <rect x="0" y="75" width="640" height="90" fill="url(#etchGlow)" />

    <path d="M0 108 H640" stroke="url(#etchLineGrad)" strokeWidth="1" strokeOpacity="0.58" />
    <path
      d="M42 108 C48 96 62 94 70 102 C78 92 94 94 100 108
         M124 108 C130 98 142 97 148 104 C156 95 174 96 180 108
         M240 108 C246 99 258 99 264 108
         M318 108 C326 94 342 94 350 103 C358 96 372 97 378 108"
      stroke="url(#etchLineGrad)"
      strokeWidth="1.05"
      fill="rgba(212, 174, 110, 0.07)"
    />

    {[
      'M195 108 L-20 165',
      'M220 108 L35 165',
      'M245 108 L95 165',
      'M270 108 L155 165',
      'M295 108 L215 165',
      'M320 108 L275 165',
      'M345 108 L335 165',
      'M370 108 L398 165',
      'M395 108 L462 165',
      'M420 108 L528 165',
      'M445 108 L595 165',
      'M470 108 L660 165',
    ].map((d, idx) => (
      <path
        key={idx}
        d={d}
        stroke="url(#etchLineGrad)"
        strokeWidth="1.2"
        strokeDasharray={idx % 2 === 0 ? 'none' : '8 3 3 3'}
      />
    ))}

    {[118, 128, 139, 151].map((y, idx) => (
      <path
        key={y}
        d={`M0 ${y} Q320 ${y - 2} 640 ${y}`}
        stroke="#D4AE6E"
        strokeOpacity={0.16 + idx * 0.04}
        strokeWidth="0.85"
        strokeDasharray="4 7"
      />
    ))}

    {/* Rural Farmhouse / Hut */}
    <g transform="translate(425, 62)">
      <path
        d="M14 46 V24 L42 10 L70 24 V46 Z"
        fill="rgba(48, 8, 13, 0.8)"
        stroke="#DDB979"
        strokeOpacity="0.72"
        strokeWidth="1.25"
      />
      <path
        d="M6 26 L42 6 L78 26 L72 28 L42 12 L12 28 Z"
        fill="rgba(212, 174, 110, 0.24)"
        stroke="#E6C789"
        strokeOpacity="0.8"
        strokeWidth="1.25"
      />
      <path
        d="M70 46 V29 L94 34 V46 Z"
        fill="rgba(48, 8, 13, 0.74)"
        stroke="#DDB979"
        strokeOpacity="0.65"
        strokeWidth="1"
      />
      <rect
        x="34"
        y="30"
        width="14"
        height="16"
        fill="rgba(235, 203, 139, 0.18)"
        stroke="#E6C789"
        strokeOpacity="0.72"
        strokeWidth="1"
      />
      <rect
        x="19"
        y="28"
        width="9"
        height="8"
        stroke="#E6C789"
        strokeOpacity="0.64"
        strokeWidth="0.9"
      />
      <path
        d="M22 20 L42 10 M32 22 L42 12 M52 22 L42 12 M62 20 L42 10"
        stroke="#E6C789"
        strokeOpacity="0.48"
        strokeWidth="0.8"
      />
    </g>

    {/* Lush Spreading Heritage Shade Tree */}
    <g transform="translate(520, 14)">
      <path
        d="M44 94 C44 76 42 64 36 52 M46 94 C48 76 52 62 60 50 M45 70 L30 58"
        stroke="#DDB979"
        strokeOpacity="0.78"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M14 56 C6 44 16 26 32 26 C34 14 52 10 62 20 C76 16 90 28 84 42 C94 50 88 66 72 66 C64 70 54 68 48 64 C36 70 20 66 14 56 Z"
        fill="rgba(212, 174, 110, 0.16)"
        stroke="#E6C789"
        strokeOpacity="0.76"
        strokeWidth="1.25"
      />
      <path
        d="M24 46 C28 36 40 36 44 44 M46 32 C52 24 66 26 68 36 M60 50 C68 44 78 48 78 56"
        stroke="#E6C789"
        strokeOpacity="0.52"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </g>
  </svg>
);

export const OurStorySection: React.FC = () => {
  const ptrX = useMotionValue(0);
  const ptrY = useMotionValue(0);
  const smoothX = useSpring(ptrX, { stiffness: 75, damping: 22, mass: 0.9 });
  const smoothY = useSpring(ptrY, { stiffness: 75, damping: 22, mass: 0.9 });

  // Subtle parallax keeping the full photo width unclipped
  const photoX = useTransform(smoothX, [-0.5, 0.5], [5, -5]);
  const photoY = useTransform(smoothY, [-0.5, 0.5], [3, -3]);

  const etchingX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const etchingY = useTransform(smoothY, [-0.5, 0.5], [-3, 3]);

  const contentX = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const contentY = useTransform(smoothY, [-0.5, 0.5], [-2.5, 2.5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    ptrX.set((e.clientX - rect.left) / rect.width - 0.5);
    ptrY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    ptrX.set(0);
    ptrY.set(0);
  };

  return (
    <section
      aria-labelledby="our-story-heading"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative bg-[#34060D] overflow-hidden"
    >
      {/* Exact Aspect-Locked Panoramic Grid (62% Dining Scene | 38% Royal Maroon Panel) */}
      <div className="relative w-full grid grid-cols-1 lg:grid-cols-[62%_38%] lg:h-[clamp(320px,26vw,410px)]">
        {/* =================================================================
            LEFT 62%: Full Unclipped Sunlit Family Dining Scene
        ================================================================= */}
        <div className="relative h-[240px] sm:h-[310px] lg:h-full overflow-hidden">
          <motion.div
            initial={{ opacity: 0.4, scale: 1.06 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{ x: photoX, y: photoY }}
            className="absolute -inset-1.5 will-change-transform"
          >
            <img
              src={ourStoryFamily}
              alt="Smiling multi-generational Indian family enjoying warm rotis and puris together around a sunlit dining table"
              className="w-full h-full object-cover object-[center_46%] story-photo-breathe"
            />
          </motion.div>

          {/* Warm Sunlight Glow Streaming from Arched Windows */}
          <div
            aria-hidden="true"
            className="story-warm-glow pointer-events-none absolute inset-0 mix-blend-screen"
            style={{
              background:
                'radial-gradient(ellipse at 64% 24%, rgba(255, 222, 148, 0.30) 0%, rgba(242, 178, 86, 0.10) 44%, transparent 72%)',
            }}
          />
        </div>

        {/* =================================================================
            VERTICAL GOLD SEAM + TOP MUGHAL FINIAL (At Exact 62% Split)
        ================================================================= */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute top-0 bottom-0 left-[62%] -translate-x-1/2 w-[2.5px] z-30"
          style={{
            background:
              'linear-gradient(180deg, #F8E3AA 0%, #CFA055 50%, #9C6E29 100%)',
            boxShadow: '0 0 12px rgba(235, 198, 120, 0.35)',
          }}
        />
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute top-0 left-[62%] -translate-x-1/2 z-[35]"
        >
          <StoryCenterFinial />
        </div>

        {/* =================================================================
            RIGHT 38%: Royal Maroon "Our Story" Panel + Farm Etching
        ================================================================= */}
        <div
          className="relative flex items-center overflow-hidden border-t-2 lg:border-t-0 border-[#CFA055]"
          style={{
            background:
              'linear-gradient(135deg, #540B14 0%, #40070E 54%, #2B0409 100%)',
          }}
        >
          {/* Top-Right Ornate Mughal Corner Bracket */}
          <div aria-hidden="true" className="hidden lg:block absolute top-0 right-0 z-30">
            <StoryTopRightFiligree />
          </div>

          {/* Warm Velvet Ambient Spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                'radial-gradient(circle at 42% 34%, rgba(168, 42, 56, 0.28) 0%, transparent 65%)',
            }}
          />

          {/* Bottom-Right Parallax Vintage Farm, Furrows, Hut & Tree Etching */}
          <motion.div
            aria-hidden="true"
            style={{ x: etchingX, y: etchingY }}
            className="pointer-events-none absolute bottom-0 inset-x-0 h-[125px] sm:h-[145px] lg:h-[44%] z-10 will-change-transform"
          >
            <OurStoryFarmEtching />
          </motion.div>

          {/* Editorial Copy & CTA */}
          <motion.div
            style={{ x: contentX, y: contentY }}
            initial={{ opacity: 0, x: 24, y: 12 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 w-full px-6 py-9 sm:px-10 sm:py-10 lg:pl-10 lg:pr-8 lg:py-6 will-change-transform"
          >
            <h2
              id="our-story-heading"
              className="font-serif-royal italic font-medium text-[36px] sm:text-[42px] xl:text-[48px] leading-[1.02]"
              style={{
                background: 'linear-gradient(180deg, #FFF5D8 0%, #F0D28E 58%, #D6AD60 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                filter: 'drop-shadow(0 3px 14px rgba(18, 3, 5, 0.55))',
              }}
            >
              Our Story
            </h2>

            <p className="mt-2.5 text-[13px] sm:text-[14px] xl:text-[15px] leading-[1.48] text-[#F6E8D1]/92 max-w-[395px]">
              UJAS is a brand by Araxxa Foods Private Limited, built on the values of purity,
              tradition and trust. Rooted in India&apos;s rich food heritage, we bring you wholesome
              wheat essentials that add goodness to every meal.
            </p>

            <div className="mt-4 sm:mt-5">
              <a
                href="#/about"
                className="hero-cta-pill group relative overflow-hidden inline-flex items-center gap-2 rounded-full px-6 py-2 text-[13.5px] font-semibold"
              >
                <span className="relative z-10">Know More</span>
                <ArrowRight
                  className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                />
              </a>
            </div>
          </motion.div>
        </div>

        {/* =================================================================
            4D Floating Warm Golden Dust / Aroma Motes Across Both Panels
        ================================================================= */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[25] overflow-hidden"
        >
          {STORY_MOTES.map((m, i) => (
            <span
              key={i}
              style={{
                left: m.left,
                top: m.top,
                width: `${m.size}px`,
                height: `${m.size}px`,
                animationDelay: m.delay,
                backgroundColor: m.warm ? '#FFE3A3' : '#EBCB8B',
                boxShadow: m.warm
                  ? '0 0 8px rgba(255, 224, 150, 0.7)'
                  : '0 0 8px rgba(235, 203, 139, 0.55)',
              }}
              className="story-mote-float absolute rounded-full"
            />
          ))}
        </div>
      </div>
    </section>
  );
};
