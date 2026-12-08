import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Mail, MessageCircle } from 'lucide-react';
import teamHeroFieldImg from '../assets/images/team-hero-field.jpg';
import teamDirector1Img from '../assets/images/team-director-1.jpg';
import teamDirector2Img from '../assets/images/team-director-2.jpg';
import teamGm3Img from '../assets/images/team-gm-3.jpg';
import heroWheatLeftImg from '../assets/images/hero-wheat-left.png';
import { TEAM, type TeamMember } from '../data/siteData';
import { FloatingDustCanvas, WheatDivider } from './Ornaments';
import { TiltCard } from './ProductVisual';
import { ScrollReveal } from './ScrollMotion';

const MEMBER_PORTRAITS: Record<string, string> = {
  RR: teamDirector1Img,
  HR: teamDirector2Img,
  AD: teamGm3Img,
};

/** Curved golden wheat sprig hugging the right rim of each leadership portrait. */
const PortraitWheatSprig: React.FC = () => (
  <svg
    viewBox="0 0 76 112"
    fill="none"
    aria-hidden="true"
    className="pointer-events-none absolute -right-5 -bottom-1 w-14 sm:w-16 h-auto drop-shadow-[0_4px_10px_rgba(92,58,10,0.35)] transition-transform duration-700 ease-out group-hover:rotate-[4deg] group-hover:scale-105"
  >
    <defs>
      <linearGradient id="wheatSprigGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F9E3A6" />
        <stop offset="50%" stopColor="#DDA74A" />
        <stop offset="100%" stopColor="#9A661A" />
      </linearGradient>
    </defs>
    {/* Graceful curved stems */}
    <path
      d="M12 108C26 86 38 62 46 28"
      stroke="url(#wheatSprigGold)"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <path
      d="M18 108C34 90 48 68 62 42"
      stroke="url(#wheatSprigGold)"
      strokeWidth="1.7"
      strokeLinecap="round"
      opacity="0.88"
    />
    {/* Long slender leaf blade */}
    <path
      d="M16 105C22 88 26 70 21 53C28 66 28 86 18 106Z"
      fill="url(#wheatSprigGold)"
      opacity="0.72"
    />
    {/* Primary rising wheat ear grains */}
    {[
      { cx: 45, cy: 24, r: -18 },
      { cx: 38, cy: 32, r: -42 },
      { cx: 48, cy: 36, r: 12 },
      { cx: 35, cy: 43, r: -45 },
      { cx: 45, cy: 47, r: 14 },
      { cx: 31, cy: 55, r: -44 },
      { cx: 42, cy: 59, r: 16 },
      { cx: 28, cy: 67, r: -42 },
      { cx: 38, cy: 71, r: 18 },
    ].map((g, i) => (
      <g key={`p-${i}`} transform={`translate(${g.cx} ${g.cy}) rotate(${g.r})`}>
        <ellipse cx="0" cy="0" rx="3.4" ry="7.2" fill="url(#wheatSprigGold)" />
        <path d="M0 -7.2L0.6 -17" stroke="#F6DC9D" strokeWidth="0.9" strokeLinecap="round" opacity="0.85" />
      </g>
    ))}
    {/* Secondary lower wheat ear */}
    {[
      { cx: 61, cy: 41, r: 16 },
      { cx: 54, cy: 48, r: -20 },
      { cx: 62, cy: 52, r: 28 },
      { cx: 50, cy: 58, r: -18 },
      { cx: 58, cy: 63, r: 30 },
      { cx: 46, cy: 69, r: -16 },
      { cx: 53, cy: 74, r: 30 },
    ].map((g, i) => (
      <g key={`s-${i}`} transform={`translate(${g.cx} ${g.cy}) rotate(${g.r})`}>
        <ellipse cx="0" cy="0" rx="2.9" ry="6" fill="url(#wheatSprigGold)" />
        <path d="M0 -6L0.5 -14" stroke="#F6DC9D" strokeWidth="0.8" strokeLinecap="round" opacity="0.75" />
      </g>
    ))}
  </svg>
);

