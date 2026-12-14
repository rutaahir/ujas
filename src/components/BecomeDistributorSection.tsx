import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight, PackageCheck, ShieldCheck, TrendingUp, Truck } from 'lucide-react';
import { FiligreeCorner, WheatDivider } from './Ornaments';
import { ScrollReveal } from './ScrollMotion';
import heritagePalaceEtching from '../assets/images/heritage-palace-etching.png';
import chakkiAttaPouch from '../assets/images/hero-ujas-pouch.png';
import goldMaidaPouch from '../assets/images/product-gold-maida.png';
import soojiPouch from '../assets/images/product-sooji.png';

interface BecomeDistributorSectionProps {
  onOpenDistributor: () => void;
}

const DISTRIBUTOR_BENEFITS = [
  {
    icon: Truck,
    title: 'Direct Mill-to-Market Dispatch',
    desc: 'In-house fleet from our Bavla, Ahmedabad plant ensuring dependable replenishment.',
  },
  {
    icon: PackageCheck,
    title: 'Retail & Bulk Pack Range',
    desc: '500g, 1Kg & 5Kg family pouches alongside 25Kg–50Kg commercial trade sacks.',
  },
  {
    icon: TrendingUp,
    title: 'High-Repeat Daily Demand',
    desc: 'Consistent granulation & softness verified in our in-house QC laboratory.',
  },
  {
    icon: ShieldCheck,
    title: 'Dedicated Trade Support',
    desc: 'Transparent partner margins, promotional support, and smooth onboarding.',
  },
];

const DISTRIBUTOR_POUCHES = [
  { src: chakkiAttaPouch, alt: 'UJAS Chakki Fresh Atta 5Kg pouch', label: 'Chakki Fresh Atta · 5 Kg' },
  { src: goldMaidaPouch, alt: 'UJAS Gold Maida 500g pouch', label: 'Gold Maida · 500 g' },
  { src: soojiPouch, alt: 'UJAS Sooji 500g pouch', label: 'UJAS Sooji · 500 g' },
];

