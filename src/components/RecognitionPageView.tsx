import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { Award, ShieldCheck, Upload, X, ZoomIn } from 'lucide-react';
import recognitionHeroTrophyImg from '../assets/images/recognition-hero-trophy.jpg';
import heroWheatLeftImg from '../assets/images/hero-wheat-left.png';
import {
  ABOUT_PARAGRAPHS,
  CERTIFICATES,
  SITE_CONFIG,
  type CertificateItem,
} from '../data/siteData';
import { FloatingDustCanvas, UjasLogo } from './Ornaments';
import { TiltCard } from './ProductVisual';
import { ScrollReveal } from './ScrollMotion';

/** Crisp State Emblem of India silhouette SVG for MCA & Factory License cards. */
const StateEmblemSvg: React.FC = () => (
  <svg viewBox="0 0 64 88" fill="none" aria-hidden="true" className="w-11 h-auto shrink-0 drop-shadow-sm">
    <defs>
      <linearGradient id="emblemInk" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#6E655E" />
        <stop offset="55%" stopColor="#433C37" />
        <stop offset="100%" stopColor="#26211E" />
      </linearGradient>
    </defs>
    {/* Lion capital silhouette */}
    <path
      d="M23 16C23 11 27 7 32 7C37 7 41 11 41 16C43 17 45 20 45 24C45 28 43 31 41 33L42 44H22L23 33C21 31 19 28 19 24C19 20 21 17 23 16Z"
      fill="url(#emblemInk)"
    />
    {/* Central crown tuft & face contours */}
    <path d="M28 12C30 9 34 9 36 12C36 15 34 17 32 17C30 17 28 15 28 12Z" fill="#8C8278" opacity="0.55" />
    <path d="M27 21H37M25 27H39M26 33H38" stroke="#E5DDD2" strokeWidth="1" opacity="0.45" />
    {/* Abacus platform with Chakra */}
    <rect x="15" y="45" width="34" height="11" rx="2" fill="url(#emblemInk)" />
    <circle cx="32" cy="50.5" r="4" stroke="#F7F1E5" strokeWidth="1.2" />
    <circle cx="32" cy="50.5" r="1.2" fill="#F7F1E5" />
    <circle cx="20" cy="50.5" r="1.6" fill="#B9B0A6" />
    <circle cx="44" cy="50.5" r="1.6" fill="#B9B0A6" />
    {/* Bell-shaped lotus pedestal */}
    <path
      d="M17 57H47L43 66H21L17 57Z"
      fill="url(#emblemInk)"
      opacity="0.92"
    />
    <path d="M22 57V66M27 57V66M32 57V66M37 57V66M42 57V66" stroke="#EFE8DA" strokeWidth="0.8" opacity="0.45" />
    {/* Devanagari-style base caption accent */}
    <rect x="14" y="72" width="36" height="2" rx="1" fill="#5A524B" opacity="0.7" />
    <rect x="19" y="77" width="26" height="1.5" rx="0.75" fill="#5A524B" opacity="0.5" />
  </svg>
);

/** Crisp corporate blue GST wordmark + circular globe-swoosh badge. */
const GstEmblemSvg: React.FC = () => (
  <svg viewBox="0 0 88 58" fill="none" aria-hidden="true" className="w-12 h-auto shrink-0">
    <defs>
      <linearGradient id="gstBlue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#2A6BB0" />
        <stop offset="100%" stopColor="#133F75" />
      </linearGradient>
      <linearGradient id="gstArcGold" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#3588C8" />
        <stop offset="65%" stopColor="#D7A74C" />
        <stop offset="100%" stopColor="#2664A3" />
      </linearGradient>
    </defs>
    {/* Elliptical corporate swoosh rings */}
    <ellipse cx="44" cy="29" rx="38" ry="18" transform="rotate(-14 44 29)" stroke="url(#gstArcGold)" strokeWidth="2.1" opacity="0.72" />
    <path d="M12 36C24 46 58 49 78 31" stroke="#225E9E" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
    <text
      x="44"
      y="37"
      textAnchor="middle"
      fill="url(#gstBlue)"
      fontSize="26"
      fontWeight="800"
      fontStyle="italic"
      letterSpacing="-0.8"
      fontFamily="Georgia, serif"
    >
      GST
    </text>
  </svg>
);