/** Crisp grain silos & flour mill sepia architectural etching for the right parchment backdrop. */
const GrainSilosSketchSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 320 260"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <g stroke="#8E7047" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      {/* Tall processing tower / elevator */}
      <rect x="64" y="42" width="44" height="170" />
      <path d="M64 42L86 24L108 42" />
      <line x1="74" y1="54" x2="74" y2="202" strokeDasharray="3 4" opacity="0.7" />
      <line x1="96" y1="54" x2="96" y2="202" strokeDasharray="3 4" opacity="0.7" />
      {[68, 86, 104, 122, 140, 158].map((y) => (
        <rect key={y} x="76" y={y} width="20" height="8" opacity="0.65" />
      ))}

      {/* Cylindrical steel storage silos */}
      {[124, 168, 212].map((x, idx) => (
        <g key={x}>
          <path d={`M${x} 92L${x + 20} 72L${x + 40} 92`} />
          <ellipse cx={x + 20} cy="92" rx="20" ry="5" />
          <rect x={x} y="92" width="40" height="118" />
          {/* Horizontal silo seam rings */}
          {[116, 140, 164, 188].map((ry) => (
            <path key={ry} d={`M${x} ${ry} Q${x + 20} ${ry + 5} ${x + 40} ${ry}`} opacity="0.6" />
          ))}
          {/* Hatching along right shadow */}
          <line x1={x + 33} y1="96" x2={x + 33} y2="206" opacity="0.45" />
          <line x1={x + 36} y1="96" x2={x + 36} y2="206" opacity="0.3" />
          {/* Overhead conveyor catwalk */}
          {idx < 2 && <line x1={x + 20} y1="72" x2={x + 64} y2="72" strokeWidth="1.6" />}
        </g>
      ))}

      {/* Diagonal grain auger / conveyor bridge */}
      <line x1="108" y1="48" x2="232" y2="72" strokeWidth="1.6" />
      <line x1="108" y1="56" x2="232" y2="78" strokeWidth="1.1" />
      <line x1="252" y1="126" x2="310" y2="126" />
      <rect x="260" y="126" width="52" height="84" />
      <path d="M260 126L286 108L312 126" />
      {/* Sketchy ground contours */}
      <path d="M12 214Q120 206 318 214" opacity="0.65" />
      <path d="M40 222Q180 216 318 223" opacity="0.4" />
    </g>
  </svg>
);

/** Miniature centered wheat-ear divider ornament under each member role. */
const MiniWheatOrnament: React.FC = () => (
  <div className="flex items-center justify-center gap-2 my-3.5 opacity-85" aria-hidden="true">
    <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C9A24B]" />
    <svg width="26" height="12" viewBox="0 0 26 12" fill="none">
      <circle cx="13" cy="6" r="2.1" fill="#C9A24B" />
      <ellipse cx="7.5" cy="6" rx="2.7" ry="1.35" transform="rotate(-18 7.5 6)" fill="#D8AF56" />
      <ellipse cx="4.2" cy="6" rx="2.1" ry="1.1" transform="rotate(-12 4.2 6)" fill="#C9A24B" />
      <ellipse cx="18.5" cy="6" rx="2.7" ry="1.35" transform="rotate(18 18.5 6)" fill="#D8AF56" />
      <ellipse cx="21.8" cy="6" rx="2.1" ry="1.1" transform="rotate(12 21.8 6)" fill="#C9A24B" />
    </svg>
    <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C9A24B]" />
  </div>
);

