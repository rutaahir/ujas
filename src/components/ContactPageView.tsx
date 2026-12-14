import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Download,
  Handshake,
  Headphones,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Users,
} from 'lucide-react';
import heroBgSceneImg from '../assets/images/hero-bg-scene.jpg';
import heroUjasPouchImg from '../assets/images/hero-ujas-pouch.png';
import contactHandshakeImg from '../assets/images/contact-handshake-hd.jpg';
import heroWheatLeftImg from '../assets/images/hero-wheat-left.png';
import { useSiteData } from '../context/SiteDataContext';
import { ujasApi } from '../services/api';
import { validateContactForm, type ContactPayload } from '../utils/appLogic';
import { FloatingDustCanvas, UjasLogo } from './Ornaments';
import { TiltCard } from './ProductVisual';
import { ScrollReveal } from './ScrollMotion';

const SUPPORT_PILLARS = [
  {
    title: 'Quick Support',
    desc: 'Get instant assistance from our team.',
    icon: Headphones,
  },
  {
    title: 'Expert Team',
    desc: 'Talk to our experienced professionals.',
    icon: Users,
  },
  {
    title: 'Trusted Partner',
    desc: 'Quality you can rely on every batch.',
    icon: ShieldCheck,
  },
  {
    title: 'Growing Together',
    desc: "Let's grow together sustainably.",
    icon: Handshake,
  },
];

