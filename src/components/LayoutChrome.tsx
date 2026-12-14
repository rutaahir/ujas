import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUp,
  ChevronDown,
  Download,
  Globe2,
  Instagram,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Search,
  X,
} from 'lucide-react';
import { PRODUCTS } from '../data/siteData';
import { useSiteData } from '../context/SiteDataContext';
import { UjasLogo } from './Ornaments';
import ujasOfficialLogo from '../assets/images/ujas-logo.png';

/**
 * Royal Gold Arch Preloader (auto-skips on ?autostart=1 or prefers-reduced-motion)
 */
export const Preloader: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [progress, setProgress] = useState(0);
  const [splitting, setSplitting] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (params.get('autostart') === '1' || reduced) {
      onDone();
      return;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 1350;

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      // Smooth ease-out curve so progress feels natural and fluid
      const eased = 1 - Math.pow(1 - elapsed, 2.2);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);
      if (elapsed < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setSplitting(true);
        window.setTimeout(onDone, 520);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onDone]);

  const circumference = 2 * Math.PI * 76;
  const ringOffset = circumference - (circumference * progress) / 100;

  return (
    <div
      aria-label="Loading UJAS by Araxxa Foods"
      className={`fixed inset-0 z-[90] flex items-center justify-center overflow-hidden transition-opacity duration-500 ${
        splitting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Left & Right Royal Maroon Split Curtains */}
      <div
        className={`absolute inset-y-0 left-0 w-1/2 bg-gradient-to-br from-[#2B060F] via-[#3C0B16] to-[#23050C] border-r border-[#D9B26A]/35 transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          splitting ? '-translate-x-full' : 'translate-x-0'
        }`}
      />
      <div
        className={`absolute inset-y-0 right-0 w-1/2 bg-gradient-to-bl from-[#2B060F] via-[#3C0B16] to-[#23050C] border-l border-[#D9B26A]/35 transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          splitting ? 'translate-x-full' : 'translate-x-0'
        }`}
      />

      {/* Ambient Golden Glow + Floating Wheat-Dust Motes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(235, 203, 139, 0.22) 0%, rgba(201, 162, 75, 0.06) 35%, transparent 68%)',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { left: '18%', top: '28%', size: 4, delay: 0 },
          { left: '32%', top: '72%', size: 3, delay: 0.3 },
          { left: '68%', top: '24%', size: 4, delay: 0.5 },
          { left: '80%', top: '66%', size: 3, delay: 0.2 },
          { left: '48%', top: '16%', size: 3.5, delay: 0.4 },
          { left: '54%', top: '82%', size: 4, delay: 0.1 },
        ].map((m, i) => (
          <motion.span
            key={i}
            style={{ left: m.left, top: m.top, width: m.size, height: m.size }}
            animate={{ y: [0, -18, 0], opacity: [0.2, 0.85, 0.2], scale: [0.9, 1.3, 0.9] }}
            transition={{ duration: 2.6, repeat: Infinity, delay: m.delay, ease: 'easeInOut' }}
            className="absolute rounded-full bg-[#F2D591] blur-[0.5px]"
          />
        ))}
      </div>

      {/* Center Luxury Orbital Crest & Official UJAS Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center gap-6 text-center px-6"
      >
        <div className="relative flex items-center justify-center w-48 h-48 sm:w-52 sm:h-52">
          {/* Outer Counter-Rotating Dashed Gold Orbit */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: -360 }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border border-dashed border-[#EBCB8B]/35"
          />

          {/* Inner Rotating Filigree Accent Ring */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-2.5 rounded-full border border-dotted border-[#D9B26A]/50"
          />

          {/* Progress Ring SVG */}
          <svg viewBox="0 0 176 176" className="w-full h-full -rotate-90 drop-shadow-[0_0_18px_rgba(235,203,139,0.28)]" aria-hidden="true">
            <defs>
              <linearGradient id="loaderGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF2C6" />
                <stop offset="50%" stopColor="#EBCB8B" />
                <stop offset="100%" stopColor="#B8832E" />
              </linearGradient>
            </defs>
            <circle
              cx="88"
              cy="88"
              r="76"
              stroke="rgba(235, 203, 139, 0.16)"
              strokeWidth="2.5"
              fill="none"
            />
            <circle
              cx="88"
              cy="88"
              r="76"
              stroke="url(#loaderGoldGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={ringOffset}
              fill="none"
            />
          </svg>

          {/* Center Glowing Official UJAS Logo Medallion */}
          <motion.div
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-gradient-to-b from-[#FFFDF8] to-[#F6E6C6] border-2 border-[#D9B26A] shadow-[0_12px_36px_rgba(0,0,0,0.45),inset_0_2px_10px_rgba(255,255,255,0.9)] flex items-center justify-center p-4"
          >
            <img
              src={ujasOfficialLogo}
              alt="UJAS Premium Quality Logo"
              className="w-full h-auto object-contain"
            />
          </motion.div>
        </div>

        {/* Brand Attribution & Animated Progress Bar */}
        <div className="space-y-2.5 w-60 sm:w-64">
          <p className="font-serif-royal italic text-xl sm:text-2xl text-[#F5DEB0] tracking-wide">
            The Goodness of Every Grain
          </p>
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D9B26A]/85">
            A Brand by Araxxa Foods
          </p>

          {/* Sleek Golden Progress Bar */}
          <div className="pt-1">
            <div className="h-1.5 w-full rounded-full bg-[#4B1220] overflow-hidden border border-[#C9A24B]/30">
              <div
                style={{ width: `${progress}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#B8832E] via-[#F2D591] to-[#FFF2C6] transition-[width] duration-75"
              />
            </div>
            <div className="mt-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#EBCB8B] tabular-nums">
              {progress}%
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

/**
 * Gold-bordered maroon curtain wipe between route changes
 */
export const PageTransitionCurtain: React.FC<{ active: boolean }> = ({ active }) => (
  <div
    aria-hidden="true"
    className={`fixed inset-0 z-[75] pointer-events-none bg-royal-maroon border-y-2 border-[#D9B26A] transition-all duration-300 ${
      active ? 'opacity-95 scale-y-100' : 'opacity-0 scale-y-0'
    }`}
    style={{ transformOrigin: 'top center' }}
  />
);

/**
 * Top gold scroll progress bar
 */
export const ScrollProgressBar: React.FC<{ progress: number }> = ({ progress }) => (
  <div
    aria-hidden="true"
    className="fixed top-0 left-0 right-0 h-[3px] z-[70] pointer-events-none bg-transparent"
  >
    <div
      className="h-full bg-gradient-to-r from-[#EBCB8B] via-[#C9A24B] to-[#FFF1CE] transition-[width] duration-75"
      style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
    />
  </div>
);

/**
 * Custom gold wheat-grain dot + trailing ring cursor (disabled on touch devices)
 */
export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setEnabled(true);

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let hovering = false;
    let rafId = 0;

    const loop = () => {
      rx += (mx - rx) * 0.22;
      ry += (my - ry) * 0.22;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx - 4}px, ${my - 4}px, 0)`;
      }
      if (ringRef.current) {
        const scale = hovering ? 1.55 : 1;
        ringRef.current.style.transform = `translate3d(${rx - 15}px, ${ry - 15}px, 0) scale(${scale})`;
      }
      if (Math.abs(mx - rx) > 0.25 || Math.abs(my - ry) > 0.25) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const target = e.target as HTMLElement | null;
      hovering = Boolean(target?.closest('a, button, input, select, textarea, [role="button"]'));
      if (!rafId) {
        rafId = requestAnimationFrame(loop);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#EBCB8B] pointer-events-none z-[85] mix-blend-difference"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-[30px] h-[30px] rounded-full border border-[#C9A24B]/70 pointer-events-none z-[84] transition-opacity duration-200"
      />
    </>
  );
};

const ABOUT_DROPDOWN_ITEMS = [
  { label: 'Our Story', href: '#/about', desc: 'Company overview since 2016' },
  { label: 'Our Team', href: '#/team', desc: 'Directors & leadership' },
  { label: 'Recognition & Certifications', href: '#/recognition', desc: 'MCA, GST & factory compliance' },
  { label: 'Infrastructure', href: '#/infrastructure', desc: 'Bavla milling plant & in-house QC' },
];

export const Header: React.FC<{
  activeNav: string;
  scrolled: boolean;
  onOpenEnquiry: (defaultProduct?: string) => void;
  onOpenSearch: () => void;
}> = ({ activeNav, scrolled, onOpenEnquiry, onOpenSearch }) => {
  const { siteConfig: SITE_CONFIG, products: siteProducts } = useSiteData();
  const navProducts = siteProducts.length > 0 ? siteProducts : PRODUCTS;
  const [openDropdown, setOpenDropdown] = useState<'about' | 'products' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<'about' | 'products' | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const closeAllMenus = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[95] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#EBCB8B] focus:text-[#2E0710] focus:font-semibold"
      >
        Skip to main content
      </a>

      <header
        ref={headerRef}
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 py-3 ${
          scrolled
            ? 'bg-[#FAF4E6]/96 backdrop-blur-md shadow-[0_10px_30px_-14px_rgba(27,53,44,0.18)] border-b border-[#C9A24B]/40'
            : 'bg-[#FAF4E6] border-b border-[#C9A24B]/25'
        }`}
      >
        <div className="w-[90%] mx-auto flex items-center justify-between gap-4">
          {/* Brand Logo (Transparent / No Background) */}
          <a
            href="#/home"
            onClick={closeAllMenus}
            aria-label="UJAS by Araxxa Foods Home"
            className="shrink-0 focus-visible:outline-[#9E6B1E]"
          >
            <UjasLogo size="md" lightText={false} showAttribution noBg />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-5 text-[13px] font-semibold text-[#4A0E1A]">
            <a
              href="#/home"
              data-active={activeNav === 'home'}
              onClick={closeAllMenus}
              className="hover:text-[#9E6B1E] transition-colors whitespace-nowrap shrink-0 py-1 data-[active=true]:text-[#9E6B1E] data-[active=true]:border-b-2 data-[active=true]:border-[#C9A24B]"
            >
              Home
            </a>

            {/* About Us Direct Link (All-in-One Page) */}
            <a
              href="#/about"
              onClick={closeAllMenus}
              data-active={activeNav === 'about'}
              className="hover:text-[#9E6B1E] transition-colors whitespace-nowrap shrink-0 py-1 data-[active=true]:text-[#9E6B1E] data-[active=true]:border-b-2 data-[active=true]:border-[#C9A24B]"
            >
              About Us
            </a>

            {/* Products Link + Hover Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('products')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <a
                href="#/products"
                onClick={closeAllMenus}
                aria-expanded={openDropdown === 'products'}
                aria-haspopup="menu"
                data-active={activeNav === 'products'}
                className="inline-flex items-center gap-1 hover:text-[#9E6B1E] transition-colors whitespace-nowrap shrink-0 py-1 data-[active=true]:text-[#9E6B1E] data-[active=true]:border-b-2 data-[active=true]:border-[#C9A24B]"
              >
                Products
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#9E6B1E] transition-transform duration-200 ${
                    openDropdown === 'products' ? 'rotate-180' : ''
                  }`}
                />
              </a>

              {openDropdown === 'products' && (
                <div
                  role="menu"
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[580px] z-50"
                >
                  <div className="rounded-xl bg-[#FFFDF8] border border-[#C9A24B]/45 shadow-2xl p-3.5">
                    <a
                      role="menuitem"
                      href="#/products"
                      onClick={closeAllMenus}
                      className="flex items-center justify-between rounded-lg px-3.5 py-2.5 mb-3 bg-[#4A0E1A] text-[#FBF5E8] font-semibold text-sm hover:bg-[#6B1426] transition-colors"
                    >
                      <span>All Products ({navProducts.length} Wheat Essentials)</span>
                      <span aria-hidden="true">→</span>
                    </a>
                    <div className="grid grid-cols-2 gap-x-3">
                      <div className="flex flex-col gap-1 pr-1.5">
                        {navProducts.slice(0, Math.ceil(navProducts.length / 2)).map((p) => (
                          <a
                            key={p.slug}
                            role="menuitem"
                            href={`#/product/${p.slug}`}
                            onClick={closeAllMenus}
                            className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 hover:bg-[#F7EFE0] transition-colors"
                          >
                            <span className="text-[13px] font-medium text-[#4A0E1A] truncate">
                              {p.displayTitle || p.name}
                            </span>
                            <span className="text-[10.5px] text-[#9E6B1E] shrink-0">{p.category}</span>
                          </a>
                        ))}
                      </div>
                      <div className="flex flex-col gap-1 border-l border-[#C9A24B]/35 pl-3">
                        {navProducts.slice(Math.ceil(navProducts.length / 2)).map((p) => (
                          <a
                            key={p.slug}
                            role="menuitem"
                            href={`#/product/${p.slug}`}
                            onClick={closeAllMenus}
                            className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 hover:bg-[#F7EFE0] transition-colors"
                          >
                            <span className="text-[13px] font-medium text-[#4A0E1A] truncate">
                              {p.displayTitle || p.name}
                            </span>
                            <span className="text-[10.5px] text-[#9E6B1E] shrink-0">{p.category}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {[
              { label: 'Quality', href: '#/quality', key: 'quality' },
              { label: 'Contact Us', href: '#/contact', key: 'contact' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-active={activeNav === link.key}
                onClick={closeAllMenus}
                className="hover:text-[#9E6B1E] transition-colors whitespace-nowrap shrink-0 py-1 data-[active=true]:text-[#9E6B1E] data-[active=true]:border-b-2 data-[active=true]:border-[#C9A24B]"
              >
                {link.label}
              </a>
            ))}

            {/* Highlighted Global Export Pill — Last beside Contact Us */}
            <a
              href="#/export"
              data-active={activeNav === 'export'}
              onClick={closeAllMenus}
              className="group relative overflow-hidden inline-flex items-center gap-1.5 rounded-full border border-[#C9A24B]/80 bg-gradient-to-r from-[#4A0E1A] via-[#7A1A2E] to-[#4A0E1A] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#FCE8B2] shadow-md hover:shadow-lg hover:scale-[1.04] transition-all whitespace-nowrap shrink-0"
            >
              <Globe2
                className="w-3.5 h-3.5 text-[#EBCB8B] animate-spin"
                style={{ animationDuration: '12s' }}
                aria-hidden="true"
              />
              <span>Export</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#EBCB8B] animate-pulse" aria-hidden="true" />
            </a>
          </nav>

          {/* Actions: Search + Enquire Now + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products and pages"
              className="w-10 h-10 rounded-full border border-[#4A0E1A]/25 text-[#4A0E1A] hover:bg-[#4A0E1A] hover:text-[#FAF4E6] flex items-center justify-center transition-colors shrink-0"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="btn-gold hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs tracking-wide whitespace-nowrap shrink-0"
            >
              Enquire Now
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="xl:hidden w-11 h-11 rounded-full border border-[#4A0E1A]/25 text-[#4A0E1A] hover:bg-[#4A0E1A] hover:text-[#FAF4E6] flex items-center justify-center shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile 70%-Width Ornamental Maroon Sidebar Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-[80] bg-black/55 backdrop-blur-xs flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-[70vw] max-w-[360px] min-w-[250px] h-full bg-royal-maroon text-[#FBF5E8] overflow-y-auto shadow-2xl border-l-2 border-[#C9A24B]/55"
          >
            <div className="min-h-full p-4 sm:p-6 flex flex-col justify-between border-[4px] border-double border-[#C9A24B]/30">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#C9A24B]/30">
                  <UjasLogo size="sm" lightText noBg={false} />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-10 h-10 rounded-full border border-[#D9B26A]/50 text-[#EBCB8B] flex items-center justify-center shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

              <nav aria-label="Mobile Menu" className="mt-6 space-y-2">
                <a
                  href="#/home"
                  onClick={closeAllMenus}
                  className="block py-3 px-3 rounded-lg font-serif-royal text-2xl text-[#FBF5E8] hover:bg-[#4A0E1A]"
                >
                  Home
                </a>

                {/* Mobile About Accordion */}
                <div className="border-y border-[#C9A24B]/20 py-1">
                  <a
                    href="#/about"
                    onClick={closeAllMenus}
                    className="block py-3 px-3 font-serif-royal text-2xl text-[#FBF5E8] hover:text-[#EBCB8B] transition-colors"
                  >
                    About Us
                  </a>
                </div>

                {/* Mobile Products Link + Accordion */}
                <div className="border-b border-[#C9A24B]/20 py-1">
                  <div className="w-full flex items-center justify-between py-3 px-3">
                    <a
                      href="#/products"
                      onClick={closeAllMenus}
                      className="font-serif-royal text-2xl text-[#FBF5E8] hover:text-[#EBCB8B] transition-colors"
                    >
                      Products
                    </a>
                    <button
                      type="button"
                      aria-expanded={mobileAccordion === 'products'}
                      aria-label="Toggle product links"
                      onClick={() =>
                        setMobileAccordion(mobileAccordion === 'products' ? null : 'products')
                      }
                      className="p-1"
                    >
                      <ChevronDown
                        className={`w-5 h-5 text-[#EBCB8B] transition-transform ${
                          mobileAccordion === 'products' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                  {mobileAccordion === 'products' && (
                    <div className="pl-4 pb-3 space-y-1">
                      <a
                        href="#/products"
                        onClick={closeAllMenus}
                        className="block py-2 text-sm font-semibold text-[#EBCB8B]"
                      >
                        All Products ({navProducts.length}) →
                      </a>
                      {navProducts.map((p) => (
                        <a
                          key={p.slug}
                          href={`#/product/${p.slug}`}
                          onClick={closeAllMenus}
                          className="block py-1.5 text-[13px] text-[#F7EDD9]/90 hover:text-[#EBCB8B]"
                        >
                          {p.displayTitle || p.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {[
                  { label: 'Quality', href: '#/quality' },
                  { label: 'Contact Us', href: '#/contact' },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeAllMenus}
                    className="block py-3 px-3 rounded-lg font-serif-royal text-2xl text-[#FBF5E8] hover:bg-[#4A0E1A]"
                  >
                    {link.label}
                  </a>
                ))}

                <a
                  href="#/export"
                  onClick={closeAllMenus}
                  className="mt-2 flex items-center justify-between py-3 px-4 rounded-xl border border-[#EBCB8B]/65 bg-gradient-to-r from-[#581221] to-[#7A1A2E] font-serif-royal text-2xl text-[#FCE8B2] shadow-md"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Globe2 className="w-5 h-5 text-[#EBCB8B]" />
                    <span>Export</span>
                  </span>
                  <span className="text-[11px] font-sans uppercase tracking-widest text-[#EBCB8B]">Global</span>
                </a>
              </nav>
            </div>

            <div className="mt-8 pt-6 border-t border-[#C9A24B]/30 space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenEnquiry();
                }}
                className="btn-gold w-full rounded-full py-3.5 text-sm"
              >
                Enquire Now
              </button>
              <p className="text-xs text-[#F7EDD9]/75 text-center">
                {SITE_CONFIG.phonePrimary} · {SITE_CONFIG.primaryEmail}
              </p>
            </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const Footer: React.FC = () => {
  const { siteConfig: SITE_CONFIG } = useSiteData();
  return (
  <footer className="relative bg-gradient-to-b from-[#2E0710] via-[#3A0A15] to-[#26050C] text-[#FBF5E8] pb-20 md:pb-0">
    <div className="w-[90%] mx-auto pt-16 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#C9A24B]/25">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-5">
          <UjasLogo size="md" lightText showAttribution attributionFull />
          <p className="text-sm leading-relaxed text-[#F7EDD9]/80 max-w-sm">
            {SITE_CONFIG.footerSummary}
          </p>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#EBCB8B] mb-3 font-medium">
              Follow Us
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {(SITE_CONFIG.socials.filter((s) => s.name.toLowerCase().includes('instagram')).length > 0
                ? SITE_CONFIG.socials.filter((s) => s.name.toLowerCase().includes('instagram'))
                : [{ name: 'Instagram', label: 'UJAS Instagram', href: 'https://www.instagram.com/ujasfoods/' }]
              ).map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={soc.label}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D9B26A]/50 text-xs font-medium text-[#EBCB8B] hover:bg-[#C9A24B] hover:text-[#2E0710] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>{soc.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2">
          <h3 className="font-serif-royal text-xl font-semibold text-[#EBCB8B] mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2.5 text-sm text-[#F7EDD9]/80">
            {[
              { label: 'Home', href: '#/home' },
              { label: 'About Us', href: '#/about' },
              { label: 'All Products', href: '#/products' },
              { label: 'Quality', href: '#/quality' },
              { label: 'Export', href: '#/export' },
              { label: 'Contact Us', href: '#/contact' },
            ].map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-[#EBCB8B] transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Products Column */}
        <div className="lg:col-span-2">
          <h3 className="font-serif-royal text-xl font-semibold text-[#EBCB8B] mb-4">
            Products
          </h3>
          <ul className="space-y-2.5 text-sm text-[#F7EDD9]/80">
            {PRODUCTS.map((p) => (
              <li key={p.slug}>
                <a href={`#/product/${p.slug}`} className="hover:text-[#EBCB8B] transition-colors">
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Get In Touch Card */}
        <div className="lg:col-span-4">
          <div className="rounded-xl p-6 bg-[#2E0710]/65 border border-[#C9A24B]/40 space-y-4">
            <h3 className="font-serif-royal text-2xl font-semibold text-[#EBCB8B]">
              Get In Touch
            </h3>
            <div className="space-y-3 text-sm text-[#F7EDD9]/85">
              <div>
                <span className="block text-[11px] uppercase tracking-[0.18em] text-[#D9B26A]">
                  Email
                </span>
                <a
                  href={`mailto:${SITE_CONFIG.primaryEmail}`}
                  className="hover:text-[#EBCB8B] transition-colors"
                >
                  {SITE_CONFIG.primaryEmail}
                </a>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-[0.18em] text-[#D9B26A]">
                  Phone
                </span>
                <a
                  href={`tel:${SITE_CONFIG.phonePrimaryRaw}`}
                  className="hover:text-[#EBCB8B] transition-colors tabular-nums"
                >
                  {SITE_CONFIG.phonePrimary}
                </a>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-[0.18em] text-[#D9B26A]">
                  Facility Address
                </span>
                <p className="leading-relaxed text-xs sm:text-sm text-[#F7EDD9]/80 mt-0.5">
                  {SITE_CONFIG.address}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7EDD9]/70">
        <p className="text-center sm:text-left">{SITE_CONFIG.copyrightText}</p>
        <div className="flex items-center gap-4 shrink-0">
          <a href="#/privacy" className="hover:text-[#EBCB8B] transition-colors">
            Privacy Policy
          </a>
          <span aria-hidden="true">|</span>
          <a href="#/terms" className="hover:text-[#EBCB8B] transition-colors">
            Terms &amp; Conditions
          </a>
        </div>
      </div>
    </div>
  </footer>
  );
};

/**
 * Left Floating Contact Dock + Back-to-Top Circular Progress + Compact Mobile Action Bar
 */
export const FloatingDock: React.FC<{
  scrollProgress: number;
  onOpenEnquiry: () => void;
}> = ({ scrollProgress, onOpenEnquiry }) => {
  const { siteConfig: SITE_CONFIG, brochurePages } = useSiteData();
  const ringOffset = 113 - (113 * Math.min(100, scrollProgress)) / 100;
  const rawBrochureUrl = brochurePages.find((b) => b.pdfUrl)?.pdfUrl || '/api/v1/cms/brochure/download/';
  const brochurePdfUrl = rawBrochureUrl.replace(/^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?/i, '');

  return (
    <>
      {/* Desktop Left Floating Dock */}
      <aside
        aria-label="Quick Contact Dock"
        className="hidden md:flex fixed left-4 top-1/2 -translate-y-1/2 z-40 flex-col gap-2.5"
      >
        {[
          {
            label: `Email ${SITE_CONFIG.primaryEmail}`,
            short: 'Email Us',
            href: `mailto:${SITE_CONFIG.primaryEmail}`,
            icon: <Mail className="w-4 h-4" />,
          },
          {
            label: `Call ${SITE_CONFIG.phonePrimary}`,
            short: 'Call Us',
            href: `tel:${SITE_CONFIG.phonePrimaryRaw}`,
            icon: <Phone className="w-4 h-4" />,
          },
          {
            label: 'Chat on WhatsApp',
            short: 'WhatsApp',
            href: `https://wa.me/${SITE_CONFIG.whatsappNumber}`,
            icon: <MessageCircle className="w-4 h-4" />,
            external: true,
          },
          {
            label: 'Download Corporate Brochure PDF',
            short: 'Brochure',
            href: brochurePdfUrl,
            icon: <Download className="w-4 h-4" />,
            external: true,
            download: 'UJAS-Corporate-Brochure.pdf',
          },
        ].map((item) => (
          <a
            key={item.short}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noreferrer' : undefined}
            download={item.download}
            aria-label={item.label}
            className="group relative w-11 h-11 rounded-full bg-[#4A0E1A]/95 border border-[#D9B26A]/65 text-[#EBCB8B] shadow-lg flex items-center justify-center hover:bg-[#C9A24B] hover:text-[#2E0710] transition-all"
          >
            {item.icon}
            <span className="pointer-events-none opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all absolute left-14 whitespace-nowrap px-3 py-1.5 rounded-md bg-[#2E0710] text-[#EBCB8B] text-xs border border-[#C9A24B]/45 shadow-lg">
              {item.short}
            </span>
          </a>
        ))}
      </aside>

      {/* Back to Top Button with Circular Scroll Progress */}
      {scrollProgress > 8 && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-20 md:bottom-6 right-5 z-40 w-12 h-12 rounded-full bg-[#2E0710]/95 text-[#EBCB8B] shadow-xl flex items-center justify-center hover:scale-105 transition-transform"
        >
          <svg viewBox="0 0 40 40" className="absolute inset-0 w-full h-full -rotate-90" aria-hidden="true">
            <circle cx="20" cy="20" r="18" stroke="rgba(217,178,106,0.25)" strokeWidth="2" fill="none" />
            <circle
              cx="20"
              cy="20"
              r="18"
              stroke="#EBCB8B"
              strokeWidth="2.4"
              strokeDasharray="113"
              strokeDashoffset={ringOffset}
              strokeLinecap="round"
              fill="none"
            />
          </svg>
          <ArrowUp className="w-4 h-4 relative z-10" />
        </button>
      )}

      {/* Mobile Compact Sticky Action Bar (Enquire / Call / WhatsApp / Brochure) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#2E0710]/96 backdrop-blur-md border-t border-[#C9A24B]/45 px-2.5 py-2 grid grid-cols-4 gap-1.5">
        <button
          type="button"
          onClick={onOpenEnquiry}
          className="btn-gold rounded-full py-2 text-[11px] font-semibold text-center whitespace-nowrap"
        >
          Enquire
        </button>
        <a
          href={`tel:${SITE_CONFIG.phonePrimaryRaw}`}
          className="rounded-full py-2 text-[11px] font-medium text-[#FBF5E8] border border-[#D9B26A]/50 flex items-center justify-center gap-1 whitespace-nowrap"
        >
          <Phone className="w-3 h-3 text-[#EBCB8B]" />
          Call
        </a>
        <a
          href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
          className="rounded-full py-2 text-[11px] font-medium text-[#FBF5E8] bg-[#4A0E1A] border border-[#D9B26A]/45 flex items-center justify-center gap-1 whitespace-nowrap"
        >
          <MessageCircle className="w-3 h-3 text-[#EBCB8B]" />
          Chat
        </a>
        <a
          href={brochurePdfUrl}
          target="_blank"
          rel="noreferrer"
          download="UJAS-Corporate-Brochure.pdf"
          className="rounded-full py-2 text-[11px] font-medium text-[#EBCB8B] bg-[#4A0E1A] border border-[#D9B26A]/45 flex items-center justify-center gap-1 whitespace-nowrap"
        >
          <Download className="w-3 h-3" />
          PDF
        </a>
      </div>
    </>
  );
};
