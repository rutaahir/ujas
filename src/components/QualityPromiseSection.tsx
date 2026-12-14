import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import chakkiMillHd from '../assets/images/chakki-mill-hd.png';

interface PromisePillar {
  id: 'grains' | 'hygienic' | 'consistent' | 'no-additives' | 'every-home';
  line1: string;
  line2: string;
}

const PROMISE_PILLARS: PromisePillar[] = [
  { id: 'grains', line1: 'Carefully', line2: 'Sourced Grains' },
  { id: 'hygienic', line1: 'Hygienic', line2: 'Processing' },
  { id: 'consistent', line1: 'Consistent', line2: 'Quality' },
  { id: 'no-additives', line1: 'No', line2: 'Additives' },
  { id: 'every-home', line1: 'Made for', line2: 'Every Home' },
];

const PROMISE_MOTES = [
  { left: '14%', top: '26%', size: 3.5, delay: '0s' },
  { left: '36%', top: '78%', size: 3, delay: '1.2s' },
  { left: '58%', top: '18%', size: 4, delay: '2.1s' },
  { left: '76%', top: '82%', size: 3, delay: '0.8s' },
  { left: '89%', top: '34%', size: 3.5, delay: '1.7s' },
];

/**
 * Ornate twin wheat-ear flourish beneath "The UJAS Quality Promise".
 */
const WheatPromiseOrnament: React.FC = () => (
  <svg viewBox="0 0 210 28" fill="none" aria-hidden="true" className="w-40 sm:w-44 h-auto mx-auto">
    <defs>
      <linearGradient id="promiseOrnGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#D7B273" stopOpacity="0.15" />
        <stop offset="28%" stopColor="#B8873D" stopOpacity="0.9" />
        <stop offset="50%" stopColor="#9A6B26" />
        <stop offset="72%" stopColor="#B8873D" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#D7B273" stopOpacity="0.15" />
      </linearGradient>
    </defs>
    {/* Fine tapering horizontal lines */}
    <path d="M4 14 H62 M148 14 H206" stroke="url(#promiseOrnGrad)" strokeWidth="1" />
    {/* Left wheat ear */}
    <g transform="translate(100, 14)">
      <path d="M-4 0 C-18 -5 -30 -5 -40 0 C-30 5 -18 5 -4 0 Z" fill="#C4954D" fillOpacity="0.28" />
      <path d="M-6 0 H-42" stroke="#9E6F2B" strokeWidth="1.1" strokeLinecap="round" />
      {[-12, -20, -28, -35].map((x) => (
        <g key={x}>
          <path d={`M${x} 0 C${x - 3} -5 ${x - 8} -6 ${x - 10} -3 C${x - 7} 0 ${x - 3} 0 ${x} 0 Z`} fill="#BA883E" />
          <path d={`M${x} 0 C${x - 3} 5 ${x - 8} 6 ${x - 10} 3 C${x - 7} 0 ${x - 3} 0 ${x} 0 Z`} fill="#BA883E" />
        </g>
      ))}
    </g>
    {/* Right wheat ear */}
    <g transform="translate(110, 14)">
      <path d="M4 0 C18 -5 30 -5 40 0 C30 5 18 5 4 0 Z" fill="#C4954D" fillOpacity="0.28" />
      <path d="M6 0 H42" stroke="#9E6F2B" strokeWidth="1.1" strokeLinecap="round" />
      {[12, 20, 28, 35].map((x) => (
        <g key={x}>
          <path d={`M${x} 0 C${x + 3} -5 ${x + 8} -6 ${x + 10} -3 C${x + 7} 0 ${x + 3} 0 ${x} 0 Z`} fill="#BA883E" />
          <path d={`M${x} 0 C${x + 3} 5 ${x + 8} 6 ${x + 10} 3 C${x + 7} 0 ${x + 3} 0 ${x} 0 Z`} fill="#BA883E" />
        </g>
      ))}
    </g>
    {/* Center delicate diamond & scroll */}
    <path d="M105 7 L110 14 L105 21 L100 14 Z" fill="#B58338" />
    <circle cx="105" cy="14" r="1.7" fill="#FFF7E6" />
  </svg>
);

