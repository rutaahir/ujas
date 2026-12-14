import React, { useMemo, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  Filter,
  FlaskConical,
  LayoutGrid,
  LayoutList,
  MessageCircle,
  Package,
  RotateCcw,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Truck,
  Wheat,
  X,
} from 'lucide-react';
import { type ProductItem } from '../data/siteData';
import { useSiteData } from '../context/SiteDataContext';
import { toggleCompareSlug, type ProductSortMode } from '../utils/appLogic';
import { FiligreeCorner, WheatDivider } from './Ornaments';
import { ProductPackVisual } from './ProductVisual';
import { ScrollReveal } from './ScrollMotion';
import { DynamicCmsBlocks } from './DynamicCmsBlocks';
import { RecipeInspirationSection } from './RecipeInspirationSection';

// Suitable real imagery from src/assets/images
import productsHeroBg from '../assets/images/ujas_product_pack_1796110449470.jpg';
import heroWheatLeftImg from '../assets/images/hero-wheat-left.png';
import chakkiPouchImg from '../assets/images/hero-ujas-pouch.png';
import goldMaidaPouchImg from '../assets/images/product-gold-maida.png';
import soojiPouchImg from '../assets/images/product-sooji.png';
import { resolveProductBackImage } from './ProductVisual';
import rotisImg from '../assets/images/recipe-rotis-hd.jpg';
import purisImg from '../assets/images/recipe-puris-hd.jpg';
import halwaImg from '../assets/images/recipe-halwa-hd.jpg';
import upmaImg from '../assets/images/recipe-upma-hd.jpg';
import dhoklaImg from '../assets/images/recipe-dhokla-hd.jpg';
import naanImg from '../assets/images/recipe-naan-hd.jpg';
import chakkiMillImg from '../assets/images/chakki-mill-hd.png';
import warehouseImg from '../assets/images/infra-warehouse-hd.jpg';

const PRODUCT_MEDIA: Record<string, { bg: string; pouch: string; badge: string }> = {
  'chakki-atta': { bg: rotisImg, pouch: chakkiPouchImg, badge: '1 Kg – 25 Kg' },
  'maida-gold': { bg: purisImg, pouch: goldMaidaPouchImg, badge: '500 gm – 25 Kg' },
  'bakery-maida': { bg: naanImg, pouch: goldMaidaPouchImg, badge: '25 Kg – 50 Kg' },
  sooji: { bg: halwaImg, pouch: soojiPouchImg, badge: '500 gm & 25 Kg' },
  'upma-rava': { bg: upmaImg, pouch: soojiPouchImg, badge: '500 gm – 10 Kg' },
  'r-atta-panipuri': { bg: dhoklaImg, pouch: chakkiPouchImg, badge: '25 Kg Bulk' },
  'high-fiber-tandoori-atta': { bg: chakkiMillImg, pouch: chakkiPouchImg, badge: '10 Kg – 25 Kg' },
  'delux-fiber-wheat-bran': { bg: warehouseImg, pouch: chakkiPouchImg, badge: '40 Kg Sack' },
};

const CATEGORY_OPTIONS = [
  { id: 'All', label: 'All Products' },
  { id: 'Flours', label: 'Flours' },
  { id: 'Semolina & Rava', label: 'Semolina & Rava' },
] as const;

const PACK_FILTER_OPTIONS = ['Any', '500 gm', '1 Kg', '5 Kg', '10 Kg', '25 Kg', '40 Kg', '50 Kg'];

const USE_TAG_OPTIONS = [
  'All Uses',
  'Rotis & Parathas',
  'Bakery & Biscuits',
  'Halwa & Upma',
  'Puris & Snacks',
  'Tandoori & HoReCa',
];

