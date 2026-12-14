import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Award, Factory, FlaskConical, Globe2, ShieldCheck, Sparkles, Wheat } from 'lucide-react';
import { FiligreeCorner, WheatDivider } from './Ornaments';
import { ScrollReveal } from './ScrollMotion';

const UJAS_PILLARS = [
  {
    icon: Factory,
    metric: 'Since 2013',
    title: 'Bavla, Ahmedabad Mill',
    desc: 'Flagship brand of Araxxa Foods Pvt. Ltd., combining heritage stone-milling warmth with automated hygienic processing.',
  },
  {
    icon: FlaskConical,
    metric: 'In-House QC Lab',
    title: 'Zero-Additive Purity',
    desc: 'Led by a Senior Processing Technologist and food scientists testing every batch for granulation, softness, and freshness.',
  },
  {
    icon: Wheat,
    metric: '8+ Essentials',
    title: 'Retail & Bulk Pack Range',
    desc: 'Chakki Fresh Atta & Gold Maida in 1 Kg & family packs, Sooji in 500 gm & 25 Kg, plus 10–50 Kg commercial sacks.',
  },
  {
    icon: Globe2,
    metric: 'Pan-India & Export',
    title: 'Dependable Fleet Dispatch',
    desc: 'In-house transportation ensuring punctual, uncompromised delivery to supermarkets, bakeries, HoReCa, and global buyers.',
  },
];

const UJAS_COMMITMENTS = [
  { icon: ShieldCheck, label: '100% Hygienically Processed' },
  { icon: Sparkles, label: 'No Artificial Additives' },
  { icon: Award, label: 'Consistent Batch Uniformity' },
  { icon: Wheat, label: 'Carefully Sourced Indian Wheat' },
];

