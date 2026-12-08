import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Award, Factory, Truck, Wheat } from 'lucide-react';
import {
  ABOUT_PARAGRAPHS,
  COMPANY_INTRO_PORTFOLIO,
  INFRASTRUCTURE_TILES,
  WHY_ARAXXA_COPY,
} from '../data/siteData';
import { FloatingDustCanvas, WheatDivider } from './Ornaments';
import { ScrollReveal } from './ScrollMotion';
import { TiltCard } from './ProductVisual';
import { QualityPromiseSection } from './QualityPromiseSection';
import { RecipeInspirationSection } from './RecipeInspirationSection';
import { ExportConnectSection } from './ExportConnectSection';
import heroBgScene from '../assets/images/hero-bg-scene.jpg';
import heroWheatLeft from '../assets/images/hero-wheat-left.png';
import ourStoryFamily from '../assets/images/our-story-family.jpg';
import infraEquipmentHd from '../assets/images/infra-equipment-hd.jpg';
import infraWarehouseHd from '../assets/images/infra-warehouse-hd.jpg';
import heroUjasPouch from '../assets/images/hero-ujas-pouch.png';
import exportPortHd from '../assets/images/export-port-hd.jpg';

const MILESTONE_ITEMS = [
  {
    num: '01',
    tag: '2013',
    icon: Wheat,
    title: 'Foundation of Araxxa Foods',
    detail:
      'Established in Ahmedabad, Gujarat with a clear mission to supply consistent, superior-grade wheat derivatives.',
  },
  {
    num: '02',
    tag: 'BRAND UJAS',
    icon: Award,
    title: 'UJAS "Premium Quality" Portfolio',
    detail:
      'Launched consumer and bulk essentials including Chakki Fresh Atta, Gold Maida, Sooji, Rava, and Delux Fiber Wheat Bran.',
  },
  {
    num: '03',
    tag: 'DHEDHAL, BAVLA',
    icon: Factory,
    title: 'Dedicated Manufacturing & QC Campus',
    detail:
      'Expansive facility housing modern equipment, raw and finished-goods warehouses, in-house quality assurance lab, and open land for expansion.',
  },
  {
    num: '04',
    tag: 'GROWING REACH',
    icon: Truck,
    title: 'Pan India Bulk & Trade Partnerships',
    detail:
      'Serving bulk buyers, industrial food manufacturers, distributors, and retail households with in-house transportation.',
  },
];

const INFRA_CARD_IMAGES: Record<string, { src: string; pos: string }> = {
  equipment: { src: infraEquipmentHd, pos: 'object-center' },
  warehouse: { src: infraWarehouseHd, pos: 'object-center' },
  'lab-qc': { src: heroUjasPouch, pos: 'object-top bg-[#F6EAD6]' },
  transport: { src: exportPortHd, pos: 'object-center' },
};

