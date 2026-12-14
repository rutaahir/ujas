import React from 'react';
import {
  ArrowRight,
} from 'lucide-react';
import {
  HOME_EXCELLENCE_PARAGRAPHS,
  IMG_HERO,
  INFRASTRUCTURE_TILES,
  WHY_ARAXXA_COPY,
} from '../data/siteData';
import { useSiteData } from '../context/SiteDataContext';
import { HeroSection } from '../components/HeroSection';
import { OurProductsSection } from '../components/OurProductsSection';
import { OurStorySection } from '../components/OurStorySection';
import { QualityPromiseSection } from '../components/QualityPromiseSection';
import { RecipeInspirationSection } from '../components/RecipeInspirationSection';
import { ExportConnectSection } from '../components/ExportConnectSection';
import { BecomeDistributorSection } from '../components/BecomeDistributorSection';
import { AraxxaBrandSection } from '../components/AraxxaBrandSection';
import { CustomerLogo } from '../components/CustomerLogos';
import { ScrollReveal } from '../components/ScrollMotion';
import { TiltCard } from '../components/ProductVisual';
import heroBgScene from '../assets/images/hero-bg-scene.jpg';
import infraEquipmentHd from '../assets/images/infra-equipment-hd.jpg';
import infraWarehouseHd from '../assets/images/infra-warehouse-hd.jpg';
import infraLabQcHd from '../assets/images/infra-lab-qc.jpg';
import infraTransportHd from '../assets/images/infra-transport-hd.jpg';

const INFRA_ARCH_IMAGE: Record<string, { src: string; pos: string }> = {
  equipment: { src: infraEquipmentHd, pos: 'object-center' },
  warehouse: { src: infraWarehouseHd, pos: 'object-center' },
  lab: { src: infraLabQcHd, pos: 'object-center' },
  'lab-qc': { src: infraLabQcHd, pos: 'object-center' },
  transport: { src: infraTransportHd, pos: 'object-center' },
};

