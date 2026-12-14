import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Clock,
  GraduationCap,
  MapPin,
  Paperclip,
  Send,
  Settings,
  Share2,
  Star,
  Users,
} from 'lucide-react';
import jobHeroHandshakeImg from '../assets/images/job-hero-handshake.jpg';
import wheatSackFieldImg from '../assets/images/hero_wheat_scene_1796110450866.jpg';
import heroWheatLeftImg from '../assets/images/hero-wheat-left.png';
import { useSiteData } from '../context/SiteDataContext';
import { ujasApi } from '../services/api';
import {
  submitApplication,
  validateJobApplicationStep,
  type JobApplicationData,
} from '../utils/appLogic';
import { FloatingDustCanvas } from './Ornaments';
import { TiltCard } from './ProductVisual';
import { ScrollReveal } from './ScrollMotion';

export const JobDetailPageView: React.FC<{
  slug: string;
  onToast: (msg: string) => void;
}> = ({ slug, onToast }) => {
  const { jobs: JOBS } = useSiteData();
  const job = JOBS.find((j) => j.slug === slug) ?? JOBS[0];
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [showOptionalDetails, setShowOptionalDetails] = useState(false);
  const [receipt, setReceipt] = useState<{ referenceId: string; applicant: string } | null>(null);
  const [form, setForm] = useState<JobApplicationData>({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    experience: '1-3 years',
    currentEmployer: '',
    currentCtc: '',
    expectedCtc: '',
    noticePeriod: '30 days',
    resumeFileName: '',
    resumeFileSize: 0,
    linkedinUrl: '',
    coverNote: '',
    consent: true,
  });

  const heroRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const titleParts = job.title.trim().split(' ');
  const firstWord = titleParts[0] ?? job.title;
  const restWords = titleParts.slice(1).join(' ');

  const handleFileChange = (file: File | null) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, resume: 'Resume file must be 5 MB or smaller.' }));
      return;
    }
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.resume;
      return copy;
    });
    setResumeFile(file);
    setForm((prev) => ({
      ...prev,
      resumeFileName: file.name,
      resumeFileSize: file.size,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const step1Errs = validateJobApplicationStep(1, form);
    const step3Errs = validateJobApplicationStep(3, form);
    const combined = { ...step1Errs, ...step3Errs };
    setErrors(combined);
    if (Object.keys(combined).length > 0) return;

    try {
      const fd = new FormData();
      fd.append('job_slug', job.slug);
      fd.append('job_title', job.title);
      fd.append('applicant_name', form.fullName);
      fd.append('email', form.email);
      fd.append('phone', form.phone);
      fd.append('experience_years', form.experience);
      fd.append('current_city', form.city);
      fd.append('cover_note', form.coverNote);
      if (resumeFile) {
        fd.append('resume', resumeFile);
      }
      await ujasApi.submitJobApplication(fd);
    } catch {
      // keep UI responsive
    }

    const result = submitApplication(form);
    setReceipt({ referenceId: result.referenceId, applicant: result.applicant });
    onToast('Application submitted — our HR team will contact you.');
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    onToast('Job link copied to clipboard.');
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
          1. EXECUTIVE HANDSHAKE JOB HERO BANNER (SAME COMPACT HEIGHT AS ABOUT US)
      ==================================================================== */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setPointer({ x: 0, y: 0 })}
        className="relative bg-[#260409] pt-14 pb-24 sm:pt-16 sm:pb-28 lg:pb-32 flex items-center overflow-hidden"
      >
        {/* Warm golden-graded Corporate Suit Handshake Visual fitted completely on right */}
        <motion.div
          style={{ y: bgParallaxY }}
          className="pointer-events-none absolute right-0 inset-y-0 w-full md:w-[60%] lg:w-[55%] will-change-transform opacity-60 sm:opacity-80 md:opacity-100"
        >
          <img
            src={jobHeroHandshakeImg}
            alt="Corporate professionals shaking hands in tailored suits"
            className="w-full h-full object-contain object-right sepia-[.22] saturate-[1.22] contrast-[1.06] brightness-[0.92] hero-bg-breathe"
            style={{
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.82) 20%, black 42%, black 96%, rgba(0,0,0,0.88) 100%)',
              maskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.82) 20%, black 42%, black 96%, rgba(0,0,0,0.88) 100%)',
            }}
          />
        </motion.div>

        {/* Smooth royal maroon sweep from left + curved gold highlight seam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(104deg, #240409 0%, #3E0812 32%, rgba(74, 11, 21, 0.92) 48%, rgba(92, 16, 28, 0.48) 62%, rgba(45, 7, 13, 0.14) 80%, rgba(28, 4, 8, 0.08) 100%)',
          }}
        />
        <svg
          viewBox="0 0 1200 420"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-0 w-full h-full"
        >
          <path
            d="M645 -10 C565 130 595 280 715 430"
            stroke="#F3D286"
            strokeOpacity="0.65"
            strokeWidth="2.4"
            fill="none"
          />
        </svg>

        {/* Subtle warm sunset flare */}
        <div
          aria-hidden="true"
          className="pointer-events-none hero-sun-corona absolute top-0 right-16 w-72 h-72 sm:w-96 sm:h-96 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,229,156,0.34) 0%, rgba(226,168,68,0.14) 45%, transparent 72%)',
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
          className="pointer-events-none hero-wheat-sway absolute -left-8 sm:-left-3 -bottom-6 w-32 sm:w-44 lg:w-48 opacity-90 drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out select-none"
        />

        <FloatingDustCanvas />

        {/* Foreground Hero Copy */}
        <div className="relative z-10 w-[90%] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs sm:text-[13px] text-[#E9D1A8]/85">
              <a href="#/home" className="hover:text-[#F6DC9D] transition-colors">
                Home
              </a>
              <span className="text-[#C9A24B]/70">/</span>
              <a href="#/career" className="hover:text-[#F6DC9D] transition-colors">
                Career
              </a>
              <span className="text-[#C9A24B]/70">/</span>
              <span className="text-[#F8E7C0] font-medium">Job Details</span>
            </nav>

            <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#E6BC6E]">
              <span>JOB DETAILS</span>
              <span className="h-px w-10 bg-[#DFB565]/65" />
            </div>

            <h1 className="mt-2 font-serif-royal text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-tight leading-[1.06] text-[#FBF4E5] drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
              {firstWord}{' '}
              {restWords && (
                <span className="italic font-normal text-gold-gradient">{restWords}</span>
              )}
            </h1>

            <p className="mt-4 text-sm sm:text-base lg:text-[17px] text-[#F4E6CE]/90 font-normal tracking-wide max-w-lg drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
              Be a part of our growing team and contribute to our commitment of delivering the best
              quality.
            </p>

            {/* Centered miniature wheat-ear ornament */}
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
            <linearGradient id="jobHeroMaroonWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#5C0E1B" />
              <stop offset="50%" stopColor="#7E1628" />
              <stop offset="100%" stopColor="#4A0A14" />
            </linearGradient>
            <linearGradient id="jobHeroGoldWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F5DC9B" />
              <stop offset="50%" stopColor="#C99238" />
              <stop offset="100%" stopColor="#F3D68D" />
            </linearGradient>
          </defs>
          <path
            d="M0 16C250 42 540 104 880 78C1150 56 1320 82 1440 52V130H0V16Z"
            fill="url(#jobHeroMaroonWave)"
          />
          <path
            d="M0 24C270 50 560 110 890 84C1160 64 1325 90 1440 62V130H0V24Z"
            fill="url(#jobHeroGoldWave)"
            opacity="0.95"
          />
          <path
            d="M0 32C280 58 570 116 895 92C1165 72 1330 98 1440 72V130H0V32Z"
            fill="#FBF5E8"
          />
        </svg>
      </section>

      {/* ====================================================================
          2. JOB DESCRIPTION CARDS (LEFT) + JOB SUMMARY & WHEAT PHOTO (RIGHT)
             + JOIN OUR TEAM SPLIT APPLICATION CARD (BOTTOM)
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
          className="pointer-events-none hero-wheat-sway hidden md:block absolute -left-14 top-12 w-40 opacity-20 select-none"
        />
        <img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none hero-wheat-sway hidden lg:block absolute -right-12 -bottom-6 w-44 opacity-85 -scale-x-100 select-none"
        />

        <div className="relative z-10 w-[90%] mx-auto space-y-12">
          {/* Upper Two-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
            {/* LEFT 7 COLUMNS: 4 Stacked Cream Role Cards */}
            <div className="lg:col-span-7 space-y-5">
              {/* 1. ABOUT THE ROLE Card */}
              <ScrollReveal direction="up">
                <TiltCard>
                  <div className="rounded-2xl bg-gradient-to-b from-[#FFFDF7] via-[#FDF3DE] to-[#F7E5C4] border border-[#E0C289]/85 p-6 sm:p-7 shadow-[0_18px_40px_-14px_rgba(74,14,26,0.14),0_6px_16px_-6px_rgba(201,162,75,0.22)]">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3 flex-1">
                        <span className="inline-flex items-center rounded-full bg-[#761527] text-[#F8E7C0] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] shadow-sm">
                          ABOUT THE ROLE
                        </span>
                        <span className="h-px flex-1 bg-gradient-to-r from-[#DFB262]/65 to-transparent" />
                      </div>
                      <button
                        type="button"
                        onClick={handleShare}
                        aria-label="Share job link"
                        className="inline-flex items-center gap-1 rounded-full bg-white/80 border border-[#DEC087] px-3 py-1 text-[11px] font-semibold text-[#6B1426] hover:bg-[#4A0E1A] hover:text-[#F6DC9D] transition-colors"
                      >
                        <Share2 className="w-3 h-3" />
                        <span>Share</span>
                      </button>
                    </div>

                    <h2 className="font-serif-royal text-3xl font-semibold text-[#4A0E1A]">
                      {job.title}
                    </h2>
                    <p className="mt-2.5 text-sm text-[#3A1A12]/88 leading-relaxed">
                      {job.overview}
                    </p>
                  </div>
                </TiltCard>
              </ScrollReveal>

              {/* 2. Key Responsibilities */}
              <ScrollReveal direction="up" delay={0.06}>
                <TiltCard>
                  <div className="rounded-2xl bg-gradient-to-b from-[#FFFDF7] via-[#FDF3DE] to-[#F7E5C4] border border-[#E0C289]/85 p-6 sm:p-7 shadow-[0_18px_40px_-14px_rgba(74,14,26,0.14),0_6px_16px_-6px_rgba(201,162,75,0.22)]">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#5B0F1D] to-[#2B040A] border border-[#DFB262] text-[#F6DC9D] flex items-center justify-center shrink-0 shadow-md">
                        <Settings className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-serif-royal text-2xl font-semibold text-[#4A0E1A]">
                          Key Responsibilities
                        </h3>
                        <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[#3A1A12]/88">
                          {job.responsibilities.map((r) => (
                            <li key={r} className="flex items-start gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C9963A] shrink-0 mt-1.5" />
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </ScrollReveal>

              {/* 3. Requirements */}
              <ScrollReveal direction="up" delay={0.12}>
                <TiltCard>
                  <div className="rounded-2xl bg-gradient-to-b from-[#FFFDF7] via-[#FDF3DE] to-[#F7E5C4] border border-[#E0C289]/85 p-6 sm:p-7 shadow-[0_18px_40px_-14px_rgba(74,14,26,0.14),0_6px_16px_-6px_rgba(201,162,75,0.22)]">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#5B0F1D] to-[#2B040A] border border-[#DFB262] text-[#F6DC9D] flex items-center justify-center shrink-0 shadow-md">
                        <Users className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-serif-royal text-2xl font-semibold text-[#4A0E1A]">
                          Requirements
                        </h3>
                        <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[#3A1A12]/88">
                          {job.requirements.map((req) => (
                            <li key={req} className="flex items-start gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C9963A] shrink-0 mt-1.5" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </ScrollReveal>

              {/* 4. What We Offer */}
              <ScrollReveal direction="up" delay={0.18}>
                <TiltCard>
                  <div className="rounded-2xl bg-gradient-to-b from-[#FFFDF7] via-[#FDF3DE] to-[#F7E5C4] border border-[#E0C289]/85 p-6 sm:p-7 shadow-[0_18px_40px_-14px_rgba(74,14,26,0.14),0_6px_16px_-6px_rgba(201,162,75,0.22)]">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#5B0F1D] to-[#2B040A] border border-[#DFB262] text-[#F6DC9D] flex items-center justify-center shrink-0 shadow-md">
                        <Star className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-serif-royal text-2xl font-semibold text-[#4A0E1A]">
                          What We Offer
                        </h3>
                        <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[#3A1A12]/88">
                          {job.offers.map((off) => (
                            <li key={off} className="flex items-start gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C9963A] shrink-0 mt-1.5" />
                              <span>{off}</span>
                            </li>
                          ))}
                        </ul>
                        {(job as any).skills && (job as any).skills.length > 0 && (
                          <div className="mt-4 pt-3 border-t border-[#E0C289]/60">
                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8B1E2D] mb-2">
                              Required Skills
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {(job as any).skills.map((sk: string) => (
                                <span
                                  key={sk}
                                  className="rounded-full bg-[#4A0E1A] text-[#EBCB8B] px-3 py-1 text-[11px] font-semibold"
                                >
                                  {sk}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </ScrollReveal>
            </div>

            {/* RIGHT 5 COLUMNS: Maroon Job Summary Card + Grain Sack Photo Vignette */}
            <aside className="lg:col-span-5 space-y-6">
              <ScrollReveal direction="right">
                <TiltCard>
                  <div className="rounded-2xl bg-gradient-to-b from-[#560D1B] via-[#3E0812] to-[#240409] border border-[#DFB262]/65 p-6 sm:p-7 text-[#FBF5E8] shadow-[0_22px_48px_-14px_rgba(74,14,26,0.45)]">
                    <h3 className="font-serif-royal text-3xl font-semibold text-[#F6DC9D] text-center pb-4 border-b border-[#DFB262]/30">
                      Job Summary
                    </h3>

                    <div className="divide-y divide-[#DFB262]/25">
                      {[
                        { icon: Briefcase, label: 'Job Type', value: job.type },
                        { icon: MapPin, label: 'Location', value: job.location },
                        { icon: Clock, label: 'Experience', value: job.experienceNote },
                        { icon: GraduationCap, label: 'Department', value: `${job.department} (${job.salaryNote})` },
                      ].map((row) => {
                        const RowIcon = row.icon;
                        return (
                          <div key={row.label} className="py-4 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-[#240409]/85 border border-[#DFB262]/65 text-[#F6DC9D] flex items-center justify-center shrink-0">
                              <RowIcon className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-[#F6DC9D]">{row.label}</p>
                              <p className="text-xs sm:text-sm text-[#F7EDD9]/90 mt-0.5">{row.value}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </TiltCard>
              </ScrollReveal>

              {/* Golden Grain Sack in Sunlit Field Vignette */}
              <ScrollReveal direction="right" delay={0.1}>
                <TiltCard>
                  <div className="group rounded-2xl overflow-hidden border border-[#DEC087]/85 shadow-[0_20px_44px_-14px_rgba(74,14,26,0.24)] h-56 sm:h-64 bg-[#2A050B]">
                    <img
                      src={wheatSackFieldImg}
                      alt="Burlap sack overflowing with golden whole wheat grains in sunlit wheat fields"
                      className="w-full h-full object-cover object-[48%_68%] scale-125 transition-transform duration-700 group-hover:scale-135"
                    />
                  </div>
                </TiltCard>
              </ScrollReveal>
            </aside>
          </div>

          {/* ====================================================================
              3. APPLY NOW: JOIN OUR TEAM CURVED MAROON & PARCHMENT SPLIT FORM
          ==================================================================== */}
          <ScrollReveal direction="up">
            <div
              id="application-form"
              className="relative rounded-2xl overflow-hidden border border-[#E0C289]/85 bg-gradient-to-r from-[#FFFDF7] via-[#FDF3DE] to-[#F7E5C4] shadow-[0_24px_50px_-14px_rgba(74,14,26,0.22)] grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* Left Curved Maroon Welcome Banner */}
              <div className="lg:col-span-4 relative bg-gradient-to-b from-[#560D1B] via-[#3D0711] to-[#240409] text-[#FBF5E8] p-7 sm:p-8 flex flex-col justify-between overflow-hidden">
                <img
                  src={heroWheatLeftImg}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none hero-wheat-sway absolute -left-8 -bottom-6 w-32 opacity-75 select-none"
                />
                {/* Convex parchment curve seam on desktop */}
                <svg
                  viewBox="0 0 60 320"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 h-full w-12 z-10"
                >
                  <path d="M52 0 C12 90 12 230 52 320 L60 320 L60 0 Z" fill="#FDF6E5" />
                  <path d="M52 0 C12 90 12 230 52 320" stroke="#DFB262" strokeWidth="2.5" fill="none" />
                </svg>

                <div className="relative z-20 lg:pr-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E6BC6E]">
                    APPLY NOW
                  </p>
                  <h2 className="font-serif-royal italic text-3xl sm:text-4xl font-semibold text-[#F6DC9D] mt-1">
                    Join Our Team
                  </h2>
                  <p className="mt-3 text-xs sm:text-sm text-[#F7EAD1]/88 leading-relaxed">
                    If you are passionate about food processing and want to be a part of UJAS,
                    fill out the application form alongside.
                  </p>
                </div>

                <p className="relative z-20 mt-8 font-serif-royal italic text-lg text-[#F5DC9B] pl-12">
                  Grow Together with UJAS
                </p>
              </div>

              {/* Right Application Form */}
              <div className="lg:col-span-8 p-6 sm:p-8 text-[#3A1A12]">
                {receipt ? (
                  <div className="py-10 text-center space-y-4">
                    <CheckCircle2 className="w-14 h-14 text-[#1F4023] mx-auto" />
                    <h2 className="font-serif-royal text-3xl sm:text-4xl font-semibold text-[#4A0E1A]">
                      Thank you: our HR team will contact you
                    </h2>
                    <p className="text-sm text-[#3A1A12]/80">
                      Application recorded for <strong>{receipt.applicant}</strong> ({job.title}).
                      Reference ID:{' '}
                      <span className="font-mono font-semibold text-[#4A0E1A]">
                        {receipt.referenceId}
                      </span>
                    </p>
                    <a
                      href="#/career"
                      className="btn-outline-maroon inline-block rounded-full px-6 py-2.5 text-xs font-semibold"
                    >
                      Back to Careers
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="app-name" className="block text-xs font-semibold text-[#4A0E1A] mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="app-name"
                          type="text"
                          required
                          placeholder="Enter your full name"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white/95 border border-[#DEC087]/80 text-sm text-[#3A1A12] placeholder-[#7A5D4F]/45 focus:outline-none focus:border-[#9E2133] focus:ring-2 focus:ring-[#DFB565]/35"
                        />
                        {errors.fullName && (
                          <p className="text-xs text-[#9E2133] font-medium mt-1">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="app-email" className="block text-xs font-semibold text-[#4A0E1A] mb-1.5">
                          Email *
                        </label>
                        <input
                          id="app-email"
                          type="email"
                          required
                          placeholder="Enter your email address"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white/95 border border-[#DEC087]/80 text-sm text-[#3A1A12] placeholder-[#7A5D4F]/45 focus:outline-none focus:border-[#9E2133] focus:ring-2 focus:ring-[#DFB565]/35"
                        />
                        {errors.email && (
                          <p className="text-xs text-[#9E2133] font-medium mt-1">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="app-phone" className="block text-xs font-semibold text-[#4A0E1A] mb-1.5">
                          Phone *
                        </label>
                        <input
                          id="app-phone"
                          type="tel"
                          required
                          placeholder="Enter your phone number"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white/95 border border-[#DEC087]/80 text-sm text-[#3A1A12] placeholder-[#7A5D4F]/45 focus:outline-none focus:border-[#9E2133] focus:ring-2 focus:ring-[#DFB565]/35"
                        />
                        {errors.phone && (
                          <p className="text-xs text-[#9E2133] font-medium mt-1">{errors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="app-city" className="block text-xs font-semibold text-[#4A0E1A] mb-1.5">
                          City *
                        </label>
                        <input
                          id="app-city"
                          type="text"
                          required
                          placeholder="Enter your city"
                          value={form.city}
                          onChange={(e) => setForm({ ...form, city: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white/95 border border-[#DEC087]/80 text-sm text-[#3A1A12] placeholder-[#7A5D4F]/45 focus:outline-none focus:border-[#9E2133] focus:ring-2 focus:ring-[#DFB565]/35"
                        />
                        {errors.city && (
                          <p className="text-xs text-[#9E2133] font-medium mt-1">{errors.city}</p>
                        )}
                      </div>
                    </div>

                    {/* Optional Expandable Experience / Cover Note Details */}
                    <div>
                      <button
                        type="button"
                        onClick={() => setShowOptionalDetails((v) => !v)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B1E2D] hover:text-[#4A0E1A]"
                      >
                        <span>
                          {showOptionalDetails
                            ? 'Hide additional experience & CTC details'
                            : 'Add experience, CTC & cover note (optional)'}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${showOptionalDetails ? 'rotate-180' : ''}`}
                        />
                      </button>

                      {showOptionalDetails && (
                        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-3 border-t border-[#D8B676]/40">
                          <div>
                            <label htmlFor="app-exp" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                              Total Experience
                            </label>
                            <select
                              id="app-exp"
                              value={form.experience}
                              onChange={(e) => setForm({ ...form, experience: e.target.value })}
                              className="w-full px-3 py-2 rounded-lg bg-white border border-[#DEC087] text-xs sm:text-sm"
                            >
                              <option value="Fresher">Fresher</option>
                              <option value="1-3 years">1–3 years</option>
                              <option value="3-5 years">3–5 years</option>
                              <option value="5+ years">5+ years</option>
                            </select>
                          </div>
                          <div>
                            <label htmlFor="app-ectc" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                              Expected CTC / LinkedIn
                            </label>
                            <input
                              id="app-ectc"
                              type="text"
                              placeholder="e.g., As per industry standards"
                              value={form.expectedCtc}
                              onChange={(e) => setForm({ ...form, expectedCtc: e.target.value })}
                              className="w-full px-3 py-2 rounded-lg bg-white border border-[#DEC087] text-xs sm:text-sm"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label htmlFor="app-cover" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                              Cover Note ({form.coverNote.length} / 500)
                            </label>
                            <textarea
                              id="app-cover"
                              rows={2}
                              maxLength={500}
                              value={form.coverNote}
                              onChange={(e) => setForm({ ...form, coverNote: e.target.value })}
                              className="w-full px-3 py-2 rounded-lg bg-white border border-[#DEC087] text-xs sm:text-sm"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Upload Resume + Apply Now Row matching screenshot bottom */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end pt-1">
                      <div className="sm:col-span-6">
                        <label htmlFor="app-resume" className="block text-xs font-semibold text-[#4A0E1A] mb-1.5">
                          Upload Resume *
                        </label>
                        <label
                          htmlFor="app-resume"
                          className="flex items-center gap-3 px-3.5 py-2 rounded-lg bg-white/95 border border-[#DEC087]/80 cursor-pointer hover:border-[#9E2133] transition-colors"
                        >
                          <Paperclip className="w-4 h-4 text-[#8B1E2D] shrink-0" />
                          <span className="rounded bg-[#F4E6CE] px-2.5 py-1 text-xs font-semibold text-[#4A0E1A] shrink-0">
                            Choose File
                          </span>
                          <span className="text-xs text-[#5B3A2E]/75 truncate">
                            {form.resumeFileName || 'No file chosen'}
                          </span>
                        </label>
                        <input
                          id="app-resume"
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
                          className="sr-only"
                        />
                        {errors.resume && (
                          <p className="text-xs text-[#9E2133] font-medium mt-1">{errors.resume}</p>
                        )}
                      </div>

                      <div className="sm:col-span-6">
                        <button
                          type="submit"
                          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5B0F1D] via-[#761527] to-[#4A0A15] hover:from-[#701325] hover:to-[#5C0E1C] text-[#F9E8C3] font-semibold py-3 text-sm shadow-[0_12px_24px_-8px_rgba(74,14,26,0.5)] transition-all duration-300"
                        >
                          <Send className="w-4 h-4 text-[#DFB565]" />
                          <span>Apply Now</span>
                          <ArrowRight className="w-4 h-4 text-[#DFB565]" />
                        </button>
                      </div>
                    </div>

                    <label className="flex items-start gap-2 text-[11px] text-[#5B3A2E]/80 pt-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                        className="mt-0.5 accent-[#7A1827]"
                      />
                      <span>
                        I confirm that the details submitted are accurate and consent to ARAXXA
                        FOODS PVT. LTD. contacting me regarding this application. *
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="text-xs text-[#9E2133] font-medium">{errors.consent}</p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

