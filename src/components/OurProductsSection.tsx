import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import chakkiAttaPouch from '../assets/images/hero-ujas-pouch.png';
import goldMaidaPouch from '../assets/images/product-gold-maida.png';
import soojiPouch from '../assets/images/product-sooji.png';
import heritagePalaceEtching from '../assets/images/heritage-palace-etching.png';

interface FeaturedCardData {
  slug: string;
  titleLines: string[];
  description: string;
  image: string;
  imageAlt: string;
  auraColor: string;
  breatheClass: string;
}

const FEATURED_CARDS: FeaturedCardData[] = [
  {
    slug: 'chakki-atta',
    titleLines: ['Chakki', 'Fresh Atta'],
    description: '100% whole wheat flour for soft, wholesome and delicious rotis.',
    image: chakkiAttaPouch,
    imageAlt: 'UJAS Chakki Fresh Atta 100% Whole Wheat Flour pouch',
    auraColor: 'rgba(182, 128, 62, 0.24)',
    breatheClass: 'products-pouch-breathe-0',
  },
  {
    slug: 'maida-gold',
    titleLines: ['Gold', 'Maida'],
    description: 'Refined for a smooth texture, ideal for puris, naans, cakes and baked creations.',
    image: goldMaidaPouch,
    imageAlt: 'UJAS Gold Maida refined wheat flour pouch',
    auraColor: 'rgba(235, 185, 58, 0.28)',
    breatheClass: 'products-pouch-breathe-1',
  },
  {
    slug: 'sooji',
    titleLines: ['Sooji'],
    description: 'Premium quality semolina, perfect for halwa, upma and a variety of homestyle dishes.',
    image: soojiPouch,
    imageAlt: 'UJAS Sooji premium quality semolina pouch',
    auraColor: 'rgba(124, 168, 72, 0.22)',
    breatheClass: 'products-pouch-breathe-2',
  },
];

const AMBIENT_MOTES = [
  { left: '12%', top: '24%', size: 4, delay: '0s' },
  { left: '28%', top: '78%', size: 3, delay: '1.4s' },
  { left: '46%', top: '16%', size: 4, delay: '2.1s' },
  { left: '63%', top: '84%', size: 3, delay: '0.7s' },
  { left: '81%', top: '22%', size: 5, delay: '1.9s' },
  { left: '91%', top: '68%', size: 3, delay: '2.8s' },
];

/**
 * Curved golden wheat-ear sprig flanking the "Our Products" title.
 */
const WheatHeaderSprig: React.FC<{ flip?: boolean }> = ({ flip = false }) => (
  <svg
    viewBox="0 0 110 42"
    fill="none"
    aria-hidden="true"
    className={`w-16 sm:w-24 lg:w-28 h-auto shrink-0 select-none ${
      flip ? '-scale-x-100' : ''
    }`}
  >
    <defs>
      <linearGradient id={flip ? 'sprigGradR' : 'sprigGradL'} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#D7A857" />
        <stop offset="55%" stopColor="#B98234" />
        <stop offset="100%" stopColor="#8E5F20" />
      </linearGradient>
    </defs>
    {/* Graceful curved stem */}
    <path
      d="M104 28 C78 24 44 19 8 15"
      stroke={`url(#${flip ? 'sprigGradR' : 'sprigGradL'})`}
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    {/* Lower secondary curved blade */}
    <path
      d="M96 31 C76 34 52 33 34 28"
      stroke={`url(#${flip ? 'sprigGradR' : 'sprigGradL'})`}
      strokeWidth="1"
      strokeOpacity="0.68"
      strokeLinecap="round"
    />
    {/* Wheat kernels along stem */}
    {[
      { cx: 22, cy: 14, r: -18 },
      { cx: 34, cy: 16, r: -16 },
      { cx: 46, cy: 18, r: -14 },
      { cx: 58, cy: 20, r: -12 },
      { cx: 70, cy: 22, r: -10 },
      { cx: 82, cy: 24, r: -8 },
    ].map((k, idx) => (
      <g key={idx} transform={`translate(${k.cx}, ${k.cy}) rotate(${k.r})`}>
        <path
          d="M0 0 C-5 -6 -12 -7 -15 -3 C-10 0 -5 1 0 0 Z"
          fill={`url(#${flip ? 'sprigGradR' : 'sprigGradL'})`}
        />
        <path
          d="M0 1 C-4 6 -11 8 -14 4 C-9 1 -5 1 0 1 Z"
          fill={`url(#${flip ? 'sprigGradR' : 'sprigGradL'})`}
          fillOpacity="0.88"
        />
        <path
          d="M-13 -3 L-21 -6"
          stroke={`url(#${flip ? 'sprigGradR' : 'sprigGradL'})`}
          strokeWidth="0.7"
          strokeOpacity="0.65"
        />
      </g>
    ))}
  </svg>
);

/**
 * Stepped/Notched Mughal heritage corner SVG matching the card frames in the reference image.
 */
