import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  FlaskConical,
  Sparkles,
  Truck,
  Warehouse,
  X,
} from 'lucide-react';
import heroBgSceneImg from '../assets/images/hero-bg-scene.jpg';
import heroWheatFieldBowlImg from '../assets/images/hero_wheat_scene_1796110450866.jpg';
import heroWheatLeftImg from '../assets/images/hero-wheat-left.png';
import infraHeroSilosImg from '../assets/images/infra-hero-silos.jpg';
import infraEquipmentImg from '../assets/images/infra-equipment-hd.jpg';
import infraWarehouseImg from '../assets/images/infra-warehouse-hd.jpg';
import infraLabQcImg from '../assets/images/infra-lab-qc.jpg';
import infraTransportImg from '../assets/images/infra-transport-hd.jpg';
import {
  COMPANY_INTRO_PORTFOLIO,
  WHY_ARAXXA_COPY,
} from '../data/siteData';
import { useSiteData } from '../context/SiteDataContext';
import { FloatingDustCanvas, WheatDivider } from './Ornaments';
import { TiltCard } from './ProductVisual';
import { ScrollReveal } from './ScrollMotion';

interface PillarDetailMeta {
  image: string;
  imageClass: string;
  badge: string;
  icon: React.FC<{ className?: string; strokeWidth?: number }>;
  highlights: string[];
}

const PILLAR_META: Record<string, PillarDetailMeta> = {
  equipment: {
    image: infraEquipmentImg,
    imageClass: 'object-cover object-center',
    badge: 'Automated Roller & Stone-Grade Milling',
    icon: Factory,
    highlights: [
      'Multi-stage pneumatic grain cleaning, destoning, and magnetic separation lines',
      'Precision stainless-steel roller mills calibrated for uniform ash content & granulation',
      'Zero-touch closed conveying architecture upholding strict food-grade hygiene',
    ],
  },
  warehouse: {
    image: infraWarehouseImg,
    imageClass: 'object-cover object-center',
    badge: 'Climate-Controlled Raw & Finished Goods Storage',
    icon: Warehouse,
    highlights: [
      'Segregated raw wheat grain bays and palletized finished-flour storage zones',
      'Elevated hygiene pallets & moisture-monitored ventilation preserving natural aroma',
      'Dedicated batch traceability tagging across every incoming grain lot & outward dispatch',
    ],
  },
  lab: {
    image: infraLabQcImg,
    imageClass: 'object-cover object-[42%_22%] brightness-[1.06] contrast-[1.04] sepia-[.08]',
    badge: 'Nationally Recognized Food Science & QC Oversight',
    icon: FlaskConical,
    highlights: [
      'Supervised directly by our Senior Processing Technologist and specialized food scientists',
      'Lot-wise testing for moisture, gluten strength, ash value, granulation, and sedimentation',
      'Microbiological & organoleptic baking checks prior to batch release certification',
    ],
  },
  transport: {
    image: infraTransportImg,
    imageClass: 'object-cover object-center',
    badge: 'Dedicated Bulk & Commercial Distribution Fleet',
    icon: Truck,
    highlights: [
      'In-house logistics coordination from Dhedhal, Ta. Bavla, Ahmedabad manufacturing campus',
      'Protected weather-sealed commercial transport ensuring zero transit contamination',
      'Dependable scheduled deliveries across Gujarat, pan-India hubs, and export ports',
    ],
  },
};