export const BecomeDistributorSection: React.FC<BecomeDistributorSectionProps> = ({
  onOpenDistributor,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % DISTRIBUTOR_POUCHES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);
  const activePouch = DISTRIBUTOR_POUCHES[activeSlide];
  const ptrX = useMotionValue(0);
  const ptrY = useMotionValue(0);
  const smoothX = useSpring(ptrX, { stiffness: 100, damping: 22, mass: 0.85 });
  const smoothY = useSpring(ptrY, { stiffness: 100, damping: 22, mass: 0.85 });

  const stageRotY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const stageRotX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const sketchShiftX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const sketchShiftY = useTransform(smoothY, [-0.5, 0.5], [-4, 4]);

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
      aria-labelledby="become-distributor-heading"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative bg-parchment text-[#3A1A12] py-14 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* Left & Right Heritage Palace Architectural Etchings matching homepage parchment sections */}
      <motion.div
        aria-hidden="true"
        style={{ x: sketchShiftX, y: sketchShiftY }}
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-[260px] sm:w-[360px] opacity-[0.20] will-change-transform hidden sm:block"
      >
        <img
          src={heritagePalaceEtching}
          alt=""
          className="h-full w-full object-cover object-left"
          style={{
            maskImage: 'linear-gradient(90deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(90deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)',
          }}
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ x: sketchShiftX, y: sketchShiftY }}
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-[260px] sm:w-[360px] opacity-[0.20] will-change-transform hidden sm:block"
      >
        <img
          src={heritagePalaceEtching}
          alt=""
          className="h-full w-full object-cover object-left -scale-x-100"
          style={{
            maskImage: 'linear-gradient(270deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(270deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* Subtle Floating Golden Wheat-Dust Motes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span
          style={{ left: '14%', top: '18%', width: '4px', height: '4px', animationDelay: '0s' }}
          className="products-parchment-mote absolute rounded-full bg-[#C99A49]"
        />
        <span
          style={{ left: '84%', top: '22%', width: '4px', height: '4px', animationDelay: '1.2s' }}
          className="products-parchment-mote absolute rounded-full bg-[#C99A49]"
        />
        <span
          style={{ left: '54%', top: '86%', width: '3.5px', height: '3.5px', animationDelay: '2.1s' }}
          className="products-parchment-mote absolute rounded-full bg-[#C99A49]"
        />
      </div>

      <div className="relative z-10 w-[90%] mx-auto">
        {/* Royal Champagne-Parchment Showcase Card */}
        <ScrollReveal direction="scale" duration={0.75}>
          <div className="relative rounded-3xl bg-gradient-to-br from-[#FFFDF8] via-[#FBF2E1] to-[#F5E7CB] border border-[#CFA66B]/80 p-6 sm:p-10 lg:p-14 shadow-[0_24px_60px_-22px_rgba(74,14,26,0.22)] overflow-hidden">
            {/* Inner subtle double hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[6px] rounded-[20px] border border-[#DFBF88]/55"
            />
            {/* Royal Antique Gold Corner Filigree */}
            <FiligreeCorner className="absolute top-2.5 left-2.5 z-10" />
            <FiligreeCorner className="absolute top-2.5 right-2.5 z-10 rotate-90" />
            <FiligreeCorner className="absolute bottom-2.5 left-2.5 z-10 -rotate-90" />
            <FiligreeCorner className="absolute bottom-2.5 right-2.5 z-10 rotate-180" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* =============================================================
                  LEFT COLUMN (~58%): Royal Distributor Copy & Benefit Cards
              ============================================================= */}
              <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                <div>
                  <ScrollReveal direction="up" delay={0.05}>
                    <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#8B1E2D]">
                      GROW WITH UJAS · AUTHORIZED TRADE PARTNERSHIPS
                    </p>
                  </ScrollReveal>

                  <ScrollReveal direction="up" delay={0.12}>
                    <h2
                      id="become-distributor-heading"
                      className="font-serif-royal font-semibold text-3xl sm:text-5xl lg:text-[54px] leading-[1.06] text-[#481215] mt-2.5"
                    >
                      Become a{' '}
                      <span className="italic text-[#8B1E2D]">Distributor</span>
                    </h2>
                  </ScrollReveal>

                  <ScrollReveal direction="left" delay={0.18}>
                    <WheatDivider className="!justify-start mt-4 mb-4" />
                  </ScrollReveal>

                  <ScrollReveal direction="up" delay={0.22}>
                    <p className="text-sm sm:text-base lg:text-[16px] text-[#4B2D23]/90 leading-relaxed max-w-2xl">
                      Partner with Araxxa Foods Pvt. Ltd. and bring pure, stone-milled UJAS wheat
                      essentials—from Chakki Fresh Atta and Gold Maida to Sooji and Rava—to
                      supermarkets, kirana stores, and institutional kitchens across your territory.
                    </p>
                  </ScrollReveal>
                </div>

                {/* 4 Interactive Royal Ivory Benefit Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {DISTRIBUTOR_BENEFITS.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <ScrollReveal key={item.title} direction="flip3d" delay={0.1 + idx * 0.08}>
                        <div className="group h-full rounded-xl p-4 bg-[#FFFDF8]/95 border border-[#D8B477]/65 hover:border-[#8B1E2D]/55 hover:shadow-[0_12px_26px_-12px_rgba(74,14,26,0.25)] transition-all duration-300 hover:-translate-y-1">
                          <div className="flex items-start gap-3">
                            <span className="w-10 h-10 rounded-lg bg-[#4A0E1A] border border-[#C9A24B]/65 flex items-center justify-center shrink-0 text-[#EBCB8B] shadow-sm group-hover:scale-110 transition-transform duration-300">
                              <Icon className="w-4 h-4" aria-hidden="true" />
                            </span>
                            <div>
                              <h3 className="font-serif-royal font-semibold text-[18px] text-[#481215] leading-snug">
                                {item.title}
                              </h3>
                              <p className="mt-1 text-xs leading-relaxed text-[#4B2D23]/82">
                                {item.desc}
                              </p>
                            </div>
                          </div>
                        </div>
                      </ScrollReveal>
                    );
                  })}
                </div>

                {/* Action Button */}
                <ScrollReveal direction="up" delay={0.34}>
                  <div className="pt-2 flex flex-wrap items-center gap-3.5">
                    <a
                      href="#/products"
                      className="hero-cta-pill group relative overflow-hidden inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                    >
                      <span>View Wholesale Packs</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </ScrollReveal>
              </div>

              {/* =============================================================
                  RIGHT COLUMN (~42%): 2D / 3D Fanned UJAS Flagship Pack Stage
              ============================================================= */}
              <ScrollReveal direction="right" delay={0.18} className="lg:col-span-5">
                <div className="relative flex flex-col items-center justify-center pt-2 lg:pt-0">
                  <div
                    style={{ perspective: 1200 }}
                    className="relative w-full max-w-[380px] h-[280px] sm:h-[360px] flex items-center justify-center"
                  >
                    {/* 2D Rotating Concentric Royal Gold Orbit Rings */}
                    <div
                      aria-hidden="true"
                      className="hero-sun-rays pointer-events-none absolute left-1/2 top-1/2 w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] rounded-full border border-dashed border-[#A8782E]/35"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute w-[220px] h-[220px] sm:w-[290px] sm:h-[290px] rounded-full border border-[#C9A24B]/45 bg-[radial-gradient(circle,rgba(235,198,118,0.42)_0%,rgba(201,162,75,0.12)_52%,transparent_74%)]"
                    />

                    {/* Interactive 3D Sliding Retail & Trade Pouches (1 by 1) */}
                    <motion.div
                      style={{
                        rotateX: stageRotX,
                        rotateY: stageRotY,
                        transformStyle: 'preserve-3d',
                      }}
                      className="relative w-full h-full flex items-center justify-center will-change-transform"
                    >
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activePouch.label}
                          initial={{ opacity: 0, x: 48, scale: 0.92 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          exit={{ opacity: 0, x: -48, scale: 0.92 }}
                          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                          style={{ transform: 'translateZ(36px)' }}
                          className="relative z-20 w-[180px] sm:w-[230px] hero-pouch-float"
                        >
                          <img
                            src={activePouch.src}
                            alt={activePouch.alt}
                            className="w-full h-auto drop-shadow-[0_22px_34px_rgba(62,16,18,0.42)]"
                          />
                          {/* Periodic Gold Foil Glint Sweep */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 overflow-hidden"
                            style={{
                              maskImage: `url(${activePouch.src})`,
                              WebkitMaskImage: `url(${activePouch.src})`,
                              maskSize: '100% 100%',
                              WebkitMaskSize: '100% 100%',
                              maskRepeat: 'no-repeat',
                              WebkitMaskRepeat: 'no-repeat',
                            }}
                          >
                            <div
                              className="hero-foil-sweep absolute inset-y-0 w-[44%]"
                              style={{
                                background:
                                  'linear-gradient(90deg, transparent 0%, rgba(255,248,224,0.38) 50%, transparent 100%)',
                              }}
                            />
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </motion.div>

                    {/* Slider Dots */}
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
                      {DISTRIBUTOR_POUCHES.map((p, idx) => (
                        <button
                          key={p.label}
                          type="button"
                          aria-label={`Show ${p.label}`}
                          onClick={() => setActiveSlide(idx)}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            idx === activeSlide
                              ? 'w-6 bg-[#8B1E2D]'
                              : 'w-2 bg-[#C9A24B]/50 hover:bg-[#8B1E2D]/60'
                          }`}
                        />
                      ))}
                    </div>

                    {/* Grounded Shadow Under 3D Trio */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-3 left-[16%] right-[16%] h-6 rounded-full"
                      style={{
                        background:
                          'radial-gradient(ellipse at center, rgba(64,20,16,0.36) 0%, transparent 76%)',
                        filter: 'blur(5px)',
                      }}
                    />
                  </div>

                  {/* Royal Maroon Trust Pill Beneath 3D Showcase */}
                  <div className="mt-2 inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full px-5 py-2 bg-[#4A0E1A] border border-[#C9A24B]/65 text-[10.5px] sm:text-xs font-medium tracking-[0.12em] uppercase text-[#FBF2DE] shadow-md text-center">
                    <span>Since 2016</span>
                    <span aria-hidden="true" className="text-[#EBCB8B]">·</span>
                    <span>Bavla, Ahmedabad</span>
                    <span aria-hidden="true" className="text-[#EBCB8B]">·</span>
                    <span>Retail &amp; B2B Supply</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