interface TeamMemberCardProps {
  member: TeamMember;
  index: number;
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member, index }) => {
  const portraitSrc = MEMBER_PORTRAITS[member.initials];

  return (
    <ScrollReveal direction="flip3d" delay={0.08 + index * 0.12} className="h-full">
      <TiltCard className="h-full">
        <article className="group relative h-full rounded-[22px] bg-gradient-to-b from-[#FFFDF7] via-[#FDF1DA] to-[#F7E3BE] border border-[#E3C78F]/80 px-6 sm:px-7 py-10 sm:py-11 text-center flex flex-col items-center justify-between overflow-hidden shadow-[0_22px_48px_-14px_rgba(74,14,26,0.16),0_8px_20px_-6px_rgba(196,154,69,0.22)] transition-all duration-500 hover:border-[#C99B3E] hover:shadow-[0_28px_60px_-14px_rgba(74,14,26,0.24),0_12px_28px_-6px_rgba(201,162,75,0.34)]">
          {/* Top-Left curved deep maroon & metallic gold ribbon corner */}
          <svg
            viewBox="0 0 110 110"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 w-24 h-24 sm:w-28 sm:h-28"
          >
            <defs>
              <linearGradient id={`tlMaroon-${member.initials}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#2B040A" />
                <stop offset="62%" stopColor="#5C0E1B" />
                <stop offset="100%" stopColor="#7C1828" />
              </linearGradient>
              <linearGradient id={`tlGold-${member.initials}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F5DA95" />
                <stop offset="50%" stopColor="#D7A447" />
                <stop offset="100%" stopColor="#B88029" />
              </linearGradient>
            </defs>
            <path d="M0 0H104C58 4 12 48 0 104V0Z" fill={`url(#tlMaroon-${member.initials})`} />
            <path
              d="M2 94C13 44 48 11 98 2"
              stroke={`url(#tlGold-${member.initials})`}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>

          {/* Bottom-Right curved deep maroon & metallic gold ribbon corner */}
          <svg
            viewBox="0 0 110 110"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 w-24 h-24 sm:w-28 sm:h-28"
          >
            <defs>
              <linearGradient id={`brMaroon-${member.initials}`} x1="1" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#2B040A" />
                <stop offset="65%" stopColor="#5C0E1B" />
                <stop offset="100%" stopColor="#7C1828" />
              </linearGradient>
              <linearGradient id={`brGold-${member.initials}`} x1="1" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#F5DA95" />
                <stop offset="50%" stopColor="#D7A447" />
                <stop offset="100%" stopColor="#B88029" />
              </linearGradient>
            </defs>
            <path d="M110 110H6C52 106 98 62 110 6V110Z" fill={`url(#brMaroon-${member.initials})`} />
            <path
              d="M108 16C97 66 62 99 12 108"
              stroke={`url(#brGold-${member.initials})`}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>

          {/* Subtle ambient radial glow at top of card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-6 h-56 bg-[radial-gradient(circle_at_50%_40%,rgba(232,193,112,0.22),transparent_68%)] opacity-80 group-hover:opacity-100 transition-opacity duration-500"
          />

          {/* Top Content: Portrait Medallion + Name + Role + Wheat Divider */}
          <div className="relative z-10 w-full flex flex-col items-center">
            <div className="relative mb-6">
              {/* Outer warm gold halo ring */}
              <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full p-1.5 bg-gradient-to-b from-[#FAF0D9] via-[#E8C57B] to-[#C8963E] shadow-[0_14px_30px_-8px_rgba(120,76,16,0.28),0_0_0_5px_rgba(251,245,232,0.7)] transition-transform duration-500 group-hover:scale-[1.03]">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#DFB262] ring-2 ring-[#FFF8E8]/80">
                  {portraitSrc ? (
                    <img
                      src={portraitSrc}
                      alt={`${member.name} — ${member.role}`}
                      loading="eager"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-royal-maroon flex items-center justify-center">
                      <span className="font-serif-royal text-3xl font-bold text-[#EBCB8B]">
                        {member.initials}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Signature golden wheat-ear sprig flanking the right side of the circular portrait */}
              <PortraitWheatSprig />
            </div>

            <h3 className="font-serif-royal text-[1.45rem] lg:text-[1.6rem] font-semibold text-[#4A0E1A] leading-snug tracking-[0.01em]">
              {member.name}
            </h3>

            <p className="mt-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.24em] text-[#8B1E2D]">
              {member.role}
            </p>

            <MiniWheatOrnament />
          </div>

          {/* Contact / Social Action Row */}
          <div className="relative z-10 mt-2 flex items-center justify-center gap-3.5">
            <a
              href={member.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label={`LinkedIn profile of ${member.name}`}
              className="w-10 h-10 rounded-full bg-white/85 border border-[#DEC087]/80 text-[#4A0E1A] shadow-[0_4px_12px_rgba(74,14,26,0.08)] hover:bg-[#4A0E1A] hover:text-[#F6DC9D] hover:border-[#4A0E1A] hover:-translate-y-0.5 flex items-center justify-center transition-all duration-300"
            >
              <span className="font-sans font-extrabold text-[15px] leading-none tracking-tight">
                in
              </span>
            </a>

            <a
              href={`mailto:${member.email}`}
              aria-label={`Email ${member.name}`}
              className="w-10 h-10 rounded-full bg-white/85 border border-[#DEC087]/80 text-[#4A0E1A] shadow-[0_4px_12px_rgba(74,14,26,0.08)] hover:bg-[#4A0E1A] hover:text-[#F6DC9D] hover:border-[#4A0E1A] hover:-translate-y-0.5 flex items-center justify-center transition-all duration-300"
            >
              <Mail className="w-[17px] h-[17px]" strokeWidth={1.9} />
            </a>

            {member.whatsapp && (
              <a
                href={member.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label={`WhatsApp ${member.name}`}
                className="w-10 h-10 rounded-full bg-[#EFFBF3] border border-[#34B865]/45 text-[#179848] shadow-[0_4px_12px_rgba(23,152,72,0.14)] hover:bg-[#179848] hover:text-white hover:border-[#179848] hover:-translate-y-0.5 flex items-center justify-center transition-all duration-300"
              >
                <MessageCircle className="w-[17px] h-[17px]" strokeWidth={2.1} />
              </a>
            )}
          </div>
        </article>
      </TiltCard>
    </ScrollReveal>
  );
};

export const TeamPageView: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x: nx, y: ny });
  };

  return (
    <div className="relative overflow-x-clip bg-parchment">
      {/* ====================================================================
          1. CINEMATIC ROYAL MAROON & GOLDEN WHEAT FIELD HERO
      ==================================================================== */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setPointer({ x: 0, y: 0 })}
        className="relative bg-[#2A050B] pt-14 pb-24 sm:pt-16 sm:pb-28 lg:pb-32 flex items-center overflow-hidden"
      >
        {/* Right-weighted 4K sunset wheat field photograph framed completely without crop */}
        <motion.div
          style={{ y: bgParallaxY }}
          className="pointer-events-none absolute right-0 inset-y-0 w-full md:w-[60%] lg:w-[55%] will-change-transform opacity-60 sm:opacity-80 md:opacity-100"
        >
          <img
            src={teamHeroFieldImg}
            alt="Araxxa Foods leadership gazing over a golden wheat field at sunset"
            className="w-full h-full object-contain object-right hero-bg-breathe"
            style={{
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.82) 20%, black 42%, black 96%, rgba(0,0,0,0.88) 100%)',
              maskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.82) 20%, black 42%, black 96%, rgba(0,0,0,0.88) 100%)',
            }}
          />
        </motion.div>

        {/* Smooth royal maroon gradient sweep from left into the golden sunset field */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(104deg, #250409 0%, #3E0812 30%, rgba(74, 11, 21, 0.90) 44%, rgba(92, 16, 28, 0.48) 58%, rgba(45, 7, 13, 0.10) 78%, rgba(28, 4, 8, 0.04) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1F0308]/55 via-transparent to-[#2D070F]/35"
        />

        {/* Animated right-horizon golden solar corona glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none hero-sun-corona absolute -top-10 -right-12 w-72 h-72 sm:w-96 sm:h-96 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,233,172,0.52) 0%, rgba(235,176,78,0.22) 45%, transparent 72%)',
          }}
        />

        {/* Swaying tall golden wheat stalks rising along the left edge */}
        <motion.img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          style={{
            transform: `translate3d(${pointer.x * -10}px, ${pointer.y * -6}px, 0)`,
          }}
          className="pointer-events-none hero-wheat-sway absolute -left-8 sm:-left-4 -bottom-6 w-36 sm:w-48 lg:w-56 opacity-90 drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out select-none"
        />

        {/* Floating golden wheat chaff & ember motes */}
        <FloatingDustCanvas />

        {/* Foreground Hero Typography */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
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
              <span className="text-[#F8E7C0] font-medium">Our Team</span>
            </nav>

            {/* Eyebrow */}
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.34em] text-[#E6BC6E]">
              ARAXXA FOODS
            </p>

            {/* Editorial Headline: "Our Team" with curved golden arc underline */}
            <h1 className="mt-2 font-serif-royal text-5xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-tight leading-[1.06] text-[#FBF4E5] drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
              Our{' '}
              <span className="relative inline-block italic font-normal text-gold-gradient pr-2">
                Team
                {/* Sweeping curved gold arc swoosh under "Team" */}
                <svg
                  viewBox="0 0 180 18"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2.5 left-0 w-[108%] h-4"
                >
                  <defs>
                    <linearGradient id="teamArcUnderline" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#C9963A" stopOpacity="0.2" />
                      <stop offset="35%" stopColor="#F5DC9B" stopOpacity="0.95" />
                      <stop offset="75%" stopColor="#E4B356" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#C9963A" stopOpacity="0.15" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M4 13C48 3 118 2 176 12"
                    stroke="url(#teamArcUnderline)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-5 text-sm sm:text-base lg:text-[17px] text-[#F4E6CE]/90 font-normal tracking-wide max-w-md drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
              Known for Exceptional and Consistent Performance
            </p>
          </motion.div>
        </div>

        {/* Bottom Flowing Gold Silk Ribbon & Seamless Parchment Wave */}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-full h-12 sm:h-16 lg:h-20 z-20"
        >
          <defs>
            <linearGradient id="heroGoldWaveRibbon" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#D7A74E" />
              <stop offset="30%" stopColor="#F8E3AC" />
              <stop offset="65%" stopColor="#C89337" />
              <stop offset="100%" stopColor="#F1D087" />
            </linearGradient>
          </defs>
          {/* Warm gold wave ribbon above the parchment curve */}
          <path
            d="M0 32C240 12 430 68 720 82C1010 96 1250 56 1440 34V120H0V32Z"
            fill="url(#heroGoldWaveRibbon)"
            opacity="0.92"
          />
          {/* Seamless cream parchment foreground curve */}
          <path
            d="M0 44C250 22 440 76 730 89C1020 102 1255 62 1440 42V120H0V44Z"
            fill="#FBF5E8"
          />
        </svg>
      </section>

      {/* ====================================================================
          2. LEADERSHIP SHOWCASE SECTION (SEAMLESS PARCHMENT CANVAS)
      ==================================================================== */}
      <section className="relative pt-10 pb-20 sm:pt-14 sm:pb-28 bg-gradient-to-b from-[#FBF5E8] via-[#FAF0DC] to-[#F5E4C5] overflow-hidden">
        {/* Soft flowing champagne silk waves across the lower half */}
        <svg
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-[320px] sm:h-[380px] opacity-85"
        >
          <defs>
            <linearGradient id="silkWaveBack" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5E5C7" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#EFE0C2" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#F8ECDA" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="silkWaveFront" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#EAD4AE" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#FBF3E4" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#E9D1A8" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <path
            d="M0 95C310 15 580 185 930 140C1190 106 1340 48 1440 72V360H0V95Z"
            fill="url(#silkWaveBack)"
          />
          <path
            d="M0 245C290 295 570 190 910 250C1165 294 1330 250 1440 218V360H0V245Z"
            fill="url(#silkWaveFront)"
          />
        </svg>

        {/* Left Side Swaying Golden Wheat + Bottom-Left Scattered Grains */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-14 sm:-left-8 bottom-4 sm:bottom-8 w-44 sm:w-56 lg:w-64 opacity-85 z-0"
        >
          <img
            src={heroWheatLeftImg}
            alt=""
            className="w-full h-auto hero-wheat-sway drop-shadow-[0_12px_24px_rgba(120,76,16,0.22)]"
          />
          {/* Scattered golden wheat grains nestled at the bottom-left */}
          <svg viewBox="0 0 180 70" fill="none" className="w-40 sm:w-48 h-auto -mt-8 ml-6 opacity-90">
            <defs>
              <linearGradient id="grainKernelGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F3CE84" />
                <stop offset="100%" stopColor="#A96F22" />
              </linearGradient>
            </defs>
            {[
              { x: 26, y: 42, r: -25 },
              { x: 44, y: 48, r: 18 },
              { x: 58, y: 36, r: -12 },
              { x: 74, y: 51, r: 32 },
              { x: 91, y: 42, r: -35 },
              { x: 108, y: 54, r: 15 },
              { x: 126, y: 47, r: -16 },
              { x: 145, y: 53, r: 24 },
            ].map((k, idx) => (
              <ellipse
                key={idx}
                cx={k.x}
                cy={k.y}
                rx="6.2"
                ry="3.1"
                transform={`rotate(${k.r} ${k.x} ${k.y})`}
                fill="url(#grainKernelGrad)"
              />
            ))}
          </svg>
        </div>

        {/* Right Side Architectural Grain Silos Sepia Sketch */}
        <GrainSilosSketchSvg className="pointer-events-none hidden md:block absolute -right-4 top-8 lg:top-4 w-72 lg:w-[340px] h-auto opacity-30 select-none" />

        {/* Section Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Leadership Heading */}
          <ScrollReveal direction="up" className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-3.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-[#4A0E1A]">
              <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#C9A24B]" />
              <span>LEADERSHIP</span>
              <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#C9A24B]" />
            </div>

            <h2 className="mt-2.5 font-serif-royal font-semibold text-3xl sm:text-4xl lg:text-[2.65rem] text-[#4A0E1A] tracking-tight leading-tight">
              Guiding <span className="text-[#9E2133]">Purity</span> &amp; Operational Excellence
            </h2>

            <WheatDivider className="mt-5" />
          </ScrollReveal>

          {/* Three Side-by-Side Executive Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9 items-stretch">
            {TEAM.map((member, index) => (
              <TeamMemberCard key={member.name} member={member} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
