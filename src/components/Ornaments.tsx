import React from 'react';
import { IMG_HERO } from '../data/siteData';
import ujasOnlyLogo from '../assets/images/ujas-only-logo.png';
import araxxaLogo from '../assets/images/logos/araxxa-logo.png';
import viyaLogo from '../assets/images/logos/viya-logo.png';

/**
 * Official UJAS Brand Logo — displays the 3 original transparent logos
 * (UJAS, Araxxa, Viya) without background when showAttribution is true (Navbar & Footer),
 * and compact UJAS mark elsewhere.
 */
export const UjasLogo: React.FC<{
  size?: 'sm' | 'md' | 'lg';
  lightText?: boolean;
  showAttribution?: boolean;
  attributionFull?: boolean;
  animateStroke?: boolean;
  noBg?: boolean;
}> = ({
  size = 'md',
  lightText = true,
  showAttribution = false,
  noBg = false,
}) => {
  const logoHeight =
    size === 'lg' ? 'h-12 sm:h-14' : size === 'sm' ? 'h-8 sm:h-9' : 'h-10 sm:h-11';

  if (showAttribution) {
    if (lightText) {
      return (
        <div className="inline-flex items-center shrink-0 select-none group">
          <div className="inline-flex items-center justify-center gap-3 sm:gap-4 rounded-xl bg-white px-4 py-2.5 border border-[#E2C282]/70 shadow-[0_10px_26px_rgba(0,0,0,0.3)] transition-transform duration-300 group-hover:scale-[1.02]">
            <span className="inline-flex items-center justify-center">
              <img
                src={ujasOnlyLogo}
                alt="UJAS"
                className="h-9 sm:h-11 w-auto object-contain block"
              />
            </span>
            <span aria-hidden="true" className="h-8 sm:h-9 w-px bg-[#C9A24B]/45 shrink-0" />
            <span className="inline-flex items-center justify-center">
              <img
                src={araxxaLogo}
                alt="Araxxa Foods Private Limited"
                className="h-10 sm:h-12 w-auto object-contain block"
              />
            </span>
            <span aria-hidden="true" className="h-8 sm:h-9 w-px bg-[#C9A24B]/45 shrink-0" />
            <span className="inline-flex items-center justify-center">
              <img
                src={viyaLogo}
                alt="Viya Group of Companies"
                className="h-11 sm:h-13 w-auto object-contain block"
              />
            </span>
          </div>
        </div>
      );
    }

    return (
      <div className="inline-flex items-center justify-start gap-2 sm:gap-3 shrink-0 select-none group">
        <span className="inline-flex items-center justify-center">
          <img
            src={ujasOnlyLogo}
            alt="UJAS"
            className="h-6 sm:h-8 md:h-9 w-auto object-contain block transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </span>
        <span aria-hidden="true" className="h-5 sm:h-7 w-px bg-[#C9A24B]/45 shrink-0" />
        <span className="inline-flex items-center justify-center">
          <img
            src={araxxaLogo}
            alt="Araxxa Foods Private Limited"
            className="h-7 sm:h-9 md:h-10 w-auto object-contain block transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </span>
        <span aria-hidden="true" className="h-5 sm:h-7 w-px bg-[#C9A24B]/45 shrink-0" />
        <span className="inline-flex items-center justify-center">
          <img
            src={viyaLogo}
            alt="Viya Group of Companies"
            className="h-8 sm:h-10 md:h-11 w-auto object-contain block transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-3 shrink-0 select-none group">
      {noBg ? (
        <img
          src={ujasOnlyLogo}
          alt="UJAS"
          className={`${logoHeight} w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]`}
        />
      ) : (
        <div className="inline-flex items-center justify-center rounded-full bg-white px-4 py-1.5 border border-[#E2C282]/75 shadow-[0_6px_18px_rgba(0,0,0,0.2)] transition-transform duration-300 group-hover:scale-[1.03]">
          <img
            src={ujasOnlyLogo}
            alt="UJAS"
            className={`${logoHeight} w-auto object-contain`}
          />
        </div>
      )}
    </div>
  );
};

export const FiligreeCorner: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 48 48"
    className={`w-9 h-9 pointer-events-none select-none ${className}`}
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M3 45 V12 C3 6.5 6.5 3 12 3 H45"
      stroke="#D9B26A"
      strokeWidth="1.4"
      strokeOpacity="0.8"
    />
    <path
      d="M8 38 V14 C8 10.5 10.5 8 14 8 H38"
      stroke="#EBCB8B"
      strokeWidth="0.85"
      strokeOpacity="0.55"
    />
    <path
      d="M12 12 C18 12 20 18 14 20 C12 21 10 19 11 16.5 C12 14.5 15 15 16 17"
      stroke="#EBCB8B"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <circle cx="8" cy="8" r="2" fill="#EBCB8B" />
  </svg>
);

