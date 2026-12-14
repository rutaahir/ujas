import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { resolveProductPackImage } from './ProductVisual';
import heroBgScene from '../assets/images/hero-bg-scene.jpg';
import heroUjasPouch from '../assets/images/hero-ujas-pouch.png';
import productGoldMaida from '../assets/images/product-gold-maida.png';
import productSooji from '../assets/images/product-sooji.png';
import heroRotiPlatter from '../assets/images/hero-roti-platter.png';
import heroWheatLeft from '../assets/images/hero-wheat-left.png';

const HERO_SLIDE_POUCHES = [
  { src: heroUjasPouch, alt: 'UJAS Premium Quality Chakki Fresh Atta Pouch', label: 'Chakki Fresh Atta' },
  { src: productGoldMaida, alt: 'UJAS Premium Quality Gold Maida Pouch', label: 'Gold Maida' },
  { src: productSooji, alt: 'UJAS Premium Quality Sooji Pouch', label: 'UJAS Sooji' },
];

/**
 * Ornamental horizontal gold divider with center diamond-scroll emblem matching the reference.
 */
const HeroHeadlineDivider: React.FC = () => (
  <div className="flex items-center gap-2.5 w-full max-w-[300px] sm:max-w-[350px]" aria-hidden="true">
    <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#B8862D]/60 to-[#9E6B1E]" />
    <svg viewBox="0 0 64 20" className="w-12 h-4 shrink-0" fill="none">
      <path
        d="M2 10 H21 M43 10 H62"
        stroke="#B8862D"
        strokeWidth="1.15"
        strokeOpacity="0.85"
      />
      <path
        d="M32 3 L38 10 L32 17 L26 10 Z"
        stroke="#9E6B1E"
        strokeWidth="1.25"
        fill="rgba(184, 134, 45, 0.18)"
      />
      <path
        d="M22 10 C24 6 27 6 28 10 C27 14 24 14 22 10 Z
           M42 10 C40 6 37 6 36 10 C37 14 40 14 42 10 Z"
        stroke="#B8862D"
        strokeWidth="1"
      />
      <circle cx="32" cy="10" r="1.8" fill="#9E6B1E" />
    </svg>
    <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#B8862D]/60 to-[#9E6B1E]" />
  </div>
);

/**
 * Custom calligraphic swash capital "T" matching "The Goodness" in the reference hero.
 */
const CalligraphicSwashT: React.FC = () => (
  <svg
    viewBox="0 0 88 76"
    aria-hidden="true"
    className="inline-block w-[0.98em] h-[0.92em] -ml-[0.16em] -mr-[0.06em] align-baseline translate-y-[0.06em] overflow-visible select-none"
  >
    <defs>
      <linearGradient id="swashTGold" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#4A0E1A" />
        <stop offset="55%" stopColor="#6B1426" />
        <stop offset="100%" stopColor="#9E6B1E" />
      </linearGradient>
    </defs>
    {/* Sweeping calligraphic crossbar + curved upright stem */}
    <path
      d="M6 25 C4 13 18 7 37 9 C52 10.5 67 12 79 9 C83 8 85 5 83 3.5 C80 2 75 6 66 7.5 C50 10 31 5 18 8 C7 10.5 2 18 5 25 C6.5 28.5 11 29 12 26 C12.8 23.5 9.5 21.5 10.5 17.5 C12 12.5 23 11.5 39 13.5 C38 28 36 47 32 61 C30.5 66 28 69 23.5 70.5 C21 71.2 21.5 73 24.5 73 L46.5 73 C49 73 49.5 71.2 46.5 70.5 C42 69.5 41 66 42.5 59 C45.5 45 47.5 27 48 14 C60 15 72 15.5 80 12.5 C83.5 11 85 8.5 84 6.5"
      fill="url(#swashTGold)"
      style={{ filter: 'drop-shadow(0 3px 10px rgba(27, 53, 44, 0.14))' }}
    />
  </svg>
);