/** 3-Diamond Interlocking Photo Collage tucked over golden wheat stalks (matches reference left column). */
const InfrastructureDiamondCollage: React.FC = () => (
  <div className="relative mx-auto w-[290px] sm:w-[340px] lg:w-[375px] h-[290px] sm:h-[330px] select-none">
    {/* Decorative golden wheat behind left side of diamond cluster */}
    <img
      src={heroWheatLeftImg}
      alt=""
      aria-hidden="true"
      className="pointer-events-none hero-wheat-sway absolute -left-8 sm:-left-10 bottom-0 w-36 sm:w-44 opacity-95 drop-shadow-[0_12px_20px_rgba(120,76,16,0.28)] z-0"
    />

    {/* Subtle dashed champagne orbital diamond framing accent */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-10 top-6 w-48 h-48 sm:w-56 sm:h-56 rotate-45 rounded-[28px] border border-[#D8B467]/45"
    />

    {/* Main Large Diamond (Left / Center): Stainless Steel Roller Milling Facility */}
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.4 }}
      className="group absolute left-6 sm:left-8 top-6 w-44 h-44 sm:w-52 sm:h-52 rotate-45 rounded-[24px] overflow-hidden border-[3px] border-[#F6E2B3] ring-2 ring-[#C99B3E]/65 shadow-[0_22px_40px_-10px_rgba(74,14,26,0.32)] bg-[#2A050B] z-10"
    >
      <div className="w-[142%] h-[142%] -rotate-45 -translate-x-[15%] -translate-y-[15%]">
        <img
          src={infraEquipmentImg}
          alt="Stainless steel automated wheat roller milling equipment"
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
      </div>
    </motion.div>

    {/* Medium Right-Top Diamond: Burlap Sack of Golden Wheat Grains */}
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.4 }}
      className="group absolute right-3 sm:right-4 top-8 w-24 h-24 sm:w-28 sm:h-28 rotate-45 rounded-[16px] overflow-hidden border-[2.5px] border-[#F6E2B3] ring-1 ring-[#C99B3E]/70 shadow-[0_14px_26px_-8px_rgba(74,14,26,0.32)] bg-[#3D0812] z-20"
    >
      <div className="w-[146%] h-[146%] -rotate-45 -translate-x-[16%] -translate-y-[16%]">
        <img
          src={heroWheatFieldBowlImg}
          alt="Sacks of carefully sourced whole wheat grains"
          className="w-full h-full object-cover object-[52%_72%] scale-[1.45] transition-transform duration-700 group-hover:scale-[1.52]"
        />
      </div>
    </motion.div>

    {/* Medium Bottom-Right Overlapping Diamond: Wooden/Brass Bowl of Fresh Flour */}
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.4 }}
      className="group absolute right-14 sm:right-16 bottom-2 sm:bottom-3 w-28 h-28 sm:w-32 sm:h-32 rotate-45 rounded-[18px] overflow-hidden border-[2.5px] border-[#F6E2B3] ring-1 ring-[#C99B3E]/75 shadow-[0_18px_32px_-8px_rgba(74,14,26,0.34)] bg-[#3D0812] z-30"
    >
      <div className="w-[146%] h-[146%] -rotate-45 -translate-x-[16%] -translate-y-[16%]">
        <img
          src={heroWheatFieldBowlImg}
          alt="Fine milled wheat flour in a bowl"
          className="w-full h-full object-cover object-[72%_78%] scale-[1.6] transition-transform duration-700 group-hover:scale-[1.68]"
        />
      </div>
    </motion.div>
  </div>
);