export const OrnamentalFrame: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <div className={`ornamental-frame relative ${className}`}>
    <FiligreeCorner className="absolute top-2 left-2 z-10" />
    <FiligreeCorner className="absolute top-2 right-2 z-10 rotate-90" />
    <FiligreeCorner className="absolute bottom-2 left-2 z-10 -rotate-90" />
    <FiligreeCorner className="absolute bottom-2 right-2 z-10 rotate-180" />
    {children}
  </div>
);

export const WheatDivider: React.FC<{ dark?: boolean; className?: string }> = ({
  dark = false,
  className = '',
}) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span
      className={`h-px w-14 sm:w-24 ${
        dark
          ? 'bg-gradient-to-r from-transparent to-[#D9B26A]/75'
          : 'bg-gradient-to-r from-transparent to-[#A8782E]/60'
      }`}
    />
    <svg viewBox="0 0 44 24" className="w-10 h-5 shrink-0" fill="none">
      <path
        d="M4 12 H40"
        stroke={dark ? '#EBCB8B' : '#A8782E'}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M22 12 C19 8 15 7 12 8 C13 11 17 12 22 12 Z
           M22 12 C19 16 15 17 12 16 C13 13 17 12 22 12 Z
           M22 12 C25 8 29 7 32 8 C31 11 27 12 22 12 Z
           M22 12 C25 16 29 17 32 16 C31 13 27 12 22 12 Z"
        fill={dark ? '#EBCB8B' : '#C9A24B'}
      />
      <circle cx="22" cy="12" r="2.2" fill={dark ? '#FFF1CE' : '#6B1426'} />
    </svg>
    <span
      className={`h-px w-14 sm:w-24 ${
        dark
          ? 'bg-gradient-to-l from-transparent to-[#D9B26A]/75'
          : 'bg-gradient-to-l from-transparent to-[#A8782E]/60'
      }`}
    />
  </div>
);

export const QualityIcon: React.FC<{ id: string }> = ({ id }) => {
  const stroke = '#EBCB8B';
  switch (id) {
    case 'grains':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
          <path d="M24 40 V10" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M24 16 C18 14 16 9 18 7 C21 8 23 11 24 16 Z M24 16 C30 14 32 9 30 7 C27 8 25 11 24 16 Z"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <path
            d="M24 25 C17 23 15 18 17 15 C20 16 23 20 24 25 Z M24 25 C31 23 33 18 31 15 C28 16 25 20 24 25 Z"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <path
            d="M24 34 C17 32 15 27 17 24 C20 25 23 29 24 34 Z M24 34 C31 32 33 27 31 24 C28 25 25 29 24 34 Z"
            stroke={stroke}
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'hygienic':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
          <path
            d="M24 7 L38 13 V24 C38 33 31.5 39.5 24 42 C16.5 39.5 10 33 10 24 V13 L24 7 Z"
            stroke={stroke}
            strokeWidth="1.8"
          />
          <path d="M18 24.5 L22.2 28.5 L30.5 19.5" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'consistent':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="15" stroke={stroke} strokeWidth="1.8" />
          <circle cx="24" cy="24" r="9" stroke={stroke} strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M24 15 V24 L30 27" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'no-additives':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
          <path
            d="M12 34 C12 20 22 11 36 11 C36 25 28 36 14 36 Z"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M12 36 L30 18" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
          <path d="M9 23 L24 10 L39 23" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 21 V38 H34 V21" stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M21 38 V28 H27 V38" stroke={stroke} strokeWidth="1.6" />
        </svg>
      );
  }
};

