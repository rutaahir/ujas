import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Clock, Search, Users, X } from 'lucide-react';
import recipeBannerImg from '../assets/images/recipe-banner-hd.jpg';
import recipeRotisImg from '../assets/images/recipe-rotis-hd.jpg';
import recipePurisImg from '../assets/images/recipe-puris-hd.jpg';
import recipeHalwaImg from '../assets/images/recipe-halwa-hd.jpg';
import recipeUpmaImg from '../assets/images/recipe-upma-hd.jpg';
import recipeDhoklaImg from '../assets/images/recipe-dhokla-hd.jpg';
import recipeNaanImg from '../assets/images/recipe-naan-hd.jpg';
import heroWheatLeftImg from '../assets/images/hero-wheat-left.png';
import ujasPackBadgeImg from '../assets/images/hero-ujas-pouch.png';
import { type RecipeItem } from '../data/siteData';
import { useSiteData } from '../context/SiteDataContext';
import { FloatingDustCanvas, WheatDivider } from './Ornaments';
import { TiltCard } from './ProductVisual';
import { ScrollReveal } from './ScrollMotion';

const RECIPE_PHOTOS: Record<string, { src: string; objectClass?: string }> = {
  'soft-rotis': { src: recipeRotisImg, objectClass: 'object-center' },
  'golden-puris': { src: recipePurisImg, objectClass: 'object-center' },
  'sooji-halwa': { src: recipeHalwaImg, objectClass: 'object-center' },
  'vegetable-upma': { src: recipeUpmaImg, objectClass: 'object-[50%_48%]' },
  'rava-dhokla': { src: recipeDhoklaImg, objectClass: 'object-[50%_58%] brightness-[0.98] saturate-[1.06]' },
  'butter-naan': { src: recipeNaanImg, objectClass: 'object-[50%_54%] saturate-[1.08]' },
};

