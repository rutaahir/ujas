import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import heroWheatFieldBowlImg from '../assets/images/hero_wheat_scene_1796110450866.jpg';
import heroWheatLeftImg from '../assets/images/hero-wheat-left.png';
import infraWarehouseImg from '../assets/images/infra-warehouse-hd.jpg';
import infraEquipmentImg from '../assets/images/infra-equipment-hd.jpg';
import infraLabQcImg from '../assets/images/infra-lab-qc.jpg';
import infraTransportImg from '../assets/images/infra-transport-hd.jpg';
import heroUjasPouchImg from '../assets/images/hero-ujas-pouch.png';
import goldMaidaPouchImg from '../assets/images/product-gold-maida.png';
import soojiPouchImg from '../assets/images/product-sooji.png';
import { GRAIN_TO_PACK_STEPS, QUALITY_PROMISES } from '../data/siteData';
import { FloatingDustCanvas, QualityIcon, WheatDivider } from './Ornaments';
import { TiltCard } from './ProductVisual';
import { ScrollReveal } from './ScrollMotion';
import { DynamicCmsBlocks } from './DynamicCmsBlocks';

const STEP_VISUALS: Record<string, { src: string; objectClass: string; isPackTrio?: boolean }> = {
  '01': { src: heroWheatFieldBowlImg, objectClass: 'object-[50%_72%] scale-[1.2]' },
  '02': { src: infraWarehouseImg, objectClass: 'object-[50%_78%] scale-[1.2]' },
  '03': { src: infraEquipmentImg, objectClass: 'object-[78%_66%] scale-[1.12]' },
  '04': { src: infraLabQcImg, objectClass: 'object-[42%_22%] brightness-[1.06] sepia-[.06]' },
  '05': { src: heroUjasPouchImg, objectClass: 'object-contain', isPackTrio: true },
  '06': { src: infraTransportImg, objectClass: 'object-[58%_54%]' },
};