export const ExportRouteSvg: React.FC = () => (
  <svg
    viewBox="0 0 560 240"
    className="w-full h-auto max-w-xl mx-auto"
    fill="none"
    aria-label="Global maritime export route illustration from Gujarat, India to UAE, UK, Germany, and Netherlands"
  >
    {/* Subtle latitude/longitude arcs */}
    <path d="M20 185 Q280 150 540 185" stroke="#D9B26A" strokeOpacity="0.3" strokeWidth="1" />
    <path d="M40 208 Q280 180 520 208" stroke="#D9B26A" strokeOpacity="0.2" strokeWidth="1" />
    {/* Route curves from Gujarat */}
    <path
      d="M415 155 Q330 70 250 115"
      stroke="#EBCB8B"
      strokeWidth="1.8"
      strokeDasharray="5 5"
    />
    <path
      d="M415 155 Q270 30 140 78"
      stroke="#EBCB8B"
      strokeWidth="1.8"
      strokeDasharray="5 5"
    />
    <path
      d="M415 155 Q230 15 80 88"
      stroke="#D9B26A"
      strokeWidth="1.4"
      strokeDasharray="4 4"
    />
    {/* Cargo Ship Silhouette */}
    <g transform="translate(265, 134)">
      <path d="M8 28 H88 L78 40 H16 Z" fill="#C9A24B" />
      <rect x="20" y="18" width="16" height="10" fill="#EBCB8B" />
      <rect x="38" y="18" width="16" height="10" fill="#A8782E" />
      <rect x="56" y="18" width="14" height="10" fill="#EBCB8B" />
      <rect x="64" y="8" width="14" height="10" fill="#FBF5E8" />
      <path d="M2 44 Q24 38 48 44 T94 44" stroke="#EBCB8B" strokeWidth="1.4" strokeOpacity="0.7" />
    </g>
    {/* Port Markers */}
    {[
      { x: 415, y: 155, label: 'Gujarat, India' },
      { x: 250, y: 115, label: 'UAE' },
      { x: 140, y: 78, label: 'Germany / NL' },
      { x: 80, y: 88, label: 'UK' },
    ].map((pt) => (
      <g key={pt.label}>
        <circle cx={pt.x} cy={pt.y} r="6" fill="#EBCB8B" fillOpacity="0.25" />
        <circle cx={pt.x} cy={pt.y} r="3.2" fill="#EBCB8B" />
        <text
          x={pt.x}
          y={pt.y - 12}
          textAnchor="middle"
          fill="#FBF5E8"
          fontSize="11"
          fontFamily="Poppins, sans-serif"
          fontWeight="500"
        >
          {pt.label}
        </text>
      </g>
    ))}
  </svg>
);

