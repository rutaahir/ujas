import React from 'react';
import { motion } from 'motion/react';
import { ScrollReveal } from './ScrollMotion';
import { WheatDivider } from './Ornaments';
import araxxaLogo from '../assets/images/logos/araxxa-logo.png';
import viyaLogo from '../assets/images/logos/viya-logo.png';

/**
 * Clean Frameless Corporate Identity Showcase — Viya Electric Private Limited & Araxxa Foods Private Limited
 * Displays only both logos, names, and taglines with no containers, badges, buttons, or extra content.
 */
export const AraxxaBrandSection: React.FC<{
  onOpenEnquiry?: () => void;
}> = () => {
  return (
    <section
      aria-labelledby="araxxa-parent-heading"
      className="relative py-16 sm:py-24 bg-gradient-to-b from-[#FBF6EB] via-[#F7EFE0] to-[#F4E9D3] overflow-hidden border-t border-[#C9A24B]/35"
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
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <h2
              id="araxxa-parent-heading"
              className="font-serif-royal font-semibold text-3xl sm:text-4xl lg:text-5xl text-[#4A0E1A] leading-tight"
            >
              UJAS is a Brand by Araxxa Foods
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#7A4B2A]">
              A Proud Venture Under Viya Electric Private Limited
            </p>
            <WheatDivider className="mt-4" />
          </div>
        </ScrollReveal>

        {/* Frameless Dual Logo, Name & Tagline Showcase */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-0 items-center">
          {/* Viya Electric Private Limited */}
          <ScrollReveal direction="left">
            <div className="flex flex-col items-center text-center px-4 sm:px-10 md:border-r border-[#C9A24B]/40">
              <motion.img
                src={viyaLogo}
                alt="Viya Electric Private Limited"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="h-24 sm:h-28 w-auto object-contain drop-shadow-[0_12px_22px_rgba(31,64,35,0.14)]"
              />
              <h3 className="mt-5 font-serif-royal text-2xl sm:text-3xl font-semibold text-[#1E3B21]">
                Viya Electric Private Limited
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#557A46]">
                Devoted to Renewable Energy &amp; Sustainable Futures
              </p>
            </div>
          </ScrollReveal>

          {/* Araxxa Foods Private Limited */}
          <ScrollReveal direction="right">
            <div className="flex flex-col items-center text-center px-4 sm:px-10">
              <motion.img
                src={araxxaLogo}
                alt="Araxxa Foods Private Limited"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="h-24 sm:h-28 w-auto object-contain drop-shadow-[0_12px_22px_rgba(74,14,26,0.16)]"
              />
              <h3 className="mt-5 font-serif-royal text-2xl sm:text-3xl font-semibold text-[#4A0E1A]">
                Araxxa Foods Private Limited
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#8B1E2D]">
                The Goodness of Every Grain · Since 2016
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