/* 3D Interactive Card Component */
const Product3DCard: React.FC<{
  product: ProductItem;
  index: number;
  viewMode: 'grid' | 'list';
  isCompared: boolean;
  onToggleCompare: (slug: string) => void;
  onQuickView: (product: ProductItem) => void;
  onOpenEnquiry: (product?: string) => void;
}> = ({ product, index, viewMode, isCompared, onToggleCompare, onQuickView, onOpenEnquiry }) => {
  const [selectedPack, setSelectedPack] = useState(product.packSizes[0] ?? '25 Kg');
  const [pouchHover, setPouchHover] = useState(false);
  const [pouchLocked, setPouchLocked] = useState(false);
  const backPouchSrc = resolveProductBackImage(product.displayTitle);
  const hasBackPouch = Boolean(backPouchSrc);
  const showBackPouch = hasBackPouch && (pouchLocked || pouchHover);
  const media = PRODUCT_MEDIA[product.slug] ?? {
    bg: rotisImg,
    pouch: chakkiPouchImg,
    badge: product.packSizes.join(', '),
  };

  // 3D pointer tilt motion
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(y, { stiffness: 180, damping: 22 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const pouchX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const pouchY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const isBulkOnly = !product.channelTags.includes('Retail packs');

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.07, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.article
        onClick={() => {
          window.location.hash = `#/product/${product.slug}`;
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileHover={{ y: -6 }}
        className={`group relative h-full cursor-pointer rounded-2xl bg-[#FFFDF8] border border-[#CFA66B]/75 shadow-[0_14px_34px_-16px_rgba(74,14,26,0.22)] hover:border-[#8B1E2D]/70 hover:shadow-[0_24px_48px_-16px_rgba(74,14,26,0.34)] transition-shadow duration-300 overflow-hidden flex ${
          viewMode === 'list' ? 'flex-col sm:flex-row' : 'flex-col'
        }`}
      >
        {/* Top / Left Photographic + 3D Pouch Visual Stage */}
        <div
          className={`relative overflow-hidden bg-[#2E0710] shrink-0 ${
            viewMode === 'list' ? 'sm:w-72 h-56 sm:h-auto' : 'h-56 w-full'
          }`}
        >
          <img
            src={media.bg}
            alt={product.displayTitle}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-75"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#2E0710] via-[#2E0710]/35 to-[#2E0710]/25"
          />

          {/* Top-Left Status Badge */}
          <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
            <span
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] shadow-md ${
                isBulkOnly
                  ? 'bg-[#4A0E1A] text-[#EBCB8B] border border-[#EBCB8B]/45'
                  : 'bg-[#1F4023] text-[#FBF5E8] border border-[#EBCB8B]/35'
              }`}
            >
              {isBulkOnly ? 'BULK / B2B' : 'RETAIL & B2B'}
            </span>
          </div>

          {/* Top-Right Quick Action Buttons */}
          <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleCompare(product.slug);
              }}
              title={isCompared ? 'Remove from comparison' : 'Compare product'}
              aria-pressed={isCompared}
              className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all cursor-pointer shadow-md ${
                isCompared
                  ? 'bg-[#EBCB8B] text-[#2E0710]'
                  : 'bg-[#FFFDF8]/90 text-[#4A0E1A] hover:bg-[#EBCB8B]'
              }`}
            >
              {isCompared ? <Check className="w-4 h-4" /> : <Scale className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenEnquiry(`${product.displayTitle} (${selectedPack})`);
              }}
              title={`Quick enquire ${product.displayTitle}`}
              className="w-8 h-8 rounded-full bg-[#FFFDF8]/90 text-[#4A0E1A] hover:bg-[#EBCB8B] flex items-center justify-center backdrop-blur-md transition-all cursor-pointer shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
            </button>
          </div>

          {/* Floating 3D Product Pouch Overlay — Hover or Click to View Back Side if available */}
          <motion.div
            style={{ x: pouchX, y: pouchY, perspective: 900 }}
            onMouseEnter={() => { if (hasBackPouch) setPouchHover(true); }}
            onMouseLeave={() => setPouchHover(false)}
            onClick={(e) => {
              if (!hasBackPouch) return;
              e.stopPropagation();
              setPouchLocked((prev) => !prev);
            }}
            title={hasBackPouch ? 'Hover or click to view back side' : product.displayTitle}
            className="absolute right-3 bottom-3 z-20 w-24 sm:w-28 cursor-pointer pointer-events-auto drop-shadow-[0_14px_22px_rgba(0,0,0,0.65)]"
          >
            <div
              style={{
                transform: showBackPouch ? 'rotateY(180deg) scale(1.08)' : 'rotateY(0deg) scale(1)',
                transformStyle: 'preserve-3d',
                transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative w-full"
            >
              <img
                src={(product as any).imageUrl || media.pouch}
                alt={`${product.displayTitle} front pack`}
                style={{
                  filter: (product as any).imageUrl ? undefined : product.filterCss,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
                className="w-full h-auto object-contain rounded-lg"
              />
              {backPouchSrc && (
                <img
                  src={backPouchSrc}
                  alt={`${product.displayTitle} back pack`}
                  style={{
                    transform: 'rotateY(180deg)',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                  className="absolute inset-0 w-full h-auto object-contain rounded-lg"
                />
              )}
            </div>
          </motion.div>

          {/* Bottom-Left Texture / Pack Pill */}
          <div className="absolute bottom-3 left-3 z-20 max-w-[60%]">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#2E0710]/85 border border-[#C9A24B]/50 backdrop-blur-sm px-2.5 py-1 text-[10px] font-semibold text-[#EBCB8B]">
              <FlaskConical className="w-3 h-3 shrink-0" />
              <span className="truncate">QC Verified</span>
            </span>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B1E2D]">
              <span>{product.category}</span>
              <span className="text-[#A8782E]">{media.badge}</span>
            </div>

            <div className="mt-1 flex items-center gap-1.5">
              <h2 className="font-serif-royal text-2xl font-semibold text-[#4A0E1A] leading-tight group-hover:text-[#8B1E2D] transition-colors">
                {product.displayTitle}
              </h2>
              <BadgeCheck className="w-4 h-4 text-[#C9A24B] shrink-0" aria-hidden="true" />
            </div>

            <p className="mt-1.5 text-xs text-[#3A1A12]/80 leading-relaxed line-clamp-2">
              {product.shortDescription}
            </p>

            <p className="mt-2 text-[11px] text-[#4B2D23]/80">
              <strong className="text-[#4A0E1A]">Best for:</strong> {product.bestFor}
            </p>

            {/* Interactive Pack Size Pills */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {product.packSizes.map((size) => {
                const active = selectedPack === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPack(size);
                    }}
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#4A0E1A] text-[#EBCB8B] shadow-sm'
                        : 'bg-[#F7EDD9] text-[#4A0E1A] border border-[#C9A24B]/45 hover:bg-[#EFDFC0]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Card Footer */}
          <div className="mt-4 pt-3.5 border-t border-[#C9A24B]/30 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenEnquiry(`${product.displayTitle} (${selectedPack})`);
              }}
              className="btn-gold rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer"
            >
              Enquire ({selectedPack})
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#8B1E2D] hover:text-[#4A0E1A] transition-colors cursor-pointer"
            >
              <span>Explore</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
};

export const AllInOneProductsView: React.FC<{
  onOpenEnquiry: (product?: string) => void;
  onToast: (msg: string) => void;
}> = ({ onOpenEnquiry, onToast }) => {
  const { products: PRODUCTS } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedPackFilter, setSelectedPackFilter] = useState<string>('Any');
  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);
  const [selectedUseTag, setSelectedUseTag] = useState<string>('All Uses');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<ProductSortMode>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { All: PRODUCTS.length };
    for (const p of PRODUCTS) {
      map[p.category] = (map[p.category] ?? 0) + 1;
    }
    return map;
  }, [PRODUCTS]);

  const visibleProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedPackFilter !== 'Any' && !p.packSizes.includes(selectedPackFilter)) return false;
      if (
        selectedChannels.length > 0 &&
        !selectedChannels.some((ch) => p.channelTags.includes(ch as 'Retail packs' | 'Bulk / B2B'))
      ) {
        return false;
      }
      if (selectedUseTag !== 'All Uses') {
        const hay = `${p.bestFor} ${p.uses.join(' ')} ${p.tagline}`.toLowerCase();
        if (selectedUseTag === 'Rotis & Parathas' && !hay.includes('roti')) return false;
        if (selectedUseTag === 'Bakery & Biscuits' && !hay.includes('bak') && !hay.includes('cake')) return false;
        if (selectedUseTag === 'Halwa & Upma' && !hay.includes('halwa') && !hay.includes('upma')) return false;
        if (selectedUseTag === 'Puris & Snacks' && !hay.includes('puri') && !hay.includes('snack')) return false;
        if (selectedUseTag === 'Tandoori & HoReCa' && !hay.includes('tandoori') && !hay.includes('commercial'))
          return false;
      }
      if (q) {
        const text =
          `${p.displayTitle} ${p.name} ${p.category} ${p.shortDescription} ${p.bestFor} ${p.texture} ${p.packSizes.join(' ')}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });

    if (sort === 'name-asc') return [...list].sort((a, b) => a.displayTitle.localeCompare(b.displayTitle));
    if (sort === 'name-desc') return [...list].sort((a, b) => b.displayTitle.localeCompare(a.displayTitle));
    return list;
  }, [PRODUCTS, selectedCategory, selectedPackFilter, selectedChannels, selectedUseTag, query, sort]);

  const compareItems = compareSlugs
    .map((s) => PRODUCTS.find((p) => p.slug === s))
    .filter((p): p is ProductItem => Boolean(p));

  const toggleChannel = (channel: string) => {
    setSelectedChannels((prev) =>
      prev.includes(channel) ? prev.filter((c) => c !== channel) : [...prev, channel],
    );
  };

  const resetAllFilters = () => {
    setSelectedCategory('All');
    setSelectedPackFilter('Any');
    setSelectedChannels([]);
    setSelectedUseTag('All Uses');
    setQuery('');
    setSort('featured');
  };

  const handleToggleCompare = (slug: string) => {
    const res = toggleCompareSlug(compareSlugs, slug, 3);
    if (res.limitReached) {
      onToast('You can compare up to 3 products at a time.');
      return;
    }
    setCompareSlugs(res.next);
  };

  return (
    <div className="bg-parchment min-h-screen">
      {/* =====================================================================
          1. PHOTOGRAPHIC HERO BANNER (Matching Other Pages + 3D Product Stage)
      ===================================================================== */}
      <section className="relative overflow-hidden bg-[#2E0710] text-[#FBF5E8] min-h-[380px] sm:min-h-[430px] flex items-center">
        <img
          src={productsHeroBg}
          alt="UJAS stone-milled wheat flours, semolina and retail-to-bulk packaging"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50 scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#22040B]/95 via-[#3B0A15]/85 to-[#2E0710]/65"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#2E0710] via-transparent to-transparent"
        />

        {/* Flanking Wheat Stalks */}
        <img
          src={heroWheatLeftImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none hidden xl:block absolute -left-16 -bottom-10 w-36 opacity-40 z-0 select-none"
        />

        {/* Subtle Floating Gold Motes */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {[
            { left: '16%', top: '25%', delay: 0 },
            { left: '42%', top: '75%', delay: 1.2 },
            { left: '78%', top: '20%', delay: 0.8 },
          ].map((m, i) => (
            <motion.span
              key={i}
              style={{ left: m.left, top: m.top }}
              animate={{ y: [-6, 8, -6], opacity: [0.3, 0.85, 0.3] }}
              transition={{ duration: 4.5 + i, repeat: Infinity, delay: m.delay }}
              className="absolute w-1.5 h-1.5 rounded-full bg-[#EBCB8B]"
            />
          ))}
        </div>

        <div className="relative z-20 w-[90%] mx-auto py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Hero Typography */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-xs sm:text-[13px] text-[#E9D1A8]/85">
              <a href="#/home" className="hover:text-[#F6DC9D] transition-colors">
                Home
              </a>
              <span className="text-[#C9A24B]/70">/</span>
              <span className="text-[#F8E7C0] font-medium">Products</span>
            </nav>

            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#E6BC6E]">
              UJAS PREMIUM QUALITY · COMPLETE CATALOGUE
            </p>

            <h1 className="mt-2 font-serif-royal text-4xl sm:text-5xl lg:text-[3.6rem] font-semibold tracking-tight leading-[1.06] text-[#FBF4E5] drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
              Pure Wheat <span className="italic font-normal text-gold-gradient">Essentials</span>
            </h1>

            <p className="mt-3.5 text-sm sm:text-base text-[#F4E6CE]/90 max-w-xl leading-relaxed">
              Explore all 8 stone-milled UJAS flours, semolina, rava, and wheat bran products in one
              interactive directory—from 500 gm &amp; 1 Kg family packs to 50 Kg commercial supply.
            </p>

            {/* Stat Chips matching reference header badges */}
            <div className="mt-6 flex flex-wrap gap-3">
              {[
                { label: `${PRODUCTS.length} Products`, sub: 'Complete Portfolio' },
                { label: '500 gm – 50 Kg', sub: 'Retail & Bulk Packs' },
                { label: '100% Pure', sub: 'In-House QC Tested' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-[#4A0E1A]/80 border border-[#C9A24B]/45 backdrop-blur-md px-4 py-2.5"
                >
                  <div className="text-sm font-bold text-[#EBCB8B]">{stat.label}</div>
                  <div className="text-[11px] text-[#F7EDD9]/80">{stat.sub}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right 3D Fanned Product Stage */}
          <div className="lg:col-span-5 hidden md:flex items-center justify-center">
            <div className="relative w-full max-w-[360px] h-[250px] flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute w-[250px] h-[250px] rounded-full border border-dashed border-[#EBCB8B]/30"
              />
              <motion.img
                src={goldMaidaPouchImg}
                alt="UJAS Gold Maida"
                animate={{ y: [-4, 5, -4] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-2 bottom-4 w-28 -rotate-12 drop-shadow-[0_18px_24px_rgba(0,0,0,0.5)]"
              />
              <motion.img
                src={soojiPouchImg}
                alt="UJAS Sooji"
                animate={{ y: [4, -5, 4] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute right-2 bottom-4 w-28 rotate-12 drop-shadow-[0_18px_24px_rgba(0,0,0,0.5)]"
              />
              <motion.img
                src={chakkiPouchImg}
                alt="UJAS Chakki Fresh Atta"
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 w-36 drop-shadow-[0_24px_32px_rgba(0,0,0,0.65)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. MAIN DIRECTORY: LEFT FILTER SIDEBAR + RIGHT 3D PRODUCT GRID (90% WIDTH)
      ===================================================================== */}
      <section className="py-10 sm:py-14">
        <div className="w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Mobile Collapsible Filter Trigger */}
          <div className="lg:hidden flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFFDF8] border border-[#CFA66B]/80 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#4A0E1A] shadow-sm cursor-pointer"
            >
              <Filter className="w-4 h-4 text-[#8B1E2D]" />
              <span>{mobileFiltersOpen ? 'Hide Filters' : 'Filter Products'}</span>
            </button>
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1 rounded-xl bg-[#FFFDF8] border border-[#CFA66B]/80 px-3.5 py-2.5 text-xs font-semibold text-[#8B1E2D] shadow-sm cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          {/* LEFT SIDEBAR FILTERS */}
          <aside
            className={`${
              mobileFiltersOpen ? 'block' : 'hidden'
            } lg:block lg:col-span-3 lg:sticky lg:top-[84px] rounded-2xl bg-[#FFFDF8] border border-[#CFA66B]/80 p-5 shadow-[0_16px_40px_-20px_rgba(74,14,26,0.18)] space-y-6`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#C9A24B]/30">
              <div className="flex items-center gap-2 text-[#4A0E1A] font-semibold text-sm">
                <Filter className="w-4 h-4 text-[#8B1E2D]" />
                <span>Filters</span>
              </div>
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#8B1E2D] hover:text-[#4A0E1A] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>

            {/* Category List with Counts */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#4A0E1A] mb-2.5">
                Category
              </h3>
              <div className="space-y-1">
                {CATEGORY_OPTIONS.map((cat) => {
                  const active = selectedCategory === cat.id;
                  const count = categoryCounts[cat.id] ?? 0;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#4A0E1A] text-[#EBCB8B] shadow-sm'
                          : 'text-[#3A1A12] hover:bg-[#F7EDD9]'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span
                        className={`text-[11px] tabular-nums ${
                          active ? 'text-[#EBCB8B]' : 'text-[#8B1E2D]/75'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pack Size Pills */}
            <div className="pt-2 border-t border-[#C9A24B]/25">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#4A0E1A] mb-2.5">
                Pack Size
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {PACK_FILTER_OPTIONS.map((sz) => {
                  const active = selectedPackFilter === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedPackFilter(sz)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#4A0E1A] text-[#EBCB8B]'
                          : 'bg-[#FBF5E8] text-[#4A0E1A] border border-[#C9A24B]/45 hover:bg-[#F7EDD9]'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Supply Channel Checkboxes */}
            <div className="pt-2 border-t border-[#C9A24B]/25">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#4A0E1A] mb-2.5">
                Supply Channel
              </h3>
              <div className="space-y-2">
                {['Retail packs', 'Bulk / B2B'].map((ch) => {
                  const checked = selectedChannels.includes(ch);
                  return (
                    <label
                      key={ch}
                      className="flex items-center gap-2.5 text-xs font-medium text-[#3A1A12] cursor-pointer select-none"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleChannel(ch)}
                        className="w-4 h-4 accent-[#4A0E1A] rounded cursor-pointer"
                      />
                      <span>{ch}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Culinary & Trade Uses */}
            <div className="pt-2 border-t border-[#C9A24B]/25">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#4A0E1A] mb-2.5">
                Best For
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {USE_TAG_OPTIONS.map((tag) => {
                  const active = selectedUseTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setSelectedUseTag(tag)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#4A0E1A] text-[#EBCB8B]'
                          : 'bg-[#FBF5E8] text-[#3A1A12] border border-[#C9A24B]/40 hover:bg-[#F7EDD9]'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={resetAllFilters}
              className="w-full py-2.5 rounded-xl border border-[#C9A24B]/60 text-xs font-semibold text-[#4A0E1A] hover:bg-[#F7EDD9] transition-colors cursor-pointer"
            >
              Clear all filters
            </button>
          </aside>

          {/* RIGHT MAIN CATALOGUE */}
          <div className="lg:col-span-9 space-y-6">
            {/* Top Toolbar Card */}
            <div className="rounded-2xl bg-[#FFFDF8] border border-[#CFA66B]/75 px-4 sm:px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-xs sm:text-sm text-[#3A1A12]/80">
                  Showing <strong className="text-[#4A0E1A] tabular-nums">{visibleProducts.length}</strong> of{' '}
                  <span className="tabular-nums">{PRODUCTS.length}</span> products
                </span>
                {compareSlugs.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCompareOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#4A0E1A] text-[#EBCB8B] px-3 py-1 text-[11px] font-semibold cursor-pointer"
                  >
                    <Scale className="w-3.5 h-3.5" />
                    Compare ({compareSlugs.length}/3)
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-56">
                  <Search className="w-4 h-4 text-[#8B1E2D] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search atta, maida, sooji..."
                    aria-label="Search products"
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FBF5E8] border border-[#C9A24B]/55 text-xs sm:text-sm"
                  />
                </div>

                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as ProductSortMode)}
                  aria-label="Sort products"
                  className="px-3 py-2 rounded-xl bg-[#FBF5E8] border border-[#C9A24B]/55 text-xs sm:text-sm text-[#3A1A12]"
                >
                  <option value="featured">Featured</option>
                  <option value="name-asc">Name: A to Z</option>
                  <option value="name-desc">Name: Z to A</option>
                </select>

                <div className="inline-flex rounded-xl border border-[#C9A24B]/55 bg-[#FBF5E8] p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                    className={`p-2 rounded-lg transition-colors cursor-pointer ${
                      viewMode === 'grid' ? 'bg-[#4A0E1A] text-[#EBCB8B]' : 'text-[#4A0E1A]'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                    className={`p-2 rounded-lg transition-colors cursor-pointer ${
                      viewMode === 'list' ? 'bg-[#4A0E1A] text-[#EBCB8B]' : 'text-[#4A0E1A]'
                    }`}
                  >
                    <LayoutList className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Product Cards Grid / List */}
            {visibleProducts.length === 0 ? (
              <div className="rounded-2xl bg-[#FFFDF8] border border-[#CFA66B]/75 p-12 text-center space-y-3">
                <p className="font-serif-royal text-2xl text-[#4A0E1A]">No matching products found</p>
                <p className="text-sm text-[#3A1A12]/75">
                  Try clearing your filters or search query to view all {PRODUCTS.length} UJAS products.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="btn-outline-maroon rounded-full px-5 py-2 text-xs font-semibold cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
                    : 'space-y-5'
                }
              >
                {visibleProducts.map((product, idx) => (
                  <Product3DCard
                    key={product.slug}
                    product={product}
                    index={idx}
                    viewMode={viewMode}
                    isCompared={compareSlugs.includes(product.slug)}
                    onToggleCompare={handleToggleCompare}
                    onQuickView={(p) => {
                      setOpenFaq(0);
                      setQuickViewProduct(p);
                    }}
                    onOpenEnquiry={onOpenEnquiry}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. ALL-IN-ONE PACK SIZE & SPECIFICATION MATRIX
      ===================================================================== */}
      <section className="py-12 sm:py-16 bg-parchment-warm border-t border-[#C9A24B]/35">
        <div className="w-[90%] mx-auto">
          <ScrollReveal direction="up">
            <div className="text-center max-w-2xl mx-auto mb-9">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8B1E2D]">
                COMPLETE SPECIFICATION MATRIX
              </p>
              <h2 className="font-serif-royal font-semibold text-3xl sm:text-4xl text-[#4A0E1A] mt-2">
                UJAS Pack Sizes &amp; <span className="italic text-[#8B1E2D]">Applications</span>
              </h2>
              <WheatDivider className="mt-4" />
            </div>
          </ScrollReveal>

          <div className="overflow-x-auto rounded-2xl border border-[#C9A24B]/65 bg-[#FFFDF8] shadow-lg">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-[#4A0E1A] text-[#EBCB8B] text-xs uppercase tracking-[0.14em]">
                  <th className="py-4 px-5 font-semibold">Product</th>
                  <th className="py-4 px-5 font-semibold">Category</th>
                  <th className="py-4 px-5 font-semibold">Texture</th>
                  <th className="py-4 px-5 font-semibold">Available Pack Sizes</th>
                  <th className="py-4 px-5 font-semibold">Best For</th>
                  <th className="py-4 px-5 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C9A24B]/25 text-xs sm:text-sm text-[#3A1A12]">
                {PRODUCTS.map((p) => (
                  <tr key={p.slug} className="hover:bg-[#FBF5E8]/85 transition-colors">
                    <td className="py-3.5 px-5 font-serif-royal text-lg font-semibold text-[#4A0E1A]">
                      {p.displayTitle}
                    </td>
                    <td className="py-3.5 px-5 text-xs font-medium text-[#8B1E2D]">{p.category}</td>
                    <td className="py-3.5 px-5 text-xs text-[#3A1A12]/80">{p.texture}</td>
                    <td className="py-3.5 px-5">
                      <div className="flex flex-wrap gap-1">
                        {p.packSizes.map((sz) => (
                          <span
                            key={sz}
                            className="rounded-full bg-[#F7EDD9] border border-[#C9A24B]/45 px-2.5 py-0.5 text-[11px] font-semibold text-[#4A0E1A]"
                          >
                            {sz}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5 px-5 text-xs text-[#3A1A12]/85">{p.bestFor}</td>
                    <td className="py-3.5 px-5 text-right">
                      <button
                        type="button"
                        onClick={() => onOpenEnquiry(p.displayTitle)}
                        className="btn-outline-maroon rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
                      >
                        Enquire
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. ROYAL MAROON SUPPLY & QUALITY ASSURANCE BAND
      ===================================================================== */}
      <section className="bg-royal-maroon text-[#FBF5E8] py-14 border-t border-[#C9A24B]/35">
        <div className="w-[90%] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: FlaskConical, title: 'In-House QC Laboratory', desc: 'Every batch tested for granulation, moisture & softness.' },
            { icon: Package, title: 'Retail & Bulk Packaging', desc: '500 gm & 1 Kg family packs up to 50 Kg commercial sacks.' },
            { icon: Truck, title: 'Direct Fleet Logistics', desc: 'Dependable dispatch from Bavla, Ahmedabad across India.' },
            { icon: ShieldCheck, title: 'Zero Additives', desc: '100% pure wheat milling with uncompromised hygiene.' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#C9A24B]/40 bg-[#2E0710]/70 p-5 flex items-start gap-3.5"
              >
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#EBCB8B] to-[#A8782E] flex items-center justify-center text-[#2E0710] shrink-0">
                  <Icon className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-serif-royal text-lg font-semibold text-[#EBCB8B]">{item.title}</h3>
                  <p className="mt-1 text-xs text-[#F7EDD9]/80 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          4B. RECIPE INSPIRATION (EMBEDDED ON PRODUCTS PAGE)
      ===================================================================== */}
      <RecipeInspirationSection />

      <DynamicCmsBlocks pageSlug="products" />

      {/* =====================================================================
          5. QUICK-VIEW FULL SPECIFICATION MODAL (ALL DETAILS IN ONE PAGE)
      ===================================================================== */}
      {quickViewProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={quickViewProduct.displayTitle}
          className="fixed inset-0 z-[85] bg-[#2E0710]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setQuickViewProduct(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-parchment border border-[#C9A24B] p-6 sm:p-8 text-[#3A1A12] shadow-2xl"
          >
            <FiligreeCorner className="absolute top-2.5 left-2.5 opacity-70" />
            <FiligreeCorner className="absolute top-2.5 right-2.5 rotate-90 opacity-70" />

            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#C9A24B]/35">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8B1E2D]">
                  {quickViewProduct.category} · {quickViewProduct.channelTags.join(' / ')}
                </p>
                <h2 className="font-serif-royal text-3xl sm:text-4xl font-semibold text-[#4A0E1A]">
                  {quickViewProduct.displayTitle}
                </h2>
                <p className="text-sm italic text-[#8B1E2D] mt-0.5">{quickViewProduct.tagline}</p>
              </div>
              <button
                type="button"
                onClick={() => setQuickViewProduct(null)}
                aria-label="Close product quick view"
                className="w-9 h-9 rounded-full border border-[#8B1E2D]/35 flex items-center justify-center text-[#4A0E1A] hover:bg-[#F7EDD9] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-4 rounded-2xl bg-[#2E0710] p-5 text-center border border-[#C9A24B]/50">
                <ProductPackVisual
                  name={quickViewProduct.displayTitle}
                  ribbonText={quickViewProduct.ribbonText}
                  ribbonColor={quickViewProduct.ribbonColor}
                  filterCss={quickViewProduct.filterCss}
                  size="md"
                />
                <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                  {quickViewProduct.packSizes.map((sz) => (
                    <span
                      key={sz}
                      className="rounded-full bg-[#4A0E1A] border border-[#C9A24B]/50 px-2.5 py-0.5 text-[11px] font-semibold text-[#EBCB8B]"
                    >
                      {sz}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-8 space-y-5">
                <p className="text-sm leading-relaxed text-[#3A1A12]/90">{quickViewProduct.overview}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#FFFDF8] border border-[#C9A24B]/45 p-3.5">
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#8B1E2D] mb-2 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> Key Benefits
                    </h3>
                    <ul className="space-y-1.5">
                      {quickViewProduct.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-xs">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#8B1E2D] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-[#FFFDF8] border border-[#C9A24B]/45 p-3.5">
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#8B1E2D] mb-2 flex items-center gap-1.5">
                      <Wheat className="w-3.5 h-3.5" /> Culinary Uses
                    </h3>
                    <ul className="space-y-1.5">
                      {quickViewProduct.uses.map((u) => (
                        <li key={u} className="flex items-start gap-2 text-xs">
                          <Check className="w-3.5 h-3.5 text-[#A8782E] shrink-0 mt-0.5" />
                          <span>{u}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {quickViewProduct.specifications.map((s) => (
                    <div key={s.label} className="rounded-lg bg-[#FFFDF8] border border-[#C9A24B]/35 px-3 py-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8B1E2D] block">
                        {s.label}
                      </span>
                      <span className="text-xs font-medium text-[#4A0E1A]">{s.value}</span>
                    </div>
                  ))}
                </div>

                {quickViewProduct.faqs.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#8B1E2D]">FAQs</h3>
                    {quickViewProduct.faqs.map((faq, idx) => (
                      <div key={faq.q} className="rounded-lg bg-[#FFFDF8] border border-[#C9A24B]/35">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                          className="w-full px-3.5 py-2 text-left flex items-center justify-between text-xs font-semibold text-[#4A0E1A] cursor-pointer"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#8B1E2D] transition-transform ${
                              openFaq === idx ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {openFaq === idx && (
                          <p className="px-3.5 pb-2.5 text-xs text-[#3A1A12]/80">{faq.a}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const title = quickViewProduct.displayTitle;
                      setQuickViewProduct(null);
                      onOpenEnquiry(title);
                    }}
                    className="btn-gold rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    Enquire for {quickViewProduct.displayTitle}
                  </button>
                  <a
                    href={`#/product/${quickViewProduct.slug}`}
                    onClick={() => setQuickViewProduct(null)}
                    className="btn-outline-maroon rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold"
                  >
                    Open Full Page →
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Floating Compare Bar */}
      {compareSlugs.length > 0 && !compareOpen && (
        <div className="fixed bottom-16 md:bottom-5 left-1/2 -translate-x-1/2 z-40 bg-[#2E0710] text-[#FBF5E8] border border-[#D9B26A] rounded-full px-5 py-2.5 shadow-2xl flex items-center gap-4">
          <span className="text-xs font-medium whitespace-nowrap">
            {compareSlugs.length} / 3 products selected
          </span>
          <button
            type="button"
            onClick={() => setCompareOpen(true)}
            className="btn-gold rounded-full px-4 py-1.5 text-xs whitespace-nowrap cursor-pointer"
          >
            Open Comparison
          </button>
          <button
            type="button"
            onClick={() => setCompareSlugs([])}
            aria-label="Clear comparison selection"
            className="text-[#EBCB8B] hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Comparison Drawer Modal */}
      {compareOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Product Comparison Drawer"
          className="fixed inset-0 z-[80] bg-[#2E0710]/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-parchment border border-[#C9A24B] p-6 sm:p-8 text-[#3A1A12] shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#C9A24B]/35">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#8B1E2D] font-semibold">
                  SIDE-BY-SIDE COMPARISON
                </p>
                <h2 className="font-serif-royal text-3xl font-semibold text-[#4A0E1A]">
                  Compare UJAS Products
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                aria-label="Close comparison drawer"
                className="w-9 h-9 rounded-full border border-[#8B1E2D]/30 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {compareItems.length === 0 ? (
              <p className="py-10 text-center text-sm">Select products to compare them side by side.</p>
            ) : (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                {compareItems.map((item) => (
                  <div
                    key={item.slug}
                    className="rounded-xl bg-white/80 border border-[#C9A24B]/45 p-5 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif-royal text-2xl font-semibold text-[#4A0E1A]">
                          {item.displayTitle}
                        </h3>
                        <button
                          type="button"
                          onClick={() => handleToggleCompare(item.slug)}
                          aria-label={`Remove ${item.displayTitle} from comparison`}
                          className="text-[#8B1E2D] hover:text-[#2E0710] cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="text-xs space-y-2 pt-2 border-t border-[#C9A24B]/25">
                        <div>
                          <span className="font-semibold text-[#8B1E2D] block">Category</span>
                          <span>{item.category}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#8B1E2D] block">Texture</span>
                          <span>{item.texture}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#8B1E2D] block">Best For</span>
                          <span>{item.bestFor}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#8B1E2D] block">Pack Sizes</span>
                          <span>{item.packSizes.join(', ')}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#C9A24B]/25 flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setCompareOpen(false);
                          onOpenEnquiry(item.displayTitle);
                        }}
                        className="btn-gold flex-1 rounded-full py-2 text-xs cursor-pointer"
                      >
                        Enquire
                      </button>
                      <a
                        href={`#/product/${item.slug}`}
                        onClick={() => setCompareOpen(false)}
                        className="btn-outline-maroon rounded-full px-3 py-2 text-xs font-medium"
                      >
                        Details
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