/**
 * Corner faded wheat-ear wisp matching bottom-left / bottom-right corners of the strip.
 */
const CornerWheatWisp: React.FC<{ flip?: boolean }> = ({ flip = false }) => (
  <svg
    viewBox="0 0 80 72"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none w-14 sm:w-16 h-auto opacity-35 ${
      flip ? '-scale-x-100' : ''
    }`}
  >
    <path d="M6 68 C14 48 26 30 42 14" stroke="#B7863D" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M8 68 C24 62 42 56 60 54" stroke="#B7863D" strokeWidth="1" strokeLinecap="round" />
    {[
      { x: 20, y: 44, r: -48 },
      { x: 28, y: 34, r: -46 },
      { x: 36, y: 24, r: -44 },
      { x: 34, y: 58, r: -14 },
      { x: 46, y: 56, r: -10 },
    ].map((k, idx) => (
      <g key={idx} transform={`translate(${k.x},${k.y}) rotate(${k.r})`}>
        <ellipse cx="0" cy="-3" rx="4.2" ry="2.2" fill="#B7863D" />
        <ellipse cx="0" cy="3" rx="4.2" ry="2.2" fill="#B7863D" />
      </g>
    ))}
  </svg>
);

/**
 * Exact antique-gold line icons matching the 5 circular medallions in the reference image.
 */
const PromiseMedallionIcon: React.FC<{ id: PromisePillar['id'] }> = ({ id }) => {
  const stroke = '#5C111E';
  const fillSoft = 'rgba(201, 162, 75, 0.22)';
  switch (id) {
    case 'grains':
      return (
        <svg viewBox="0 0 56 56" className="w-10 h-10" fill="none" aria-hidden="true">
          {/* 3 golden wheat stalks */}
          <path d="M28 48 V12" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M28 46 C22 36 16 26 14 16" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M28 46 C34 36 40 26 42 16" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
          {[16, 23, 30].map((y) => (
            <g key={y}>
              <path d={`M28 ${y} C24 ${y - 2} 22 ${y - 6} 24 ${y - 8} C26 ${y - 6} 28 ${y - 3} 28 ${y} Z`} fill="#BA883E" />
              <path d={`M28 ${y} C32 ${y - 2} 34 ${y - 6} 32 ${y - 8} C30 ${y - 6} 28 ${y - 3} 28 ${y} Z`} fill="#BA883E" />
            </g>
          ))}
          {/* Side stalk grains */}
          <ellipse cx="16" cy="21" rx="2.3" ry="4.4" transform="rotate(-22 16 21)" fill="#BA883E" />
          <ellipse cx="19" cy="29" rx="2.3" ry="4.4" transform="rotate(-20 19 29)" fill="#BA883E" />
          <ellipse cx="40" cy="21" rx="2.3" ry="4.4" transform="rotate(22 40 21)" fill="#BA883E" />
          <ellipse cx="37" cy="29" rx="2.3" ry="4.4" transform="rotate(20 37 29)" fill="#BA883E" />
        </svg>
      );
    case 'hygienic':
      return (
        <svg viewBox="0 0 56 56" className="w-10 h-10" fill="none" aria-hidden="true">
          {/* Mill factory silhouette with sawtooth roof, chimney & smoke puff */}
          <path
            d="M12 42 V27 L20 22 V27 L28 22 V27 L35 22 V42 Z"
            fill={fillSoft}
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M36 42 V16 H42 V42" fill={fillSoft} stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M10 42 H45" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          {/* Windows */}
          <rect x="16" y="31" width="4" height="4" stroke={stroke} strokeWidth="1.2" />
          <rect x="23" y="31" width="4" height="4" stroke={stroke} strokeWidth="1.2" />
          <rect x="30" y="31" width="3" height="4" stroke={stroke} strokeWidth="1.2" />
          {/* Gentle steam/smoke curl */}
          <path
            d="M38 13 C34 11 30 12 28 9 C26 7 22 9 20 8"
            stroke={stroke}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'consistent':
      return (
        <svg viewBox="0 0 56 56" className="w-10 h-10" fill="none" aria-hidden="true">
          {/* Heritage Shield + Checkmark */}
          <path
            d="M28 11 L41 16 V27 C41 36 35 42.5 28 45 C21 42.5 15 36 15 27 V16 L28 11 Z"
            fill={fillSoft}
            stroke={stroke}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M22 28 L26.2 32.2 L34.5 23.2"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'no-additives':
      return (
        <svg viewBox="0 0 56 56" className="w-10 h-10" fill="none" aria-hidden="true">
          {/* Natural Leaf */}
          <path
            d="M16 38 C16 23 26 15 41 15 C41 30 33 40 18 40 Z"
            fill={fillSoft}
            stroke={stroke}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path d="M14 42 L34 22" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M24 32 L24 25 M29 27 L35 27" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'every-home':
      return (
        <svg viewBox="0 0 56 56" className="w-10 h-10" fill="none" aria-hidden="true">
          {/* Warm Home with Chimney & Doorway */}
          <path
            d="M12 26 L28 13 L44 26"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M35 18 V13 H39 V21" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
          <path
            d="M17 23 V42 H39 V23"
            fill={fillSoft}
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M24 42 V31 H32 V42" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="25.5" y="23.5" width="5" height="4" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
  }
};

export const QualityPromiseSection: React.FC = () => {
  const ptrX = useMotionValue(0);
  const ptrY = useMotionValue(0);
  const smoothX = useSpring(ptrX, { stiffness: 90, damping: 22 });
  const smoothY = useSpring(ptrY, { stiffness: 90, damping: 22 });

  const chakkiX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const chakkiY = useTransform(smoothY, [-0.5, 0.5], [-5, 5]);
  const chakkiRotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const chakkiRotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    ptrX.set((e.clientX - rect.left) / rect.width - 0.5);
    ptrY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    ptrX.set(0);
    ptrY.set(0);
  };

  return (
    <section
      aria-labelledby="quality-promise-heading"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative py-12 sm:py-14 lg:py-16 overflow-hidden bg-gradient-to-br from-[#3C0914] via-[#56111F] to-[#2C060E] text-[#FBF5E8] border-y border-[#C9A24B]/45"
    >
      {/* Subtle Ambient Gold Silk Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_22%_50%,rgba(235,203,139,0.16),transparent_58%),radial-gradient(ellipse_at_85%_50%,rgba(201,162,75,0.22),transparent_52%)]"
      />
      {/* Sweeping diagonal golden shimmer across banner */}
      <motion.div
        aria-hidden="true"
        animate={{ x: ['-120%', '220%'] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2.5 }}
        className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#EBCB8B]/10 to-transparent"
      />
      {/* Fine top & bottom antique gold hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#EBCB8B]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#EBCB8B]/70 to-transparent"
      />
      {/* Bottom-Left & Bottom-Right Subtle Wheat Wisps */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-1 left-1 z-10">
        <CornerWheatWisp />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute bottom-1 right-1 z-10">
        <CornerWheatWisp flip />
      </div>

      {/* Floating Golden Flour Dust Motes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-10">
        {PROMISE_MOTES.map((m, i) => (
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

      {/* Main Horizontal Strip Container */}
      <div className="relative z-20 w-[90%] mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-4">
          {/* Left: Italic Maroon Heading + Wheat Flourish */}
          <motion.div
            initial={{ opacity: 0, x: -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-center lg:text-left shrink-0 lg:w-[240px] xl:w-[270px]"
          >
            <h2
              id="quality-promise-heading"
              className="font-serif-royal italic font-semibold text-[32px] sm:text-[36px] xl:text-[40px] leading-[1.06] text-[#FBF5E8] drop-shadow-[0_4px_16px_rgba(0,0,0,0.35)]"
            >
              The UJAS
              <span className="block text-[#EBCB8B]">Quality Promise</span>
            </h2>
            <div className="mt-2.5">
              <WheatPromiseOrnament />
            </div>
          </motion.div>

          {/* Center: 5 Circular Gold Medallions with Thin Vertical Separators */}
          <div className="flex-1 w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-6 gap-x-2 items-start">
            {PROMISE_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20, scale: 0.88 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.58, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col items-center text-center group px-2 last:col-span-2 sm:last:col-span-1"
              >
                {/* Vertical Gold Divider on Left Edge (Desktop) */}
                <span
                  aria-hidden="true"
                  className="hidden lg:block absolute left-0 top-1 bottom-1 w-px bg-gradient-to-b from-transparent via-[#CFA362]/70 to-transparent"
                />

                {/* Interactive 3D Cream Medallion with Rotating Gold Halo & Wave Float */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 3.4 + idx * 0.18,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.22,
                  }}
                  className="relative"
                >
                  {/* Animated counter-rotating dashed gold ring */}
                  <motion.span
                    aria-hidden="true"
                    animate={{ rotate: idx % 2 === 0 ? 360 : -360 }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                    className="pointer-events-none absolute -inset-1.5 rounded-full border border-dashed border-[#EBCB8B]/55 group-hover:border-[#EBCB8B]"
                  />
                  {/* Soft pulsing hover halo */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(235,203,139,0.42)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <div className="relative w-[70px] h-[70px] xl:w-[76px] xl:h-[76px] rounded-full bg-gradient-to-b from-[#FFFDF7] to-[#F4E3C2] border-2 border-[#EBCB8B] shadow-[0_12px_26px_-6px_rgba(0,0,0,0.48)] flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-110">
                    {/* Inner fine ring */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-[4px] rounded-full border border-[#C9A24B]/70 group-hover:border-[#8B1E2D]/60 transition-colors"
                    />
                    <PromiseMedallionIcon id={pillar.id} />
                  </div>
                </motion.div>

                {/* 2-Line Crisp Label */}
                <p className="mt-3.5 text-[13px] xl:text-[13.5px] font-semibold leading-[1.26] text-[#FBF5E8] tracking-wide">
                  {pillar.line1}
                  <span className="block text-[#EBCB8B]">{pillar.line2}</span>
                </p>
              </motion.div>
            ))}
          </div>

          {/* Right: 3D/4D Interactive Stone Chakki Mill + Wheat Stalks */}
          <motion.div
            initial={{ opacity: 0, x: 24, scale: 0.92 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.72, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            style={{ perspective: 900 }}
            className="shrink-0 relative w-[165px] sm:w-[185px] xl:w-[215px] flex items-end justify-center lg:-mr-2"
          >
            <motion.div
              style={{
                x: chakkiX,
                y: chakkiY,
                rotateX: chakkiRotateX,
                rotateY: chakkiRotateY,
                transformStyle: 'preserve-3d',
              }}
              className="relative will-change-transform products-pouch-breathe-1"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(255,234,185,0.28)_0%,rgba(235,203,139,0.08)_50%,transparent_72%)] blur-md"
              />
              <img
                src={chakkiMillHd}
                alt="Traditional stone chakki flour mill with wheat stalks and grains"
                className="relative z-10 w-full h-auto object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.45)]"
                style={{
                  maskImage: 'radial-gradient(ellipse 68% 66% at 50% 52%, black 52%, transparent 98%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 68% 66% at 50% 52%, black 52%, transparent 98%)',
                }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

