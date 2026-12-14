import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import {
  Award,
  CheckCircle2,
  Download,
  ExternalLink,
  Factory,
  FileText,
  ShieldCheck,
  Truck,
  Wheat,
  X,
} from 'lucide-react';
import {
  ABOUT_PARAGRAPHS,
  COMPANY_INTRO_PORTFOLIO,
  INFRASTRUCTURE_TILES,
} from '../data/siteData';
import { useSiteData } from '../context/SiteDataContext';
import { FloatingDustCanvas, WheatDivider } from './Ornaments';
import { ScrollReveal } from './ScrollMotion';
import { DynamicCmsBlocks } from './DynamicCmsBlocks';
import { TiltCard } from './ProductVisual';
import { QualityPromiseSection } from './QualityPromiseSection';
import heroBgScene from '../assets/images/hero-bg-scene.jpg';
import heroWheatLeft from '../assets/images/hero-wheat-left.png';
import infraEquipmentHd from '../assets/images/infra-equipment-hd.jpg';
import infraWarehouseHd from '../assets/images/infra-warehouse-hd.jpg';
import infraLabQcHd from '../assets/images/infra-lab-qc.jpg';
import infraTransportHd from '../assets/images/infra-transport-hd.jpg';
import teamRitabenImg from '../assets/team-ritaben-raviya.jpg';
import teamHiteshImg from '../assets/team-hitesh-raviya.jpg';
import teamAjayImg from '../assets/team-ajay-dave.jpg';
import teamVishwaImg from '../assets/team-vishwa-raviya.jpg';

const LEADERSHIP_TEAM = [
  {
    name: 'Mrs. Ritaben H. Raviya',
    role: 'Director',
    badge: 'Executive Leadership',
    image: teamRitabenImg,
    bio: 'Guiding strategic direction, quality ethos, and long-term growth for UJAS by Araxxa Foods.',
  },
  {
    name: 'Mr. Hitesh Nathalal Raviya',
    role: 'Director',
    badge: 'Executive Leadership',
    image: teamHiteshImg,
    bio: 'Spearheading milling excellence, industrial expansion, and trusted trade partnerships across India and abroad.',
  },
  {
    name: 'Mr. Ajay Dave',
    role: 'General Manager',
    badge: 'Operations & Plant',
    image: teamAjayImg,
    bio: 'Leading day-to-day plant operations, quality consistency, and disciplined dispatch execution at Bavla.',
  },
  {
    name: 'Vishwa Raviya',
    role: 'Sales & Marketing',
    badge: 'Brand & Growth',
    image: teamVishwaImg,
    bio: 'Driving brand visibility, retail & wholesale outreach, and customer relationships for the UJAS portfolio.',
  },
];

interface OfficialCertificateDoc {
  id: string;
  badge: string;
  title: string;
  authority: string;
  referenceCode: string;
  validity: string;
  pdfUrl: string;
  highlights: string[];
}

const OFFICIAL_CERTIFICATES: OfficialCertificateDoc[] = [
  {
    id: 'iso-22000-2018',
    badge: 'ISO 22000 : 2018',
    title: 'Food Safety Management System',
    authority: 'Universal Certification Services Pvt. Ltd.',
    referenceCode: 'Certificate No: UCS-082026-FS-134',
    validity: 'Valid: 25/08/2026 to 24/08/2029',
    pdfUrl: '/certificates/iso-22000-2018.pdf',
    highlights: [
      'Issued to ARAXXA FOODS PRIVATE LIMITED (Bavla, Ahmedabad, Gujarat)',
      'Certified Food Safety Management System (FSMS) across wheat flour processing',
      'Standard: ISO 22000:2018 · Accredited Compliance',
    ],
  },
  {
    id: 'fssai-form-c',
    badge: 'FSSAI STATE LICENSE',
    title: 'FSSAI Form C Food Safety License',
    authority: 'Government of Gujarat · Food & Drugs Control Administration',
    referenceCode: 'License No: 10716001000108',
    validity: 'Valid Upto: 31-08-2030 · Capacity: 100 MT/Day',
    pdfUrl: '/certificates/fssai-license-2030.pdf',
    highlights: [
      'Food Safety and Standards Authority of India — Form C State License',
      'Licensed Facility: ARAXXA FOODS PRIVATE LIMITED, Bavla, Ahmedabad',
      'Approved Manufacturing Capacity: 100 MT/Day',
    ],
  },
  {
    id: 'iso-9001-2015',
    badge: 'ISO 9001 : 2015',
    title: 'Quality Management System',
    authority: 'Robust Certifications Pvt. Ltd.',
    referenceCode: 'Certificate No: 707752/2026/R',
    validity: 'Valid: 22/08/2026 to 21/08/2029',
    pdfUrl: '/certificates/iso-9001-2015.pdf',
    highlights: [
      'Issued to ARAXXA FOODS PRIVATE LIMITED (Bavla, Ahmedabad, Gujarat)',
      'Certified Quality Management System (QMS) for consistent milling quality',
      'Standard: ISO 9001:2015 · Three-Year Certification Cycle',
    ],
  },
];

