import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  ChevronRight,
  FileText,
  Handshake,
  MapPin,
  MessagesSquare,
  Search,
  Send,
  Users,
} from 'lucide-react';
import careerHeroHqImg from '../assets/images/career-hero-hq.jpg';
import heroWheatLeftImg from '../assets/images/hero-wheat-left.png';
import { HIRING_STEPS } from '../data/siteData';
import { useSiteData } from '../context/SiteDataContext';
import { FloatingDustCanvas, WheatDivider } from './Ornaments';
import { TiltCard } from './ProductVisual';
import { ScrollReveal } from './ScrollMotion';

const STEP_ICONS: Record<string, React.FC<{ className?: string; strokeWidth?: number }>> = {
  '1': MessagesSquare,
  '2': FileText,
  '3': Users,
  '4': Handshake,
};

/** Subtle corporate silhouettes + rising golden growth arrow along the bottom-right career wave. */
const CareerGrowthBackdropSvg: React.FC = () => (
  <svg
    viewBox="0 0 380 120"
    fill="none"
    aria-hidden="true"
    className="pointer-events-none hidden md:block absolute right-0 bottom-6 w-72 lg:w-[360px] h-auto opacity-30 select-none"
  >
    <defs>
      <linearGradient id="growthArrowGold" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stopColor="#D6B174" stopOpacity="0.15" />
        <stop offset="65%" stopColor="#D6A044" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#F5DC9B" stopOpacity="0.95" />
      </linearGradient>
    </defs>
    {/* Subtle ascending career silhouettes */}
    {[44, 78, 114, 152, 194, 238, 282].map((x, idx) => {
      const h = 34 + idx * 4.5;
      const yBase = 104;
      return (
        <g key={x} fill="#9D7D50" opacity={0.28 + idx * 0.08}>
          <circle cx={x} cy={yBase - h} r="4.5" />
          <path d={`M${x - 7} ${yBase} L${x - 5} ${yBase - h + 7} Q${x} ${yBase - h + 5} ${x + 5} ${yBase - h + 7} L${x + 7} ${yBase} Z`} />
        </g>
      );
    })}
    {/* Ascending golden arrow */}
    <path
      d="M24 106 C135 92 238 68 346 18"
      stroke="url(#growthArrowGold)"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path d="M332 14 L352 15 L344 33" fill="none" stroke="url(#growthArrowGold)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CareerPageView: React.FC<{
  onOpenGeneralApplication: () => void;
}> = ({ onOpenGeneralApplication }) => {
  const { jobs: JOBS } = useSiteData();
  const [search, setSearch] = useState('');
  const heroRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const filteredJobs = JOBS.filter(
    (j) =>
      j.title.toLowerCase().includes(search.trim().toLowerCase()) ||
      j.department.toLowerCase().includes(search.trim().toLowerCase()) ||
      j.location.toLowerCase().includes(search.trim().toLowerCase())
  );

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
          1. CORPORATE EXECUTIVE HQ HERO BANNER (SAME HEIGHT AS ABOUT US)
      ==================================================================== */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setPointer({ x: 0, y: 0 })}
        className="relative bg-[#260409] pt-14 pb-24 sm:pt-16 sm:pb-28 lg:pb-32 flex items-center overflow-hidden"
      >
        {/* 4K Corporate Workspace fitted completely on right without crop */}
        <motion.div
          style={{ y: bgParallaxY }}
          className="pointer-events-none absolute right-0 inset-y-0 w-full md:w-[60%] lg:w-[55%] will-change-transform opacity-60 sm:opacity-80 md:opacity-100"
        >
          <img
            src={careerHeroHqImg}
            alt="UJAS branded mug beside an open laptop displaying Join Our Team on a warm oak desk"
            className="w-full h-full object-contain object-right hero-bg-breathe"
            style={{
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.82) 20%, black 42%, black 96%, rgba(0,0,0,0.88) 100%)',
              maskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.82) 20%, black 42%, black 96%, rgba(0,0,0,0.88) 100%)',
            }}
          />
        </motion.div>

        {/* Smooth royal maroon gradient sweep from left + subtle golden curve seam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(104deg, #240409 0%, #3E0812 30%, rgba(74, 11, 21, 0.90) 44%, rgba(92, 16, 28, 0.40) 58%, rgba(45, 7, 13, 0.08) 78%, rgba(28, 4, 8, 0.04) 100%)',
          }}
        />
        <svg
          viewBox="0 0 1200 420"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-0 w-full h-full"
        >
          <path
            d="M660 -10 C570 120 600 280 730 430"
            stroke="#F3D286"
            strokeOpacity="0.65"
            strokeWidth="2.4"
            fill="none"
          />
        </svg>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1F0308]/50 via-transparent to-[#2D070F]/45"
        />

        {/* Animated right horizon sunset flare */}
        <div
          aria-hidden="true"
          className="pointer-events-none hero-sun-corona absolute top-0 right-12 w-72 h-72 sm:w-96 sm:h-96 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,229,156,0.40) 0%, rgba(226,168,68,0.16) 45%, transparent 72%)',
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
              <span className="text-[#F8E7C0] font-medium">Career</span>
            </nav>

            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.32em] uppercase text-[#E6BC6E]">
              JOB SEEKERS
            </p>

            <h1 className="mt-2 font-serif-royal text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-tight leading-[1.06] text-[#FBF4E5] drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
              Get Your{' '}
              <span className="italic font-normal text-gold-gradient">Dream Job</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base lg:text-[17px] text-[#F4E6CE]/90 font-normal tracking-wide max-w-lg drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
              Build a rewarding career with ARAXXA FOODS PVT. LTD. and our growing UJAS wheat
              essentials brand.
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
            <linearGradient id="carHeroMaroonWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#5C0E1B" />
              <stop offset="50%" stopColor="#7E1628" />
              <stop offset="100%" stopColor="#4A0A14" />
            </linearGradient>
            <linearGradient id="carHeroGoldWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F5DC9B" />
              <stop offset="50%" stopColor="#C99238" />
              <stop offset="100%" stopColor="#F3D68D" />
            </linearGradient>
          </defs>
          <path
            d="M0 16C250 42 540 104 880 78C1150 56 1320 82 1440 52V130H0V16Z"
            fill="url(#carHeroMaroonWave)"
          />
          <path
            d="M0 24C270 50 560 110 890 84C1160 64 1325 90 1440 62V130H0V24Z"
            fill="url(#carHeroGoldWave)"
            opacity="0.95"
          />
          <path
            d="M0 32C280 58 570 116 895 92C1165 72 1330 98 1440 72V130H0V32Z"
            fill="#FBF5E8"
          />
        </svg>
      </section>

      {/* ====================================================================
          2. FEATURED OPENINGS + GENERAL APPLICATION CALLOUT + 4-STEP JOURNEY
      ==================================================================== */}
      <section className="relative pt-10 pb-24 sm:pt-14 sm:pb-28 bg-gradient-to-b from-[#FBF5E8] via-[#FAF0DC] to-[#F3E1BF] overflow-hidden">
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

        {/* Ambient golden wheat ears along upper-left & mid-right & lower-left edges */}
        <img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none hero-wheat-sway hidden md:block absolute -left-14 top-10 w-44 opacity-80 select-none"
        />
        <img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -right-14 top-48 w-44 opacity-25 -scale-x-100 select-none"
        />
        <img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none hero-wheat-sway hidden lg:block absolute -left-10 -bottom-6 w-40 opacity-85 select-none"
        />
        <img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -right-12 -bottom-6 w-44 opacity-85 -scale-x-100 select-none"
        />

        {/* Lower-right career ascent silhouettes & arrow */}
        <CareerGrowthBackdropSvg />

        <div className="relative z-10 w-[90%] mx-auto">
          {/* Header Row: Centered CURRENT VACANCIES / Featured Openings + Right Search Pill */}
          <div className="relative mb-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="hidden md:block md:w-64" aria-hidden="true" />

              <ScrollReveal direction="up" className="text-center flex-1">
                <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8B1E2D]">
                  <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C9A24B]" />
                  <span>CURRENT VACANCIES</span>
                  <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C9A24B]" />
                </div>
                <h2 className="mt-1.5 font-serif-royal font-semibold text-3xl sm:text-4xl lg:text-[2.6rem] text-[#4A0E1A]">
                  Featured Openings
                </h2>
              </ScrollReveal>

              <div className="md:w-64 flex justify-center md:justify-end">
                <label className="relative w-full sm:w-64">
                  <span className="sr-only">Search vacancies</span>
                  <Search className="w-4 h-4 text-[#8B1E2D]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search vacancies..."
                    className="w-full rounded-full bg-white/90 border border-[#DEC087]/80 pl-10 pr-4 py-2 text-xs sm:text-sm text-[#3A1A12] placeholder-[#6B4A3C]/55 shadow-[0_6px_18px_rgba(74,14,26,0.06)] focus:outline-none focus:border-[#9E2133] focus:ring-2 focus:ring-[#DFB565]/40 transition-all"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Vacancy Cards Stack */}
          <div className="space-y-5">
            {filteredJobs.length === 0 ? (
              <div className="rounded-2xl bg-white/75 border border-[#DEC087]/80 p-8 text-center text-sm text-[#3A1A12]/80 shadow-md">
                No matching openings for &ldquo;{search}&rdquo;. Share your profile with our HR team
                below.
              </div>
            ) : (
              filteredJobs.map((job, idx) => (
                <ScrollReveal key={job.slug} direction="up" delay={0.05 * idx}>
                  <TiltCard>
                    <article className="group rounded-2xl bg-gradient-to-b from-[#FFFDF7] via-[#FDF3DE] to-[#F7E5C4] border border-[#E0C289]/85 p-5 sm:p-7 shadow-[0_18px_40px_-14px_rgba(74,14,26,0.14),0_6px_16px_-6px_rgba(201,162,75,0.22)] hover:border-[#C9963A] hover:shadow-[0_24px_50px_-12px_rgba(74,14,26,0.22)] transition-all duration-400 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-6">
                      {/* Left Circular Royal Maroon & Gold Badge + Job Details */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 flex-1">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#5B0F1D] to-[#2B040A] border-2 border-[#DFB262] ring-4 ring-[#F6E2B3]/70 text-[#F7DDA4] shadow-[0_10px_22px_-6px_rgba(74,14,26,0.38)] flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:scale-105">
                          <BarChart3 className="w-7 h-7" strokeWidth={1.9} />
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <span className="inline-flex items-center rounded-full bg-[#761527] text-[#F8E7C0] px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] shadow-sm">
                              {job.department}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#F6E4C0] border border-[#DEC087] text-[#6A1826] px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em]">
                              <MapPin className="w-3 h-3 text-[#9E2133]" />
                              {job.location}
                            </span>
                          </div>
                          <h3 className="font-serif-royal text-2xl sm:text-[1.75rem] font-semibold text-[#4A0E1A] mt-1 leading-snug">
                            {job.title}: {job.type}
                          </h3>
                          <p className="mt-1.5 text-xs sm:text-sm text-[#3A1A12]/84 max-w-2xl leading-relaxed">
                            {job.overview}
                          </p>
                        </div>
                      </div>

                      {/* Right Gold Pill CTA */}
                      <a
                        href={`#/career/${job.slug}`}
                        className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#2E0710] whitespace-nowrap shrink-0 shadow-[0_8px_18px_-6px_rgba(201,162,75,0.45)] transition-transform duration-300 group-hover:translate-x-0.5"
                      >
                        <span>VIEW</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </article>
                  </TiltCard>
                </ScrollReveal>
              ))
            )}
          </div>

          {/* Horizontal Maroon "Suitable For Your Organization" Ribbon Bar */}
          <ScrollReveal direction="scale" className="mt-8 sm:mt-10">
            <div className="relative rounded-2xl bg-gradient-to-r from-[#480914] via-[#661121] to-[#3B0710] text-[#FBF5E8] px-6 sm:px-8 py-5 sm:py-6 border border-[#DFB262]/65 shadow-[0_20px_42px_-14px_rgba(74,14,26,0.4)] overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/25"
              />
              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-5">
                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 text-center sm:text-left">
                  <div className="w-12 h-12 rounded-full bg-[#2E0710]/75 border border-[#DFB262]/75 text-[#F4D186] flex items-center justify-center shrink-0 shadow-[0_0_16px_rgba(223,178,98,0.22)]">
                    <Briefcase className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <span className="hidden sm:block w-px h-10 bg-[#DFB262]/35" aria-hidden="true" />
                  <p className="text-xs sm:text-sm text-[#F7EAD1]/92 max-w-xl leading-relaxed">
                    Not able to find the suitable job for you. Contact our HR Executive or click on
                    below link to share your inquiry.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onOpenGeneralApplication}
                  className="btn-gold inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#2E0710] whitespace-nowrap shrink-0 shadow-[0_8px_20px_rgba(235,203,139,0.35)]"
                >
                  <Send className="w-3.5 h-3.5 shrink-0" />
                  <span>I FEEL MYSELF SUITABLE FOR YOUR ORGANIZATION!</span>
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* 4-Step Hiring Journey Section */}
          <div className="mt-16 sm:mt-20">
            <ScrollReveal direction="up" className="text-center max-w-2xl mx-auto">
              <WheatDivider className="mb-3" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8B1E2D]">
                SIMPLE HIRING JOURNEY
              </p>
              <h2 className="font-serif-royal font-semibold text-3xl sm:text-4xl lg:text-[2.6rem] text-[#4A0E1A] mt-1.5">
                We&apos;ll Be There Every Step of the Way
              </h2>
              <WheatDivider className="mt-4" />
            </ScrollReveal>

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 items-stretch">
              {HIRING_STEPS.map((s, idx) => {
                const StepIcon = STEP_ICONS[s.step] ?? Briefcase;
                return (
                  <ScrollReveal
                    key={s.step}
                    direction="flip3d"
                    delay={0.07 * idx}
                    className="relative h-full pt-4"
                  >
                    <TiltCard className="h-full">
                      <article className="group relative h-full rounded-2xl bg-gradient-to-b from-[#FFFDF7] via-[#FDF3DE] to-[#F7E5C4] border border-[#E0C289]/85 px-6 pt-11 pb-7 text-center shadow-[0_18px_40px_-14px_rgba(74,14,26,0.14),0_6px_16px_-6px_rgba(201,162,75,0.22)] hover:border-[#C9963A] hover:shadow-[0_24px_48px_-12px_rgba(74,14,26,0.22)] transition-all duration-400">
                        {/* Floating Circular Maroon & Gold Step Number Badge on Top Edge */}
                        <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-br from-[#6D1322] to-[#3A0710] border-2 border-[#DFB262] text-[#F7DDA4] font-serif-royal text-xl font-bold flex items-center justify-center shadow-[0_8px_18px_rgba(74,14,26,0.3)] tabular-nums">
                          {s.step}
                        </div>

                        {/* Step Icon */}
                        <div className="w-14 h-14 mx-auto rounded-2xl bg-[#6B1426]/8 border border-[#DFB262]/45 text-[#6B1426] flex items-center justify-center mb-4 transition-transform duration-400 group-hover:scale-110">
                          <StepIcon className="w-7 h-7" strokeWidth={1.8} />
                        </div>

                        <h3 className="font-serif-royal text-2xl font-semibold text-[#4A0E1A]">
                          {s.title}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm text-[#3A1A12]/82 leading-relaxed">
                          {s.description}
                        </p>
                      </article>
                    </TiltCard>

                    {/* Golden Arrow Connector between Cards on Desktop */}
                    {idx < HIRING_STEPS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="hidden lg:flex items-center justify-center absolute -right-5 top-[56%] -translate-y-1/2 w-7 h-7 rounded-full bg-gradient-to-br from-[#F7DDA4] to-[#C99238] border border-[#FFF4D2] text-[#3A0710] shadow-md z-20"
                      >
                        <ChevronRight className="w-4 h-4" strokeWidth={2.4} />
                      </div>
                    )}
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

