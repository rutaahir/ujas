import React from 'react';
import { motion } from 'motion/react';
import { ScrollReveal } from './ScrollMotion';
import araxxaLogo from '../assets/images/logos/araxxa-logo.png';
import viyaLogo from '../assets/images/logos/viya-logo.png';

/**
 * Single-Row Executive Brand Heritage Showcase — UJAS · Viya Group of Companies · Araxxa Foods Private Limited
 */
export const AraxxaBrandSection: React.FC<{
  onOpenEnquiry?: () => void;
}> = () => {
  return (
    <section
      aria-labelledby="araxxa-parent-heading"
      className="relative py-12 sm:py-16 bg-gradient-to-b from-[#FBF6EB] via-[#F7EFE0] to-[#F3E7CF] overflow-hidden border-t border-[#C9A24B]/35"
    >
      {/* Subtle Ambient Gold & Emerald Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#C9A24B]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-[#4A0E1A]/10 blur-3xl"
      />

      <div className="relative z-10 w-[90%] mx-auto">
        <ScrollReveal direction="up">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-6">
            {/* Column 1: Headline */}
            <div className="text-center lg:text-left lg:w-[32%] shrink-0">
              <h2
                id="araxxa-parent-heading"
                className="font-serif-royal font-semibold text-2xl sm:text-3xl xl:text-[2.15rem] text-[#4A0E1A] leading-tight"
              >
                UJAS is a Brand by <span className="italic text-[#8B1E2D]">Araxxa Foods</span>
              </h2>
              <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#7A4B2A]">
                A Proud Venture Under Viya Group of Companies
              </p>
            </div>

            {/* Vertical Divider */}
            <span
              aria-hidden="true"
              className="hidden lg:block w-px h-20 bg-gradient-to-b from-transparent via-[#C9A24B]/65 to-transparent shrink-0"
            />

            {/* Column 2: Viya Group of Companies */}
            <div className="flex items-center justify-center gap-4 lg:w-[32%] text-left">
              <motion.img
                src={viyaLogo}
                alt="Viya Group of Companies"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="h-14 sm:h-16 w-auto shrink-0 object-contain drop-shadow-[0_8px_16px_rgba(31,64,35,0.14)]"
              />
              <div>
                <h3 className="font-serif-royal text-lg sm:text-xl font-semibold text-[#1E3B21] leading-snug">
                  Viya Group of Companies
                </h3>
                <p className="mt-0.5 text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#557A46] leading-snug">
                  Devoted to Renewable Energy &amp; Sustainable Futures
                </p>
              </div>
            </div>

            {/* Vertical Divider */}
            <span
              aria-hidden="true"
              className="hidden lg:block w-px h-20 bg-gradient-to-b from-transparent via-[#C9A24B]/65 to-transparent shrink-0"
            />

            {/* Column 3: Araxxa Foods Private Limited */}
            <div className="flex items-center justify-center gap-4 lg:w-[32%] text-left">
              <motion.img
                src={araxxaLogo}
                alt="Araxxa Foods Private Limited"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="h-14 sm:h-16 w-auto shrink-0 object-contain drop-shadow-[0_8px_16px_rgba(74,14,26,0.16)]"
              />
              <div>
                <h3 className="font-serif-royal text-lg sm:text-xl font-semibold text-[#4A0E1A] leading-snug">
                  Araxxa Foods Private Limited
                </h3>
                <p className="mt-0.5 text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8B1E2D] leading-snug">
                  The Goodness of Every Grain · Since 2016
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
