import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Building2,
  Leaf,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { ScrollReveal } from './ScrollMotion';
import { WheatDivider } from './Ornaments';
import araxxaLogo from '../assets/images/logos/araxxa-logo.png';
import viyaLogo from '../assets/images/logos/viya-logo.png';

/**
 * Corporate Parent Showcase — Viya Electric Private Limited & Araxxa Foods Private Limited
 */
export const AraxxaBrandSection: React.FC<{
  onOpenEnquiry: () => void;
}> = ({ onOpenEnquiry }) => {
  const { siteConfig: SITE_CONFIG } = useSiteData();

  return (
    <section
      aria-labelledby="araxxa-parent-heading"
      className="relative py-16 sm:py-22 bg-gradient-to-b from-[#FBF6EB] via-[#F7EFE0] to-[#F4E9D3] overflow-hidden border-t border-[#C9A24B]/35"
    >
      {/* Subtle Ambient Gold & Emerald Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#C9A24B]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#2E7D32]/10 blur-3xl"
      />

      <div className="relative z-10 w-[90%] mx-auto">
        <ScrollReveal direction="up">
          {/* Top Centered Editorial Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8B1E2D]/25 bg-[#FFFDF8]/85 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#8B1E2D] shadow-sm">
              <Building2 className="w-3.5 h-3.5 text-[#A67C2E]" />
              Parent Group &amp; Corporate Heritage
            </span>
            <h2
              id="araxxa-parent-heading"
              className="mt-3 font-serif-royal font-semibold text-3xl sm:text-4xl lg:text-5xl text-[#4A0E1A] leading-tight"
            >
              UJAS is a Brand by Araxxa Foods
            </h2>
            <p className="mt-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#7A4B2A]">
              A Proud Venture Under Viya Electric Private Limited
            </p>
            <WheatDivider className="mt-4" />
          </div>
        </ScrollReveal>

        {/* Dual Corporate Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* LEFT CARD: Parent Company — Viya Electric Private Limited */}
          <ScrollReveal direction="left" className="lg:col-span-6">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="h-full rounded-3xl bg-gradient-to-br from-[#FFFDF8] via-[#FAF6EC] to-[#F2F7EE] border border-[#C9A24B]/50 shadow-[0_20px_48px_-20px_rgba(46,7,16,0.22)] p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 w-44 h-44 bg-gradient-to-bl from-[#6AA84F]/12 via-transparent to-transparent rounded-bl-full"
              />

              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1F4023]/10 border border-[#2E7D32]/25 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#1F4023]">
                    <Zap className="w-3.5 h-3.5 text-[#2E7D32]" />
                    Parent Company · Clean Mobility
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2E7D32]">
                    <Leaf className="w-3.5 h-3.5" />
                    Innovation &amp; Sustainability
                  </span>
                </div>

                {/* Frameless Viya Electric Logo */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-6">
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="shrink-0"
                  >
                    <img
                      src={viyaLogo}
                      alt="Viya Electric Private Limited — Devoted to Renewable Energy"
                      className="h-20 sm:h-24 w-auto object-contain drop-shadow-[0_10px_20px_rgba(31,64,35,0.16)]"
                    />
                  </motion.div>
                  <div>
                    <h3 className="font-serif-royal text-2xl sm:text-3xl font-semibold text-[#1E3B21]">
                      Viya Electric Private Limited
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#557A46] mt-0.5">
                      Parent Group · Shaping Sustainable Futures
                    </p>
                  </div>
                </div>

                <div className="space-y-3 text-sm sm:text-[15px] text-[#3A281E]/90 leading-relaxed">
                  <p>
                    <strong className="text-[#1E3B21]">Viya Electric Private Limited</strong> is a
                    leading player in the electric vehicle (EV) industry, offering a comprehensive
                    range of services aimed at accelerating the transition to sustainable mobility.
                  </p>
                  <p>
                    With a focus on innovation, reliability, and sustainability, Viya Electric is
                    dedicated to shaping the future of transportation and empowering communities to
                    embrace clean and efficient mobility solutions. Join us in driving towards a
                    greener and brighter tomorrow with Viya Electric.
                  </p>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[#C9A24B]/30 grid grid-cols-3 gap-3 text-center">
                {[
                  { label: 'Innovation', sub: 'EV Solutions' },
                  { label: 'Reliability', sub: 'Trusted Group' },
                  { label: 'Sustainability', sub: 'Greener Future' },
                ].map((pillar) => (
                  <div
                    key={pillar.label}
                    className="rounded-xl bg-white/75 border border-[#C9A24B]/30 px-2.5 py-2.5"
                  >
                    <div className="text-xs font-bold text-[#1E3B21]">{pillar.label}</div>
                    <div className="text-[10.5px] text-[#5D4432]/80 mt-0.5">{pillar.sub}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </ScrollReveal>

          {/* RIGHT CARD: Araxxa Foods Private Limited (Manufacturer & Corporate Contact) */}
          <ScrollReveal direction="right" className="lg:col-span-6">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="h-full rounded-3xl bg-gradient-to-br from-[#4A0E1A] via-[#3A0A14] to-[#28050C] border border-[#C9A24B]/55 shadow-[0_22px_52px_-20px_rgba(46,7,16,0.55)] p-7 sm:p-9 text-[#FBF5E8] flex flex-col justify-between relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 w-52 h-52 rounded-full bg-[#EBCB8B]/10 blur-2xl"
              />

              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBCB8B]/15 border border-[#EBCB8B]/35 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#EBCB8B]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Parent Company &amp; Manufacturer
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#F5DEB0]/80">
                    Official Corporate House · Est. 2016
                  </span>
                </div>

                {/* Frameless Araxxa Foods Logo */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-6">
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="shrink-0"
                  >
                    <img
                      src={araxxaLogo}
                      alt="Araxxa Foods Private Limited"
                      className="h-16 sm:h-20 w-auto object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.45)]"
                    />
                  </motion.div>
                  <div>
                    <h3 className="font-serif-royal text-2xl sm:text-3xl font-semibold text-[#F7E3B5]">
                      Araxxa Foods Private Limited
                    </h3>
                    <p className="text-xs font-medium tracking-wider uppercase text-[#EBCB8B]/80 mt-0.5">
                      Bavla, Ahmedabad, Gujarat · India
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-[15px] text-[#F7EDD9]/85 leading-relaxed mb-6">
                  Operating from our modern roller flour milling and quality testing campus in
                  Bavla, Ahmedabad, Araxxa Foods Private Limited crafts pure, consistent UJAS wheat
                  essentials for households, retail partners, wholesalers, and global export markets.
                </p>

                {/* Dynamic Contact Details */}
                <div className="space-y-2.5 text-xs sm:text-sm">
                  <a
                    href={`tel:${SITE_CONFIG.phonePrimaryRaw}`}
                    className="flex items-center gap-3 rounded-xl bg-white/6 hover:bg-white/12 border border-[#C9A24B]/30 px-4 py-2.5 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#EBCB8B] shrink-0" />
                    <span className="font-medium text-[#FBF5E8]">{SITE_CONFIG.phonePrimary}</span>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.primaryEmail}`}
                    className="flex items-center gap-3 rounded-xl bg-white/6 hover:bg-white/12 border border-[#C9A24B]/30 px-4 py-2.5 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#EBCB8B] shrink-0" />
                    <span className="font-medium text-[#FBF5E8] truncate">
                      {SITE_CONFIG.primaryEmail}
                    </span>
                  </a>
                  <a
                    href={SITE_CONFIG.mapDirectionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start gap-3 rounded-xl bg-white/6 hover:bg-white/12 border border-[#C9A24B]/30 px-4 py-2.5 transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-[#EBCB8B] shrink-0 mt-0.5" />
                    <span className="text-[#F7EDD9]/90 leading-snug">{SITE_CONFIG.address}</span>
                  </a>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenEnquiry}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F0D594] via-[#DFB763] to-[#C89C3C] text-[#350811] font-semibold text-sm px-6 py-3 shadow-lg hover:brightness-105 transition-all cursor-pointer"
                >
                  <span>Inquire now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#EBCB8B]/55 text-[#FBF5E8] hover:bg-white/10 font-medium text-sm px-5 py-3 transition-colors"
                >
                  <span>Visit Contact Page</span>
                </a>
              </div>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
