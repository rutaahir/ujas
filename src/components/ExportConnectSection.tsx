import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight, CheckCircle2, ChevronDown, Globe2, Mail, MapPin, Phone, Ship, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { ujasApi } from '../services/api';
import exportPortHd from '../assets/images/export-port-hd.jpg';
import heroWheatLeft from '../assets/images/hero-wheat-left.png';

type CountryFlagId =
  | 'uae'
  | 'uk'
  | 'germany'
  | 'netherlands'
  | 'usa'
  | 'canada'
  | 'saudi'
  | 'qatar'
  | 'singapore'
  | 'australia'
  | 'kenya'
  | 'japan';

const EXPORT_MARKETS: { id: CountryFlagId; label: string }[] = [
  { id: 'uae', label: 'UAE' },
  { id: 'uk', label: 'UK' },
  { id: 'germany', label: 'Germany' },
  { id: 'netherlands', label: 'Netherlands' },
  { id: 'usa', label: 'USA' },
  { id: 'canada', label: 'Canada' },
  { id: 'saudi', label: 'Saudi Arabia' },
  { id: 'qatar', label: 'Qatar' },
  { id: 'singapore', label: 'Singapore' },
  { id: 'australia', label: 'Australia' },
  { id: 'kenya', label: 'Kenya' },
  { id: 'japan', label: 'Japan' },
];

/**
 * Realistic animated ocean container ship sailing beside Export Enquiries.
 * Dynamically measures the container width with ResizeObserver so the single
 * ship travels smoothly left-to-right at a consistent speed inside container
 * bounds on desktop, tablet, and mobile without blinking, jumping, or overflow.
 */