export const AboutPageView: React.FC = () => {
  const ptrX = useMotionValue(0);
  const ptrY = useMotionValue(0);
  const smoothX = useSpring(ptrX, { stiffness: 80, damping: 22 });
  const smoothY = useSpring(ptrY, { stiffness: 80, damping: 22 });

  const heroBgX = useTransform(smoothX, [-0.5, 0.5], [12, -12]);
  const heroBgY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const heroWheatX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    ptrX.set((e.clientX - rect.left) / rect.width - 0.5);
    ptrY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <div className="bg-parchment overflow-x-clip">
      {/* =====================================================================
          1. FULL-BLEED SUNSET WHEAT HERO + ROYAL MAROON WAVE BOTTOM
      ===================================================================== */}
      <section
        onMouseMove={handleHeroMove}
        onMouseLeave={() => {
          ptrX.set(0);
          ptrY.set(0);
        }}
        className="relative bg-[#2A060B] text-[#FBF5E8] pt-14 pb-24 sm:pt-16 sm:pb-28 lg:pb-32 overflow-hidden"
      >
        <motion.div
          style={{ x: heroBgX, y: heroBgY }}
          className="pointer-events-none absolute right-0 inset-y-0 w-full md:w-[60%] lg:w-[55%] z-0 will-change-transform opacity-60 sm:opacity-80 md:opacity-100"
        >
          <img
            src={heroBgScene}
            alt="Golden sunset wheat field at Araxxa Foods"
            className="w-full h-full object-contain object-right hero-bg-breathe"
            style={{
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.82) 22%, black 44%, black 96%, rgba(0,0,0,0.88) 100%)',
              maskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.82) 22%, black 44%, black 96%, rgba(0,0,0,0.88) 100%)',
            }}
          />
        </motion.div>

        {/* Left dark maroon velvet vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(90deg, rgba(36,5,10,0.94) 0%, rgba(58,10,18,0.82) 34%, rgba(74,14,26,0.38) 58%, rgba(36,5,10,0.12) 100%)',
          }}
        />

        {/* Animated Solar Corona over upper-right horizon */}
        <div
          aria-hidden="true"
          className="hero-sun-corona pointer-events-none absolute left-[84%] top-[34%] w-[360px] h-[360px] rounded-full mix-blend-screen z-[2]"
          style={{
            background:
              'radial-gradient(circle, rgba(255,242,192,0.55) 0%, rgba(255,186,82,0.22) 38%, transparent 72%)',
          }}
        />

        {/* Foreground Swaying Golden Wheat Stalks right-of-center */}
        <motion.div
          aria-hidden="true"
          style={{ x: heroWheatX }}
          className="pointer-events-none hidden md:block absolute -bottom-4 left-[50%] lg:left-[52%] w-[240px] lg:w-[290px] z-[6] will-change-transform"
        >
          <img
            src={heroWheatLeft}
            alt=""
            className="w-full h-auto hero-wheat-sway drop-shadow-[0_14px_26px_rgba(0,0,0,0.65)]"
          />
        </motion.div>

        <FloatingDustCanvas className="z-[5]" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 text-xs text-[#EBCB8B]/85 flex flex-wrap items-center gap-2"
          >
            <a href="#/home" className="hover:text-[#FBF5E8] transition-colors">
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#FBF5E8] font-medium">Our Story</span>
          </nav>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold tracking-[0.28em] uppercase text-[#EBCB8B]"
          >
            ABOUT US
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.08 }}
            className="font-serif-royal font-semibold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-[#FFF4DA] mt-2"
          >
            Araxxa Foods
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.16 }}
            className="mt-3 text-base sm:text-lg text-[#F7EAD2]/90 max-w-xl"
          >
            Known for the high-quality Wheat Products
          </motion.p>
        </div>

        {/* Flowing Royal Maroon & Parchment Wave Bottom Edge */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-20 leading-none">
          <svg
            viewBox="0 0 1440 96"
            preserveAspectRatio="none"
            className="w-full h-12 sm:h-16 lg:h-20 block"
          >
            <path
              d="M0 18 C320 74 520 4 720 44 C940 84 1180 12 1440 48 L1440 96 L0 96 Z"
              fill="#5A0F1A"
              fillOpacity="0.88"
            />
            <path
              d="M0 44 C300 92 540 24 720 62 C930 100 1190 36 1440 66 L1440 96 L0 96 Z"
              fill="#FBF5E8"
            />
          </svg>
        </div>
      </section>

      {/* =====================================================================
          2. ROOTED IN QUALITY SINCE 2013 + LEFT MAROON FEATURE CARD
      ===================================================================== */}
      <section className="bg-parchment py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Maroon Visual Card */}
            <ScrollReveal direction="left" className="lg:col-span-5">
              <TiltCard>
                <div className="rounded-3xl overflow-hidden border border-[#C9A24B]/65 shadow-[0_22px_50px_-18px_rgba(46,7,16,0.45)] bg-gradient-to-b from-[#540D17] to-[#2B050A] group">
                  <div className="relative h-72 sm:h-80 overflow-hidden">
                    <img
                      src={heroBgScene}
                      alt="Golden harvest wheat grains and hammered brass bowl of fine flour at Araxxa Foods"
                      className="w-full h-full object-cover object-[56%_58%] transition-transform duration-700 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#430911] via-transparent to-transparent" />
                  </div>
                  <div className="p-6 sm:p-7 text-[#FBF5E8]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#EBCB8B]">
                      BAVLA, AHMEDABAD, GUJARAT
                    </p>
                    <p className="mt-2.5 text-sm text-[#F7EDD9]/88 leading-relaxed">
                      {COMPANY_INTRO_PORTFOLIO}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </ScrollReveal>

            {/* Right Story Copy */}
            <div className="lg:col-span-7 space-y-5 text-sm sm:text-[15.5px] leading-relaxed text-[#3A1A12]/90">
              <ScrollReveal direction="up" delay={0.06}>
                <h2 className="font-serif-royal font-semibold text-3xl sm:text-4xl lg:text-[44px] text-[#4A0E1A]">
                  Rooted in Quality Since <span className="italic text-[#8B1E2D]">2013</span>
                </h2>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={0.12}>
                <p>{ABOUT_PARAGRAPHS.p1}</p>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={0.18}>
                <p>{ABOUT_PARAGRAPHS.p2}</p>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={0.24}>
                <p>{ABOUT_PARAGRAPHS.p3}</p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. OUR JOURNEY / MILESTONES OF TRUST (Top Maroon Circular Badges)
      ===================================================================== */}
      <section className="relative bg-parchment py-14 sm:py-20 overflow-hidden">
        {/* Right-edge decorative swaying golden wheat stalks */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute right-[-2.5%] top-[10%] w-[190px] xl:w-[220px] opacity-85 z-0"
        >
          <img
            src={heroWheatLeft}
            alt=""
            className="w-full h-auto -scale-x-100 hero-wheat-sway drop-shadow-[0_12px_20px_rgba(62,34,12,0.18)]"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <ScrollReveal direction="up" delay={0.04}>
              <div className="flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-[#A8782E]/60" />
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8B1E2D]">
                  OUR JOURNEY
                </p>
                <span className="h-px w-10 bg-[#A8782E]/60" />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}>
              <h2 className="font-serif-royal font-semibold text-3xl sm:text-4xl lg:text-[46px] text-[#4A0E1A] mt-2">
                Milestones of Trust
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.14}>
              <p className="text-xs text-[#3A1A12]/65 mt-1">(Timeline details editable)</p>
              <WheatDivider className="mt-4" />
            </ScrollReveal>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {MILESTONE_ITEMS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <ScrollReveal key={step.title} direction="flip3d" delay={idx * 0.1}>
                  <TiltCard className="h-full">
                    <div className="group relative h-full rounded-2xl bg-gradient-to-b from-[#FFFDF7] to-[#F6E9D2] border border-[#D8B477]/70 px-6 pt-11 pb-7 text-center shadow-[0_14px_30px_-16px_rgba(74,14,26,0.22)] hover:shadow-[0_22px_40px_-16px_rgba(74,14,26,0.3)] hover:border-[#8B1E2D]/50 transition-all">
                      {/* Circular Top Maroon Medallion */}
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-b from-[#7A1523] to-[#4A0B14] border-2 border-[#EBCB8B] shadow-md flex items-center justify-center text-[#FBF2DE] transition-transform duration-300 group-hover:scale-110">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>

                      <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8B1E2D] tabular-nums">
                        {step.num} · {step.tag}
                      </span>
                      <h3 className="font-serif-royal text-[22px] font-semibold text-[#4A0E1A] mt-2 leading-snug">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-xs sm:text-[13.5px] text-[#3A1A12]/82 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </TiltCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. CURVED MAROON "OUR STORY" PILL BANNER + 4K FAMILY PHOTO
      ===================================================================== */}
      <section className="bg-parchment py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="scale">
            <div className="relative rounded-[32px] lg:rounded-[48px] overflow-hidden border border-[#C9A24B]/65 shadow-[0_24px_60px_-20px_rgba(46,7,16,0.45)] bg-gradient-to-r from-[#560D17] via-[#3E070F] to-[#2B0409] grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left Copy */}
              <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-center text-[#FBF5E8] relative z-10">
                <h2 className="font-serif-royal italic font-semibold text-3xl sm:text-4xl lg:text-[44px] text-[#F6DF9F]">
                  Our Story
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] text-[#F7EDD9]/90 leading-relaxed max-w-md">
                  UJAS ensures premium wheat products through modern technology and a customer-first
                  approach, with a commitment to quality and excellence.
                </p>
                <div className="mt-6">
                  <a
                    href="#/quality"
                    className="hero-cta-pill group inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
                  >
                    <span>Know More</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              {/* Right 4K Family Dining Photo */}
              <div className="lg:col-span-7 relative min-h-[240px] sm:min-h-[300px] lg:min-h-[320px] overflow-hidden">
                <img
                  src={ourStoryFamily}
                  alt="Smiling Indian multi-generational family enjoying warm UJAS rotis and puris together"
                  className="w-full h-full object-cover object-[center_45%] story-photo-breathe"
                />
                <div
                  aria-hidden="true"
                  className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#3E070F] via-[#3E070F]/65 to-transparent"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================================
          5. THE UJAS QUALITY PROMISE
      ===================================================================== */}
      <QualityPromiseSection />

      {/* =====================================================================
          6. RECIPE INSPIRATION
      ===================================================================== */}
      <RecipeInspirationSection />

      {/* =====================================================================
          7 & 8. EXPORT ENQUIRIES & LET'S CONNECT
      ===================================================================== */}
      <ExportConnectSection />

      {/* =====================================================================
          9. SWEEPING ROYAL MAROON WAVE "WHY ARAXXA FOODS ?" + 4 HD CARDS
      ===================================================================== */}
      <section className="relative bg-parchment pt-8 pb-0 overflow-hidden">
        {/* Top Maroon Wave Curve */}
        <div aria-hidden="true" className="pointer-events-none leading-none -mb-px">
          <svg viewBox="0 0 1440 84" preserveAspectRatio="none" className="w-full h-12 sm:h-16 block">
            <path
              d="M0 48 C360 0 640 88 1020 34 C1220 6 1350 20 1440 36 L1440 84 L0 84 Z"
              fill="#4D0A14"
            />
          </svg>
        </div>

        <div
          className="relative py-14 sm:py-20 text-[#FBF5E8]"
          style={{
            background: 'linear-gradient(180deg, #4D0A14 0%, #37060D 55%, #2B0409 100%)',
          }}
        >
          {/* Left & Right Accent Wheat Stalks */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden xl:block absolute left-[-1.5%] top-6 w-[170px] opacity-80"
          >
            <img src={heroWheatLeft} alt="" className="w-full h-auto hero-wheat-sway" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none hidden xl:block absolute right-[-1.5%] top-6 w-[170px] opacity-80"
          >
            <img src={heroWheatLeft} alt="" className="w-full h-auto -scale-x-100 hero-wheat-sway" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <ScrollReveal direction="up" delay={0.04}>
                <h2 className="font-serif-royal font-semibold text-3xl sm:text-4xl lg:text-5xl text-[#F7E3B5]">
                  Why <span className="italic text-[#FFF5DA]">Araxxa Foods</span> ?
                </h2>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={0.12}>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F7EDD9]/88">
                  {WHY_ARAXXA_COPY}
                </p>
              </ScrollReveal>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {INFRASTRUCTURE_TILES.map((tile, idx) => {
                const media = INFRA_CARD_IMAGES[tile.id] ?? { src: heroBgScene, pos: tile.cropClass };
                return (
                  <ScrollReveal key={tile.id} direction="flip3d" delay={idx * 0.1}>
                    <TiltCard className="h-full">
                      <a
                        href="#/infrastructure"
                        className="group h-full rounded-2xl overflow-hidden border border-[#D9B26A]/55 bg-[#460B13] shadow-[0_18px_36px_-14px_rgba(0,0,0,0.6)] flex flex-col hover:border-[#EBCB8B] transition-colors"
                      >
                        <div className="relative h-44 sm:h-48 overflow-hidden">
                          <img
                            src={media.src}
                            alt={tile.title}
                            className={`w-full h-full object-cover ${media.pos} transition-transform duration-700 group-hover:scale-110`}
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#460B13]/80 via-transparent to-transparent"
                          />
                        </div>
                        <div className="p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="font-serif-royal text-2xl font-semibold text-[#F6DF9F]">
                              {tile.title}
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#F7EDD9]/85">
                              {tile.description}
                            </p>
                          </div>
                        </div>
                      </a>
                    </TiltCard>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

