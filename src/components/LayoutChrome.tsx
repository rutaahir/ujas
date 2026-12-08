import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ChevronDown,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Search,
  X,
} from 'lucide-react';
import { PRODUCTS, SITE_CONFIG } from '../data/siteData';
import { UjasLogo } from './Ornaments';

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
    const duration = 950;

    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        setSplitting(true);
        window.setTimeout(onDone, 420);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onDone]);

  const ringOffset = 188 - (188 * progress) / 100;

  return (
    <div
      aria-label="Loading UJAS by Araxxa Foods"
      className={`fixed inset-0 z-[90] flex items-center justify-center transition-opacity duration-500 ${
        splitting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div
        className={`absolute inset-y-0 left-0 w-1/2 bg-[#2E0710] border-r border-[#C9A24B]/30 transition-transform duration-500 ${
          splitting ? '-translate-x-full' : 'translate-x-0'
        }`}
      />
      <div
        className={`absolute inset-y-0 right-0 w-1/2 bg-[#2E0710] border-l border-[#C9A24B]/30 transition-transform duration-500 ${
          splitting ? 'translate-x-full' : 'translate-x-0'
        }`}
      />
      <div className="relative z-10 flex flex-col items-center gap-5 text-center px-6">
        <div className="relative flex items-center justify-center">
          <svg viewBox="0 0 72 72" className="w-28 h-28 -rotate-90" aria-hidden="true">
            <circle cx="36" cy="36" r="30" stroke="rgba(217,178,106,0.2)" strokeWidth="2" fill="none" />
            <circle
              cx="36"
              cy="36"
              r="30"
              stroke="#EBCB8B"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="188"
              strokeDashoffset={ringOffset}
              fill="none"
            />
          </svg>
          <span className="absolute text-xs font-medium tracking-[0.2em] text-[#EBCB8B] tabular-nums">
            {progress}%
          </span>
        </div>
        <UjasLogo size="lg" lightText showAttribution animateStroke />
        <p className="text-xs tracking-[0.25em] uppercase text-[#F7EDD9]/70">
          The Goodness of Every Grain
        </p>
      </div>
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
  { label: 'Our Story', href: '#/about', desc: 'Company overview since 2013' },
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
            ? 'bg-[#2E0710]/96 backdrop-blur-md shadow-[0_10px_30px_-10px_rgba(0,0,0,0.55)] border-b border-[#C9A24B]/30'
            : 'bg-[#2E0710] border-b border-[#C9A24B]/15'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#/home"
            onClick={closeAllMenus}
            aria-label="UJAS by Araxxa Foods Home"
            className="shrink-0 focus-visible:outline-[#EBCB8B]"
          >
            <UjasLogo size="sm" lightText showAttribution />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-[#FBF5E8]/90">
            <a
              href="#/home"
              data-active={activeNav === 'home'}
              onClick={closeAllMenus}
              className="nav-link-royal hover:text-[#EBCB8B] transition-colors whitespace-nowrap shrink-0 py-1"
            >
              Home
            </a>

            {/* About Us Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('about')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'about'}
                aria-haspopup="menu"
                data-active={activeNav === 'about'}
                onClick={() => setOpenDropdown(openDropdown === 'about' ? null : 'about')}
                className="nav-link-royal inline-flex items-center gap-1 hover:text-[#EBCB8B] transition-colors whitespace-nowrap shrink-0 py-1"
              >
                About Us
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#D9B26A] transition-transform duration-200 ${
                    openDropdown === 'about' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openDropdown === 'about' && (
                <div
                  role="menu"
                  className="absolute left-0 top-full pt-3 w-72 z-50"
                >
                  <div className="rounded-xl bg-[#2E0710] border border-[#C9A24B]/45 shadow-2xl p-2 space-y-1">
                    {ABOUT_DROPDOWN_ITEMS.map((item) => (
                      <a
                        key={item.href}
                        role="menuitem"
                        href={item.href}
                        onClick={closeAllMenus}
                        className="block rounded-lg px-3.5 py-2.5 hover:bg-[#4A0E1A] transition-colors"
                      >
                        <div className="text-sm font-medium text-[#FBF5E8]">{item.label}</div>
                        <div className="text-[11px] text-[#EBCB8B]/70 mt-0.5">{item.desc}</div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('products')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'products'}
                aria-haspopup="menu"
                data-active={activeNav === 'products'}
                onClick={() => setOpenDropdown(openDropdown === 'products' ? null : 'products')}
                className="nav-link-royal inline-flex items-center gap-1 hover:text-[#EBCB8B] transition-colors whitespace-nowrap shrink-0 py-1"
              >
                Products
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#D9B26A] transition-transform duration-200 ${
                    openDropdown === 'products' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openDropdown === 'products' && (
                <div
                  role="menu"
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[440px] z-50"
                >
                  <div className="rounded-xl bg-[#2E0710] border border-[#C9A24B]/45 shadow-2xl p-3">
                    <a
                      role="menuitem"
                      href="#/products"
                      onClick={closeAllMenus}
                      className="flex items-center justify-between rounded-lg px-3.5 py-2.5 mb-2 bg-[#4A0E1A]/80 border border-[#C9A24B]/30 text-[#EBCB8B] font-semibold text-sm hover:bg-[#6B1426] transition-colors"
                    >
                      <span>All Products (8 Wheat Essentials)</span>
                      <span aria-hidden="true">→</span>
                    </a>
                    <div className="grid grid-cols-2 gap-1">
                      {PRODUCTS.map((p) => (
                        <a
                          key={p.slug}
                          role="menuitem"
                          href={`#/product/${p.slug}`}
                          onClick={closeAllMenus}
                          className="rounded-lg px-3 py-2 hover:bg-[#4A0E1A] transition-colors"
                        >
                          <div className="text-[13px] font-medium text-[#FBF5E8]">{p.name}</div>
                          <div className="text-[11px] text-[#EBCB8B]/65 truncate">{p.category}</div>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {[
              { label: 'Recipes', href: '#/recipes', key: 'recipes' },
              { label: 'Quality', href: '#/quality', key: 'quality' },
              { label: 'Export', href: '#/export', key: 'export' },
              { label: 'Brochure', href: '#/brochure', key: 'brochure' },
              { label: 'Career', href: '#/career', key: 'career' },
              { label: 'Contact Us', href: '#/contact', key: 'contact' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-active={activeNav === link.key}
                onClick={closeAllMenus}
                className="nav-link-royal hover:text-[#EBCB8B] transition-colors whitespace-nowrap shrink-0 py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions: Search + Enquire Now + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products and pages"
              className="w-10 h-10 rounded-full border border-[#D9B26A]/45 text-[#EBCB8B] hover:bg-[#4A0E1A] flex items-center justify-center transition-colors shrink-0"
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
              className="xl:hidden w-11 h-11 rounded-full border border-[#D9B26A]/45 text-[#EBCB8B] hover:bg-[#4A0E1A] flex items-center justify-center shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Ornamental Maroon Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-[80] bg-royal-maroon text-[#FBF5E8] overflow-y-auto"
        >
          <div className="min-h-full p-5 sm:p-8 flex flex-col justify-between border-[6px] border-double border-[#C9A24B]/35">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#C9A24B]/30">
                <UjasLogo size="sm" lightText showAttribution />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-11 h-11 rounded-full border border-[#D9B26A]/50 text-[#EBCB8B] flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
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
                  <button
                    type="button"
                    aria-expanded={mobileAccordion === 'about'}
                    onClick={() =>
                      setMobileAccordion(mobileAccordion === 'about' ? null : 'about')
                    }
                    className="w-full flex items-center justify-between py-3 px-3 font-serif-royal text-2xl text-[#FBF5E8]"
                  >
                    <span>About Us</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#EBCB8B] transition-transform ${
                        mobileAccordion === 'about' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileAccordion === 'about' && (
                    <div className="pl-5 pb-3 space-y-2">
                      {ABOUT_DROPDOWN_ITEMS.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={closeAllMenus}
                          className="block py-2 text-sm text-[#EBCB8B] hover:text-[#FBF5E8]"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Mobile Products Accordion */}
                <div className="border-b border-[#C9A24B]/20 py-1">
                  <button
                    type="button"
                    aria-expanded={mobileAccordion === 'products'}
                    onClick={() =>
                      setMobileAccordion(mobileAccordion === 'products' ? null : 'products')
                    }
                    className="w-full flex items-center justify-between py-3 px-3 font-serif-royal text-2xl text-[#FBF5E8]"
                  >
                    <span>Products</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#EBCB8B] transition-transform ${
                        mobileAccordion === 'products' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileAccordion === 'products' && (
                    <div className="pl-5 pb-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      <a
                        href="#/products"
                        onClick={closeAllMenus}
                        className="py-2 text-sm font-semibold text-[#EBCB8B]"
                      >
                        All Products →
                      </a>
                      {PRODUCTS.map((p) => (
                        <a
                          key={p.slug}
                          href={`#/product/${p.slug}`}
                          onClick={closeAllMenus}
                          className="py-2 text-sm text-[#F7EDD9]/85 hover:text-[#EBCB8B]"
                        >
                          {p.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {[
                  { label: 'Recipes', href: '#/recipes' },
                  { label: 'Quality', href: '#/quality' },
                  { label: 'Export', href: '#/export' },
                  { label: 'Brochure', href: '#/brochure' },
                  { label: 'Career', href: '#/career' },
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
      )}
    </>
  );
};

export const Footer: React.FC = () => (
  <footer className="relative bg-gradient-to-b from-[#2E0710] via-[#3A0A15] to-[#26050C] text-[#FBF5E8] pb-20 md:pb-0">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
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
              {SITE_CONFIG.socials.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={soc.label}
                  className="px-3 py-1.5 rounded-full border border-[#D9B26A]/40 text-xs text-[#EBCB8B] hover:bg-[#C9A24B] hover:text-[#2E0710] transition-colors"
                >
                  {soc.name}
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
              { label: 'Recipes', href: '#/recipes' },
              { label: 'Quality', href: '#/quality' },
              { label: 'Export', href: '#/export' },
              { label: 'Brochure', href: '#/brochure' },
              { label: 'Career', href: '#/career' },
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

/**
 * Left Floating Contact Dock + Back-to-Top Circular Progress + Compact Mobile Action Bar
 */
export const FloatingDock: React.FC<{
  scrollProgress: number;
  onOpenEnquiry: () => void;
}> = ({ scrollProgress, onOpenEnquiry }) => {
  const ringOffset = 113 - (113 * Math.min(100, scrollProgress)) / 100;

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
        ].map((item) => (
          <a
            key={item.short}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noreferrer' : undefined}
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

      {/* Mobile Compact Sticky Enquiry / Call / WhatsApp Bar (height ~52px, well under 15% cap) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#2E0710]/95 backdrop-blur-md border-t border-[#C9A24B]/45 px-3 py-2 grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={onOpenEnquiry}
          className="btn-gold rounded-full py-2 text-xs font-semibold text-center whitespace-nowrap"
        >
          Enquire
        </button>
        <a
          href={`tel:${SITE_CONFIG.phonePrimaryRaw}`}
          className="rounded-full py-2 text-xs font-medium text-[#FBF5E8] border border-[#D9B26A]/50 flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 text-[#EBCB8B]" />
          Call
        </a>
        <a
          href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
          className="rounded-full py-2 text-xs font-medium text-[#FBF5E8] bg-[#1F4023] border border-[#D9B26A]/40 flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#EBCB8B]" />
          WhatsApp
        </a>
      </div>
    </>
  );
};