const DUST_MOTES = [
  { left: '8%', top: '22%', size: 4, delay: '0s', duration: '7s', opacity: 0.45 },
  { left: '18%', top: '68%', size: 3, delay: '1.2s', duration: '8.5s', opacity: 0.35 },
  { left: '29%', top: '34%', size: 5, delay: '0.6s', duration: '9s', opacity: 0.4 },
  { left: '42%', top: '76%', size: 3, delay: '2.1s', duration: '7.5s', opacity: 0.38 },
  { left: '56%', top: '18%', size: 4, delay: '0.9s', duration: '8s', opacity: 0.45 },
  { left: '67%', top: '58%', size: 3, delay: '1.8s', duration: '9.5s', opacity: 0.35 },
  { left: '78%', top: '26%', size: 5, delay: '0.4s', duration: '7.2s', opacity: 0.42 },
  { left: '88%', top: '72%', size: 3, delay: '1.5s', duration: '8.8s', opacity: 0.36 },
  { left: '93%', top: '40%', size: 4, delay: '2.5s', duration: '7.8s', opacity: 0.4 },
  { left: '14%', top: '86%', size: 3, delay: '0.3s', duration: '9.2s', opacity: 0.32 },
  { left: '51%', top: '48%', size: 4, delay: '1.7s', duration: '8.2s', opacity: 0.34 },
  { left: '73%', top: '82%', size: 3, delay: '2.8s', duration: '7.6s', opacity: 0.38 },
];

/**
 * Lightweight compositor-only golden flour-dust motes (zero JS RAF overhead, respects reduced-motion).
 */
export const FloatingDustCanvas: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
  >
    {DUST_MOTES.map((mote, i) => (
      <span
        key={i}
        style={{
          left: mote.left,
          top: mote.top,
          width: `${mote.size}px`,
          height: `${mote.size}px`,
          opacity: mote.opacity,
          animationDelay: mote.delay,
          animationDuration: mote.duration,
        }}
        className="absolute rounded-full bg-[#EBCB8B] animate-float-slow"
      />
    ))}
  </div>
);

/**
 * Reusable Inner-Page Royal Maroon Hero Banner (reuses IMG_HERO with custom crop & scrim)
 */
export const PageHero: React.FC<{
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumb?: { label: string; href?: string }[];
  imagePosition?: string;
  rightSlot?: React.ReactNode;
}> = ({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  imagePosition = 'object-[70%_55%]',
  rightSlot,
}) => (
  <section className="relative bg-royal-maroon text-[#FBF5E8] py-10 sm:py-12 lg:py-14 overflow-hidden">
    <img
      src={IMG_HERO}
      alt=""
      aria-hidden="true"
      referrerPolicy="no-referrer"
      className={`absolute inset-y-0 right-0 w-full md:w-[60%] lg:w-[55%] h-full object-contain object-right ${imagePosition} opacity-30 mix-blend-luminosity`}
      style={{
        WebkitMaskImage:
          'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.8) 25%, black 50%, black 100%)',
        maskImage:
          'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.8) 25%, black 50%, black 100%)',
      }}
    />
    <div
      className="absolute inset-0 bg-gradient-to-r from-[#2E0710]/95 via-[#4A0E1A]/85 to-[#2E0710]/75"
      aria-hidden="true"
    />
    <FloatingDustCanvas />

    <div className="relative z-10 w-[90%] mx-auto">
      <OrnamentalFrame className="rounded-xl p-6 sm:p-8 lg:p-10 bg-[#2E0710]/35 backdrop-blur-[2px]">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 text-xs text-[#EBCB8B]/80 flex flex-wrap items-center gap-2">
            {breadcrumb.map((item, idx) => (
              <React.Fragment key={item.label}>
                {idx > 0 && <span aria-hidden="true">/</span>}
                {item.href ? (
                  <a href={item.href} className="hover:text-[#FBF5E8] transition-colors">
                    {item.label}
                  </a>
                ) : (
                  <span className="text-[#FBF5E8] font-medium">{item.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className={rightSlot ? 'lg:col-span-7' : 'lg:col-span-10'}>
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#EBCB8B] mb-3">
              {eyebrow}
            </p>
            <h1 className="font-serif-royal italic font-semibold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-[#FBF5E8]">
              {title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#F7EDD9]/85 max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          </div>
          {rightSlot && <div className="lg:col-span-5">{rightSlot}</div>}
        </div>
      </OrnamentalFrame>
    </div>
  </section>
);