export const QualityPageView: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  return (
    <div className="relative overflow-x-clip bg-parchment">
      {/* ====================================================================
          1. QUALITY PROMISE HERO BANNER (SAME COMPACT HEIGHT AS ABOUT US)
      ==================================================================== */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setPointer({ x: 0, y: 0 })}
        className="relative bg-[#260409] pt-14 pb-24 sm:pt-16 sm:pb-28 lg:pb-32 flex items-center overflow-hidden"
      >
        {/* Golden sunset wheat field with brass bowl overflowing with fresh white atta fitted completely */}
        <motion.div
          style={{ y: bgParallaxY }}
          className="pointer-events-none absolute right-0 inset-y-0 w-full md:w-[60%] lg:w-[55%] will-change-transform opacity-60 sm:opacity-80 md:opacity-100"
        >
          <img
            src={heroWheatFieldBowlImg}
            alt="Bowl of freshly milled white wheat flour beside whole grains in golden wheat fields"
            className="w-full h-full object-contain object-right hero-bg-breathe"
            style={{
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.82) 20%, black 42%, black 96%, rgba(0,0,0,0.88) 100%)',
              maskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.82) 20%, black 42%, black 96%, rgba(0,0,0,0.88) 100%)',
            }}
          />
        </motion.div>

        {/* Smooth royal maroon gradient sweep from left into flour bowl & grains */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(104deg, #240409 0%, #3E0812 30%, rgba(74, 11, 21, 0.90) 44%, rgba(92, 16, 28, 0.40) 58%, rgba(45, 7, 13, 0.08) 78%, rgba(28, 4, 8, 0.04) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1F0308]/50 via-transparent to-[#2D070F]/45"
        />

        {/* Animated sunset corona glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none hero-sun-corona absolute top-0 right-10 w-72 h-72 sm:w-96 sm:h-96 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,229,156,0.44) 0%, rgba(226,168,68,0.18) 45%, transparent 72%)',
          }}
        />

        {/* Swaying left & right golden wheat stalks */}
        <motion.img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          style={{
            transform: `translate3d(${pointer.x * -10}px, ${pointer.y * -6}px, 0)`,
          }}
          className="pointer-events-none hero-wheat-sway hidden xl:block absolute -left-16 -bottom-10 w-36 opacity-40 z-0 drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out select-none"
        />
        <img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -right-10 -bottom-6 w-36 opacity-80 -scale-x-100 select-none"
        />

        <FloatingDustCanvas />

        {/* Foreground Hero Typography */}
        <div className="relative z-20 w-[90%] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs sm:text-[13px] text-[#E9D1A8]/85">
              <a href="#/home" className="hover:text-[#F6DC9D] transition-colors">
                Home
              </a>
              <span className="text-[#C9A24B]/70">/</span>
              <span className="text-[#F8E7C0] font-medium">Quality</span>
            </nav>

            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#E6BC6E]">
              THE UJAS QUALITY PROMISE
            </p>

            <h1 className="mt-2 font-serif-royal text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-tight leading-[1.06] text-[#FBF4E5] drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
              Purity{' '}
              <span className="italic font-normal text-gold-gradient">You Can Trust</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base lg:text-[17px] text-[#F4E6CE]/90 font-normal tracking-wide max-w-lg drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
              Guided by our Senior Processing Technologist, modern milling equipment, and dedicated
              in-house quality laboratory.
            </p>

            {/* Centered miniature wheat-ear ornament beneath subtitle */}
            <div className="mt-4 inline-flex items-center gap-2.5 pl-14 opacity-90" aria-hidden="true">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#DFB66A]" />
              <svg width="26" height="12" viewBox="0 0 26 12" fill="none">
                <circle cx="13" cy="6" r="2" fill="#EBCB8B" />
                <ellipse cx="7.5" cy="6" rx="2.7" ry="1.3" transform="rotate(-18 7.5 6)" fill="#DFB66A" />
                <ellipse cx="18.5" cy="6" rx="2.7" ry="1.3" transform="rotate(18 18.5 6)" fill="#DFB66A" />
              </svg>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#DFB66A]" />
            </div>
          </motion.div>
        </div>

        {/* Bottom Burgundy Silk & Metallic Gold Wave Transition */}
        <svg
          viewBox="0 0 1440 130"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-full h-12 sm:h-16 lg:h-20 z-20"
        >
          <defs>
            <linearGradient id="qualHeroMaroonWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#5C0E1B" />
              <stop offset="50%" stopColor="#7E1628" />
              <stop offset="100%" stopColor="#4A0A14" />
            </linearGradient>
            <linearGradient id="qualHeroGoldWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F5DC9B" />
              <stop offset="50%" stopColor="#C99238" />
              <stop offset="100%" stopColor="#F3D68D" />
            </linearGradient>
          </defs>
          <path
            d="M0 16C250 42 540 104 880 78C1150 56 1320 82 1440 52V130H0V16Z"
            fill="url(#qualHeroMaroonWave)"
          />
          <path
            d="M0 24C270 50 560 110 890 84C1160 64 1325 90 1440 62V130H0V24Z"
            fill="url(#qualHeroGoldWave)"
            opacity="0.95"
          />
          <path
            d="M0 32C280 58 570 116 895 92C1165 72 1330 98 1440 72V130H0V32Z"
            fill="#FBF5E8"
          />
        </svg>
      </section>

      {/* ====================================================================
          2. FIVE PILLARS: EVERY PACK REFLECTS OUR PROMISE (PARCHMENT SECTION)
      ==================================================================== */}
      <section className="relative pt-10 pb-20 sm:pt-14 sm:pb-24 bg-gradient-to-b from-[#FBF5E8] via-[#FAF0DC] to-[#F3E1BF] overflow-hidden">
        {/* Left & Right Golden Wheat Stalks */}
        <img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none hero-wheat-sway hidden md:block absolute -left-14 top-10 w-40 opacity-85 select-none"
        />
        <img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -right-14 top-10 w-40 opacity-85 -scale-x-100 select-none"
        />

        <div className="relative z-10 w-[90%] mx-auto">
          <ScrollReveal direction="up" className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8B1E2D]">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C9A24B]" />
              <span>FIVE PILLARS</span>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C9A24B]" />
            </div>
            <h2 className="mt-2 font-serif-royal font-semibold text-3xl sm:text-4xl lg:text-[2.6rem] text-[#4A0E1A]">
              Every Pack Reflects Our <span className="text-[#9E2133]">Promise</span>
            </h2>
            <WheatDivider className="mt-4" />
          </ScrollReveal>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {QUALITY_PROMISES.map((q, idx) => (
              <ScrollReveal
                key={q.id}
                direction="flip3d"
                delay={0.05 * idx}
                className="h-full"
              >
                <TiltCard className="h-full">
                  <div className="group h-full rounded-2xl bg-gradient-to-b from-[#FFFDF7] via-[#FDF3DE] to-[#F7E5C4] border border-[#E0C289]/85 p-6 text-center shadow-[0_18px_40px_-14px_rgba(74,14,26,0.14),0_6px_16px_-6px_rgba(201,162,75,0.22)] hover:border-[#C9963A] hover:shadow-[0_24px_48px_-12px_rgba(74,14,26,0.22)] transition-all duration-400">
                    <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#5B0F1D] to-[#2B040A] border-2 border-[#DFB262] ring-4 ring-[#F6E2B3]/70 flex items-center justify-center shadow-[0_10px_22px_-6px_rgba(74,14,26,0.38)] transition-transform duration-400 group-hover:scale-108">
                      <QualityIcon id={q.id} />
                    </div>
                    <h3 className="font-serif-royal text-xl font-semibold text-[#4A0E1A] mt-4">
                      {q.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] text-[#3A1A12]/82 leading-relaxed">
                      {q.description}
                    </p>
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Seamless Curved Burgundy Wave Transition into Process Section */}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-full h-14 sm:h-20"
        >
          <defs>
            <linearGradient id="procTopGold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F5DC9B" />
              <stop offset="50%" stopColor="#D39D3E" />
              <stop offset="100%" stopColor="#F4D78E" />
            </linearGradient>
          </defs>
          <path
            d="M0 32C280 86 580 8 940 52C1180 80 1340 50 1440 28V120H0V32Z"
            fill="url(#procTopGold)"
            opacity="0.92"
          />
          <path
            d="M0 44C280 96 580 18 940 62C1180 90 1340 60 1440 38V120H0V44Z"
            fill="#34060D"
          />
        </svg>
      </section>

      {/* ====================================================================
          3. OUR PROCESS: 6 PHOTOGRAPHIC STEP CARDS ("FROM GRAIN TO PACK")
      ==================================================================== */}
      <section className="relative pt-10 pb-24 sm:pt-12 sm:pb-28 bg-gradient-to-b from-[#34060D] via-[#4A0A15] to-[#29040A] text-[#FBF5E8] overflow-hidden">
        <FloatingDustCanvas />

        {/* Subtle bottom-left & bottom-right wheat ears framing lower wave */}
        <img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -left-10 bottom-6 w-40 opacity-55 select-none"
        />
        <img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -right-10 bottom-6 w-40 opacity-65 -scale-x-100 select-none"
        />

        <div className="relative z-10 w-[90%] mx-auto">
          <ScrollReveal direction="up" className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E6BC6E]">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#DFB565]" />
              <span>OUR PROCESS</span>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#DFB565]" />
            </div>
            <h2 className="mt-2 font-serif-royal italic font-semibold text-3xl sm:text-5xl text-[#FBF5E8]">
              From <span className="text-gold-gradient not-italic">Grain to Pack</span>
            </h2>
            <WheatDivider dark className="mt-4" />
          </ScrollReveal>

          <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GRAIN_TO_PACK_STEPS.map((st, idx) => {
              const vis = STEP_VISUALS[st.step] ?? STEP_VISUALS['01'];
              return (
                <ScrollReveal
                  key={st.step}
                  direction="flip3d"
                  delay={0.06 * idx}
                  className="h-full"
                >
                  <TiltCard className="h-full">
                    <article className="group relative h-full min-h-[225px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#520C18] via-[#3A0710] to-[#230308] border border-[#C9A24B]/45 hover:border-[#F2CE82] shadow-[0_20px_44px_-14px_rgba(0,0,0,0.52)] transition-all duration-400">
                      {/* Right Photographic Scene / 3D Fanned Pouches */}
                      {vis.isPackTrio ? (
                        <div className="pointer-events-none absolute right-2 bottom-1 w-[46%] h-[82%] flex items-end justify-end z-0 opacity-90 transition-transform duration-500 group-hover:scale-105">
                          <img
                            src={goldMaidaPouchImg}
                            alt=""
                            className="w-16 sm:w-20 h-auto -rotate-12 -mr-5 drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)]"
                          />
                          <img
                            src={heroUjasPouchImg}
                            alt="UJAS Wheat Essentials Pack"
                            className="relative z-10 w-20 sm:w-24 h-auto drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]"
                          />
                          <img
                            src={soojiPouchImg}
                            alt=""
                            className="w-16 sm:w-20 h-auto rotate-12 -ml-5 drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)]"
                          />
                        </div>
                      ) : (
                        <div className="pointer-events-none absolute inset-y-0 right-0 w-[64%] overflow-hidden z-0">
                          <img
                            src={vis.src}
                            alt={st.title}
                            className={`w-full h-full object-cover ${vis.objectClass} transition-transform duration-700 ease-out group-hover:scale-108`}
                            style={{
                              WebkitMaskImage:
                                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.65) 38%, rgba(0,0,0,1) 76%)',
                              maskImage:
                                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.65) 38%, rgba(0,0,0,1) 76%)',
                            }}
                          />
                        </div>
                      )}

                      {/* Left Rich Burgundy Protection Gradient so copy stays razor-sharp */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-10"
                        style={{
                          background:
                            'linear-gradient(100deg, rgba(44,5,11,0.96) 0%, rgba(62,9,17,0.88) 46%, rgba(62,9,17,0.28) 72%, rgba(34,4,8,0.08) 100%)',
                        }}
                      />

                      {/* Foreground Number Circle Badge + Step Copy */}
                      <div className="relative z-20 p-6 sm:p-7 h-full flex flex-col justify-between max-w-[74%] sm:max-w-[70%]">
                        <div>
                          <div className="w-10 h-10 rounded-full bg-[#2B040A]/85 border border-[#DFB262]/75 text-[#F6DC9D] font-serif-royal text-lg font-bold flex items-center justify-center shadow-[0_6px_14px_rgba(0,0,0,0.35)] tabular-nums">
                            {st.step}
                          </div>
                          <h3 className="font-serif-royal text-2xl font-semibold text-[#FBF5E8] mt-3.5 leading-tight">
                            {st.title}
                          </h3>
                          <p className="mt-2 text-xs sm:text-[13px] text-[#F7EDD9]/85 leading-relaxed">
                            {st.detail}
                          </p>
                        </div>
                      </div>
                    </article>
                  </TiltCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* Lower Glowing Gold Silk Trim sweeping seamlessly into Footer */}
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-full h-12 sm:h-16"
        >
          <defs>
            <linearGradient id="procBottomGold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#DFB262" stopOpacity="0.2" />
              <stop offset="45%" stopColor="#F5DC9B" stopOpacity="0.7" />
              <stop offset="85%" stopColor="#C99238" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#DFB262" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <path
            d="M0 44 C320 78 680 18 1040 58 C1240 80 1360 54 1440 36"
            stroke="url(#procBottomGold)"
            strokeWidth="2.5"
            fill="none"
          />
        </svg>
      </section>

      <DynamicCmsBlocks pageSlug="quality" />
    </div>
  );
};