const AnimatedCargoShip: React.FC = () => {
  const laneRef = useRef<HTMLDivElement | null>(null);
  const [laneWidth, setLaneWidth] = useState(0);

  useEffect(() => {
    const el = laneRef.current;
    if (!el) return;

    const updateWidth = () => {
      const next = Math.round(el.getBoundingClientRect().width);
      if (next > 0) setLaneWidth(next);
    };

    updateWidth();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateWidth);
      return () => window.removeEventListener('resize', updateWidth);
    }

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shipWidth = laneWidth > 0 ? Math.min(168, Math.max(118, Math.round(laneWidth * 0.42))) : 150;
  const duration = laneWidth > 0 ? Math.max(5.5, Number(((laneWidth + shipWidth) / 52).toFixed(2))) : 8;

  return (
    <div
      ref={laneRef}
      aria-hidden="true"
      className="pointer-events-none relative w-full sm:flex-1 min-w-0 h-[72px] sm:h-[84px] overflow-hidden"
    >
      {laneWidth > 0 && (
        <motion.div
          key={`${laneWidth}-${shipWidth}`}
          initial={{ x: -shipWidth }}
          animate={{ x: laneWidth }}
          transition={{
            duration,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ width: shipWidth }}
          className="absolute bottom-0 left-0 h-full flex items-end pb-1 will-change-transform"
        >
          {/* Gentle continuous sea-swell bobbing */}
          <motion.div
            animate={{ y: [0, -3, 0, 2.5, 0], rotate: [-0.8, 0.8, -0.5, 0.6, -0.8] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full"
          >
            {/* Realistic Multi-Container Cargo Ship SVG */}
            <svg viewBox="0 0 300 105" className="w-full h-auto drop-shadow-[0_10px_18px_rgba(32,7,11,0.45)]">
              <defs>
                <linearGradient id="shipHullGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#260A10" />
                  <stop offset="55%" stopColor="#4A111A" />
                  <stop offset="100%" stopColor="#6B1D27" />
                </linearGradient>
                <linearGradient id="shipDeckLine" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E6B667" />
                  <stop offset="100%" stopColor="#FFF0C2" />
                </linearGradient>
              </defs>

              {/* Funnel & Bridge Superstructure (aft) */}
              <rect x="64" y="20" width="12" height="22" rx="2" fill="#481215" />
              <rect x="64" y="20" width="12" height="5" rx="1" fill="#E3AE57" />
              <rect x="52" y="28" width="32" height="32" rx="2" fill="#FDF8EE" />
              <rect x="56" y="32" width="24" height="5" rx="1" fill="#3A1A14" opacity="0.85" />
              <rect x="56" y="40" width="24" height="4" rx="1" fill="#3A1A14" opacity="0.7" />
              {/* Radar Mast */}
              <line x1="68" y1="10" x2="68" y2="28" stroke="#FDF8EE" strokeWidth="1.6" />
              <line x1="61" y1="15" x2="75" y2="15" stroke="#E3AE57" strokeWidth="1.5" />

              {/* Stacked Export Containers */}
              <rect x="90" y="46" width="32" height="14" rx="1.5" fill="#9E2A2B" stroke="#2B090E" strokeWidth="0.8" />
              <rect x="124" y="46" width="32" height="14" rx="1.5" fill="#D49B42" stroke="#2B090E" strokeWidth="0.8" />
              <rect x="158" y="46" width="32" height="14" rx="1.5" fill="#1F4E5F" stroke="#2B090E" strokeWidth="0.8" />
              <rect x="192" y="46" width="32" height="14" rx="1.5" fill="#7C1D26" stroke="#2B090E" strokeWidth="0.8" />
              <rect x="94" y="33" width="30" height="12" rx="1.5" fill="#E3B25C" stroke="#2B090E" strokeWidth="0.8" />
              <rect x="126" y="33" width="30" height="12" rx="1.5" fill="#2A5C6A" stroke="#2B090E" strokeWidth="0.8" />
              <rect x="158" y="33" width="30" height="12" rx="1.5" fill="#A63437" stroke="#2B090E" strokeWidth="0.8" />
              <rect x="190" y="33" width="28" height="12" rx="1.5" fill="#C98D32" stroke="#2B090E" strokeWidth="0.8" />
              <rect x="108" y="22" width="28" height="10" rx="1.5" fill="#F5E6C8" stroke="#2B090E" strokeWidth="0.8" />
              <rect x="138" y="22" width="28" height="10" rx="1.5" fill="#8C212A" stroke="#2B090E" strokeWidth="0.8" />
              <rect x="168" y="22" width="28" height="10" rx="1.5" fill="#D9A34A" stroke="#2B090E" strokeWidth="0.8" />

              {/* Main Hull */}
              <path
                d="M28 60 L256 60 L278 60 C271 75 262 84 246 86 L42 86 C33 84 29 73 28 60 Z"
                fill="url(#shipHullGrad)"
              />
              <path d="M32 67 L272 67" stroke="url(#shipDeckLine)" strokeWidth="2.2" opacity="0.9" />
              <path d="M38 82 L256 82" stroke="#C83E3B" strokeWidth="3.5" />
              <text x="148" y="77" textAnchor="middle" fill="#FCE7B2" fontSize="8.5" fontWeight="700" letterSpacing="2.2">
                UJAS GLOBAL
              </text>
            </svg>

            {/* Steady Subtle Foam Wake Line */}
            <div className="-mt-2.5 mx-auto w-[90%] h-2 rounded-full bg-gradient-to-r from-white/45 via-amber-100/60 to-white/75 blur-[2px]" />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

/**
 * Crisp Circular Country Flags matching UAE, UK, Germany, and Netherlands.
 */
const CircularCountryFlag: React.FC<{ id: CountryFlagId }> = ({ id }) => {
  const clipId = `flag-clip-${id}`;
  return (
    <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-[0_6px_12px_rgba(46,7,16,0.22)]" aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <circle cx="32" cy="32" r="29" />
        </clipPath>
        <linearGradient id={`flagGloss-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.45)" />
          <stop offset="48%" stopColor="rgba(255,255,255,0.04)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.16)" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {id === 'uae' && (
          <>
            <rect x="0" y="0" width="64" height="21.5" fill="#00732F" />
            <rect x="0" y="21.5" width="64" height="21" fill="#FFFFFF" />
            <rect x="0" y="42.5" width="64" height="21.5" fill="#111111" />
            <rect x="0" y="0" width="20" height="64" fill="#CE1126" />
          </>
        )}
        {id === 'uk' && (
          <>
            <rect x="0" y="0" width="64" height="64" fill="#012169" />
            <path d="M0 0 L64 64 M64 0 L0 64" stroke="#FFFFFF" strokeWidth="11" />
            <path d="M0 0 L64 64 M64 0 L0 64" stroke="#C8102E" strokeWidth="6" />
            <path d="M32 0 V64 M0 32 H64" stroke="#FFFFFF" strokeWidth="16" />
            <path d="M32 0 V64 M0 32 H64" stroke="#C8102E" strokeWidth="10" />
          </>
        )}
        {id === 'germany' && (
          <>
            <rect x="0" y="0" width="64" height="21.5" fill="#111111" />
            <rect x="0" y="21.5" width="64" height="21" fill="#DD0000" />
            <rect x="0" y="42.5" width="64" height="21.5" fill="#FFCE00" />
          </>
        )}
        {id === 'netherlands' && (
          <>
            <rect x="0" y="0" width="64" height="21.5" fill="#AE1C28" />
            <rect x="0" y="21.5" width="64" height="21" fill="#FFFFFF" />
            <rect x="0" y="42.5" width="64" height="21.5" fill="#21468B" />
          </>
        )}
        {id === 'usa' && (
          <>
            <rect x="0" y="0" width="64" height="64" fill="#FFFFFF" />
            {[0, 10, 20, 30, 40, 50, 60].map((y) => (
              <rect key={y} x="0" y={y} width="64" height="5" fill="#B22234" />
            ))}
            <rect x="0" y="0" width="32" height="35" fill="#3C3B6E" />
            <circle cx="9" cy="9" r="1.6" fill="#FFFFFF" />
            <circle cx="17" cy="9" r="1.6" fill="#FFFFFF" />
            <circle cx="25" cy="9" r="1.6" fill="#FFFFFF" />
            <circle cx="13" cy="17" r="1.6" fill="#FFFFFF" />
            <circle cx="21" cy="17" r="1.6" fill="#FFFFFF" />
            <circle cx="9" cy="25" r="1.6" fill="#FFFFFF" />
            <circle cx="17" cy="25" r="1.6" fill="#FFFFFF" />
            <circle cx="25" cy="25" r="1.6" fill="#FFFFFF" />
          </>
        )}
        {id === 'canada' && (
          <>
            <rect x="0" y="0" width="16" height="64" fill="#D80621" />
            <rect x="16" y="0" width="32" height="64" fill="#FFFFFF" />
            <rect x="48" y="0" width="16" height="64" fill="#D80621" />
            <path d="M32 16 L35 25 L43 24 L38 30 L41 37 L33 35 L32 46 L31 35 L23 37 L26 30 L21 24 L29 25 Z" fill="#D80621" />
          </>
        )}
        {id === 'saudi' && (
          <>
            <rect x="0" y="0" width="64" height="64" fill="#006C35" />
            <rect x="18" y="25" width="28" height="4" rx="2" fill="#FFFFFF" />
            <rect x="16" y="37" width="32" height="2.6" rx="1.3" fill="#FFFFFF" />
          </>
        )}
        {id === 'qatar' && (
          <>
            <rect x="0" y="0" width="64" height="64" fill="#8D1B3D" />
            <path d="M0 0 H22 L27 6 L22 12 L27 18 L22 24 L27 30 L22 36 L27 42 L22 48 L27 54 L22 60 L27 64 H0 Z" fill="#FFFFFF" />
          </>
        )}
        {id === 'singapore' && (
          <>
            <rect x="0" y="0" width="64" height="32" fill="#EF3340" />
            <rect x="0" y="32" width="64" height="32" fill="#FFFFFF" />
            <circle cx="21" cy="17" r="8" fill="#FFFFFF" />
            <circle cx="24" cy="17" r="7" fill="#EF3340" />
          </>
        )}
        {id === 'australia' && (
          <>
            <rect x="0" y="0" width="64" height="64" fill="#00008B" />
            <rect x="0" y="0" width="32" height="32" fill="#012169" />
            <path d="M0 0 L32 32 M32 0 L0 32" stroke="#FFFFFF" strokeWidth="5" />
            <path d="M16 0 V32 M0 16 H32" stroke="#FFFFFF" strokeWidth="7" />
            <path d="M16 0 V32 M0 16 H32" stroke="#C8102E" strokeWidth="4" />
            <circle cx="48" cy="18" r="2.2" fill="#FFFFFF" />
            <circle cx="52" cy="30" r="2.2" fill="#FFFFFF" />
            <circle cx="44" cy="34" r="2.2" fill="#FFFFFF" />
            <circle cx="49" cy="46" r="2.5" fill="#FFFFFF" />
            <circle cx="17" cy="46" r="4" fill="#FFFFFF" />
          </>
        )}
        {id === 'kenya' && (
          <>
            <rect x="0" y="0" width="64" height="19" fill="#111111" />
            <rect x="0" y="19" width="64" height="3" fill="#FFFFFF" />
            <rect x="0" y="22" width="64" height="20" fill="#BB0000" />
            <rect x="0" y="42" width="64" height="3" fill="#FFFFFF" />
            <rect x="0" y="45" width="64" height="19" fill="#006600" />
          </>
        )}
        {id === 'japan' && (
          <>
            <rect x="0" y="0" width="64" height="64" fill="#FFFFFF" />
            <circle cx="32" cy="32" r="14" fill="#BC002D" />
          </>
        )}
        <circle cx="32" cy="32" r="29" fill={`url(#flagGloss-${id})`} />
      </g>
      <circle cx="32" cy="32" r="29" fill="none" stroke="rgba(201,162,75,0.65)" strokeWidth="1.5" />
    </svg>
  );
};

/**
 * Faded Antique-Gold World Map Backdrop with Animated Shipping Route Arcs
 */
const ExportWorldMapBackdrop: React.FC = () => (
  <svg
    viewBox="0 0 640 280"
    fill="none"
    aria-hidden="true"
    className="pointer-events-none select-none w-full h-full opacity-55"
  >
    {/* Subtle Continent Silhouettes */}
    <g fill="#D7B47B" fillOpacity="0.24">
      {/* North America */}
      <path d="M48 48 C78 34 134 38 158 58 C176 74 156 106 132 122 C110 134 94 128 84 110 C68 94 42 74 48 48 Z" />
      {/* South America */}
      <path d="M138 148 C158 142 184 162 182 192 C178 218 156 244 142 238 C132 222 126 176 138 148 Z" />
      {/* Europe */}
      <path d="M274 44 C308 34 352 40 364 62 C368 82 338 98 302 96 C280 94 264 68 274 44 Z" />
      {/* Africa */}
      <path d="M280 108 C316 102 356 118 364 148 C370 184 342 226 318 228 C298 222 276 164 280 108 Z" />
      {/* Asia & India */}
      <path d="M368 44 C434 30 518 42 548 76 C562 98 538 134 494 140 C464 142 448 164 428 166 C410 164 398 134 374 122 C356 108 352 64 368 44 Z" />
      {/* Australia */}
      <path d="M498 184 C528 176 562 188 564 214 C562 232 528 242 504 232 C490 222 486 196 498 184 Z" />
    </g>

    {/* Animated Golden Maritime Trade Arcs from Gujarat, India (426, 134) */}
    {[
      { d: 'M426 134 Q388 108 358 124', delay: '0s' },   // UAE
      { d: 'M426 134 Q366 64 316 74', delay: '0.6s' },    // Germany / NL
      { d: 'M426 134 Q352 46 286 64', delay: '1.2s' },    // UK
    ].map((arc, idx) => (
      <g key={idx}>
        <path
          d={arc.d}
          stroke="#C29043"
          strokeOpacity="0.45"
          strokeWidth="1.4"
          strokeDasharray="4 4"
        />
        <circle r="3.2" fill="#A8742A">
          <animateMotion dur="4.2s" begin={arc.delay} repeatCount="indefinite" path={arc.d} />
        </circle>
      </g>
    ))}

    {/* Origin Hub Pulse: Gujarat, India */}
    <circle cx="426" cy="134" r="6" fill="#C99846" fillOpacity="0.28">
      <animate attributeName="r" values="4;11;4" dur="2.8s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.5;0;0.5" dur="2.8s" repeatCount="indefinite" />
    </circle>
    <circle cx="426" cy="134" r="3" fill="#8B1E2D" />
  </svg>
);

export const ExportConnectSection: React.FC<{ hideConnect?: boolean }> = ({
  hideConnect = false,
}) => {
  const { siteConfig: SITE_CONFIG, products } = useSiteData();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [enquiryType, setEnquiryType] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // In-place Export Quote drawer/form state
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteSent, setQuoteSent] = useState(false);
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [quoteForm, setQuoteForm] = useState({
    company: '',
    contact: '',
    email: '',
    phone: '',
    country: '',
    port: '',
    product: 'UJAS Chakki Fresh Atta',
    container: '20ft Container (FCL)',
    notes: '',
  });

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteForm.company.trim() || !quoteForm.email.trim() || !quoteForm.country.trim()) return;
    setQuoteLoading(true);
    try {
      await ujasApi.submitEnquiry({
        enquiry_type: 'export',
        name: quoteForm.contact.trim() || quoteForm.company.trim(),
        company: quoteForm.company.trim(),
        email: quoteForm.email.trim(),
        phone: quoteForm.phone.trim(),
        country: quoteForm.country.trim(),
        product_interest: `${quoteForm.product} (${quoteForm.container})`,
        message: [
          quoteForm.port ? `Destination Port: ${quoteForm.port}` : '',
          `Container: ${quoteForm.container}`,
          quoteForm.notes.trim(),
        ]
          .filter(Boolean)
          .join(' | '),
      });
    } catch {
      // Keep UI responsive
    } finally {
      setQuoteLoading(false);
    }
    setQuoteSent(true);
  };

  const ptrX = useMotionValue(0);
  const ptrY = useMotionValue(0);
  const smoothX = useSpring(ptrX, { stiffness: 70, damping: 22 });
  const smoothY = useSpring(ptrY, { stiffness: 70, damping: 22 });

  const portX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const portY = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !enquiryType) return;
    try {
      await ujasApi.submitEnquiry({
        enquiry_type: enquiryType,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        product_interest: `${enquiryType} Enquiry`,
        message: message.trim(),
      });
    } catch {
      // keep UI responsive
    }
    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setEnquiryType('');
    setMessage('');
  };

  return (
    <section
      aria-label="Export Enquiries and Let's Connect"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative overflow-hidden bg-parchment"
    >
      {/* ===================================================================
          TOP BAND: EXPORT ENQUIRIES (Tall, Sweeping Non-Square Sunset Port)
      =================================================================== */}
      <div className="relative z-10 py-6 sm:py-8">
        <div className="relative w-full grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[360px] lg:min-h-[395px] xl:min-h-[430px]">
          {/* Left Non-Square Feathered 4K Sunset Container Port & Cargo Ship */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-6 min-h-[240px] sm:min-h-[300px] lg:min-h-full overflow-hidden"
          >
            {/* Curved organic feather mask on desktop (full-bleed bottom-soft on mobile/tablet) */}
            <div
              className="relative w-full h-full overflow-hidden [mask-image:linear-gradient(180deg,rgba(0,0,0,1)_0%,rgba(0,0,0,1)_82%,transparent_100%)] lg:[mask-image:linear-gradient(90deg,rgba(0,0,0,1)_0%,rgba(0,0,0,1)_68%,rgba(0,0,0,0.48)_85%,transparent_98%)]"
            >
              <motion.div
                style={{ x: portX, y: portY }}
                className="absolute -inset-2 will-change-transform"
              >
                <img
                  src={exportPortHd}
                  alt="Loaded ocean container ship at golden sunset port shipping UJAS wheat products worldwide"
                  className="w-full h-full object-cover object-center story-photo-breathe"
                />
              </motion.div>

              {/* Animated Solar Corona Glow over Port Sunset Sun */}
              <div
                aria-hidden="true"
                className="hero-sun-corona pointer-events-none absolute left-[88%] top-[40%] w-[240px] h-[240px] rounded-full mix-blend-screen"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,242,192,0.52) 0%, rgba(255,186,82,0.24) 36%, transparent 72%)',
                }}
              />
            </div>
          </motion.div>

          {/* Right: Export Enquiries Copy, World Map, 4 Circular Flags & Quote CTA */}
          <div className="relative lg:col-span-6 flex items-center px-6 py-10 sm:px-10 lg:pl-0 lg:pr-10 xl:pr-14 overflow-hidden">
            {/* Animated Antique-Gold World Map Backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[-2%] top-[-4%] w-[78%] sm:w-[68%] h-[92%] z-0"
            >
              <ExportWorldMapBackdrop />
            </div>

            <div className="relative z-10 w-full">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#CFA362]/55 bg-[#FFF8EB]/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#6A2E14] shadow-sm mb-2.5">
                  <Globe2 className="w-3.5 h-3.5 text-[#B4762C] animate-spin" style={{ animationDuration: '14s' }} />
                  <span>Worldwide Export · All Countries Covered</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-4 w-full min-w-0">
                  <h2 className="font-serif-royal font-semibold text-[36px] sm:text-[44px] xl:text-[50px] leading-[1.04] text-[#481215] shrink-0">
                    Export Enquiries
                  </h2>

                  {/* Single Responsive Cargo Ship Moving Smoothly Inside Container Width */}
                  <AnimatedCargoShip />
                </div>

                <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.52] text-[#4A2B21]/92 max-w-2xl">
                  Partner with UJAS for export-grade Indian wheat products shipped across every continent.
                  <span className="block mt-0.5">
                    We export worldwide to all countries — UAE, UK, USA, Germany, Netherlands, Singapore, Australia &amp; beyond.
                  </span>
                </p>
              </motion.div>

              {/* Infinite Circular Flag + Country Name Marquee & Get Export Quote CTA */}
              <div className="mt-7 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
                <div className="relative flex-1 min-w-0 overflow-hidden py-1">
                  {/* Soft horizontal fade edges */}
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-6 z-10 bg-gradient-to-r from-[#FDF7EB] to-transparent" />
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-6 z-10 bg-gradient-to-l from-[#FDF7EB] to-transparent" />

                  <motion.div
                    animate={{ x: ['0%', '-50%'] }}
                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                    className="flex w-max items-center"
                  >
                    {[...EXPORT_MARKETS, ...EXPORT_MARKETS].map((m, idx) => (
                      <div
                        key={`${m.id}-${idx}`}
                        className="relative flex flex-col items-center text-center px-5 sm:px-6 group shrink-0"
                      >
                        {idx > 0 && (
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-1 bottom-1 w-px bg-gradient-to-b from-transparent via-[#CFA362]/75 to-transparent"
                          />
                        )}
                        <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-110">
                          <CircularCountryFlag id={m.id} />
                        </div>
                        <span className="mt-2 text-[13px] font-semibold text-[#3F2318] whitespace-nowrap">
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                </div>

                {/* Golden Pill CTA — Opens In-Place Export Quote Form */}
                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setQuoteOpen((prev) => !prev);
                      setQuoteSent(false);
                    }}
                    className="hero-cta-pill group relative overflow-hidden inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[14.5px] font-semibold whitespace-nowrap cursor-pointer"
                  >
                    <Ship className="relative z-10 w-4 h-4" aria-hidden="true" />
                    <span className="relative z-10">
                      {quoteOpen ? 'Send Export Inquiry' : 'Get Export Quote'}
                    </span>
                    <ArrowRight
                      className={`relative z-10 w-4 h-4 transition-transform duration-300 ${
                        quoteOpen ? 'rotate-90' : 'group-hover:translate-x-1'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                    />
                  </button>
                </div>
              </div>

              {/* In-Place Animated Export Quote Form */}
              <AnimatePresence>
                {quoteOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -12 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -12 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-6 rounded-2xl border border-[#CFA362]/55 bg-[#FFFDF9]/95 p-5 sm:p-6 shadow-[0_18px_42px_rgba(72,18,21,0.14)] backdrop-blur-md">
                      <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#E5D3B3]/70">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#4A151B] text-[#F5D38E]">
                            <Ship className="w-4 h-4" />
                          </span>
                          <div>
                            <h3 className="font-serif-royal text-lg font-semibold text-[#481215]">
                              Instant Worldwide Export Quote
                            </h3>
                            <p className="text-xs text-[#6B4A35]">
                              FOB / CIF / CNF · 20ft &amp; 40ft Containers · Global Port Delivery
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setQuoteOpen(false)}
                          aria-label="Close export quote form"
                          className="rounded-lg p-1.5 text-[#7A5942] hover:bg-[#F5E9D3] hover:text-[#481215] transition-colors cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      {quoteSent ? (
                        <div className="py-6 text-center space-y-2.5">
                          <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
                          <h4 className="font-serif-royal text-xl font-semibold text-[#481215]">
                            Export Quote Request Received
                          </h4>
                          <p className="text-xs sm:text-sm text-[#4A2B21]/85 max-w-md mx-auto">
                            Our export desk will prepare FOB/CIF pricing and shipping schedule for{' '}
                            <span className="font-semibold">{quoteForm.country}</span> within 24 hours.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setQuoteSent(false);
                              setQuoteForm({
                                company: '',
                                contact: '',
                                email: '',
                                phone: '',
                                country: '',
                                port: '',
                                product: 'UJAS Chakki Fresh Atta',
                                container: '20ft Container (FCL)',
                                notes: '',
                              });
                            }}
                            className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#4A151B] px-5 py-2 text-xs font-semibold text-white hover:bg-[#611B23] cursor-pointer"
                          >
                            Send Another Quote
                          </button>
                        </div>
                      ) : (
                        <form onSubmit={handleQuoteSubmit} className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            required
                            placeholder="Company / Importer Name *"
                            value={quoteForm.company}
                            onChange={(e) => setQuoteForm((p) => ({ ...p, company: e.target.value }))}
                            className="h-10 rounded-lg border border-[#DEC9A8] bg-white px-3.5 text-xs sm:text-sm text-[#3A1E15] placeholder:text-[#8A6D57] focus:border-[#B9853E] focus:outline-none"
                          />
                          <input
                            type="text"
                            required
                            placeholder="Contact Person *"
                            value={quoteForm.contact}
                            onChange={(e) => setQuoteForm((p) => ({ ...p, contact: e.target.value }))}
                            className="h-10 rounded-lg border border-[#DEC9A8] bg-white px-3.5 text-xs sm:text-sm text-[#3A1E15] placeholder:text-[#8A6D57] focus:border-[#B9853E] focus:outline-none"
                          />
                          <input
                            type="email"
                            required
                            placeholder="Business Email *"
                            value={quoteForm.email}
                            onChange={(e) => setQuoteForm((p) => ({ ...p, email: e.target.value }))}
                            className="h-10 rounded-lg border border-[#DEC9A8] bg-white px-3.5 text-xs sm:text-sm text-[#3A1E15] placeholder:text-[#8A6D57] focus:border-[#B9853E] focus:outline-none"
                          />
                          <input
                            type="tel"
                            required
                            placeholder="Phone / WhatsApp *"
                            value={quoteForm.phone}
                            onChange={(e) => setQuoteForm((p) => ({ ...p, phone: e.target.value }))}
                            className="h-10 rounded-lg border border-[#DEC9A8] bg-white px-3.5 text-xs sm:text-sm text-[#3A1E15] placeholder:text-[#8A6D57] focus:border-[#B9853E] focus:outline-none"
                          />
                          <input
                            type="text"
                            required
                            placeholder="Destination Country (All Countries) *"
                            value={quoteForm.country}
                            onChange={(e) => setQuoteForm((p) => ({ ...p, country: e.target.value }))}
                            className="h-10 rounded-lg border border-[#DEC9A8] bg-white px-3.5 text-xs sm:text-sm text-[#3A1E15] placeholder:text-[#8A6D57] focus:border-[#B9853E] focus:outline-none"
                          />
                          <input
                            type="text"
                            placeholder="Destination Port (e.g. Jebel Ali, Felixstowe)"
                            value={quoteForm.port}
                            onChange={(e) => setQuoteForm((p) => ({ ...p, port: e.target.value }))}
                            className="h-10 rounded-lg border border-[#DEC9A8] bg-white px-3.5 text-xs sm:text-sm text-[#3A1E15] placeholder:text-[#8A6D57] focus:border-[#B9853E] focus:outline-none"
                          />
                          <select
                            aria-label="Export Product"
                            value={quoteForm.product}
                            onChange={(e) => setQuoteForm((p) => ({ ...p, product: e.target.value }))}
                            className="h-10 rounded-lg border border-[#DEC9A8] bg-white px-3 text-xs sm:text-sm text-[#3A1E15] focus:border-[#B9853E] focus:outline-none"
                          >
                            {products.map((prod) => (
                              <option key={prod.slug || prod.name} value={prod.name}>
                                {prod.name}
                              </option>
                            ))}
                            <option value="All UJAS Products (Mixed Container)">
                              All UJAS Products (Mixed Container)
                            </option>
                          </select>
                          <select
                            aria-label="Container Size"
                            value={quoteForm.container}
                            onChange={(e) => setQuoteForm((p) => ({ ...p, container: e.target.value }))}
                            className="h-10 rounded-lg border border-[#DEC9A8] bg-white px-3 text-xs sm:text-sm text-[#3A1E15] focus:border-[#B9853E] focus:outline-none"
                          >
                            <option value="20ft Container (FCL)">20ft Container (FCL)</option>
                            <option value="40ft Container (FCL)">40ft Container (FCL)</option>
                            <option value="LCL / Trial Shipment">LCL / Trial Shipment</option>
                            <option value="Private Label / OEM Bulk">Private Label / OEM Bulk</option>
                          </select>
                          <textarea
                            rows={2}
                            placeholder="Pack sizes (1 kg, 5 kg, 10 kg, 50 kg), Incoterms (FOB/CIF) or custom notes"
                            value={quoteForm.notes}
                            onChange={(e) => setQuoteForm((p) => ({ ...p, notes: e.target.value }))}
                            className="sm:col-span-2 rounded-lg border border-[#DEC9A8] bg-white px-3.5 py-2 text-xs sm:text-sm text-[#3A1E15] placeholder:text-[#8A6D57] focus:border-[#B9853E] focus:outline-none resize-none"
                          />
                          <div className="sm:col-span-2 flex items-center justify-end gap-3 pt-1">
                            <button
                              type="button"
                              onClick={() => setQuoteOpen(false)}
                              className="rounded-full px-4 py-2 text-xs font-semibold text-[#6B4A35] hover:bg-[#F5E9D3] cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              disabled={quoteLoading}
                              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#4A151B] via-[#5E1A22] to-[#3B0F14] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md hover:brightness-110 transition-all cursor-pointer disabled:opacity-60"
                            >
                              <span>{quoteLoading ? 'Submitting...' : 'Request Export Quote'}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================
          BOTTOM BAND: LET'S CONNECT (Generous Height + Swaying Wheat + Form)
      =================================================================== */}
      {!hideConnect && (
        <div className="relative z-10 py-14 sm:py-16 lg:py-20">
          {/* Left Edge Swaying Golden Wheat Stalks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-8%] left-[-3%] sm:left-[-1.5%] w-[120px] sm:w-[155px] lg:w-[175px] opacity-90 z-10 hidden md:block"
          >
            <img
              src={heroWheatLeft}
              alt=""
              className="w-full h-auto hero-wheat-sway drop-shadow-[0_10px_18px_rgba(62,34,12,0.2)]"
            />
          </div>

          <div className="relative z-20 w-[90%] mx-auto lg:pl-[8%]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-3 space-y-3.5"
            >
              <h2 className="font-serif-royal font-semibold text-[40px] sm:text-[46px] xl:text-[50px] leading-[1.02] text-[#481215]">
                Let&apos;s
                <span className="block">Connect</span>
              </h2>
              <p className="text-[14px] sm:text-[15px] leading-[1.52] text-[#4A2B21]/90 max-w-[260px]">
                For distributor, retail, bulk or export enquiries, get in touch with our team.
              </p>
            </motion.div>

            {/* Center Interactive Enquiry Form */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.68, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              {submitted ? (
                <div className="rounded-2xl bg-[#FFFCF5] border border-[#C9A24B]/70 p-8 text-center shadow-lg">
                  <CheckCircle2 className="w-11 h-11 text-[#1F4023] mx-auto" />
                  <h3 className="font-serif-royal text-2xl font-semibold text-[#481215] mt-3">
                    Enquiry Received
                  </h3>
                  <p className="mt-2 text-sm text-[#4A2B21]/85">
                    Thank you for reaching out to Araxxa Foods. Our team will respond shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-maroon-pill mt-5 rounded-full px-6 py-2 text-xs font-semibold"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input
                      type="text"
                      required
                      aria-label="Name"
                      placeholder="Name *"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-lg bg-[#FFFCF6]/95 border border-[#D4B57E]/75 px-4 py-3 text-sm text-[#3A1A12] placeholder-[#7B6052] shadow-sm focus:border-[#8B1E2D] focus:outline-none transition-colors"
                    />
                    <input
                      type="email"
                      required
                      aria-label="Email"
                      placeholder="Email *"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-lg bg-[#FFFCF6]/95 border border-[#D4B57E]/75 px-4 py-3 text-sm text-[#3A1A12] placeholder-[#7B6052] shadow-sm focus:border-[#8B1E2D] focus:outline-none transition-colors"
                    />
                    <input
                      type="tel"
                      required
                      aria-label="Phone Number"
                      placeholder="Phone Number *"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-lg bg-[#FFFCF6]/95 border border-[#D4B57E]/75 px-4 py-3 text-sm text-[#3A1A12] placeholder-[#7B6052] shadow-sm focus:border-[#8B1E2D] focus:outline-none transition-colors"
                    />
                    <div className="relative">
                      <select
                        required
                        aria-label="Enquiry Type"
                        value={enquiryType}
                        onChange={(e) => setEnquiryType(e.target.value)}
                        className="w-full appearance-none rounded-lg bg-[#FFFCF6]/95 border border-[#D4B57E]/75 px-4 py-3 pr-9 text-sm text-[#3A1A12] shadow-sm focus:border-[#8B1E2D] focus:outline-none transition-colors"
                      >
                        <option value="" disabled>
                          Enquiry Type *
                        </option>
                        <option value="distributor">Distributor / Dealership</option>
                        <option value="bulk">Bulk / B2B Supply</option>
                        <option value="export">Export Enquiry</option>
                        <option value="retail">Retail / General</option>
                      </select>
                      <ChevronDown
                        className="pointer-events-none w-4 h-4 text-[#7B6052] absolute right-3 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <textarea
                    rows={3}
                    aria-label="Message"
                    placeholder="Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-lg bg-[#FFFCF6]/95 border border-[#D4B57E]/75 px-4 py-3 text-sm text-[#3A1A12] placeholder-[#7B6052] shadow-sm focus:border-[#8B1E2D] focus:outline-none transition-colors resize-none"
                  />

                  <button
                    type="submit"
                    className="btn-maroon-pill group w-full rounded-full py-3.5 px-6 text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Submit Enquiry</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#EBCB8B] transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </form>
              )}
            </motion.div>

            {/* Right Contact Details with Circular Gold Medallions */}
            <motion.div
              initial={{ opacity: 0, x: 22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.68, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 space-y-5 lg:pl-4"
            >
              <a
                href={`tel:${SITE_CONFIG.phonePrimaryRaw}`}
                className="group flex items-center gap-4 text-[#3A1A12] hover:text-[#8B1E2D] transition-colors"
              >
                <span className="w-11 h-11 rounded-full bg-gradient-to-b from-[#CFA252] to-[#9E6E24] text-[#FFF9EB] flex items-center justify-center shadow-md shrink-0 transition-transform duration-300 group-hover:scale-110">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-[15px] font-medium">{SITE_CONFIG.phonePrimary}</span>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.primaryEmail}`}
                className="group flex items-center gap-4 text-[#3A1A12] hover:text-[#8B1E2D] transition-colors"
              >
                <span className="w-11 h-11 rounded-full bg-gradient-to-b from-[#CFA252] to-[#9E6E24] text-[#FFF9EB] flex items-center justify-center shadow-md shrink-0 transition-transform duration-300 group-hover:scale-110">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-[15px] font-medium">{SITE_CONFIG.primaryEmail}</span>
              </a>

              <a
                href={SITE_CONFIG.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 text-[#3A1A12] hover:text-[#8B1E2D] transition-colors"
              >
                <span className="w-11 h-11 rounded-full bg-gradient-to-b from-[#CFA252] to-[#9E6E24] text-[#FFF9EB] flex items-center justify-center shadow-md shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-[14.5px] leading-snug font-medium">
                  Araxxa Foods Private Limited
                  <span className="block text-[#5A392B]">Bavla, Ahmedabad,</span>
                  <span className="block text-[#5A392B]">Gujarat, India</span>
                </span>
              </a>
            </motion.div>
          </div>
        </div>
        </div>
      )}
    </section>
  );
};

