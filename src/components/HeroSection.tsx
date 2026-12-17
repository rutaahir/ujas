import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Factory, Home, Leaf, ShieldCheck, Wheat } from 'lucide-react';
import heroBgScene from '../assets/images/hero-bg-scene.jpg';

const HERO_PROMISE_ITEMS = [
  { id: 'grains', line1: 'Carefully', line2: 'Sourced Grains', Icon: Wheat },
  { id: 'hygienic', line1: 'Hygienic', line2: 'Processing', Icon: Factory },
  { id: 'consistent', line1: 'Consistent', line2: 'Quality', Icon: ShieldCheck },
  { id: 'no-additives', line1: 'No', line2: 'Additives', Icon: Leaf },
  { id: 'every-home', line1: 'Made for', line2: 'Every Home', Icon: Home },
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
  const heroRef = useRef<HTMLElement | null>(null);
  const pointerNormRef = useRef({ x: 0, y: 0, active: false });

  // Scroll-driven depth parallax as user scrolls past the Hero
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const scrollBgY = useTransform(scrollYProgress, [0, 1], [0, 70]);

  // Damped 3D/4D motion springs for buttery 60fps spatial parallax
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springConfig = { stiffness: 95, damping: 20, mass: 0.85 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);

  // Depth-plane transforms
  const bgX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const bgY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  const sunX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const sunY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const copyX = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const copyY = useTransform(smoothY, [-0.5, 0.5], [-4, 4]);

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

        {/* Soft Sunlit Ivory Veil on Left & Right Edges for Crisp Frameless Text */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2]"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,252,244,0.92) 0%, rgba(252,246,232,0.78) 28%, rgba(250,242,224,0.34) 48%, rgba(255,250,238,0.16) 68%, rgba(255,251,242,0.68) 84%, rgba(255,252,245,0.88) 100%)',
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
            LAYER 6: Right Side Frameless Animated Quality Promise Icons & Labels
        ================================================================= */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="hidden md:flex flex-col gap-5 lg:gap-6 absolute right-[7%] lg:right-[10%] xl:right-[13%] top-1/2 -translate-y-1/2 z-[26] w-[240px] lg:w-[270px] xl:w-[285px]"
        >
          {HERO_PROMISE_ITEMS.map((item, idx) => {
            const Icon = item.Icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.24 + idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ x: -8 }}
                className="group relative flex items-center gap-4 lg:gap-5 cursor-default"
              >
                {/* Frameless Animated Medallion (Exact Left-Dock Maroon & Gold Palette) */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 3.1 + idx * 0.22,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.2,
                  }}
                  className="relative w-14 h-14 shrink-0 flex items-center justify-center"
                >
                  {/* Animated dashed rotating gold halo */}
                  <motion.span
                    aria-hidden="true"
                    animate={{ rotate: idx % 2 === 0 ? 360 : -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                    className="absolute -inset-1.5 rounded-full border border-dashed border-[#D9B26A]/85"
                  />
                  {/* Subtle pulsing aura */}
                  <motion.span
                    aria-hidden="true"
                    animate={{ scale: [1, 1.18, 1], opacity: [0.3, 0.06, 0.3] }}
                    transition={{ duration: 2.7, repeat: Infinity, ease: 'easeInOut', delay: idx * 0.32 }}
                    className="absolute inset-0 rounded-full bg-[#D9B26A]"
                  />
                  {/* Core Royal Maroon Circle Matching Left Floating Dock */}
                  <div className="relative z-10 w-13 h-13 rounded-full bg-[#4A0E1A]/95 border border-[#D9B26A]/80 text-[#EBCB8B] shadow-[0_10px_24px_rgba(74,14,26,0.38)] flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-[#C9A24B] group-hover:text-[#2E0710]">
                    <span
                      aria-hidden="true"
                      className="absolute inset-[3px] rounded-full border border-[#D9B26A]/35"
                    />
                    <motion.div
                      animate={
                        idx === 0
                          ? { rotate: [-9, 9, -9] }
                          : idx === 1
                            ? { y: [-2, 2, -2] }
                            : idx === 2
                              ? { scale: [1, 1.16, 1] }
                              : idx === 3
                                ? { rotate: [0, 12, -8, 0] }
                                : { scale: [1, 1.12, 1], y: [0, -2, 0] }
                      }
                      transition={{
                        duration: 2.4 + idx * 0.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      <Icon className="w-[22px] h-[22px]" strokeWidth={1.9} />
                    </motion.div>
                  </div>
                </motion.div>

                {/* Frameless Two-Line Typography */}
                <div className="leading-[1.16] drop-shadow-[0_1px_3px_rgba(255,252,244,0.9)]">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.15em] text-[#8B1E2D]">
                    {item.line1}
                  </span>
                  <span className="block font-serif-royal text-[19px] lg:text-[21px] font-semibold text-[#3C0914]">
                    {item.line2}
                  </span>
                </div>
              </motion.div>
            );
          })}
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

            {/* Mobile Quality Promise Cards */}
            <div className="mt-8 grid grid-cols-2 gap-2.5 md:hidden">
              {HERO_PROMISE_ITEMS.map((item, idx) => {
                const Icon = item.Icon;
                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-2.5 rounded-2xl bg-[#FAF4E6]/90 backdrop-blur-md border border-[#C9A24B]/45 px-3 py-2.5 shadow-[0_6px_18px_rgba(46,7,16,0.12)] last:col-span-2 last:justify-center last:max-w-[230px] last:mx-auto last:w-full"
                  >
                    <motion.div
                      animate={{ y: [0, -2, 0] }}
                      transition={{
                        duration: 3 + idx * 0.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: idx * 0.15,
                      }}
                      className="relative w-9 h-9 shrink-0 rounded-full bg-[#4A0E1A] border border-[#D9B26A]/75 text-[#EBCB8B] flex items-center justify-center shadow-sm"
                    >
                      <motion.span
                        aria-hidden="true"
                        animate={{ rotate: idx % 2 === 0 ? 360 : -360 }}
                        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                        className="absolute -inset-1 rounded-full border border-dashed border-[#D9B26A]/75"
                      />
                      <Icon className="w-4 h-4" strokeWidth={1.9} />
                    </motion.div>
                    <div className="min-w-0 leading-tight">
                      <span className="block text-[9px] font-bold uppercase tracking-[0.11em] text-[#8B1E2D] truncate">
                        {item.line1}
                      </span>
                      <span className="block font-serif-royal text-[13.5px] font-semibold text-[#3C0914] truncate">
                        {item.line2}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
