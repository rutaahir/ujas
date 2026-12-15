import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Home, Wheat } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { resolveProductPackImage } from '../components/ProductVisual';
import { HomePage } from './HomePage';
import homeNewHeroBg from '../assets/images/home-new-hero-bg.jpg';
import heroUjasPouch from '../assets/images/hero-ujas-pouch.png';
import productSooji from '../assets/images/product-sooji.png';
import productGoldMaida from '../assets/images/product-gold-maida.png';

interface CarouselProduct {
  id: string;
  label: string;
  src: string;
  slug: string;
}

const FALLBACK_PRODUCTS: CarouselProduct[] = [
  { id: 'sooji', label: 'UJAS Sooji', src: productSooji, slug: 'ujas-sooji' },
  { id: 'chakki-atta', label: 'Chakki Fresh Atta', src: heroUjasPouch, slug: 'chakki-atta' },
  { id: 'gold-maida', label: 'Gold Maida', src: productGoldMaida, slug: 'gold-maida' },
];

const TRUST_BADGES = [
  { id: 'natural', line1: 'Natural', line2: 'Ingredients', Icon: Wheat },
  { id: 'quality', line1: 'Consistent', line2: 'Quality', Icon: CheckCircle2 },
  { id: 'home', line1: 'Made for', line2: 'Every Home', Icon: Home },
];

const AUTO_SWAP_MS = 3400;

