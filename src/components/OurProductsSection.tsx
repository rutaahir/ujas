import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { resolveProductBackImage, resolveProductPackImage } from './ProductVisual';
import heritagePalaceEtching from '../assets/images/heritage-palace-etching.png';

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
 * Minimal Luxury Product Showcase Card:
 * Shows ONLY Front + Back flippable product image & impressive product name below.
 */
const MinimalProductShowcaseCard: React.FC<{
  slug: string;
  title: string;
  frontImage: string;
  backImage: string | null;
  visibilityClass?: string;
}> = ({ slug, title, frontImage, backImage, visibilityClass = 'flex' }) => {
  const [pouchHovered, setPouchHovered] = useState(false);
  const [pouchPinnedBack, setPouchPinnedBack] = useState(false);
  const hasBack = Boolean(backImage);
  const showBack = hasBack && (pouchPinnedBack || pouchHovered);

  return (
    <motion.article
      onClick={() => {
        window.location.hash = `#/product/${slug}`;
      }}
      whileHover={{ y: -8, scale: 1.03 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative cursor-pointer px-1 sm:px-2 py-3 flex-col items-center text-center ${visibilityClass}`}
    >
      <div
        style={{ perspective: 1000 }}
        onClick={(e) => {
          if (!hasBack) return;
          e.stopPropagation();
          setPouchPinnedBack((prev) => !prev);
        }}
        onMouseEnter={() => { if (hasBack) setPouchHovered(true); }}
        onMouseLeave={() => setPouchHovered(false)}
        title={hasBack ? 'Hover or click to view back side' : title}
        className="relative w-[190px] h-[250px] sm:w-[162px] sm:h-[212px] lg:w-[174px] lg:h-[228px] mx-auto flex items-center justify-center select-none"
      >
        <div
          style={{
            transform: showBack ? 'rotateY(180deg) scale(1.06)' : 'rotateY(0deg) scale(1)',
            transformStyle: 'preserve-3d',
            transition: 'transform 620ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="relative w-full h-full flex items-center justify-center"
        >
          <img
            src={frontImage}
            alt={title}
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
            className="w-full h-full object-contain drop-shadow-[0_18px_24px_rgba(48,16,12,0.3)]"
          />
          {backImage && (
            <img
              src={backImage}
              alt={`${title} back side`}
              style={{
                transform: 'rotateY(180deg)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
              className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_18px_24px_rgba(48,16,12,0.3)]"
            />
          )}
        </div>
      </div>

      {/* Grounded Contact Shadow */}
      <div
        aria-hidden="true"
        className="mt-1 h-2.5 w-28 rounded-full opacity-60 transition-transform duration-300 group-hover:scale-x-90"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(46, 14, 12, 0.28) 0%, transparent 72%)',
          filter: 'blur(2px)',
        }}
      />

      <h3 className="mt-2.5 font-serif-royal font-semibold text-lg sm:text-xl text-[#481215] group-hover:text-[#8B1E2D] transition-colors leading-tight">
        {title}
      </h3>
    </motion.article>
  );
};

export const OurProductsSection: React.FC = () => {
  const { products } = useSiteData();
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);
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

  const rowPool =
    products.length === 0
      ? []
      : Array.from({ length: Math.max(5, products.length) }, (_, i) => products[i % products.length]);

  useEffect(() => {
    if (rowPool.length <= 1) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setSlideIndex((prev) => (prev + 1) % rowPool.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [rowPool.length]);

  const handlePrev = () => {
    if (rowPool.length === 0) return;
    setDirection(-1);
    setSlideIndex((prev) => (prev - 1 + rowPool.length) % rowPool.length);
  };

  const handleNext = () => {
    if (rowPool.length === 0) return;
    setDirection(1);
    setSlideIndex((prev) => (prev + 1) % rowPool.length);
  };

  const visibleFive =
    rowPool.length > 0
      ? Array.from({ length: 5 }, (_, offset) => rowPool[(slideIndex + offset) % rowPool.length])
      : [];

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
      <div className="relative z-10 w-[90%] mx-auto">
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

        {/* Frameless 5-Per-Row Moving Product Showcase with Left & Right Navigation */}
        <div className="mt-8 sm:mt-10 relative flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous product"
            className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-[#4A0E1A] text-[#EBCB8B] border border-[#C9A24B]/65 shadow-lg hover:bg-[#6B1426] hover:scale-105 transition-all flex items-center justify-center shrink-0 cursor-pointer z-20"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <div className="flex-1 min-w-0 overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slideIndex}
                initial={{ opacity: 0.35, x: direction * 54 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0.35, x: direction * -54 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-5"
              >
                {visibleFive.map((prod, idx) => {
                  const frontImg = (prod as any).imageUrl || resolveProductPackImage(prod.name) || '';
                  const backImg = resolveProductBackImage(prod.displayTitle || prod.name);
                  const visibilityClass =
                    idx === 0 ? 'flex' : idx < 3 ? 'hidden sm:flex' : 'hidden lg:flex';
                  return (
                    <MinimalProductShowcaseCard
                      key={`${prod.slug}-${idx}`}
                      slug={prod.slug}
                      title={prod.displayTitle || prod.name}
                      frontImage={frontImg}
                      backImage={backImg}
                      visibilityClass={visibilityClass}
                    />
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next product"
            className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-[#4A0E1A] text-[#EBCB8B] border border-[#C9A24B]/65 shadow-lg hover:bg-[#6B1426] hover:scale-105 transition-all flex items-center justify-center shrink-0 cursor-pointer z-20"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Explore Products Link */}
        <div className="mt-8 text-center">
          <a
            href="#/products"
            className="hero-cta-pill group relative overflow-hidden inline-flex items-center gap-2.5 rounded-full px-8 py-3 text-sm font-semibold shadow-md"
          >
            <span className="relative z-10">Explore Products</span>
            <ArrowRight
              className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