export const RecipesPageView: React.FC = () => {
  const { recipes: RECIPES } = useSiteData();
  const [selectedRecipe, setSelectedRecipe] = useState<RecipeItem | null>(null);
  const [query, setQuery] = useState('');
  const heroRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  useEffect(() => {
    if (!selectedRecipe) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedRecipe(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedRecipe]);

  const filteredRecipes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return RECIPES;
    return RECIPES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.productName.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q)
    );
  }, [query, RECIPES]);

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
          1. CULINARY RECIPES HERO BANNER (SAME COMPACT HEIGHT AS ABOUT US)
      ==================================================================== */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setPointer({ x: 0, y: 0 })}
        className="relative bg-[#260409] pt-14 pb-24 sm:pt-16 sm:pb-28 lg:pb-32 flex items-center overflow-hidden"
      >
        {/* Right-weighted culinary flatlay background fitted completely without crop */}
        <motion.div
          style={{ y: bgParallaxY }}
          className="pointer-events-none absolute right-0 inset-y-0 w-full md:w-[60%] lg:w-[55%] will-change-transform opacity-60 sm:opacity-80 md:opacity-100"
        >
          <img
            src={recipeBannerImg}
            alt="Warm fresh rotis beside a brass bowl of UJAS whole wheat flour"
            className="w-full h-full object-contain object-right hero-bg-breathe"
            style={{
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.82) 20%, black 42%, black 96%, rgba(0,0,0,0.88) 100%)',
              maskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.82) 20%, black 42%, black 96%, rgba(0,0,0,0.88) 100%)',
            }}
          />
        </motion.div>

        {/* Smooth royal maroon gradient sweep from left into culinary scene */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(104deg, #240409 0%, #3E0812 30%, rgba(74, 11, 21, 0.90) 44%, rgba(92, 16, 28, 0.42) 58%, rgba(45, 7, 13, 0.08) 78%, rgba(28, 4, 8, 0.04) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1F0308]/50 via-transparent to-[#2D070F]/45"
        />

        {/* Animated right culinary warm amber glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none hero-sun-corona absolute top-2 right-10 w-72 h-72 sm:w-96 sm:h-96 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,229,156,0.38) 0%, rgba(226,168,68,0.16) 45%, transparent 72%)',
          }}
        />

        {/* Swaying golden wheat stalks framing left & upper-right corners */}
        <motion.img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          style={{
            transform: `translate3d(${pointer.x * -10}px, ${pointer.y * -6}px, 0)`,
          }}
          className="pointer-events-none hero-wheat-sway absolute -left-8 sm:-left-3 -bottom-6 w-32 sm:w-44 lg:w-48 opacity-90 drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out select-none"
        />
        <img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -right-10 -bottom-6 w-36 opacity-80 -scale-x-100 select-none"
        />

        <FloatingDustCanvas />

        {/* Foreground Hero Typography */}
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
              <span className="text-[#F8E7C0] font-medium">Recipes</span>
            </nav>

            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#E6BC6E]">
              RECIPES INSPIRATION
            </p>

            <h1 className="mt-2 font-serif-royal text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-tight leading-[1.06] text-[#FBF4E5] drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
              Crafted for{' '}
              <span className="italic font-normal text-gold-gradient">Every Kitchen</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base lg:text-[17px] text-[#F4E6CE]/90 font-normal tracking-wide max-w-lg drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
              Simple, traditional and delicious recipes you can make with UJAS.
            </p>

            {/* Centered miniature wheat-ear ornament beneath subtitle */}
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
            <linearGradient id="recPageMaroonWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#5C0E1B" />
              <stop offset="50%" stopColor="#7E1628" />
              <stop offset="100%" stopColor="#4A0A14" />
            </linearGradient>
            <linearGradient id="recPageGoldWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F5DC9B" />
              <stop offset="50%" stopColor="#C99238" />
              <stop offset="100%" stopColor="#F3D68D" />
            </linearGradient>
          </defs>
          <path
            d="M0 16C250 42 540 104 880 78C1150 56 1320 82 1440 52V130H0V16Z"
            fill="url(#recPageMaroonWave)"
          />
          <path
            d="M0 24C270 50 560 110 890 84C1160 64 1325 90 1440 62V130H0V24Z"
            fill="url(#recPageGoldWave)"
            opacity="0.95"
          />
          <path
            d="M0 32C280 58 570 116 895 92C1165 72 1330 98 1440 72V130H0V32Z"
            fill="#FBF5E8"
          />
        </svg>
      </section>

      {/* ====================================================================
          2. SEARCH PILL + SIGNATURE RECIPES HEADER + 3x2 RECIPE CARDS GRID
      ==================================================================== */}
      <section className="relative pt-8 pb-24 sm:pt-12 sm:pb-28 bg-gradient-to-b from-[#FBF5E8] via-[#FAF0DC] to-[#F3E1BF] overflow-hidden">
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

        {/* Left & bottom swaying golden wheat stalks */}
        <img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none hero-wheat-sway hidden md:block absolute -left-12 top-16 w-40 opacity-80 select-none"
        />
        <img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none hero-wheat-sway hidden lg:block absolute -left-10 -bottom-8 w-44 opacity-85 select-none"
        />

        <div className="relative z-10 w-[90%] mx-auto">
          {/* Top-right Search Filter Pill + Centered Section Heading */}
          <div className="mb-10 sm:mb-12">
            <div className="flex justify-end mb-4">
              <label className="relative w-full sm:w-72">
                <span className="sr-only">Search UJAS recipes</span>
                <Search className="w-4 h-4 text-[#8B1E2D]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search recipes..."
                  className="w-full rounded-full bg-white/90 border border-[#DEC087]/80 pl-10 pr-4 py-2 text-xs sm:text-sm text-[#3A1A12] placeholder-[#6B4A3C]/55 shadow-[0_6px_18px_rgba(74,14,26,0.06)] focus:outline-none focus:border-[#9E2133] focus:ring-2 focus:ring-[#DFB565]/40 transition-all"
                />
              </label>
            </div>

            <ScrollReveal direction="up" className="text-center max-w-2xl mx-auto">
              <WheatDivider className="mb-3" />
              <h2 className="font-serif-royal font-semibold text-3xl sm:text-4xl lg:text-[2.6rem] text-[#4A0E1A]">
                Signature <span className="italic text-[#9E2133]">Recipes</span>
              </h2>
            </ScrollReveal>
          </div>

          {/* 3x2 Recipe Cards Grid */}
          {filteredRecipes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredRecipes.map((rec, idx) => {
                const photo = RECIPE_PHOTOS[rec.id] ?? { src: recipeBannerImg, objectClass: 'object-center' };
                return (
                  <ScrollReveal
                    key={rec.id}
                    direction="flip3d"
                    delay={0.05 + idx * 0.07}
                    className="h-full"
                  >
                    <TiltCard className="h-full">
                      <article className="group h-full rounded-2xl bg-gradient-to-b from-[#FFFDF7] via-[#FDF3DE] to-[#F7E5C4] border border-[#E0C289]/85 overflow-hidden shadow-[0_18px_40px_-14px_rgba(74,14,26,0.14),0_6px_16px_-6px_rgba(201,162,75,0.22)] hover:border-[#C9963A] hover:shadow-[0_26px_52px_-12px_rgba(74,14,26,0.24)] transition-all duration-400 flex flex-col justify-between">
                        <div>
                          {/* HD Dish Photo Header */}
                          <div className="relative h-52 overflow-hidden bg-[#2D070F]">
                            <img
                              src={(rec as any).imageUrl || photo.src}
                              alt={rec.title}
                              className={`w-full h-full object-cover ${photo.objectClass ?? 'object-center'} transition-transform duration-700 ease-out group-hover:scale-108`}
                            />
                            {/* Subtle corner UJAS brand pouch accent */}
                            <div className="pointer-events-none absolute top-2.5 right-2.5 w-10 h-12 rounded-lg bg-[#2E0710]/75 border border-[#DFB565]/55 p-1 backdrop-blur-[2px] shadow-md opacity-90">
                              <img
                                src={ujasPackBadgeImg}
                                alt=""
                                className="w-full h-full object-contain"
                              />
                            </div>
                            {/* Dark burgundy bottom info scrim */}
                            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#260409]/92 via-[#2E0710]/50 to-transparent" />
                            <div className="absolute bottom-3 left-4 right-4 flex items-center gap-3 text-[11px] font-medium text-[#F5DC9B]">
                              <span className="inline-flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5 text-[#DFB565]" />
                                {rec.prepTime}
                              </span>
                              <span className="text-[#C9A24B]/60">|</span>
                              <span className="inline-flex items-center gap-1.5">
                                <Users className="w-3.5 h-3.5 text-[#DFB565]" />
                                {rec.servings}
                              </span>
                            </div>
                          </div>

                          {/* Card Body */}
                          <div className="p-6">
                            <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#9E2133] font-bold">
                              Made with {rec.productName}
                            </p>
                            <h3 className="font-serif-royal text-2xl font-semibold text-[#4A0E1A] mt-1 leading-snug">
                              {rec.title}
                            </h3>
                            <p className="mt-2 text-xs sm:text-sm text-[#3A1A12]/82 leading-relaxed">
                              {rec.summary}
                            </p>
                          </div>
                        </div>

                        {/* Action Footer */}
                        <div className="px-6 pb-6 pt-3.5 border-t border-[#D8B676]/45 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedRecipe(rec)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#5B0F1D] to-[#7D1628] hover:from-[#721426] hover:to-[#911C31] text-[#F8E7C0] px-5 py-2 text-xs font-semibold shadow-[0_8px_18px_-6px_rgba(74,14,26,0.45)] transition-all duration-300 group-hover:translate-x-0.5"
                          >
                            <span>View Recipe</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>

                          <a
                            href={`#/product/${rec.productSlug}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#7A1827] hover:text-[#4A0E1A] transition-colors"
                          >
                            <span>Shop Grain</span>
                            <span aria-hidden="true">→</span>
                          </a>
                        </div>
                      </article>
                    </TiltCard>
                  </ScrollReveal>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-14 rounded-2xl bg-white/55 border border-[#DEC087]/65 max-w-lg mx-auto">
              <p className="font-serif-royal text-2xl text-[#4A0E1A] font-semibold">
                No recipes match &ldquo;{query}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="btn-gold mt-4 rounded-full px-6 py-2 text-xs font-semibold text-[#2E0710]"
              >
                Show All Recipes
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ====================================================================
          3. ANIMATED RECIPE DETAIL LIGHTBOX MODAL
      ==================================================================== */}
      <AnimatePresence>
        {selectedRecipe && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="recipe-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedRecipe(null);
            }}
            className="fixed inset-0 z-[80] bg-[#240409]/88 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-gradient-to-b from-[#FFFDF7] to-[#F7E8CC] border-2 border-[#C9A24B] text-[#3A1A12] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedRecipe(null)}
                aria-label="Close recipe modal"
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#2E0710]/85 border border-[#EBCB8B]/40 text-[#FBF5E8] hover:bg-[#4A0E1A] flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Modal Header Image */}
              <div className="relative h-48 sm:h-56 overflow-hidden bg-[#260409]">
                <img
                  src={(RECIPE_PHOTOS[selectedRecipe.id] ?? { src: recipeBannerImg }).src}
                  alt={selectedRecipe.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#240409] via-[#240409]/40 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 text-[#FBF5E8]">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#EBCB8B] font-semibold">
                    {selectedRecipe.prepTime} · {selectedRecipe.servings} · Made with {selectedRecipe.productName}
                  </p>
                  <h2
                    id="recipe-modal-title"
                    className="font-serif-royal italic text-3xl sm:text-4xl font-semibold text-[#FBF4E5] mt-0.5"
                  >
                    {selectedRecipe.title}
                  </h2>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-sm text-[#3A1A12]/85">{selectedRecipe.summary}</p>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-5 rounded-xl bg-[#F7EDD9] border border-[#C9A24B]/45 p-5">
                    <h3 className="font-serif-royal text-xl font-semibold text-[#4A0E1A] mb-3">
                      Ingredients
                    </h3>
                    <ul className="space-y-2 text-xs sm:text-sm text-[#3A1A12]/90 list-disc pl-4">
                      {selectedRecipe.ingredients.map((ing) => (
                        <li key={ing}>{ing}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="md:col-span-7 space-y-3">
                    <h3 className="font-serif-royal text-xl font-semibold text-[#4A0E1A]">
                      Method
                    </h3>
                    <ol className="space-y-3 text-sm text-[#3A1A12]/90">
                      {selectedRecipe.steps.map((st, idx) => (
                        <li key={st} className="flex gap-3">
                          <span className="w-6 h-6 rounded-full bg-[#4A0E1A] text-[#EBCB8B] text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                            {idx + 1}
                          </span>
                          <span>{st}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-[#C9A24B]/35 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`#/product/${selectedRecipe.productSlug}`}
                    onClick={() => setSelectedRecipe(null)}
                    className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold text-[#2E0710]"
                  >
                    <span>Explore {selectedRecipe.productName}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedRecipe(null)}
                    className="btn-maroon-pill rounded-full px-5 py-2 text-xs"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