const NotchedFrameCorner: React.FC<{ pos: 'tl' | 'tr' | 'bl' | 'br' }> = ({ pos }) => {
  const rot =
    pos === 'tr'
      ? 'rotate-90 top-[-1px] right-[-1px]'
      : pos === 'br'
      ? 'rotate-180 bottom-[-1px] right-[-1px]'
      : pos === 'bl'
      ? '-rotate-90 bottom-[-1px] left-[-1px]'
      : 'top-[-1px] left-[-1px]';

  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute w-7 h-7 z-20 ${rot}`}
    >
      {/* Mask out outer parchment corner behind notch */}
      <path d="M0 0 H14 V6 C9 6 6 9 6 14 H0 Z" fill="#F8EEDC" />
      {/* Outer stepped antique gold frame corner */}
      <path
        d="M1 28 V14 H7 C10.8 14 14 10.8 14 7 V1 H28"
        stroke="#C5985A"
        strokeWidth="1.25"
      />
      {/* Subtle inner double hairline */}
      <path
        d="M5 28 V17.5 H10.5 C14.2 17.5 17.5 14.2 17.5 10.5 V5 H28"
        stroke="#DFBA7F"
        strokeWidth="0.75"
        strokeOpacity="0.7"
      />
      <circle cx="9.5" cy="9.5" r="1.4" fill="#B88643" />
    </svg>
  );
};

/**
 * Interactive 3D/4D Heritage Product Card
 */
const HeritageProductCard: React.FC<{
  card: FeaturedCardData;
  index: number;
}> = ({ card, index }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 160, damping: 22, mass: 0.7 });
  const smoothY = useSpring(rawY, { stiffness: 160, damping: 22, mass: 0.7 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const packX = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const packY = useTransform(smoothY, [-0.5, 0.5], [-5, 5]);
  const sheenX = useTransform(smoothX, [-0.5, 0.5], ['-35%', '125%']);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onMouseLeave = () => {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 28, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.68, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1100 }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="h-full"
    >
      <motion.article
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="group relative h-full bg-[#FCF6EA]/82 backdrop-blur-[2px] border border-[#C5985A]/80 shadow-[0_14px_34px_-18px_rgba(72,22,16,0.28)] hover:shadow-[0_24px_48px_-16px_rgba(72,18,21,0.34)] transition-shadow duration-300 px-4 py-5 sm:px-5 sm:py-6"
      >
        {/* Subtle inner double-line heritage frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[4px] border border-[#DFBA7F]/60 z-10"
        />

        {/* Notched Mughal Heritage Corners */}
        <NotchedFrameCorner pos="tl" />
        <NotchedFrameCorner pos="tr" />
        <NotchedFrameCorner pos="bl" />
        <NotchedFrameCorner pos="br" />

        {/* Dynamic soft warm sheen across card surface on hover */}
        <motion.div
          aria-hidden="true"
          style={{ x: sheenX }}
          className={`pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#FFFDF7]/50 to-transparent skew-x-[-18deg] transition-opacity duration-300 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Horizontal Split Layout: Left Pouch | Right Copy & Button */}
        <div className="relative z-10 grid grid-cols-12 gap-3 sm:gap-4 items-center h-full">
          {/* Left 3D Floating Product Pouch */}
          <div className="col-span-5 relative flex items-center justify-center py-1">
            {/* Warm Radial Glow Behind Pouch */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full transition-transform duration-500 group-hover:scale-110"
              style={{
                background: `radial-gradient(circle, ${card.auraColor} 0%, transparent 70%)`,
              }}
            />

            {/* Grounded Contact Shadow */}
            <div
              aria-hidden="true"
              className="absolute -bottom-1 left-[14%] right-[14%] h-4 rounded-full transition-transform duration-300 group-hover:scale-x-90"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(46, 14, 12, 0.34) 0%, transparent 74%)',
                filter: 'blur(3px)',
              }}
            />

            <motion.div
              style={{
                x: packX,
                y: packY,
                transform: hovered ? 'translateZ(28px) scale(1.055)' : 'translateZ(0px) scale(1)',
                transition: 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className={`relative w-full max-w-[148px] sm:max-w-[162px] ${card.breatheClass}`}
            >
              <img
                src={card.image}
                alt={card.imageAlt}
                className="w-full h-auto object-contain drop-shadow-[0_14px_20px_rgba(48,16,12,0.28)]"
              />
              {/* Glossy Foil Specular Sweep masked to pouch */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{
                  maskImage: `url(${card.image})`,
                  WebkitMaskImage: `url(${card.image})`,
                  maskSize: '100% 100%',
                  WebkitMaskSize: '100% 100%',
                  maskRepeat: 'no-repeat',
                  WebkitMaskRepeat: 'no-repeat',
                }}
              >
                <div
                  className="hero-foil-sweep absolute inset-y-0 w-[45%]"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent 0%, rgba(255,252,238,0.34) 50%, transparent 100%)',
                  }}
                />
              </div>
            </motion.div>
          </div>

          {/* Right Product Typography & Maroon CTA */}
          <div className="col-span-7 flex flex-col justify-between h-full py-1 pl-1">
            <div>
              <h3 className="font-serif-royal font-semibold text-[25px] sm:text-[28px] xl:text-[30px] leading-[1.06] text-[#481215]">
                {card.titleLines.map((line, i) => (
                  <span key={line} className={i > 0 ? 'block' : 'block'}>
                    {line}
                  </span>
                ))}
              </h3>
              <p className="mt-2.5 text-[13px] sm:text-[13.5px] leading-[1.46] text-[#4B2D23]/92">
                {card.description}
              </p>
            </div>

            <div className="mt-4 pt-1">
              <a
                href={`#/product/${card.slug}`}
                className="btn-maroon-pill group/btn relative overflow-hidden inline-flex items-center gap-2 rounded-full px-5 py-2 text-[12.5px] sm:text-[13px] font-medium whitespace-nowrap"
              >
                <span className="relative z-10">View Product</span>
                <ArrowRight
                  className="relative z-10 w-3.5 h-3.5 text-[#EBCB8B] transition-transform duration-300 group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-600 bg-gradient-to-r from-transparent via-[#F7DFAA]/25 to-transparent"
                />
              </a>
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
};