export const HomeNewPage: React.FC<{
  onOpenEnquiry: (product?: string) => void;
  onOpenDistributor: () => void;
}> = ({ onOpenEnquiry, onOpenDistributor }) => {
  const { products: dbProducts } = useSiteData();

  const items: CarouselProduct[] = useMemo(() => {
    if (Array.isArray(dbProducts) && dbProducts.length >= 3) {
      return dbProducts.map((p: any, idx: number) => ({
        id: String(p.id || p.slug || idx),
        label: p.displayTitle || p.name || 'UJAS Product',
        src: p.imageUrl || resolveProductPackImage(p.displayTitle || p.name) || heroUjasPouch,
        slug: p.slug || 'chakki-atta',
      }));
    }
    return FALLBACK_PRODUCTS;
  }, [dbProducts]);

  // Default center index = 1 (Sooji · Chakki Fresh Atta · Gold Maida)
  const [centerIdx, setCenterIdx] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length < 2) return;
    const timer = window.setInterval(() => {
      setCenterIdx((prev) => (prev + 1) % items.length);
    }, AUTO_SWAP_MS);
    return () => window.clearInterval(timer);
  }, [paused, items.length]);

  const len = items.length;
  const safeCenter = ((centerIdx % len) + len) % len;

  const handlePrev = () => setCenterIdx((prev) => (prev - 1 + len) % len);
  const handleNext = () => setCenterIdx((prev) => (prev + 1) % len);

  // Compute shortest circular signed offset from safeCenter (-floor(n/2) .. +floor(n/2))
  const getOffset = (idx: number) => {
    let diff = (idx - safeCenter) % len;
    if (diff > len / 2) diff -= len;
    if (diff < -len / 2) diff += len;
    return diff;
  };

  // Subtle mouse-driven 3D parallax
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(rawY, { stiffness: 90, damping: 20 });
  const bgX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const bgY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const stageRotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const stageRotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    setPaused(false);
  };

  const heroSection = (
    <section
      aria-label="UJAS Premium Quality Hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[calc(100vh-80px)] lg:min-h-[700px] xl:min-h-[750px] flex items-center overflow-hidden bg-[#F4ECE0] select-none"
    >
      {/* Matching Sunlit Cream Wall & Stone Tabletop Background — Full Crisp Bowls */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        className="pointer-events-none absolute -inset-x-4 -top-4 -bottom-12 z-0 will-change-transform"
      >
        <img
          src={homeNewHeroBg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-[center_82%]"
        />
      </motion.div>

      {/* Thin Crisp Bottom Edge Melt (keeps wheat bowl, stalks & flour bowl 100% sharp) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 sm:h-12 z-[2] bg-gradient-to-t from-[#FBF5E8] via-[#FBF5E8]/55 to-transparent"
      />

      {/* Soft Warm Sunlight Sheen Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-br from-[#FFFDF9]/22 via-transparent to-[#F2E6D5]/22"
      />

      {/* Main Content Container */}
      <div className="relative z-10 w-[90%] max-w-[1440px] mx-auto py-12 sm:py-16 lg:py-0 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-4 items-center">
        {/* LEFT COLUMN: Editorial Headline, Subtitle, Dual CTAs & 3 Minimal Trust Badges */}
        <div className="lg:col-span-5 text-center lg:text-left lg:-mt-10">
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif-royal font-semibold text-[42px] sm:text-[56px] xl:text-[68px] leading-[1.03] tracking-[-0.015em] text-[#4A0E1A]"
          >
            The Goodness
            <span className="block">of Every Grain</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 text-base sm:text-lg xl:text-[19px] text-[#3A2820]/90 font-normal leading-relaxed max-w-md mx-auto lg:mx-0"
          >
            Premium wheat essentials for everyday meals and special moments.
          </motion.p>

          {/* Dual Pill CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
          >
            <a
              href="/products"
              className="group relative overflow-hidden inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#E5BF68] via-[#CFA042] to-[#B88424] text-[#3A0A14] font-semibold text-sm sm:text-[15px] px-7 py-3 shadow-[0_10px_24px_-8px_rgba(148,104,28,0.55)] hover:brightness-105 transition-all"
            >
              <span className="relative z-10">Explore Products</span>
              <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/45 to-transparent"
              />
            </a>
            <a
              href="/about"
              className="inline-flex items-center justify-center rounded-full border border-[#6E3B3B]/45 bg-[#FFFDF8]/65 hover:bg-[#FFFDF8] text-[#4A0E1A] font-semibold text-sm sm:text-[15px] px-7 py-3 shadow-sm transition-all"
            >
              Our Story
            </a>
          </motion.div>

          {/* 3 Minimal Gold Line-Icon Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 mt-9 sm:mt-10 grid grid-cols-3 max-w-md mx-auto lg:mx-0 divide-x divide-[#C9A24B]/55"
          >
            {TRUST_BADGES.map(({ id, line1, line2, Icon }, idx) => (
              <motion.div
                key={id}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col items-center text-center px-2 sm:px-3"
              >
                <motion.div
                  animate={{ y: [0, -2.5, 0] }}
                  transition={{
                    duration: 3 + idx * 0.3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.2,
                  }}
                >
                  <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-[#9E6B1E]" strokeWidth={1.55} />
                </motion.div>
                <span className="mt-1.5 text-[11.5px] sm:text-xs font-medium text-[#3A2820] leading-tight">
                  {line1}
                  <span className="block">{line2}</span>
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT COLUMN: True 3D Orbital Coverflow Carousel (Zero Unmount/Remount!) */}
        <div
          className="lg:col-span-7 flex flex-col items-center justify-end lg:pt-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          style={{ perspective: 1400 }}
        >
          <div className="relative w-full max-w-[820px] flex items-center justify-center">
            {/* Prev Arrow */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous product"
              className="hidden sm:flex absolute left-0 xl:-left-3 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-[#FFFDF8]/85 hover:bg-[#4A0E1A] text-[#4A0E1A] hover:text-[#EBCB8B] border border-[#C9A24B]/65 shadow-md items-center justify-center transition-all hover:scale-105 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* 3D Orbit Stage */}
            <motion.div
              style={{
                rotateX: stageRotateX,
                rotateY: stageRotateY,
                transformStyle: 'preserve-3d',
              }}
              className="relative w-full h-[310px] sm:h-[395px] lg:h-[465px] flex items-end justify-center"
            >
              {/* Soft Golden Spotlight Glow Behind Center Product */}
              <motion.div
                aria-hidden="true"
                animate={{ scale: [0.96, 1.06, 0.96], opacity: [0.42, 0.65, 0.42] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] rounded-full z-[8]"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,232,168,0.58) 0%, rgba(214,166,76,0.18) 45%, transparent 72%)',
                }}
              />

              {/* Every Product stays mounted and glides smoothly around the 3D orbit */}
              {items.map((item, idx) => {
                const offset = getOffset(idx);
                const isCenter = offset === 0;
                const isLeft = offset === -1;
                const isRight = offset === 1;
                const isVisibleSide = isLeft || isRight;

                // Continuous elliptical 3D orbit positions
                const xTarget = isCenter
                  ? '0%'
                  : isLeft
                    ? '-68%'
                    : isRight
                      ? '68%'
                      : offset < 0
                        ? '-108%'
                        : '108%';
                const yTarget = isCenter ? -16 : isVisibleSide ? 14 : 26;
                const scaleTarget = isCenter ? 1.04 : isVisibleSide ? 0.78 : 0.48;
                const rotateYTarget = isCenter ? 0 : isLeft ? 20 : isRight ? -20 : offset < 0 ? 32 : -32;
                const opacityTarget = isCenter ? 1 : isVisibleSide ? 0.93 : 0;
                const zIndex = isCenter ? 30 : isVisibleSide ? 20 : 5;
                const blurTarget = isCenter ? 'blur(0px)' : isVisibleSide ? 'blur(0.4px)' : 'blur(4px)';

                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    aria-label={isCenter ? `Open ${item.label}` : `Bring ${item.label} to center`}
                    onClick={() => {
                      if (isCenter) {
                        const target = `/product/${item.slug}`;
                        window.history.pushState(null, '', target);
                        window.dispatchEvent(new PopStateEvent('popstate'));
                      } else {
                        setCenterIdx(idx);
                      }
                    }}
                    animate={{
                      x: xTarget,
                      y: yTarget,
                      scale: scaleTarget,
                      rotateY: rotateYTarget,
                      opacity: opacityTarget,
                      filter: blurTarget,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 115,
                      damping: 19,
                      mass: 0.95,
                    }}
                    whileHover={
                      isCenter
                        ? { scale: 1.08, y: -22 }
                        : isVisibleSide
                          ? { scale: 0.84, y: 4, opacity: 1 }
                          : undefined
                    }
                    style={{
                      zIndex,
                      transformStyle: 'preserve-3d',
                      pointerEvents: isCenter || isVisibleSide ? 'auto' : 'none',
                    }}
                    className="group absolute bottom-2 flex flex-col items-center cursor-pointer focus:outline-none will-change-transform"
                  >
                    {/* Grounded Contact Shadow on Travertine Tabletop */}
                    <motion.div
                      aria-hidden="true"
                      animate={{
                        scaleX: isCenter ? 1 : 0.8,
                        opacity: isCenter ? 0.36 : 0.22,
                      }}
                      transition={{ duration: 0.5 }}
                      className="pointer-events-none absolute -bottom-2 inset-x-[10%] h-5 rounded-full bg-[#3A2210] blur-md"
                    />

                    {/* Subtle Floating Breathing Motion */}
                    <motion.div
                      animate={isCenter ? { y: [0, -6, 0] } : { y: [0, -2, 0] }}
                      transition={{
                        duration: isCenter ? 3.6 : 4.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="relative w-[170px] h-[235px] sm:w-[235px] sm:h-[320px] lg:w-[285px] lg:h-[395px] flex items-end justify-center"
                    >
                      <img
                        src={item.src}
                        alt={item.label}
                        className={`w-full h-full object-contain transition-all duration-500 ${
                          isCenter
                            ? 'drop-shadow-[0_26px_38px_rgba(62,32,12,0.36)]'
                            : 'drop-shadow-[0_14px_20px_rgba(62,32,12,0.22)]'
                        }`}
                      />

                      {/* Specular Foil Gloss Sweep When Locked In Center */}
                      {isCenter && (
                        <motion.div
                          key={`sheen-${safeCenter}`}
                          aria-hidden="true"
                          initial={{ x: '-120%', opacity: 0 }}
                          animate={{ x: '130%', opacity: [0, 0.75, 0] }}
                          transition={{ duration: 1.05, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="pointer-events-none absolute inset-y-4 w-[48%] -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent mix-blend-overlay"
                        />
                      )}
                    </motion.div>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Next Arrow */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next product"
              className="hidden sm:flex absolute right-0 xl:-right-3 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-[#FFFDF8]/85 hover:bg-[#4A0E1A] text-[#4A0E1A] hover:text-[#EBCB8B] border border-[#C9A24B]/65 shadow-md items-center justify-center transition-all hover:scale-105 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Animated Spotlight Title, Dots & Auto-Swap Progress Bar */}
          <div className="mt-4 flex flex-col items-center gap-2.5 z-30">
            <div className="h-7 overflow-hidden flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={items[safeCenter]?.id}
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -18, opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="font-serif-royal text-lg sm:text-xl font-semibold text-[#4A0E1A] tracking-wide whitespace-nowrap"
                >
                  {items[safeCenter]?.label}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Auto-swap thin gold progress track */}
            <div className="w-36 h-[2.5px] rounded-full bg-[#4A0E1A]/15 overflow-hidden">
              {!paused && (
                <motion.div
                  key={`prog-${safeCenter}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: AUTO_SWAP_MS / 1000, ease: 'linear' }}
                  style={{ transformOrigin: 'left' }}
                  className="h-full w-full bg-gradient-to-r from-[#8B1E2D] via-[#D9B26A] to-[#4A0E1A]"
                />
              )}
            </div>

            <div className="flex items-center justify-center gap-1.5 flex-wrap max-w-[340px]">
              {items.map((p, idx) => (
                <button
                  key={`${p.id}-dot-${idx}`}
                  type="button"
                  aria-label={`Show ${p.label}`}
                  onClick={() => setCenterIdx(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === safeCenter
                      ? 'w-6 bg-[#4A0E1A]'
                      : 'w-2 bg-[#4A0E1A]/25 hover:bg-[#4A0E1A]/55'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <HomePage
      heroSlot={heroSection}
      onOpenEnquiry={onOpenEnquiry}
      onOpenDistributor={onOpenDistributor}
    />
  );
};