interface DustParticle {
  x: number;
  y: number;
  z: number; // 0.35 (far) to 1.45 (near foreground)
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  isFlourRising: boolean;
}

/**
 * 4D Multi-Depth Atmospheric Particle Canvas:
 * - Sunlit golden wheat-chaff & bokeh dust motes across 3 depth planes
 * - Subtle rising flour mist above the hammered brass bowl
 * - Gentle interactive cursor wind wake
 */
const HeroAtmosphereCanvas: React.FC<{
  pointerRef: React.MutableRefObject<{ x: number; y: number; active: boolean }>;
}> = ({ pointerRef }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const createParticles = (w: number, h: number): DustParticle[] => {
      const count = w < 640 ? 28 : 54;
      const list: DustParticle[] = [];
      for (let i = 0; i < count; i++) {
        const isFlourRising = i < Math.floor(count * 0.28);
        const z = 0.4 + Math.random() * 1.1;
        list.push({
          x: isFlourRising
            ? w * (0.42 + Math.random() * 0.12)
            : Math.random() * w,
          y: isFlourRising
            ? h * (0.56 + Math.random() * 0.28)
            : Math.random() * h,
          z,
          r: isFlourRising ? 0.9 + Math.random() * 1.8 : (1.1 + Math.random() * 2.8) * z,
          vx: isFlourRising ? (Math.random() - 0.5) * 0.14 : (0.08 + Math.random() * 0.22) * z,
          vy: isFlourRising ? -(0.18 + Math.random() * 0.28) : -(0.04 + Math.random() * 0.14) * z,
          alpha: isFlourRising ? 0.18 + Math.random() * 0.28 : 0.16 + Math.random() * 0.42,
          phase: Math.random() * Math.PI * 2,
          isFlourRising,
        });
      }
      return list;
    };

    let particles: DustParticle[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    resize();
    window.addEventListener('resize', resize);

    let last = performance.now();
    const render = (now: number) => {
      const dt = Math.min(32, now - last) / 16.67;
      last = now;
      ctx.clearRect(0, 0, width, height);

      const ptr = pointerRef.current;
      const px = (ptr.x + 0.5) * width;
      const py = (ptr.y + 0.5) * height;

      for (const p of particles) {
        if (!reduced) {
          p.phase += 0.02 * dt;
          p.x += (p.vx + Math.sin(p.phase) * 0.12) * dt;
          p.y += p.vy * dt;

          // Subtle interactive air current around cursor
          if (ptr.active) {
            const dx = p.x - px;
            const dy = p.y - py;
            const distSq = dx * dx + dy * dy;
            if (distSq < 18000 && distSq > 4) {
              const force = (1 - distSq / 18000) * 0.32 * p.z;
              const inv = 1 / Math.sqrt(distSq);
              p.x += dx * inv * force * dt;
              p.y += dy * inv * force * dt;
            }
          }

          if (p.isFlourRising) {
            if (p.y < height * 0.36 || p.x < width * 0.32 || p.x > width * 0.62) {
              p.x = width * (0.43 + Math.random() * 0.1);
              p.y = height * (0.7 + Math.random() * 0.12);
            }
          } else {
            if (p.x > width + 20) p.x = -20;
            if (p.x < -20) p.x = width + 20;
            if (p.y < -20) p.y = height + 20;
            if (p.y > height + 20) p.y = -20;
          }
        }

        const twinkle = 0.68 + 0.32 * Math.sin(p.phase * 1.4);
        const a = p.alpha * twinkle;

        // Warm golden sunlight bokeh / soft particle glow
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.6);
        if (p.isFlourRising) {
          grad.addColorStop(0, `rgba(255, 246, 224, ${a.toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(244, 214, 152, ${(a * 0.45).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(244, 214, 152, 0)');
        } else {
          grad.addColorStop(0, `rgba(255, 236, 178, ${a.toFixed(3)})`);
          grad.addColorStop(0.45, `rgba(235, 190, 102, ${(a * 0.5).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(235, 190, 102, 0)');
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 2.6, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [pointerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-[18]"
    />
  );
};

export const HeroSection: React.FC = () => {
  const { products: dbProducts } = useSiteData();
  const heroSlides =
    dbProducts.length > 0
      ? dbProducts.map((p: any) => ({
          src: p.imageUrl || resolveProductPackImage(p.displayTitle || p.name) || heroUjasPouch,
          alt: `UJAS ${p.displayTitle || p.name}`,
          label: p.displayTitle || p.name,
        }))
      : HERO_SLIDE_POUCHES;

  const [activePouchIdx, setActivePouchIdx] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActivePouchIdx((prev) => (prev + 1) % heroSlides.length);
    }, 3500);
    return () => window.clearInterval(id);
  }, [heroSlides.length]);

  const currentPouch = heroSlides[activePouchIdx % heroSlides.length];
  const pointerNormRef = useRef({ x: 0, y: 0, active: false });

  // Scroll-driven depth parallax as user scrolls past the Hero
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const scrollBgY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const scrollPouchY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const scrollRotiY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const scrollWheatY = useTransform(scrollYProgress, [0, 1], [0, -56]);

  // Damped 3D/4D motion springs for buttery 60fps spatial parallax
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springConfig = { stiffness: 95, damping: 20, mass: 0.85 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);

  // Depth-plane transforms (Far -> Mid -> Pouch -> Foreground)
  const bgX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const bgY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  const sunX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const sunY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const copyX = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const copyY = useTransform(smoothY, [-0.5, 0.5], [-4, 4]);

  const pouchX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const pouchY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);
  const pouchRotateY = useTransform(smoothX, [-0.5, 0.5], [-11, 11]);
  const pouchRotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);

  const rotiX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const rotiY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const wheatX = useTransform(smoothX, [-0.5, 0.5], [-24, 24]);
  const wheatY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx);
    rawY.set(ny);
    pointerNormRef.current = { x: nx, y: ny, active: true };
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    pointerNormRef.current = { x: 0, y: 0, active: false };
  };

  return (
    <section
      ref={heroRef}
      aria-label="UJAS Premium Quality Chakki Fresh Atta Hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative bg-gradient-to-br from-[#FFFDF7] via-[#FAF2DF] to-[#F3E5C8] overflow-hidden select-none"
    >
      {/* Main Widescreen Sunlit Stage */}
      <div className="relative w-full min-h-[600px] sm:min-h-[620px] md:min-h-[540px] md:h-[47vw] md:max-h-[760px] flex items-center overflow-hidden">
        {/* =================================================================
            LAYER 0: Sunlit Golden Wheat Field, Burlap Sack & Brass Bowl
        ================================================================= */}
        <motion.div style={{ y: scrollBgY }} className="absolute inset-0 z-0 will-change-transform">
          <motion.div
            style={{ x: bgX, y: bgY }}
            className="absolute -inset-4 will-change-transform"
          >
            <img
              src={heroBgScene}
              alt="Golden wheat field with burlap sack of wheat grains and hammered brass bowl of fresh flour"
              className="w-full h-full object-cover object-[56%_center] lg:object-center hero-bg-kenburns brightness-[1.06] saturate-[1.04]"
            />
          </motion.div>
        </motion.div>

        {/* Soft Sunlit Ivory Veil on Left for Crisp Text + Clear Natural Scene on Center & Right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2]"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,252,244,0.92) 0%, rgba(252,246,232,0.78) 28%, rgba(250,242,224,0.34) 48%, rgba(255,250,238,0.12) 70%, rgba(255,250,238,0.08) 100%)',
          }}
        />

        {/* Subtle Sunlit Halo Behind Sliding Product Pouch */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full z-[3]"
          style={{
            background:
              'radial-gradient(circle, rgba(255,252,244,0.45) 0%, rgba(250,236,204,0.18) 45%, transparent 72%)',
          }}
        />

        {/* =================================================================
            LAYER 1: Animated Volumetric Sunset God-Rays & Solar Corona
        ================================================================= */}
        <motion.div
          aria-hidden="true"
          style={{ x: sunX, y: sunY }}
          className="pointer-events-none absolute inset-0 z-[4] overflow-hidden mix-blend-screen"
        >
          {/* Rotating soft conic sunbeams centered on upper-right sunset sun */}
          <div
            className="hero-sun-rays absolute left-[87%] top-[21%] w-[780px] h-[780px] sm:w-[1040px] sm:h-[1040px] rounded-full opacity-45"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, rgba(255,214,132,0.22) 14deg, transparent 28deg, transparent 58deg, rgba(255,196,102,0.18) 72deg, transparent 88deg, transparent 132deg, rgba(255,224,152,0.20) 148deg, transparent 166deg, transparent 215deg, rgba(255,204,112,0.16) 232deg, transparent 250deg, transparent 300deg, rgba(255,224,156,0.22) 318deg, transparent 338deg)',
              maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 40%, transparent 70%)',
              WebkitMaskImage:
                'radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 40%, transparent 70%)',
            }}
          />
          {/* Breathing warm solar corona glow */}
          <div
            className="hero-sun-corona absolute left-[87%] top-[21%] w-[420px] h-[420px] sm:w-[580px] sm:h-[580px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255,244,205,0.62) 0%, rgba(255,196,94,0.34) 24%, rgba(235,140,48,0.12) 50%, transparent 72%)',
            }}
          />
          {/* Diagonal warm sunset flare streak across scene */}
          <div
            className="absolute right-[4%] top-[8%] w-[52%] h-[46%] opacity-30"
            style={{
              background:
                'radial-gradient(ellipse at 82% 24%, rgba(255,216,138,0.42) 0%, rgba(242,168,74,0.12) 45%, transparent 75%)',
            }}
          />
        </motion.div>

        {/* =================================================================
            LAYER 2: 4D Multi-Depth Dust Motes & Rising Flour Aura Canvas
        ================================================================= */}
        <HeroAtmosphereCanvas pointerRef={pointerNormRef} />

        {/* =================================================================
            LAYER 4: Left Foreground Swaying Wheat Stalks
        ================================================================= */}
        <motion.div
          aria-hidden="true"
          style={{ x: wheatX, y: scrollWheatY }}
          className="pointer-events-none absolute bottom-[-2%] left-[-3%] sm:left-[-1.2%] z-[25] w-[145px] md:w-[clamp(145px,13.8vw,255px)] will-change-transform hidden sm:block"
        >
          <motion.div style={{ y: wheatY }}>
            <img
              src={heroWheatLeft}
              alt=""
              className="w-full h-auto hero-wheat-sway drop-shadow-[0_12px_22px_rgba(0,0,0,0.65)]"
            />
          </motion.div>
        </motion.div>

        {/* =================================================================
            LAYER 5: 3D/4D Interactive UJAS Chakki Fresh Atta 5Kg Pouch
        ================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          style={{ x: pouchX, y: scrollPouchY }}
          className="hidden md:block absolute bottom-[2%] left-[49.5%] lg:left-[50.5%] z-[22] w-[clamp(275px,28.5vw,480px)] will-change-transform"
        >
          {/* Warm Sunset Backlight Rim Glow Behind Pouch */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 58% 45%, rgba(255,214,132,0.42) 0%, rgba(235,168,72,0.16) 45%, transparent 72%)',
            }}
          />

          {/* Grounded Soft Shadow under Pouch */}
          <div
            aria-hidden="true"
            className="hero-shadow-pulse absolute -bottom-3 left-[12%] right-[12%] h-6 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(110,78,34,0.28) 0%, rgba(150,114,62,0.12) 55%, transparent 78%)',
              filter: 'blur(4px)',
            }}
          />

          <motion.div style={{ y: pouchY }}>
            {/* 3D Tilting + Breathing Pouch Container */}
            <div style={{ perspective: 1200 }}>
            <motion.div
              style={{
                rotateX: pouchRotateX,
                rotateY: pouchRotateY,
                transformStyle: 'preserve-3d',
              }}
              className="relative hero-pouch-float will-change-transform"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPouch.label}
                  initial={{ opacity: 0, x: 42, scale: 0.92 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -42, scale: 0.92 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  <div className="w-[260px] h-[340px] sm:w-[320px] sm:h-[420px] lg:w-[370px] lg:h-[480px] mx-auto flex items-center justify-center">
                    <img
                      src={currentPouch.src}
                      alt={currentPouch.alt}
                      className="w-full h-full object-contain drop-shadow-[0_18px_28px_rgba(92,64,28,0.22)]"
                    />
                  </div>
                  {/* Specular Gloss Foil Light-Sweep Overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                    style={{
                      maskImage: `url(${currentPouch.src})`,
                      WebkitMaskImage: `url(${currentPouch.src})`,
                      maskSize: 'contain',
                      WebkitMaskSize: 'contain',
                      maskPosition: 'center',
                      WebkitMaskPosition: 'center',
                      maskRepeat: 'no-repeat',
                      WebkitMaskRepeat: 'no-repeat',
                    }}
                  >
                    <div
                      className="hero-foil-sweep absolute inset-y-0 w-[42%]"
                      style={{
                        background:
                          'linear-gradient(90deg, transparent 0%, rgba(255,248,224,0.28) 45%, rgba(255,255,255,0.42) 50%, rgba(255,248,224,0.22) 55%, transparent 100%)',
                      }}
                    />
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Indicator Dots */}
              <div className="mt-3 flex items-center justify-center gap-1.5 flex-wrap max-w-[260px] mx-auto">
                {heroSlides.map((p, idx) => (
                  <button
                    key={`${p.label}-${idx}`}
                    type="button"
                    aria-label={`Show ${p.label}`}
                    onClick={() => setActivePouchIdx(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activePouchIdx % heroSlides.length
                        ? 'w-6 bg-[#4A0E1A] shadow-sm'
                        : 'w-2 bg-[#4A0E1A]/25 hover:bg-[#4A0E1A]/55'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* =================================================================
            LAYER 6: Right Foreground Brass Plate of Puffed Rotis + Rising Steam
        ================================================================= */}
        <motion.div
          initial={{ opacity: 0, x: 26, y: 18 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.95, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          style={{ x: rotiX, y: scrollRotiY }}
          className="hidden md:block absolute bottom-[2%] right-[-1.5%] xl:right-[0.5%] z-[24] w-[clamp(235px,24.5vw,415px)] will-change-transform pointer-events-none"
        >
          <motion.div style={{ y: rotiY }} className="relative">
          {/* Rising Warm Roti Steam Wisps */}
          <div aria-hidden="true" className="absolute -top-10 left-[32%] right-[12%] h-28 overflow-visible">
            <svg viewBox="0 0 120 90" className="w-full h-full overflow-visible" fill="none">
              <path
                d="M38 82 C32 64 46 52 38 34 C32 20 42 8 38 0"
                stroke="rgba(255, 246, 228, 0.42)"
                strokeWidth="5"
                strokeLinecap="round"
                className="hero-roti-steam-1"
                style={{ filter: 'blur(5px)' }}
              />
              <path
                d="M66 84 C74 66 58 52 68 32 C74 18 62 6 66 -4"
                stroke="rgba(255, 242, 212, 0.36)"
                strokeWidth="6"
                strokeLinecap="round"
                className="hero-roti-steam-2"
                style={{ filter: 'blur(6px)' }}
              />
              <path
                d="M90 80 C84 62 96 48 88 30"
                stroke="rgba(255, 246, 228, 0.30)"
                strokeWidth="4.5"
                strokeLinecap="round"
                className="hero-roti-steam-3"
                style={{ filter: 'blur(5px)' }}
              />
            </svg>
          </div>

          {/* Soft Grounded Shadow under Brass Thali */}
          <div
            aria-hidden="true"
            className="absolute bottom-1 left-[12%] right-[6%] h-6 rounded-full"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(110,78,34,0.28) 0%, rgba(150,114,62,0.12) 60%, transparent 80%)',
              filter: 'blur(4px)',
            }}
          />

          <img
            src={heroRotiPlatter}
            alt="Freshly puffed golden phulka rotis in a hammered brass plate with wheat stalks"
            className="relative w-full h-auto drop-shadow-[0_16px_26px_rgba(92,64,28,0.22)]"
          />
          </motion.div>
        </motion.div>

        {/* =================================================================
            LAYER 7: Left Editorial Headline, Divider, Copy & CTA Pill
        ================================================================= */}
        <div className="relative z-[26] w-[90%] mx-auto sm:pl-[8%] md:pl-[6%] lg:pl-[5%] py-12 md:py-0">
          <motion.div
            style={{ x: copyX, y: copyY }}
            className="max-w-lg lg:max-w-[500px] xl:max-w-[540px] will-change-transform"
          >
            {/* Headline with exact Calligraphic Swash "T" */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif-royal font-semibold text-[30px] min-[380px]:text-[36px] sm:text-[52px] md:text-[clamp(44px,4.4vw,72px)] leading-[1.03] tracking-[-0.01em] text-[#4A0E1A]"
            >
              <span className="block whitespace-nowrap">
                <CalligraphicSwashT />
                <span>he Goodness</span>
              </span>
              <span className="block text-[#9E6B1E] mt-0.5">
                of Every Grain
              </span>
            </motion.h1>

            {/* Ornamental Gold Divider */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0.55 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.72, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="my-5 sm:my-6 origin-left"
            >
              <HeroHeadlineDivider />
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif-royal font-medium text-[20px] sm:text-[23px] lg:text-[25px] leading-[1.35] text-[#3A2D21] max-w-[330px] sm:max-w-[380px]"
            >
              Premium wheat essentials
              <br />
              for everyday meals and
              <br />
              special moments.
            </motion.p>

            {/* Single Glossy Gold CTA Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 sm:mt-8"
            >
              <a
                href="#/products"
                className="hero-cta-pill group relative overflow-hidden inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-[15px] sm:text-base font-semibold tracking-[0.01em]"
              >
                <span className="relative z-10">Explore Our Products</span>
                <ArrowRight
                  className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                />
              </a>
            </motion.div>

            {/* Mobile Showcase Strip (shows sliding 3D Pouch + Roti Platter cleanly below CTA on phones) */}
            <div className="mt-8 flex md:hidden items-end justify-center gap-3 pt-2">
              <div className="w-[62%] max-w-[265px] relative hero-pouch-float">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentPouch.label}
                    src={currentPouch.src}
                    alt={currentPouch.alt}
                    initial={{ opacity: 0, x: 24, scale: 0.94 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -24, scale: 0.94 }}
                    transition={{ duration: 0.45 }}
                    className="w-[175px] h-[230px] min-[380px]:w-[205px] min-[380px]:h-[268px] object-contain mx-auto drop-shadow-[0_14px_22px_rgba(92,64,28,0.22)]"
                  />
                </AnimatePresence>
              </div>
              <div className="w-[46%] max-w-[185px] -ml-4 relative">
                <img
                  src={heroRotiPlatter}
                  alt="Freshly puffed rotis in brass plate"
                  className="w-full h-auto drop-shadow-[0_12px_20px_rgba(92,64,28,0.22)]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