interface HomePageProps {
  onOpenEnquiry: (product?: string) => void;
  onOpenDistributor: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenEnquiry, onOpenDistributor }) => {
  const { customers: CUSTOMERS, cms } = useSiteData();
  const customHomeCms = Object.entries(cms || {}).filter(
    ([key, val]: [string, any]) =>
      !['hero', 'about_ujas_end', 'valuable_customers'].includes(key) &&
      (val?.content?.page_slug === 'home' || !val?.content?.page_slug)
  );
  return (
    <div className="bg-parchment">
      {/* =====================================================================
          (a) HERO SECTION
      ===================================================================== */}
      <HeroSection />

      {/* =====================================================================
          (b) DELIVERING EXCELLENCE IN WHEAT PRODUCTS
      ===================================================================== */}
      <section className="bg-parchment py-16 sm:py-24 overflow-hidden">
        <div className="w-[90%] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 space-y-5">
              <ScrollReveal direction="up" delay={0.04}>
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8B1E2D]">
                  ESTABLISHED 2016 · BAVLA, AHMEDABAD, GUJARAT
                </p>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={0.1}>
                <h2 className="font-serif-royal font-semibold text-3xl sm:text-4xl lg:text-5xl text-[#4A0E1A] leading-tight">
                  Delivering <span className="italic text-[#8B1E2D]">Excellence</span> in Wheat Products
                </h2>
              </ScrollReveal>
              <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#3A1A12]/88">
                <ScrollReveal direction="up" delay={0.16}>
                  <p>{HOME_EXCELLENCE_PARAGRAPHS.p1}</p>
                </ScrollReveal>
                <ScrollReveal direction="up" delay={0.22}>
                  <p>{HOME_EXCELLENCE_PARAGRAPHS.p2}</p>
                </ScrollReveal>
                <ScrollReveal direction="up" delay={0.28}>
                  <p>{HOME_EXCELLENCE_PARAGRAPHS.p3}</p>
                </ScrollReveal>
              </div>
              <ScrollReveal direction="up" delay={0.34}>
                <div className="pt-2">
                  <a
                    href="#/about"
                    className="btn-outline-maroon group inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em]"
                  >
                    <span>LEARN MORE</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </ScrollReveal>
            </div>

            {/* Flour-bowl visual crop of IMAGE A in royal arch frame */}
            <ScrollReveal direction="scale" delay={0.15} className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[340px] h-full flex flex-col p-3 rounded-t-full rounded-b-2xl border border-[#C9A24B]/60 bg-[#F7EDD9] shadow-xl group">
                <div className="overflow-hidden rounded-t-full rounded-b-xl aspect-[4/4.4] lg:aspect-auto lg:flex-1 relative">
                  <img
                    src={IMG_HERO}
                    alt="Brass bowl filled with fine ivory wheat flour and golden grains"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[72%_74%] scale-105 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2E0710]/60 via-transparent to-transparent" />
                  <div className="absolute bottom-5 inset-x-5 text-center">
                    <p className="font-serif-royal italic text-xl text-[#EBCB8B]">
                      Pure Grain. Consistent Supply.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          (c) OUR PRODUCTS (Heritage 3-Card Showcase)
      ===================================================================== */}
      <OurProductsSection />

      {/* =====================================================================
          (d) OUR STORY BAND (Split Family Dining & Royal Maroon Arch)
      ===================================================================== */}
      <OurStorySection />

      {/* =====================================================================
          (e) THE UJAS QUALITY PROMISE (Parchment Strip & Stone Chakki Mill)
      ===================================================================== */}
      <QualityPromiseSection />

      {/* =====================================================================
          (f) RECIPE INSPIRATION (Diagonal Food Banner & 3 Recipe Cards)
      ===================================================================== */}
      <RecipeInspirationSection />

      {/* =====================================================================
          (g) EXPORT ENQUIRIES & LET'S CONNECT (Generous Heritage Banner)
      ===================================================================== */}
      <ExportConnectSection />

      {/* =====================================================================
          (h) WHY ARAXXA FOODS ? + FOUR SCULPTED MUGHAL-ARCH TILES
      ===================================================================== */}
      <section className="bg-parchment py-16 sm:py-20 overflow-hidden">
        <div className="w-[90%] mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal direction="up" delay={0.04}>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8B1E2D]">
                CRAFTSMANSHIP &amp; INFRASTRUCTURE
              </p>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}>
              <h2 className="font-serif-royal font-semibold text-3xl sm:text-4xl lg:text-5xl text-[#4A0E1A] mt-2">
                Why <span className="italic text-[#8B1E2D]">Araxxa Foods</span> ?
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.16}>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#3A1A12]/88">
                {WHY_ARAXXA_COPY}
              </p>
            </ScrollReveal>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INFRASTRUCTURE_TILES.map((tile, idx) => {
              const archMedia = INFRA_ARCH_IMAGE[tile.id] ?? { src: heroBgScene, pos: tile.cropClass };
              return (
                <ScrollReveal key={tile.id} direction="flip3d" delay={idx * 0.1}>
                  <TiltCard>
                    <div className="group tile-shine relative h-[350px] sm:h-[390px] rounded-t-[170px] rounded-b-3xl overflow-hidden border border-[#C9A24B]/65 shadow-[0_18px_38px_-16px_rgba(46,7,16,0.42)] block bg-[#2E0710]">
                      <img
                        src={archMedia.src}
                        alt={tile.title}
                        className={`w-full h-full object-cover ${archMedia.pos} transition-transform duration-700 group-hover:scale-110`}
                      />
                      <div
                        aria-hidden="true"
                        className={`absolute inset-0 bg-gradient-to-t ${tile.accent} transition-opacity duration-300`}
                      />
                      {/* Fine inner gold arch hairline */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-[6px] rounded-t-[164px] rounded-b-[20px] border border-[#EBCB8B]/35"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-6 text-[#FBF5E8]">
                        <h3 className="font-serif-royal text-2xl font-semibold text-[#EBCB8B]">
                          {tile.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#F7EDD9]/92">
                          {tile.description}
                        </p>
                      </div>
                    </div>
                  </TiltCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          (i) VALUABLE CUSTOMERS MARQUEE
      ===================================================================== */}
      <section className="bg-parchment py-14 sm:py-16 overflow-hidden">
        <div className="w-[90%] mx-auto text-center mb-10">
          <ScrollReveal direction="up" delay={0.1}>
            <h2 className="font-serif-royal font-semibold text-3xl sm:text-4xl text-[#4A0E1A]">
              {cms?.valuable_customers?.title || 'Valuable Customers'}
            </h2>
          </ScrollReveal>
        </div>

        <ScrollReveal direction="up" delay={0.16}>
          <div className="relative overflow-hidden">
            <div className="animate-marquee gap-6 px-4">
              {[...CUSTOMERS, ...CUSTOMERS, ...CUSTOMERS, ...CUSTOMERS].map((cust, idx) => (
                <div
                  key={`${cust.name}-${idx}`}
                  className="w-64 sm:w-72 shrink-0 rounded-2xl bg-[#FFFDF8] border border-[#C9A24B]/55 px-5 py-4 flex items-center justify-center shadow-sm hover:border-[#8B1E2D]/55 hover:shadow-md transition-all"
                >
                  <CustomerLogo id={cust.id} logoUrl={(cust as any).logo_url} name={cust.name} />
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* =====================================================================
          (j) BECOME A DISTRIBUTOR (Royal Showcase Band)
      ===================================================================== */}
      <BecomeDistributorSection onOpenDistributor={onOpenDistributor} />

      {/* =====================================================================
          (j2) UJAS BY ARAXXA FOODS — CORPORATE & CONTACT SHOWCASE
      ===================================================================== */}
      <AraxxaBrandSection onOpenEnquiry={onOpenEnquiry} />

      {customHomeCms.length > 0 && (
        <section className="bg-parchment py-12 border-t border-[#C9A24B]/30">
          <div className="w-[90%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {customHomeCms.map(([key, sec]: [string, any]) => (
              <div key={key} className="rounded-3xl bg-[#FFFDF8] border border-[#CFA66B]/75 p-7 shadow-sm space-y-3">
                {sec.content?.image_url && (
                  <img src={sec.content.image_url} alt={sec.title} className="w-full h-44 object-cover rounded-2xl" />
                )}
                <h3 className="font-serif-royal text-2xl font-bold text-[#4A0E1A]">{sec.title}</h3>
                {sec.subtitle && <p className="text-sm text-[#3A1A12]/85">{sec.subtitle}</p>}
                {sec.content?.body && <p className="text-xs text-[#3A1A12]/75 leading-relaxed">{sec.content.body}</p>}
                {sec.content?.cta_label && (
                  <a href={sec.content.cta_href || '/products'} className="btn-gold inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs">
                    {sec.content.cta_label}
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