export const OurProductsSection: React.FC = () => {
  const ptrX = useMotionValue(0);
  const ptrY = useMotionValue(0);
  const smoothPtrX = useSpring(ptrX, { stiffness: 70, damping: 22 });
  const smoothPtrY = useSpring(ptrY, { stiffness: 70, damping: 22 });

  const sketchLeftX = useTransform(smoothPtrX, [-0.5, 0.5], [-10, 10]);
  const sketchRightX = useTransform(smoothPtrX, [-0.5, 0.5], [10, -10]);
  const sketchY = useTransform(smoothPtrY, [-0.5, 0.5], [-6, 6]);

  const onSectionMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    ptrX.set((e.clientX - rect.left) / rect.width - 0.5);
    ptrY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onSectionLeave = () => {
    ptrX.set(0);
    ptrY.set(0);
  };

  return (
    <section
      aria-labelledby="our-products-heading"
      onMouseMove={onSectionMove}
      onMouseLeave={onSectionLeave}
      className="relative py-14 sm:py-18 lg:py-20 overflow-hidden bg-parchment"
    >
      {/* Subtle Parchment Warm Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(255, 250, 240, 0.45) 0%, transparent 72%)',
        }}
      />

      {/* Left Heritage Palace Etching with Parallax */}
      <motion.div
        aria-hidden="true"
        style={{ x: sketchLeftX, y: sketchY }}
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-[260px] sm:w-[340px] lg:w-[420px] opacity-[0.26] will-change-transform hidden sm:block"
      >
        <img
          src={heritagePalaceEtching}
          alt=""
          className="h-full w-full object-cover object-left"
          style={{
            maskImage: 'linear-gradient(90deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 60%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(90deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 60%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* Right Mirrored Heritage Palace Etching with Parallax */}
      <motion.div
        aria-hidden="true"
        style={{ x: sketchRightX, y: sketchY }}
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-[260px] sm:w-[340px] lg:w-[420px] opacity-[0.25] will-change-transform hidden sm:block"
      >
        <img
          src={heritagePalaceEtching}
          alt=""
          className="h-full w-full object-cover object-left -scale-x-100"
          style={{
            maskImage: 'linear-gradient(270deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 60%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(270deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 60%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* Subtle Floating Golden Wheat-Dust Motes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {AMBIENT_MOTES.map((m, i) => (
          <span
            key={i}
            style={{
              left: m.left,
              top: m.top,
              width: `${m.size}px`,
              height: `${m.size}px`,
              animationDelay: m.delay,
            }}
            className="products-parchment-mote absolute rounded-full bg-[#C99A49]"
          />
        ))}
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Wheat-Flanked Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <div className="products-wheat-sprig">
              <WheatHeaderSprig />
            </div>
            <h2
              id="our-products-heading"
              className="font-serif-royal font-semibold text-4xl sm:text-5xl lg:text-[52px] leading-none text-[#481215]"
            >
              Our Products
            </h2>
            <div className="products-wheat-sprig">
              <WheatHeaderSprig flip />
            </div>
          </div>
          <p className="mt-2.5 text-sm sm:text-base lg:text-[17px] text-[#4C2A20]/90 font-medium">
            A range of high-quality wheat essentials crafted for your kitchen.
          </p>
        </motion.div>

        {/* Three Horizontal Heritage Product Cards */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-3 gap-5 xl:gap-7 items-stretch">
          {FEATURED_CARDS.map((card, idx) => (
            <HeritageProductCard key={card.slug} card={card} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