const MILESTONE_ITEMS = [
  {
    num: '01',
    tag: '2016',
    icon: Wheat,
    title: 'Foundation of Araxxa Foods',
    detail:
      'Established in Bavla, Ahmedabad, Gujarat with a clear mission to supply consistent, superior-grade wheat derivatives.',
  },
  {
    num: '02',
    tag: 'BRAND UJAS',
    icon: Award,
    title: 'UJAS "Premium Quality" Portfolio',
    detail:
      'Launched consumer and bulk essentials including Chakki Fresh Atta, Gold Maida, and UJAS Sooji.',
  },
  {
    num: '03',
    tag: 'BAVLA, AHMEDABAD, GUJARAT',
    icon: Factory,
    title: 'Dedicated Manufacturing',
    detail:
      'Expansive facility housing modern equipment, raw and finished-goods warehouses, in-house quality assurance lab, and open land for expansion.',
  },
  {
    num: '04',
    tag: 'GROWING REACH',
    icon: Truck,
    title: 'Retail & Wholeseller',
    detail:
      'Serving bulk buyers, industrial food manufacturers, distributors, and retail households with in-house transportation.',
  },
];

const INFRA_CARD_IMAGES: Record<string, { src: string; pos: string }> = {
  equipment: { src: infraEquipmentHd, pos: 'object-center' },
  warehouse: { src: infraWarehouseHd, pos: 'object-center' },
  lab: { src: infraLabQcHd, pos: 'object-center' },
  'lab-qc': { src: infraLabQcHd, pos: 'object-center' },
  transport: { src: infraTransportHd, pos: 'object-center' },
};