export const ContactPageView: React.FC<{
  onToast: (msg: string) => void;
}> = ({ onToast }) => {
  const { siteConfig: SITE_CONFIG, brochurePages } = useSiteData();
  const brochureItem =
    Array.isArray(brochurePages) && brochurePages.length > 0
      ? brochurePages.find((b) => Boolean(b.pdfUrl)) || brochurePages[0]
      : null;
  const brochurePdfUrl = (brochureItem?.pdfUrl || '').replace(
    /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?/i,
    '',
  );

  const handleDownloadBrochure = () => {
    if (brochurePdfUrl) {
      const link = document.createElement('a');
      link.href = brochurePdfUrl;
      link.target = '_blank';
      link.download = `${(brochureItem?.title || 'UJAS-Corporate-Brochure').replace(/\s+/g, '-')}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      onToast('Downloading corporate brochure...');
    } else {
      window.location.hash = '#/brochure';
    }
  };
  const [form, setForm] = useState<ContactPayload>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
    notRobot: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateContactForm(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    try {
      await ujasApi.submitEnquiry({
        enquiry_type: 'contact',
        name: `${form.firstName} ${form.lastName}`.trim(),
        email: form.email,
        phone: form.phone,
        product_interest: 'Contact Us Form',
        message: form.message,
      });
    } catch {
      // keep UI responsive
    }
    setSubmitted(true);
    onToast('Message received! Our Araxxa Foods team will respond shortly.');
  };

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
          1. CONTACT US HERO BANNER (SAME COMPACT HEIGHT AS ABOUT US)
      ==================================================================== */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setPointer({ x: 0, y: 0 })}
        className="relative bg-[#260409] pt-14 pb-24 sm:pt-16 sm:pb-28 lg:pb-32 flex items-center overflow-hidden"
      >
        {/* Golden Wheat Field Backdrop + Real UJAS Product Pouch (No Man) */}
        <motion.div
          style={{ y: bgParallaxY }}
          className="pointer-events-none absolute right-0 inset-y-0 w-full md:w-[62%] lg:w-[58%] will-change-transform opacity-55 sm:opacity-75 md:opacity-95"
        >
          <img
            src={heroBgSceneImg}
            alt="Golden wheat harvest field and brass bowl with UJAS wheat flour"
            className="w-full h-full object-cover object-right hero-bg-breathe"
            style={{
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.82) 22%, black 45%, black 96%, rgba(0,0,0,0.88) 100%)',
              maskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.82) 22%, black 45%, black 96%, rgba(0,0,0,0.88) 100%)',
            }}
          />
          <img
            src={heroUjasPouchImg}
            alt="UJAS Chakki Fresh Atta real product pack"
            className="hidden md:block absolute right-[10%] bottom-4 h-[78%] w-auto object-contain drop-shadow-[0_22px_34px_rgba(0,0,0,0.65)]"
          />
        </motion.div>

        {/* Smooth royal maroon gradient sweep from left */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(104deg, #240409 0%, #3E0812 30%, rgba(74, 11, 21, 0.90) 44%, rgba(92, 16, 28, 0.38) 58%, rgba(45, 7, 13, 0.06) 78%, rgba(28, 4, 8, 0.04) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1F0308]/50 via-transparent to-[#2D070F]/45"
        />

        {/* Animated right horizon sunset halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none hero-sun-corona absolute top-0 right-14 w-72 h-72 sm:w-96 sm:h-96 rounded-full"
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
              <span className="text-[#F8E7C0] font-medium">Contact Us</span>
            </nav>

            <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#E6BC6E]">
              <span>GET IN TOUCH</span>
              <span className="h-px w-8 bg-[#DFB565]/65" />
            </div>

            <h1 className="mt-2 font-serif-royal text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-tight leading-[1.06] text-[#FBF4E5] drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
              Contact{' '}
              <span className="italic font-normal text-gold-gradient">Us</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base lg:text-[17px] text-[#F4E6CE]/90 font-normal tracking-wide max-w-md drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
              We&apos;d love to hear from you. Reach out to us for any queries, feedback, or support.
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
            <linearGradient id="cntHeroMaroonWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#5C0E1B" />
              <stop offset="50%" stopColor="#7E1628" />
              <stop offset="100%" stopColor="#4A0A14" />
            </linearGradient>
            <linearGradient id="cntHeroGoldWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F5DC9B" />
              <stop offset="50%" stopColor="#C99238" />
              <stop offset="100%" stopColor="#F3D68D" />
            </linearGradient>
          </defs>
          <path
            d="M0 16C250 42 540 104 880 78C1150 56 1320 82 1440 52V130H0V16Z"
            fill="url(#cntHeroMaroonWave)"
          />
          <path
            d="M0 24C270 50 560 110 890 84C1160 64 1325 90 1440 62V130H0V24Z"
            fill="url(#cntHeroGoldWave)"
            opacity="0.95"
          />
          <path
            d="M0 32C280 58 570 116 895 92C1165 72 1330 98 1440 72V130H0V32Z"
            fill="#FBF5E8"
          />
        </svg>
      </section>

      {/* ====================================================================
          2. MAIN CONTACT FORM + VISIT/CALL/EMAIL + EMBEDDED MAP + SUPPORT BANNER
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

        {/* Ambient golden wheat ears */}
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
          className="pointer-events-none hero-wheat-sway hidden lg:block absolute -right-12 -bottom-6 w-44 opacity-85 -scale-x-100 select-none"
        />

        <div className="relative z-10 w-[90%] mx-auto space-y-12 sm:space-y-14">
          {/* Upper Two-Column Contact Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
            {/* LEFT COLUMN: Contact Form Card */}
            <ScrollReveal direction="left" className="lg:col-span-6">
              <div className="rounded-2xl bg-gradient-to-b from-[#FFFDF7] via-[#FDF3DE] to-[#F7E5C4] border border-[#E0C289]/85 p-6 sm:p-8 shadow-[0_22px_48px_-14px_rgba(74,14,26,0.16),0_6px_16px_-6px_rgba(201,162,75,0.22)] text-[#3A1A12]">
                {submitted ? (
                  <div className="py-12 text-center space-y-4">
                    <CheckCircle2 className="w-14 h-14 text-[#1F4023] mx-auto" />
                    <h2 className="font-serif-royal text-3xl font-semibold text-[#4A0E1A]">
                      Thank You for Getting In Touch
                    </h2>
                    <p className="text-sm text-[#3A1A12]/80 max-w-md mx-auto">
                      We have received your message and will respond to{' '}
                      <strong className="text-[#4A0E1A]">{form.email}</strong> shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          firstName: '',
                          lastName: '',
                          email: '',
                          phone: '',
                          message: '',
                          notRobot: false,
                        });
                      }}
                      className="btn-outline-maroon rounded-full px-6 py-2.5 text-xs font-semibold"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#D8B676]/45">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8B1E2D]">
                          CONTACT FORM
                        </p>
                        <h2 className="font-serif-royal font-semibold text-3xl sm:text-4xl text-[#4A0E1A] mt-0.5">
                          Get In Touch
                        </h2>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#5B0F1D] to-[#2B040A] border border-[#DFB262] flex items-center justify-center shadow-md shrink-0">
                        <UjasLogo size="sm" />
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="ct-fname"
                            className="block text-xs font-semibold text-[#4A0E1A] mb-1.5"
                          >
                            First Name *
                          </label>
                          <input
                            id="ct-fname"
                            type="text"
                            required
                            placeholder="First Name"
                            value={form.firstName}
                            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-lg bg-white/95 border border-[#DEC087]/80 text-sm text-[#3A1A12] placeholder-[#7A5D4F]/45 focus:outline-none focus:border-[#9E2133] focus:ring-2 focus:ring-[#DFB565]/35"
                          />
                          {errors.firstName && (
                            <p className="text-xs text-[#9E2133] font-medium mt-1">
                              {errors.firstName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="ct-lname"
                            className="block text-xs font-semibold text-[#4A0E1A] mb-1.5"
                          >
                            Last Name
                          </label>
                          <input
                            id="ct-lname"
                            type="text"
                            placeholder="Last Name"
                            value={form.lastName}
                            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-lg bg-white/95 border border-[#DEC087]/80 text-sm text-[#3A1A12] placeholder-[#7A5D4F]/45 focus:outline-none focus:border-[#9E2133] focus:ring-2 focus:ring-[#DFB565]/35"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="ct-email"
                            className="block text-xs font-semibold text-[#4A0E1A] mb-1.5"
                          >
                            Email Address *
                          </label>
                          <input
                            id="ct-email"
                            type="email"
                            required
                            placeholder="you@company.com"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-lg bg-white/95 border border-[#DEC087]/80 text-sm text-[#3A1A12] placeholder-[#7A5D4F]/45 focus:outline-none focus:border-[#9E2133] focus:ring-2 focus:ring-[#DFB565]/35"
                          />
                          {errors.email && (
                            <p className="text-xs text-[#9E2133] font-medium mt-1">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="ct-phone"
                            className="block text-xs font-semibold text-[#4A0E1A] mb-1.5"
                          >
                            Phone Number *
                          </label>
                          <input
                            id="ct-phone"
                            type="tel"
                            required
                            placeholder="+91 98XXX XXXXX"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-lg bg-white/95 border border-[#DEC087]/80 text-sm text-[#3A1A12] placeholder-[#7A5D4F]/45 focus:outline-none focus:border-[#9E2133] focus:ring-2 focus:ring-[#DFB565]/35"
                          />
                          {errors.phone && (
                            <p className="text-xs text-[#9E2133] font-medium mt-1">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label htmlFor="ct-msg" className="text-xs font-semibold text-[#4A0E1A]">
                            Message
                          </label>
                          <span className="text-[11px] text-[#5B3A2E]/70 tabular-nums">
                            {form.message.length} / 180
                          </span>
                        </div>
                        <textarea
                          id="ct-msg"
                          rows={4}
                          maxLength={180}
                          placeholder="Type your message here..."
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white/95 border border-[#DEC087]/80 text-sm text-[#3A1A12] placeholder-[#7A5D4F]/45 focus:outline-none focus:border-[#9E2133] focus:ring-2 focus:ring-[#DFB565]/35 resize-none"
                        />
                        {errors.message && (
                          <p className="text-xs text-[#9E2133] font-medium mt-1">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      {/* Styled reCAPTCHA Checkbox Widget */}
                      <div className="rounded-xl bg-white/90 border border-[#DEC087]/80 px-4 py-3 flex items-center justify-between gap-3 shadow-sm">
                        <label className="flex items-center gap-3 text-sm font-medium text-[#3A1A12] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={form.notRobot}
                            onChange={(e) => setForm({ ...form, notRobot: e.target.checked })}
                            className="w-5 h-5 accent-[#7A1827] rounded cursor-pointer"
                          />
                          <span>I&apos;m not a robot</span>
                        </label>
                        <div className="flex flex-col items-center text-[9px] text-[#5B3A2E]/65 leading-tight shrink-0">
                          <svg viewBox="0 0 32 32" className="w-6 h-6 mb-0.5" aria-hidden="true">
                            <path
                              d="M16 4A12 12 0 0 1 27.6 13H23L28 19L32 12H29.4A14 14 0 0 0 6.2 6.2L9.1 9.1A10 10 0 0 1 16 4Z"
                              fill="#2563EB"
                            />
                            <path
                              d="M16 28A12 12 0 0 1 4.4 19H9L4 13L0 20H2.6A14 14 0 0 0 25.8 25.8L22.9 22.9A10 10 0 0 1 16 28Z"
                              fill="#64748B"
                            />
                          </svg>
                          <span>reCAPTCHA</span>
                          <span>Privacy - Terms</span>
                        </div>
                      </div>
                      {errors.notRobot && (
                        <p className="text-xs text-[#9E2133] font-medium">{errors.notRobot}</p>
                      )}

                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5B0F1D] via-[#761527] to-[#4A0A15] hover:from-[#701325] hover:to-[#5C0E1C] text-[#F9E8C3] font-semibold py-3.5 text-sm shadow-[0_12px_26px_-8px_rgba(74,14,26,0.5)] transition-all duration-300"
                      >
                        <Send className="w-4 h-4 text-[#DFB565]" />
                        <span>Submit</span>
                        <ArrowRight className="w-4 h-4 text-[#DFB565]" />
                      </button>
                    </form>
                  </>
                )}
              </div>
            </ScrollReveal>

            {/* RIGHT COLUMN: Visit Us + Call Us / Email Us + Embedded Map */}
            <ScrollReveal direction="right" className="lg:col-span-6 space-y-4">
              {/* Visit Us Royal Maroon Card */}
              <TiltCard>
                <div className="rounded-2xl bg-gradient-to-r from-[#560D1B] via-[#460914] to-[#2B040A] text-[#FBF5E8] p-5 border border-[#DFB262]/65 shadow-[0_16px_36px_-12px_rgba(74,14,26,0.38)] flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#2A040A]/80 border border-[#DFB262]/75 text-[#F6DC9D] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-serif-royal text-xl font-semibold text-[#F6DC9D]">
                      Visit Us
                    </h2>
                    <p className="text-xs sm:text-sm text-[#F7EDD9]/88 mt-1 leading-relaxed">
                      {SITE_CONFIG.address}
                    </p>
                  </div>
                </div>
              </TiltCard>

              {/* Call Us + Email Us Dual Maroon Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TiltCard>
                  <div className="h-full rounded-2xl bg-gradient-to-r from-[#560D1B] to-[#30050C] text-[#FBF5E8] p-5 border border-[#DFB262]/65 shadow-lg flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#2A040A]/80 border border-[#DFB262]/75 text-[#F6DC9D] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="font-serif-royal text-xl font-semibold text-[#F6DC9D]">
                        Call Us
                      </h2>
                      <p className="text-xs sm:text-[13px] text-[#F7EDD9]/88 mt-1 tabular-nums leading-relaxed">
                        <a href={`tel:${SITE_CONFIG.phonePrimaryRaw}`} className="hover:text-[#F6DC9D] transition-colors">
                          {SITE_CONFIG.phonePrimary}
                        </a>
                      </p>
                    </div>
                  </div>
                </TiltCard>

                <TiltCard>
                  <div className="h-full rounded-2xl bg-gradient-to-r from-[#560D1B] to-[#30050C] text-[#FBF5E8] p-5 border border-[#DFB262]/65 shadow-lg flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#2A040A]/80 border border-[#DFB262]/75 text-[#F6DC9D] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-serif-royal text-xl font-semibold text-[#F6DC9D]">
                        Email Us
                      </h2>
                      <a
                        href={`mailto:${SITE_CONFIG.contactEmail}`}
                        className="text-xs sm:text-[13px] text-[#F7EDD9]/88 hover:text-[#F6DC9D] mt-1 block truncate transition-colors"
                      >
                        {SITE_CONFIG.contactEmail}
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </div>

              {/* Embedded Interactive Map + Get Direction Bar */}
              <div className="relative rounded-2xl overflow-hidden border border-[#DFB262]/75 bg-[#2A050B] shadow-[0_20px_44px_-14px_rgba(74,14,26,0.34)]">
                <a
                  href={SITE_CONFIG.mapDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 rounded-full bg-white/95 border border-[#DEC087] px-3 py-1 text-[11px] font-semibold text-[#1D4ED8] shadow-md hover:bg-white transition-colors"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>

                <iframe
                  title="Araxxa Foods Private Limited, Bavla, Ahmedabad, Gujarat Map"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(SITE_CONFIG.mapQuery)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-60 sm:h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                <div className="px-5 py-3.5 bg-gradient-to-r from-[#3D0710] to-[#260409] flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#F7EDD9]/88">
                    <MapPin className="w-3.5 h-3.5 text-[#DFB565]" />
                    {SITE_CONFIG.shortAddress}
                  </span>
                  <a
                    href={SITE_CONFIG.mapDirectionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-gold inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[#2E0710] whitespace-nowrap"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Get Direction on Map</span>
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* ====================================================================
              3. STAY CONNECTED / WE'RE HERE TO HELP HORIZONTAL BANNER
          ==================================================================== */}
          <ScrollReveal direction="up">
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#FFFDF7] via-[#FDF3DE] to-[#F7E5C4] border border-[#E0C289]/85 shadow-[0_22px_48px_-14px_rgba(74,14,26,0.16)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left Handshake Photo with Convex Curved Gold Arc Edge */}
              <div className="lg:col-span-4 relative min-h-[220px] lg:min-h-full overflow-hidden">
                <img
                  src={contactHandshakeImg}
                  alt="Trusted business partnership handshake at Araxxa Foods"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                {/* Convex parchment curve blending cleanly into right content column */}
                <svg
                  viewBox="0 0 60 320"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 h-full w-14 z-10"
                >
                  <path d="M8 0 C54 90 54 230 8 320 L60 320 L60 0 Z" fill="#FDF6E5" />
                  <path
                    d="M8 0 C54 90 54 230 8 320"
                    stroke="#E0B96B"
                    strokeWidth="2.5"
                    fill="none"
                  />
                </svg>
              </div>

              {/* Right 4-Pillar Support Strip */}
              <div className="lg:col-span-8 p-6 sm:p-8 lg:py-9 lg:px-10 text-center flex flex-col justify-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8B1E2D]">
                  STAY CONNECTED
                </p>
                <h2 className="font-serif-royal font-semibold text-2xl sm:text-3xl text-[#4A0E1A] mt-1">
                  We&apos;re Here to Help
                </h2>
                <p className="text-xs sm:text-sm text-[#4E2F24]/80 mt-1">
                  Feel free to reach out. Our team is always ready to assist you.
                </p>

                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
                  {SUPPORT_PILLARS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="group rounded-xl p-3 bg-white/60 border border-[#DEC087]/55 hover:border-[#C9963A] hover:shadow-md transition-all"
                      >
                        <div className="w-11 h-11 mx-auto rounded-xl bg-[#FDF1D6] border border-[#DEC087]/75 text-[#6B1426] flex items-center justify-center mb-2.5 transition-transform duration-300 group-hover:scale-110">
                          <Icon className="w-5 h-5" strokeWidth={1.8} />
                        </div>
                        <h3 className="font-serif-royal text-base font-semibold text-[#4A0E1A]">
                          {item.title}
                        </h3>
                        <p className="text-[11px] text-[#4E2F24]/78 mt-0.5 leading-snug">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* ====================================================================
              4. CORPORATE BROCHURE DOWNLOAD CARD (ELEGANT & USER-FRIENDLY)
          ==================================================================== */}
          <ScrollReveal direction="up" delay={0.08}>
            <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#3D0A14] via-[#53101D] to-[#340710] border border-[#C9A24B]/65 p-6 sm:p-8 shadow-[0_20px_48px_-16px_rgba(46,7,16,0.45)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-[#FBF5E8]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EBCB8B]/15 border border-[#EBCB8B]/55 text-[#EBCB8B] flex items-center justify-center shrink-0">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EBCB8B]">
                    OFFICIAL CORPORATE BROCHURE
                  </p>
                  <h2 className="font-serif-royal text-2xl sm:text-3xl font-semibold text-white mt-0.5">
                    {brochureItem?.title || 'UJAS & Araxxa Foods Product Catalogue'}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#F7EDD9]/80 mt-1 max-w-2xl">
                    Download our complete product specifications, pack sizes, quality certifications, and B2B / export supply overview in PDF format.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleDownloadBrochure}
                  className="btn-gold inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-xs sm:text-sm font-semibold shadow-lg hover:brightness-105 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Brochure</span>
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