/** 3D Golden Verified Seal Medal with checkmark for the Quality Management card. */
const QualityGoldSealSvg: React.FC = () => (
  <svg viewBox="0 0 68 84" fill="none" aria-hidden="true" className="w-12 h-auto shrink-0 drop-shadow-[0_6px_12px_rgba(148,96,20,0.28)]">
    <defs>
      <linearGradient id="sealGoldOuter" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FBE5A4" />
        <stop offset="50%" stopColor="#D8A03F" />
        <stop offset="100%" stopColor="#9A6417" />
      </linearGradient>
      <linearGradient id="sealGoldInner" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFF2C6" />
        <stop offset="100%" stopColor="#DFAB4B" />
      </linearGradient>
    </defs>
    {/* Hanging notched ribbons */}
    <path d="M22 44L17 77L26 70L32 78L33 48Z" fill="#C78A2D" />
    <path d="M46 44L51 77L42 70L36 78L35 48Z" fill="#A96E1B" />
    {/* Scalloped starburst edge */}
    <circle cx="34" cy="30" r="24" fill="url(#sealGoldOuter)" />
    <circle cx="34" cy="30" r="20.5" stroke="#FFF4D2" strokeWidth="1.2" strokeDasharray="3 2.5" />
    <circle cx="34" cy="30" r="17.5" fill="url(#sealGoldInner)" />
    {/* Bold crisp checkmark */}
    <path
      d="M25.5 30.5L31.2 36L43.5 23.5"
      stroke="#74460B"
      strokeWidth="3.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Large gleaming 3D Gold Star Award Rosette overlapping the curved maroon banner ribbon. */
const HeroAwardRosetteSvg: React.FC = () => (
  <svg
    viewBox="0 0 110 140"
    fill="none"
    aria-hidden="true"
    className="w-20 sm:w-24 h-auto drop-shadow-[0_12px_24px_rgba(46,7,16,0.42)]"
  >
    <defs>
      <linearGradient id="rosetteGoldRim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF1C2" />
        <stop offset="45%" stopColor="#DDA847" />
        <stop offset="100%" stopColor="#9E681A" />
      </linearGradient>
      <radialGradient id="rosetteFace" cx="42%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#FFF4CF" />
        <stop offset="55%" stopColor="#DFAB49" />
        <stop offset="100%" stopColor="#A66E1E" />
      </radialGradient>
      <linearGradient id="starRedCore" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9E2133" />
        <stop offset="100%" stopColor="#4A0A15" />
      </linearGradient>
    </defs>

    {/* Twin draped notched award ribbons */}
    <path d="M36 74L22 132L39 119L49 134L54 80Z" fill="#C99234" />
    <path d="M74 74L88 132L71 119L61 134L56 80Z" fill="#AE7622" />
    <path d="M39 77L28 124L39 116L46 126L50 82Z" fill="#F2CD7E" opacity="0.45" />

    {/* Outer fluted medal body */}
    <circle cx="55" cy="48" r="39" fill="url(#rosetteGoldRim)" />
    <circle cx="55" cy="48" r="34" stroke="#FFF3CC" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.85" />
    <circle cx="55" cy="48" r="30" fill="url(#rosetteFace)" stroke="#7F5111" strokeWidth="1.2" />

    {/* Deep crimson centerpiece medallion */}
    <circle cx="55" cy="48" r="22" fill="url(#starRedCore)" stroke="#F6DC9D" strokeWidth="1.6" />

    {/* Sculpted 5-point gold star */}
    <path
      d="M55 30L60.1 40.5L71.7 42.1L63.3 50.2L65.3 61.7L55 56.2L44.7 61.7L46.7 50.2L38.3 42.1L49.9 40.5L55 30Z"
      fill="url(#rosetteGoldRim)"
      stroke="#FFF6D8"
      strokeWidth="0.9"
    />
  </svg>
);

const renderCertificateEmblem = (id: string) => {
  switch (id) {
    case 'gst':
      return <GstEmblemSvg />;
    case 'quality-cert':
      return <QualityGoldSealSvg />;
    default:
      return <StateEmblemSvg />;
  }
};

export const RecognitionPageView: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroBgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  useEffect(() => {
    if (!selectedCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCert]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  return (
    <div className="relative overflow-x-clip bg-parchment">
      {/* ====================================================================
          1. LUXURY AWARDS HERO BANNER
      ==================================================================== */}
      <section
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setPointer({ x: 0, y: 0 })}
        className="relative bg-[#270409] pt-14 pb-24 sm:pt-16 sm:pb-28 lg:pb-32 flex items-center overflow-hidden"
      >
        {/* 4K Golden Trophy & Certificate of Excellence framed completely without crop */}
        <motion.div
          style={{ y: heroBgParallaxY }}
          className="pointer-events-none absolute right-0 inset-y-0 w-full md:w-[60%] lg:w-[55%] will-change-transform opacity-60 sm:opacity-80 md:opacity-100"
        >
          <img
            src={recognitionHeroTrophyImg}
            alt="Golden award trophy with laurel leaves beside a framed Certificate of Excellence in a wheat field"
            className="w-full h-full object-contain object-right hero-bg-breathe"
            style={{
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.82) 20%, black 42%, black 96%, rgba(0,0,0,0.88) 100%)',
              maskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.82) 20%, black 42%, black 96%, rgba(0,0,0,0.88) 100%)',
            }}
          />
        </motion.div>

        {/* Left-heavy royal maroon gradient sweep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(104deg, #240409 0%, #3E0812 28%, rgba(74, 11, 21, 0.92) 42%, rgba(92, 16, 28, 0.45) 56%, rgba(45, 7, 13, 0.08) 76%, rgba(28, 4, 8, 0.04) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1F0308]/50 via-transparent to-[#2D070F]/45"
        />

        {/* Animated right sunset & golden trophy halo glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none hero-sun-corona absolute top-6 right-16 w-72 h-72 sm:w-96 sm:h-96 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,229,156,0.42) 0%, rgba(226,168,68,0.16) 45%, transparent 72%)',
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
          className="pointer-events-none hero-wheat-sway absolute -left-8 sm:-left-3 -bottom-4 w-32 sm:w-44 lg:w-52 opacity-90 drop-shadow-[0_12px_28px_rgba(0,0,0,0.48)] transition-transform duration-300 ease-out select-none"
        />

        {/* Subtle golden bokeh / wheat chaff floating particles */}
        <FloatingDustCanvas />

        {/* Foreground Hero Copy */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs sm:text-[13px] text-[#E9D1A8]/85">
              <a href="#/home" className="hover:text-[#F6DC9D] transition-colors">
                Home
              </a>
              <span className="text-[#C9A24B]/70">/</span>
              <a href="#/about" className="hover:text-[#F6DC9D] transition-colors">
                About Us
              </a>
              <span className="text-[#C9A24B]/70">/</span>
              <span className="text-[#F8E7C0] font-medium">Recognition &amp; Certifications</span>
            </nav>

            {/* Stacked Editorial Title matching screenshot */}
            <p className="font-serif-royal text-2xl sm:text-3xl font-medium text-[#EBCB8B] tracking-wide leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
              Recognition &amp;
            </p>
            <h1 className="font-serif-royal italic font-semibold text-4xl sm:text-6xl lg:text-[4.25rem] leading-[1.03] text-[#FBF4E5] drop-shadow-[0_6px_22px_rgba(0,0,0,0.48)] mt-0.5">
              Araxxa Foods
            </h1>

            <p className="mt-4 text-sm sm:text-base lg:text-[17px] text-[#F4E6CE]/90 font-normal tracking-wide max-w-md drop-shadow-[0_2px_10px_rgba(0,0,0,0.42)]">
              Known for the high-quality Wheat Products
            </p>

            {/* Tiny centered wheat-ear flourish beneath subtitle */}
            <div className="mt-4 inline-flex items-center gap-2 opacity-90" aria-hidden="true">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#DFB66A]" />
              <svg width="26" height="12" viewBox="0 0 26 12" fill="none">
                <circle cx="13" cy="6" r="2" fill="#EBCB8B" />
                <ellipse cx="7.5" cy="6" rx="2.7" ry="1.3" transform="rotate(-18 7.5 6)" fill="#DFB66A" />
                <ellipse cx="18.5" cy="6" rx="2.7" ry="1.3" transform="rotate(18 18.5 6)" fill="#DFB66A" />
              </svg>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#DFB66A]" />
            </div>
          </motion.div>
        </div>

        {/* Bottom Flowing Burgundy-Silk & Metallic Gold Ribbon Wave Transition */}
        <svg
          viewBox="0 0 1440 130"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-full h-12 sm:h-16 lg:h-20 z-20"
        >
          <defs>
            <linearGradient id="recMaroonWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#651221" />
              <stop offset="45%" stopColor="#891A2E" />
              <stop offset="100%" stopColor="#520D19" />
            </linearGradient>
            <linearGradient id="recGoldWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F5DC9B" />
              <stop offset="50%" stopColor="#C99238" />
              <stop offset="100%" stopColor="#F3D68D" />
            </linearGradient>
          </defs>
          {/* Draped burgundy ribbon swoop on lower-right side */}
          <path
            d="M460 58C680 34 920 96 1180 76C1310 66 1390 48 1440 36V130H460V58Z"
            fill="url(#recMaroonWave)"
          />
          {/* Thin gleaming gold silk edge ribbon */}
          <path
            d="M0 18C260 44 510 104 820 84C1120 64 1300 94 1440 76V130H0V18Z"
            fill="url(#recGoldWave)"
            opacity="0.95"
          />
          {/* Seamless cream parchment base matching body below */}
          <path
            d="M0 28C260 54 510 112 820 93C1120 74 1300 104 1440 86V130H0V28Z"
            fill="#FBF5E8"
          />
        </svg>
      </section>

      {/* ====================================================================
          2. CORPORATE IDENTITY PLAQUE + TWO PROFILE PARAGRAPHS
      ==================================================================== */}
      <section className="relative pt-10 pb-12 sm:pt-14 sm:pb-16 bg-gradient-to-b from-[#FBF5E8] via-[#FAF1DE] to-[#F6E9CE] overflow-hidden">
        {/* Soft flowing parchment silk curve */}
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 w-full h-full opacity-60"
        >
          <path
            d="M0 120C320 40 620 200 980 120C1210 68 1350 96 1440 130V240H0V120Z"
            fill="#F2DFBE"
            opacity="0.5"
          />
        </svg>

        {/* Right subtle wheat ear peek */}
        <img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -right-12 -top-12 w-44 opacity-75 -scale-x-100 rotate-12 select-none"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Royal Maroon Foil Brand Plaque */}
            <ScrollReveal direction="left" className="lg:col-span-5 relative">
              {/* Tuck-behind wheat stalks on bottom-left corner of plaque */}
              <img
                src={heroWheatLeftImg}
                alt=""
                aria-hidden="true"
                className="pointer-events-none hero-wheat-sway absolute -left-9 -bottom-8 w-32 sm:w-36 opacity-95 drop-shadow-[0_10px_18px_rgba(92,58,10,0.35)] z-0 select-none"
              />

              <TiltCard className="relative z-10">
                <div className="relative rounded-2xl bg-gradient-to-br from-[#520D19] via-[#3A0710] to-[#230308] border border-[#E2BA6B]/65 p-7 sm:p-9 text-center overflow-hidden shadow-[0_24px_50px_-14px_rgba(46,7,16,0.48),0_10px_24px_-6px_rgba(201,162,75,0.28)]">
                  {/* Top glare specular gleam */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 left-1/4 w-56 h-32 rounded-full bg-[radial-gradient(ellipse,rgba(255,229,165,0.28),transparent_70%)] blur-md"
                  />

                  <div className="relative z-10 flex flex-col items-center">
                    <UjasLogo size="lg" lightText showAttribution attributionFull />

                    <div className="w-full h-px bg-gradient-to-r from-transparent via-[#DFB565]/60 to-transparent my-6" />

                    <div className="space-y-1.5 text-xs sm:text-[13px] text-[#F7EAD1]/90">
                      <p>
                        Brand founded: <span className="font-semibold text-[#F6DC9D]">{SITE_CONFIG.foundedYear}</span>
                      </p>
                      <p>
                        Incorporated: <span className="font-medium">{SITE_CONFIG.incorporationDate}</span>
                      </p>
                      <p className="font-mono text-[11px] sm:text-xs text-[#F4D99B]/95 tracking-wide pt-0.5">
                        CIN: {SITE_CONFIG.cin}
                      </p>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </ScrollReveal>

            {/* Right Corporate Profile Copy */}
            <ScrollReveal direction="right" className="lg:col-span-7 space-y-5 text-sm sm:text-[15.5px] leading-[1.82] text-[#3A1A12]/90">
              <p>{ABOUT_PARAGRAPHS.p1}</p>
              <p>{ABOUT_PARAGRAPHS.p2}</p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. CURVED RECOGNITION RIBBON BANNER + 4 CERTIFICATE SHOWCASE CARDS
      ==================================================================== */}
      <section className="relative pt-6 pb-20 sm:pt-10 sm:pb-28 bg-gradient-to-b from-[#F6E9CE] via-[#FAF0DC] to-[#F3E1BF] overflow-hidden">
        {/* Flowing silk cream ribbons across lower canvas */}
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-64 sm:h-80 opacity-85"
        >
          <path
            d="M0 110C340 25 650 195 1020 120C1230 78 1360 118 1440 155V320H0V110Z"
            fill="#EBD4AC"
            opacity="0.45"
          />
          <path
            d="M0 220C300 280 620 185 960 245C1190 286 1340 245 1440 212V320H0V220Z"
            fill="#FBF3E4"
            opacity="0.78"
          />
        </svg>

        {/* Decorative wheat stalks along right & bottom-right edge */}
        <img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute -right-10 top-6 w-36 lg:w-44 opacity-85 -scale-x-100 select-none"
        />
        <img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -bottom-6 w-32 sm:w-40 opacity-80 -scale-x-100 -rotate-12 select-none"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Dramatic Curved Maroon Silk Ribbon Banner with overlapping 3D Gold Award Rosette */}
          <ScrollReveal direction="scale" className="relative mb-12 sm:mb-14">
            <div className="relative flex items-center justify-center">
              {/* Left 3D Gold Star Award Rosette */}
              <motion.div
                initial={{ rotate: -8, scale: 0.92 }}
                whileInView={{ rotate: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-20 -mr-7 sm:-mr-9 shrink-0"
              >
                <HeroAwardRosetteSvg />
              </motion.div>

              {/* Sweeping Curved Royal Maroon Ribbon Bar */}
              <div className="relative flex-1 rounded-[40px_14px_40px_14px] sm:rounded-[60px_18px_60px_18px] bg-gradient-to-r from-[#530C19] via-[#761325] to-[#4A0B16] px-8 sm:px-14 py-5 sm:py-6 border-y border-[#E5BF70]/70 shadow-[0_20px_42px_-12px_rgba(74,14,26,0.42),0_4px_12px_rgba(201,162,75,0.22)] overflow-hidden text-center">
                {/* Specular silk ribbon gleam */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/25"
                />
                <h2 className="relative z-10 font-serif-royal italic font-medium text-lg sm:text-2xl lg:text-[1.72rem] text-[#F9E8C3] tracking-[0.015em] drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)] pl-4 sm:pl-6">
                  We are recognized by many Government &amp; Non-Government bodies like..
                </h2>
              </div>
            </div>
          </ScrollReveal>

          {/* Four Interactive Certificate Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
            {CERTIFICATES.map((cert, index) => (
              <ScrollReveal
                key={cert.id}
                direction="flip3d"
                delay={0.07 + index * 0.09}
                className="h-full"
              >
                <TiltCard className="h-full">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="group relative w-full h-full text-left rounded-2xl bg-gradient-to-b from-[#FFFDF7] via-[#FDF3DE] to-[#F7E5C4] border border-[#E0C289]/85 p-5 sm:p-6 shadow-[0_18px_40px_-14px_rgba(74,14,26,0.14),0_6px_16px_-6px_rgba(201,162,75,0.22)] hover:border-[#C9963A] hover:shadow-[0_26px_52px_-12px_rgba(74,14,26,0.24),0_10px_24px_-6px_rgba(201,162,75,0.32)] transition-all duration-400 flex flex-col justify-between min-h-[295px]"
                  >
                    <div>
                      {/* Top-right Inspect row */}
                      <div className="flex items-center justify-end gap-1.5 pb-2.5 border-b border-[#D8B676]/45 text-[11px] font-semibold text-[#7A1827]">
                        {cert.isPlaceholder ? (
                          <Upload className="w-3.5 h-3.5 text-[#8B1E2D]" />
                        ) : (
                          <ShieldCheck className="w-3.5 h-3.5 text-[#8B1E2D]" />
                        )}
                        <span className="group-hover:underline">Inspect</span>
                        <span className="text-[#C9A24B]">|</span>
                        <ZoomIn className="w-3.5 h-3.5 text-[#9E2133] transition-transform duration-300 group-hover:scale-110" />
                      </div>

                      {/* Centered Uppercase Category Subtitle */}
                      <p className="mt-4 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-[#A22133]">
                        {cert.subtitle}
                      </p>

                      {/* Official Emblem + Serif Title + Authority */}
                      <div className="mt-3.5 flex items-start gap-3">
                        <div className="pt-0.5 transition-transform duration-500 group-hover:scale-105">
                          {renderCertificateEmblem(cert.id)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-serif-royal text-[1.22rem] sm:text-[1.3rem] font-semibold leading-tight text-[#4A0E1A]">
                            {cert.title}
                          </h3>
                          <p className="mt-1.5 text-[11px] leading-snug text-[#4E2F24]/80">
                            {cert.authority}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Footer Reference Metadata */}
                    <div className="mt-6 pt-3.5 border-t border-[#D8B676]/45">
                      <p className="text-[11.5px] font-bold text-[#3E1319] leading-snug break-words">
                        {cert.referenceCode}
                      </p>
                      <p className="text-[11px] text-[#5B3A2E]/75 mt-1 leading-snug">
                        {cert.dateNote}
                      </p>
                    </div>
                  </button>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. INTERACTIVE LIGHTBOX ZOOM MODAL FOR CERTIFICATE INSPECTION
      ==================================================================== */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-lightbox-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedCert(null);
            }}
            className="fixed inset-0 z-[80] bg-[#240409]/88 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-xl rounded-2xl bg-gradient-to-b from-[#FFFDF7] to-[#F7E8CC] border-4 border-double border-[#C9A24B] p-7 sm:p-10 text-[#3A1A12] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 w-9 h-9 rounded-full border border-[#8B1E2D]/30 text-[#4A0E1A] hover:bg-[#4A0E1A] hover:text-[#FBF5E8] flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center border-b border-[#C9A24B]/40 pb-5">
                <div className="flex justify-center mb-3">
                  {renderCertificateEmblem(selectedCert.id)}
                </div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#8B1E2D] font-semibold">
                  {selectedCert.subtitle}
                </p>
                <h3
                  id="cert-lightbox-title"
                  className="font-serif-royal text-3xl font-semibold text-[#4A0E1A] mt-1"
                >
                  {selectedCert.title}
                </h3>
                <p className="text-xs text-[#3A1A12]/75 mt-1">{selectedCert.authority}</p>
              </div>

              <ul className="mt-6 space-y-2.5 text-sm text-[#3A1A12]/90">
                {selectedCert.details.map((line) => (
                  <li key={line} className="pb-2 border-b border-[#C9A24B]/20 flex items-start gap-2">
                    <Award className="w-4 h-4 text-[#A8782E] shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-[11px] text-center text-[#3A1A12]/65">
                Official document scans can be attached here by Araxxa Foods Pvt. Ltd.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