export const AboutUjasHomeSection: React.FC = () => {
  return (
    <section
      aria-labelledby="about-ujas-home-heading"
      className="relative bg-royal-maroon text-[#FBF5E8] py-16 sm:py-24 overflow-hidden border-t border-[#C9A24B]/35"
    >
      {/* Subtle Ambient Gold Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(235,203,139,0.14)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-24 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(199,123,48,0.16)_0%,transparent_70%)]"
      />

      {/* Slowly Rotating Heritage Crest Rings */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] rounded-full border border-dashed border-[#EBCB8B]/10"
      />
      <motion.div
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border border-[#C9A24B]/10"
      />

      {/* Floating Golden Wheat-Dust Motes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { left: '10%', top: '22%', delay: 0 },
          { left: '28%', top: '78%', delay: 1.1 },
          { left: '72%', top: '16%', delay: 0.7 },
          { left: '88%', top: '72%', delay: 1.8 },
          { left: '50%', top: '12%', delay: 2.3 },
        ].map((mote, i) => (
          <motion.span
            key={i}
            style={{ left: mote.left, top: mote.top }}
            animate={{ y: [-6, 8, -6], opacity: [0.3, 0.85, 0.3] }}
            transition={{ duration: 4.5 + i * 0.6, repeat: Infinity, delay: mote.delay, ease: 'easeInOut' }}
            className="absolute w-1.5 h-1.5 rounded-full bg-[#EBCB8B]"
          />
        ))}
      </div>

      <div className="relative z-10 w-[90%] mx-auto">
        <div className="relative rounded-3xl border border-[#C9A24B]/45 bg-gradient-to-br from-[#3B0A15]/90 via-[#2E0710]/95 to-[#22040B]/95 p-6 sm:p-10 lg:p-14 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.65)] overflow-hidden">
          {/* Inner Gold Hairline & Corner Filigree */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[7px] rounded-[20px] border border-[#EBCB8B]/20"
          />
          <FiligreeCorner className="absolute top-3 left-3 z-10 opacity-85" />
          <FiligreeCorner className="absolute top-3 right-3 z-10 rotate-90 opacity-85" />
          <FiligreeCorner className="absolute bottom-3 left-3 z-10 -rotate-90 opacity-85" />
          <FiligreeCorner className="absolute bottom-3 right-3 z-10 rotate-180 opacity-85" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* LEFT: Authoritative UJAS Brand Story */}
            <div className="lg:col-span-6 space-y-5">
              <ScrollReveal direction="up" delay={0.04}>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A24B]/45 bg-[#4A0E1A]/80 px-4 py-1.5">
                  <Wheat className="w-3.5 h-3.5 text-[#EBCB8B]" aria-hidden="true" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#EBCB8B]">
                    THE HOUSE OF UJAS · ARAXXA FOODS PVT. LTD.
                  </span>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.1}>
                <h2
                  id="about-ujas-home-heading"
                  className="font-serif-royal font-semibold text-3xl sm:text-4xl lg:text-[46px] leading-[1.1] text-[#FBF5E8]"
                >
                  About <span className="italic text-gold-gradient">UJAS</span> — The Goodness of Every Grain
                </h2>
              </ScrollReveal>

              <ScrollReveal direction="left" delay={0.16}>
                <WheatDivider className="!justify-start !my-3" />
              </ScrollReveal>

              <div className="space-y-4 text-sm sm:text-[15.5px] leading-relaxed text-[#F7EDD9]/88">
                <ScrollReveal direction="up" delay={0.2}>
                  <p>
                    <strong className="text-[#EBCB8B] font-semibold">UJAS</strong> is the flagship wheat-essentials
                    brand of <strong className="text-[#FBF5E8] font-medium">Araxxa Foods Private Limited</strong>,
                    established in <strong className="text-[#EBCB8B] font-semibold">2013</strong> at Bavla, Ahmedabad
                    (Gujarat). Born from a commitment to honest Indian nourishment, UJAS brings together carefully
                    sourced wheat grains, stone-milled warmth, and modern hygienic processing.
                  </p>
                </ScrollReveal>

                <ScrollReveal direction="up" delay={0.26}>
                  <p>
                    Our portfolio serves both everyday family kitchens and high-volume commercial buyers—featuring{' '}
                    <span className="text-[#EBCB8B]">Chakki Fresh Atta</span> and{' '}
                    <span className="text-[#EBCB8B]">Gold Maida</span> (also available in convenient{' '}
                    <strong className="text-[#FBF5E8]">1 Kg</strong> retail packs alongside 500 gm, 5 Kg, 10 Kg &amp; 25 Kg
                    options), <span className="text-[#EBCB8B]">UJAS Sooji</span> (in{' '}
                    <strong className="text-[#FBF5E8]">500 gm</strong> &amp; <strong className="text-[#FBF5E8]">25 Kg</strong>{' '}
                    packs), <span className="text-[#EBCB8B]">Upma Rava</span>,{' '}
                    <span className="text-[#EBCB8B]">Bakery Maida</span>,{' '}
                    <span className="text-[#EBCB8B]">R Atta</span>, <span className="text-[#EBCB8B]">Tandoori Atta</span>,
                    and <span className="text-[#EBCB8B]">Delux Fiber Wheat Bran</span>.
                  </p>
                </ScrollReveal>

                <ScrollReveal direction="up" delay={0.32}>
                  <p>
                    Every batch is tested in our in-house quality laboratory under food scientists and dispatched
                    through our dedicated fleet—delivering consistent softness, aroma, and purity across India and
                    international export markets.
                  </p>
                </ScrollReveal>
              </div>

              <ScrollReveal direction="up" delay={0.38}>
                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#/about"
                    className="btn-gold group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em]"
                  >
                    <span>Explore Our Story</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                  <a
                    href="#/products"
                    className="inline-flex items-center gap-2 rounded-full border border-[#EBCB8B]/50 bg-[#4A0E1A]/60 hover:bg-[#6B1426] px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#EBCB8B] transition-colors"
                  >
                    <span>View All Products</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </ScrollReveal>
            </div>

            {/* RIGHT: 4 Animated Royal Heritage Pillars */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {UJAS_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <ScrollReveal key={pillar.title} direction="flip3d" delay={0.1 + idx * 0.09}>
                    <motion.div
                      whileHover={{ y: -5, scale: 1.015 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                      className="group relative h-full rounded-2xl border border-[#C9A24B]/40 bg-gradient-to-b from-[#4A0E1A]/85 to-[#2E0710]/90 p-5 sm:p-6 shadow-lg hover:border-[#EBCB8B]/75 hover:shadow-[0_18px_36px_-14px_rgba(235,203,139,0.22)] transition-colors duration-300"
                    >
                      <div className="flex items-center justify-between gap-3 mb-3.5">
                        <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#EBCB8B] to-[#A8782E] flex items-center justify-center text-[#2E0710] shadow-md group-hover:scale-110 transition-transform duration-300">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#EBCB8B] border border-[#C9A24B]/40 rounded-full px-3 py-1 bg-[#2E0710]/70">
                          {pillar.metric}
                        </span>
                      </div>
                      <h3 className="font-serif-royal text-xl font-semibold text-[#FBF5E8] group-hover:text-[#EBCB8B] transition-colors">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#F7EDD9]/80">
                        {pillar.desc}
                      </p>
                    </motion.div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          {/* Bottom Animated Commitment Ribbon */}
          <ScrollReveal direction="up" delay={0.4}>
            <div className="mt-10 pt-6 border-t border-[#C9A24B]/25 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {UJAS_COMMITMENTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 rounded-xl bg-[#2E0710]/75 border border-[#C9A24B]/25 px-3.5 py-2.5 text-xs sm:text-[13px] text-[#F7EDD9]/90"
                  >
                    <Icon className="w-4 h-4 text-[#EBCB8B] shrink-0" aria-hidden="true" />
                    <span className="font-medium leading-tight">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