export const InfrastructurePageView: React.FC = () => {
  const { infrastructure: INFRASTRUCTURE_TILES } = useSiteData();
  const [activePillarId, setActivePillarId] = useState<string | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const activeTile = INFRASTRUCTURE_TILES.find((t: any) => t.id === activePillarId) ?? null;
  const activeMeta = activeTile
    ? {
        ...(PILLAR_META[activeTile.id] ?? PILLAR_META.equipment),
        image: (activeTile as any).imageUrl || (PILLAR_META[activeTile.id]?.image ?? PILLAR_META.equipment.image),
      }
    : null;

  useEffect(() => {
    if (!activeTile) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePillarId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeTile]);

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
          1. INFRASTRUCTURE SILOS & SUNSET WHEAT HERO BANNER
      ==================================================================== */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setPointer({ x: 0, y: 0 })}
        className="relative bg-[#260409] pt-14 pb-24 sm:pt-16 sm:pb-28 lg:pb-32 flex items-center overflow-hidden"
      >
        {/* Layered Sunset Wheat Field + Illuminated Steel Grain Silos fitted completely on right */}
        <motion.div
          style={{ y: bgParallaxY }}
          className="pointer-events-none absolute right-0 inset-y-0 w-full md:w-[60%] lg:w-[55%] will-change-transform opacity-60 sm:opacity-80 md:opacity-100"
        >
          <img
            src={heroBgSceneImg}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-contain object-right hero-bg-breathe"
            style={{
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.82) 20%, black 42%, black 96%, rgba(0,0,0,0.88) 100%)',
              maskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.82) 20%, black 42%, black 96%, rgba(0,0,0,0.88) 100%)',
            }}
          />
          <img
            src={infraHeroSilosImg}
            alt="Steel cylindrical grain storage silos at Araxxa Foods facility at golden sunset"
            className="absolute inset-0 w-full h-full object-contain object-right sepia-[.48] saturate-[1.35] contrast-[1.08] brightness-[0.98] mix-blend-hard-light opacity-85"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 76% 86% at 62% 40%, rgba(0,0,0,1) 38%, rgba(0,0,0,0.5) 70%, transparent 95%)',
              maskImage:
                'radial-gradient(ellipse 76% 86% at 62% 40%, rgba(0,0,0,1) 38%, rgba(0,0,0,0.5) 70%, transparent 95%)',
            }}
          />
        </motion.div>

        {/* Smooth royal maroon gradient sweep from left into the sunlit silos & wheat */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(104deg, #240409 0%, #3E0812 30%, rgba(74, 11, 21, 0.90) 44%, rgba(92, 16, 28, 0.44) 58%, rgba(45, 7, 13, 0.08) 78%, rgba(28, 4, 8, 0.04) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1F0308]/50 via-transparent to-[#2D070F]/45"
        />

        {/* Sweeping golden arc flare behind title */}
        <svg
          viewBox="0 0 1200 420"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-75"
        >
          <defs>
            <linearGradient id="heroDiagonalRay" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F8DF9C" stopOpacity="0" />
              <stop offset="55%" stopColor="#F5CA6E" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#D79932" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M120 -10C360 110 560 270 920 420"
            stroke="url(#heroDiagonalRay)"
            strokeWidth="2.5"
            fill="none"
          />
        </svg>

        {/* Animated right-horizon golden sunset corona glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none hero-sun-corona absolute top-4 right-6 w-80 h-80 sm:w-[420px] sm:h-[420px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,232,165,0.48) 0%, rgba(235,168,68,0.22) 45%, transparent 72%)',
          }}
        />

        {/* Swaying left golden wheat stalks */}
        <motion.img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          style={{
            transform: `translate3d(${pointer.x * -10}px, ${pointer.y * -6}px, 0)`,
          }}
          className="pointer-events-none hero-wheat-sway hidden xl:block absolute -left-16 -bottom-10 w-36 opacity-40 z-0 drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out select-none"
        />

        {/* Floating golden wheat chaff & ember motes */}
        <FloatingDustCanvas />

        {/* Foreground Hero Typography */}
        <div className="relative z-20 w-[90%] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs sm:text-[13px] text-[#E9D1A8]/85">
              <a href="#/home" className="hover:text-[#F6DC9D] transition-colors">
                Home
              </a>
              <span className="text-[#C9A24B]/70">/</span>
              <a href="#/about" className="hover:text-[#F6DC9D] transition-colors">
                About Us
              </a>
              <span className="text-[#C9A24B]/70">/</span>
              <span className="text-[#F8E7C0] font-medium">Infrastructure</span>
            </nav>

            {/* Eyebrow */}
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.34em] text-[#E6BC6E]">
              ARAXXA FOODS
            </p>

            {/* Bold Split Typography Headline matching screenshot */}
            <h1 className="mt-2 font-serif-royal text-4xl sm:text-5xl lg:text-[4rem] font-semibold tracking-wide leading-[1.08] text-[#FBF4E5] drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
              INFRA
              <span className="relative inline-block italic font-normal text-gold-gradient pr-1">
                STRUCTURE
                {/* Sweeping curved gold arc swoosh under "STRUCTURE" */}
                <svg
                  viewBox="0 0 280 18"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2.5 left-0 w-[104%] h-4"
                >
                  <defs>
                    <linearGradient id="infraArcUnderline" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#C9963A" stopOpacity="0.2" />
                      <stop offset="35%" stopColor="#F5DC9B" stopOpacity="0.95" />
                      <stop offset="75%" stopColor="#E4B356" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#C9963A" stopOpacity="0.15" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M4 13C76 3 190 2 276 12"
                    stroke="url(#infraArcUnderline)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-5 text-sm sm:text-base lg:text-[17px] text-[#F4E6CE]/90 font-normal tracking-wide max-w-lg drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
              Latest equipment and advanced technologies to serve better
            </p>

            {/* Centered miniature wheat-ear ornament underneath subtitle */}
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
            <linearGradient id="infraMaroonWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#5C0E1B" />
              <stop offset="50%" stopColor="#7E1628" />
              <stop offset="100%" stopColor="#4A0A14" />
            </linearGradient>
            <linearGradient id="infraGoldWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F5DC9B" />
              <stop offset="50%" stopColor="#C99238" />
              <stop offset="100%" stopColor="#F3D68D" />
            </linearGradient>
          </defs>
          <path
            d="M0 16C250 42 540 104 880 78C1150 56 1320 82 1440 52V130H0V16Z"
            fill="url(#infraMaroonWave)"
          />
          <path
            d="M0 24C270 50 560 110 890 84C1160 64 1325 90 1440 62V130H0V24Z"
            fill="url(#infraGoldWave)"
            opacity="0.95"
          />
          <path
            d="M0 32C280 58 570 116 895 92C1165 72 1330 98 1440 72V130H0V32Z"
            fill="#FBF5E8"
          />
        </svg>
      </section>

      {/* ====================================================================
          2. DIAMOND COLLAGE + PORTFOLIO COPY + WHY ARAXXA FOODS + 2x2 PILLARS
      ==================================================================== */}
      <section className="relative pt-10 pb-20 sm:pt-14 sm:pb-28 bg-gradient-to-b from-[#FBF5E8] via-[#FAF0DC] to-[#F3E1BF] overflow-hidden">
        {/* Soft flowing cream silk waves across backdrop */}
        <svg
          viewBox="0 0 1440 340"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-[320px] sm:h-[380px] opacity-80"
        >
          <path
            d="M0 110C330 30 660 190 1020 120C1230 80 1360 115 1440 145V340H0V110Z"
            fill="#EBD4AC"
            opacity="0.48"
          />
          <path
            d="M0 240C300 295 620 195 960 250C1190 290 1340 245 1440 212V340H0V240Z"
            fill="#FBF3E4"
            opacity="0.82"
          />
        </svg>

        {/* Right-edge golden wheat stalks peeking gently beside Why Araxxa Foods */}
        <img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none hero-wheat-sway hidden md:block absolute -right-10 top-[44%] w-40 lg:w-48 opacity-85 -scale-x-100 drop-shadow-[0_12px_20px_rgba(120,76,16,0.2)] select-none"
        />

        {/* Lower-left swaying wheat stalks beside bottom transition */}
        <img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none hero-wheat-sway hidden lg:block absolute -left-10 -bottom-6 w-40 opacity-85 drop-shadow-[0_12px_20px_rgba(120,76,16,0.2)] select-none"
        />

        <div className="relative z-10 w-[90%] mx-auto">
          {/* Upper Split: Left 3-Diamond Photo Collage + Right Left-Aligned Facility Intro Copy */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <ScrollReveal direction="left" className="lg:col-span-5 flex justify-center">
              <InfrastructureDiamondCollage />
            </ScrollReveal>

            <ScrollReveal
              direction="right"
              className="lg:col-span-7 space-y-4 text-left text-sm sm:text-[15px] leading-[1.78] text-[#3A1A12]/90"
            >
              <p className="font-semibold text-[#5B131F] text-base sm:text-[17px] leading-relaxed">
                {COMPANY_INTRO_PORTFOLIO}
              </p>
              <p>
                Our facility is strategically situated in a premium location that aligns perfectly
                with our product range. This positioning ensures optimal access to all required
                supplies and enables us to fulfill customer needs rapidly through efficient in-house
                transportation. The expansive site features a large factory and adjacent open land
                reserved for future expansion.
              </p>
              <p>
                The factory infrastructure is comprehensive, including a dedicated warehouse for both
                raw materials and finished goods, an in-house quality assurance laboratory, a
                streamlined production area, corporate offices, and all essential supporting
                arrangements.
              </p>
            </ScrollReveal>
          </div>

          <WheatDivider className="my-10 sm:my-12" />

          {/* Centered Why Araxxa Foods ? */}
          <ScrollReveal direction="up" className="relative max-w-3xl mx-auto text-center mb-12 sm:mb-14">
            <h2 className="font-serif-royal font-semibold text-3xl sm:text-4xl lg:text-[2.6rem] text-[#4A0E1A]">
              Why <span className="italic text-[#9E2133]">Araxxa Foods</span> ?
            </h2>
            <p className="mt-4 text-sm sm:text-[15.5px] leading-[1.78] text-[#3A1A12]/88">
              {WHY_ARAXXA_COPY}
            </p>
          </ScrollReveal>

          {/* 2x2 Asymmetric Curved-Maroon & HD Photography Facility Pillar Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7">
            {INFRASTRUCTURE_TILES.map((tile, idx) => {
              const meta = PILLAR_META[tile.id] ?? PILLAR_META.equipment;
              const PillarIcon = meta.icon;
              return (
                <ScrollReveal
                  key={tile.id}
                  direction={idx % 2 === 0 ? 'left' : 'right'}
                  delay={0.07 * idx}
                  className="h-full"
                >
                  <TiltCard className="h-full">
                    <article className="group relative h-full min-h-[255px] sm:min-h-[272px] rounded-2xl overflow-hidden border border-[#DEC087]/75 bg-[#2A050B] shadow-[0_22px_48px_-14px_rgba(74,14,26,0.28),0_8px_20px_-6px_rgba(201,162,75,0.24)] transition-all duration-500 hover:border-[#C9963A] hover:shadow-[0_28px_60px_-14px_rgba(74,14,26,0.38)] flex flex-col sm:block">
                      {/* Full/Right-Side High-Resolution Facility Photograph */}
                      <div className="relative sm:absolute sm:inset-y-0 sm:right-0 sm:w-[62%] h-48 sm:h-full overflow-hidden">
                        <img
                          src={(tile as any).imageUrl || meta.image}
                          alt={tile.title}
                          className={`w-full h-full ${meta.imageClass} transition-transform duration-700 ease-out group-hover:scale-108`}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#31060D]/55 via-transparent to-black/15"
                        />
                      </div>

                      {/* Responsive Curved Diagonal Royal Maroon Panel + Metallic Gold Seam */}
                      <svg
                        viewBox="0 0 600 300"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        className="pointer-events-none hidden sm:block absolute inset-0 w-full h-full z-10"
                      >
                        <defs>
                          <linearGradient id={`cardMaroon-${tile.id}`} x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#260409" />
                            <stop offset="55%" stopColor="#4F0B17" />
                            <stop offset="100%" stopColor="#721424" />
                          </linearGradient>
                          <linearGradient id={`cardSeam-${tile.id}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#F8E2A6" stopOpacity="0.95" />
                            <stop offset="50%" stopColor="#DFAD4C" stopOpacity="0.85" />
                            <stop offset="100%" stopColor="#FFF0C4" stopOpacity="0.95" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0 0H324C370 54 374 220 426 300H0V0Z"
                          fill={`url(#cardMaroon-${tile.id})`}
                        />
                        <path
                          d="M324 0C370 54 374 220 426 300"
                          stroke={`url(#cardSeam-${tile.id})`}
                          strokeWidth="3.2"
                          fill="none"
                        />
                      </svg>

                      {/* Mobile Fallback Maroon Gradient Backing */}
                      <div
                        aria-hidden="true"
                        className="sm:hidden absolute inset-0 bg-gradient-to-b from-transparent via-[#3D0812]/85 to-[#260409] pointer-events-none z-10"
                      />

                      {/* Left Maroon Foreground Text with Circular Gold Icon Badge + Pill CTA */}
                      <div className="relative z-20 p-6 sm:p-7 lg:p-8 sm:w-[60%] h-full flex flex-col justify-between bg-[#2B040B] sm:bg-transparent">
                        <div>
                          <div className="flex items-center gap-3">
                            <span className="w-9 h-9 rounded-full bg-[#4F0E19]/90 border border-[#DFB262]/70 text-[#F4D186] shadow-[0_0_12px_rgba(223,178,98,0.28)] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                              <PillarIcon className="w-4 h-4" strokeWidth={1.8} />
                            </span>
                            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E8C171]">
                              0{idx + 1}. FACILITY PILLAR
                            </span>
                          </div>

                          <h3 className="mt-3 font-serif-royal text-2xl sm:text-[1.72rem] font-semibold text-[#FBF4E5] leading-tight">
                            {tile.title}
                          </h3>
                          <p className="mt-2 text-xs sm:text-[13px] text-[#F5E7CE]/88 leading-relaxed">
                            {tile.description}
                          </p>
                        </div>

                        <div className="mt-5">
                          <button
                            type="button"
                            onClick={() => setActivePillarId(tile.id)}
                            className="btn-gold inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold text-[#2E0710] shadow-[0_8px_18px_-6px_rgba(235,203,139,0.45)] transition-transform duration-300 group-hover:translate-x-0.5"
                          >
                            <span>Learn More</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  </TiltCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. INTERACTIVE FACILITY PILLAR SPEC LIGHTBOX MODAL
      ==================================================================== */}
      <AnimatePresence>
        {activeTile && activeMeta && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="pillar-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActivePillarId(null);
            }}
            className="fixed inset-0 z-[80] bg-[#240409]/88 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl rounded-2xl overflow-hidden bg-gradient-to-b from-[#FFFDF7] to-[#F7E8CC] border-2 border-[#C9A24B] text-[#3A1A12] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActivePillarId(null)}
                aria-label="Close facility details"
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#2E0710]/85 border border-[#EBCB8B]/40 text-[#FBF5E8] hover:bg-[#4A0E1A] flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative h-52 sm:h-60 overflow-hidden bg-[#2A050B]">
                <img
                  src={activeMeta.image}
                  alt={activeTile.title}
                  className={`w-full h-full ${activeMeta.imageClass}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#240409] via-[#240409]/35 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 text-[#FBF5E8]">
                  <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.24em] text-[#EBCB8B] font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    {activeMeta.badge}
                  </p>
                  <h3
                    id="pillar-modal-title"
                    className="font-serif-royal text-3xl sm:text-4xl font-semibold text-[#FBF4E5] mt-0.5"
                  >
                    {activeTile.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#3A1A12]/90">
                  {activeTile.description}
                </p>

                <ul className="space-y-2.5 text-sm text-[#3A1A12]/90">
                  {activeMeta.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#8B1E2D] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#C9A24B]/35">
                  <span className="text-xs text-[#6B3B2B]">
                    Araxxa Foods Pvt. Ltd. · Bavla, Ahmedabad, Gujarat
                  </span>
                  <a
                    href="#/contact"
                    onClick={() => setActivePillarId(null)}
                    className="btn-gold inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold text-[#2E0710]"
                  >
                    <span>Schedule Facility Enquiry</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