export const AboutPageView: React.FC = () => {
  useSiteData();
  const [selectedCert, setSelectedCert] = useState<OfficialCertificateDoc | null>(null);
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

        <div className="relative z-10 w-[90%] mx-auto">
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
        <div className="w-[90%] mx-auto">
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
                  Rooted in Quality Since <span className="italic text-[#8B1E2D]">2016</span>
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
          LEADERSHIP & TEAM SECTION (Positioned Above Milestones of Trust)
      ===================================================================== */}
      <section
        id="leadership-team"
        aria-labelledby="leadership-team-heading"
        className="relative bg-gradient-to-b from-[#FAF3E4] via-[#F6ECDA] to-[#FAF3E4] py-14 sm:py-20 overflow-hidden border-y border-[#C9A24B]/30"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[540px] h-[260px] rounded-full bg-[#C9A24B]/12 blur-3xl"
        />

        <div className="relative z-10 w-[90%] mx-auto">
          <ScrollReveal direction="up">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.26em] text-[#8B1E2D]">
                The People Behind UJAS
              </p>
              <h2
                id="leadership-team-heading"
                className="mt-2 font-serif-royal text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4A0E1A]"
              >
                Our Leadership Team
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#3A1A12]/78">
                Dedicated leaders committed to pure grain quality, operational precision, and lasting partnerships.
              </p>
              <WheatDivider className="mt-4" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {LEADERSHIP_TEAM.map((member, idx) => (
              <ScrollReveal key={member.name} direction="up" delay={idx * 0.08}>
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative h-full flex flex-col items-center text-center rounded-3xl bg-[#FFFDF8] border border-[#C9A24B]/40 shadow-[0_16px_38px_-22px_rgba(46,7,16,0.28)] overflow-hidden hover:border-[#8B1E2D]/50 hover:shadow-[0_24px_50px_-20px_rgba(74,14,26,0.34)] transition-all"
                >
                  {/* Royal Maroon Executive Header Band */}
                  <div
                    aria-hidden="true"
                    className="w-full h-24 bg-gradient-to-br from-[#5B0F1E] via-[#4A0E1A] to-[#2C060E] relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(235,203,139,0.22),transparent_60%)]" />
                    <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#EBCB8B] to-transparent opacity-80" />
                  </div>

                  {/* Compact Uniform Portrait Frame Overlapping Header Band */}
                  <div className="-mt-16 relative z-10 w-32 h-40 sm:w-36 sm:h-44 rounded-2xl bg-white p-1 border-2 border-[#D9B26A]/85 shadow-[0_14px_30px_-10px_rgba(46,7,16,0.42)] overflow-hidden transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      className="w-full h-full object-cover object-top rounded-xl transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  </div>

                  {/* Member Details */}
                  <div className="flex-1 px-5 pt-4 pb-6 flex flex-col items-center">
                    <span className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#9E6B1E]">
                      {member.badge}
                    </span>
                    <h3 className="mt-1.5 font-serif-royal text-lg sm:text-[1.28rem] font-semibold text-[#4A0E1A] leading-snug">
                      {member.name}
                    </h3>
                    <span className="mt-2 inline-flex items-center rounded-full bg-gradient-to-r from-[#4A0E1A] to-[#6E1728] text-[#F5DEB0] px-3.5 py-1 text-[10.5px] font-semibold tracking-wider uppercase shadow-sm">
                      {member.role}
                    </span>
                    <div
                      aria-hidden="true"
                      className="my-3 h-px w-12 bg-gradient-to-r from-transparent via-[#C9A24B]/70 to-transparent"
                    />
                    <p className="text-xs sm:text-[12.5px] text-[#3A1A12]/75 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </motion.article>
              </ScrollReveal>
            ))}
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

        <div className="relative z-10 w-[90%] mx-auto">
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
          4. THE UJAS QUALITY PROMISE
      ===================================================================== */}
      <QualityPromiseSection />

      {/* =====================================================================
          5. INFRASTRUCTURE & FACILITY (4 CORE CARDS ONLY)
      ===================================================================== */}
      <section className="bg-parchment py-14 sm:py-18 overflow-hidden border-t border-[#C9A24B]/30">
        <div className="w-[90%] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <ScrollReveal direction="up">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8B1E2D]">
                MANUFACTURING &amp; LOGISTICS
              </p>
              <h2 className="font-serif-royal font-semibold text-3xl sm:text-4xl lg:text-5xl text-[#4A0E1A] mt-2">
                Our Infrastructure
              </h2>
              <WheatDivider className="mt-4" />
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INFRASTRUCTURE_TILES.map((tile, idx) => {
              const media = INFRA_CARD_IMAGES[tile.id] ?? { src: heroBgScene, pos: tile.cropClass };
              return (
                <ScrollReveal key={tile.id} direction="flip3d" delay={idx * 0.08}>
                  <TiltCard className="h-full">
                    <div className="group h-full rounded-2xl overflow-hidden border border-[#C9A24B]/65 bg-[#FFFDF8] shadow-[0_16px_34px_-16px_rgba(46,7,16,0.28)] flex flex-col">
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={media.src}
                          alt={tile.title}
                          className={`w-full h-full object-cover ${media.pos} transition-transform duration-700 group-hover:scale-110`}
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#2E0710]/65 via-transparent to-transparent"
                        />
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-serif-royal text-2xl font-semibold text-[#4A0E1A]">
                            {tile.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#3A1A12]/80">
                            {tile.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. CERTIFICATIONS & RECOGNITION (3 OFFICIAL PDF PREVIEWS)
      ===================================================================== */}
      <section className="relative bg-royal-maroon text-[#FBF5E8] py-16 sm:py-22 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[540px] h-[260px] rounded-full bg-[#EBCB8B]/10 blur-3xl"
        />

        <div className="relative z-10 w-[90%] mx-auto">
          {/* Simple, Elegant, Centered Header (No Header Image) */}
          <ScrollReveal direction="up">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#EBCB8B]">
                QUALITY CREDENTIALS &amp; STANDARDS
              </p>
              <h2 className="font-serif-royal font-semibold text-3xl sm:text-4xl lg:text-5xl text-[#F7E3B5] mt-2">
                Certificates &amp; Recognition
              </h2>
              <WheatDivider className="mt-4" />
              <p className="mt-4 text-sm sm:text-base text-[#F7EDD9]/85 leading-relaxed">
                Araxxa Foods Private Limited operates under verified statutory food safety licenses
                and internationally accredited ISO management standards. Preview or download any
                certificate below.
              </p>
            </div>
          </ScrollReveal>

          {/* 3 Compact Official PDF Certificate Cards */}
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
            {OFFICIAL_CERTIFICATES.map((cert, idx) => (
              <ScrollReveal key={cert.id} direction="up" delay={idx * 0.08}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="group h-full rounded-2xl overflow-hidden bg-gradient-to-b from-[#3E0914] to-[#2B050D] border border-[#D9B26A]/50 hover:border-[#EBCB8B] shadow-[0_14px_32px_-14px_rgba(0,0,0,0.55)] flex flex-col"
                >
                  {/* Compact Live PDF Preview Thumbnail */}
                  <div
                    onClick={() => setSelectedCert(cert)}
                    className="relative h-44 sm:h-48 w-full bg-[#FFFDF8] overflow-hidden border-b border-[#C9A24B]/35 cursor-pointer"
                  >
                    <iframe
                      src={`${cert.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                      title={`${cert.title} PDF Preview`}
                      className="w-full h-[155%] -top-1 relative pointer-events-none select-none transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#24050B]/70 via-transparent to-[#24050B]/20"
                    />
                    <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-[#24050B]/90 border border-[#EBCB8B]/55 px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-[#EBCB8B] shadow">
                      <FileText className="w-2.5 h-2.5" />
                      {cert.badge}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCert(cert);
                      }}
                      className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#F0D594] to-[#C89C3C] text-[#2E0710] font-semibold text-[11px] px-3 py-1 shadow-md group-hover:scale-105 transition-transform cursor-pointer"
                    >
                      <span>View PDF</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Compact Certificate Metadata */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-[#EBCB8B] shrink-0 mt-0.5" />
                        <h3 className="font-serif-royal text-lg font-semibold text-[#F6DF9F] leading-snug">
                          {cert.title}
                        </h3>
                      </div>
                      <p className="mt-1 text-[11px] text-[#F7EDD9]/75 line-clamp-1">
                        {cert.authority}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-[#C9A24B]/20 space-y-1.5">
                      <div className="text-[11px] font-semibold text-[#EBCB8B] truncate">
                        {cert.referenceCode}
                      </div>
                      <div className="text-[10.5px] text-[#F7EDD9]/65 truncate">{cert.validity}</div>
                      <div className="pt-1 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          className="text-[11px] font-semibold text-[#F5DEB0] hover:text-white underline underline-offset-4 cursor-pointer"
                        >
                          Inspect
                        </button>
                        <a
                          href={cert.pdfUrl}
                          target="_blank"
                          rel="noreferrer"
                          download
                          className="inline-flex items-center gap-1 rounded-full border border-[#EBCB8B]/40 px-2.5 py-1 text-[10.5px] font-semibold text-[#EBCB8B] hover:bg-[#EBCB8B] hover:text-[#2E0710] transition-colors"
                        >
                          <Download className="w-3 h-3" />
                          <span>PDF</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Certificate PDF Lightbox Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-[95] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92vh] rounded-3xl bg-[#FFFDF8] border border-[#C9A24B] p-5 sm:p-7 text-[#3A1A12] shadow-2xl flex flex-col gap-4 overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Close certificate preview"
              className="absolute top-4 right-4 p-2 rounded-full border border-[#8B1E2D]/30 text-[#4A0E1A] hover:bg-[#F7EDD9] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="pr-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8B1E2D]">
                {selectedCert.badge}
              </p>
              <h3 className="font-serif-royal text-2xl sm:text-3xl font-semibold text-[#4A0E1A]">
                {selectedCert.title}
              </h3>
              <p className="text-xs font-medium text-[#6B4A35]">
                {selectedCert.authority} · {selectedCert.referenceCode}
              </p>
            </div>

            <div className="flex-1 min-h-[360px] sm:min-h-[460px] rounded-2xl overflow-hidden border border-[#C9A24B]/50 bg-[#F7EFE0]">
              <iframe
                src={selectedCert.pdfUrl}
                title={selectedCert.title}
                className="w-full h-[52vh] sm:h-[58vh]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#C9A24B]/30">
              <div className="space-y-1">
                {selectedCert.highlights.map((line) => (
                  <div key={line} className="flex items-start gap-2 text-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1F4023] shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </div>
                ))}
              </div>
              <a
                href={selectedCert.pdfUrl}
                target="_blank"
                rel="noreferrer"
                download
                className="inline-flex items-center gap-2 rounded-full bg-[#4A0E1A] text-[#FBF5E8] hover:bg-[#6A1626] font-semibold text-xs px-5 py-2.5 shadow-md transition-colors"
              >
                <Download className="w-4 h-4 text-[#EBCB8B]" />
                <span>Download Official PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <DynamicCmsBlocks pageSlug="about" />
    </div>
  );
};

