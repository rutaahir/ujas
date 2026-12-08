import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Download,
  MessageCircle,
  Scale,
  Search,
  X,
} from 'lucide-react';
import { PRODUCTS, RECIPES, SITE_CONFIG, type ProductItem } from '../data/siteData';
import {
  filterProducts,
  toggleCompareSlug,
  type ProductFilterTab,
  type ProductSortMode,
} from '../utils/appLogic';
import { PageHero, WheatDivider } from '../components/Ornaments';
import { ProductPackVisual, TiltCard } from '../components/ProductVisual';

const FILTER_TABS: ProductFilterTab[] = [
  'All',
  'Flours',
  'Semolina & Rava',
  'By-products',
  'Bulk / B2B',
  'Retail packs',
];

/* ============================================================================
   PAGE 6: PRODUCTS LISTING (#/products)
============================================================================ */
export const ProductsPage: React.FC<{
  onOpenEnquiry: (product?: string) => void;
  onToast: (msg: string) => void;
}> = ({ onOpenEnquiry, onToast }) => {
  const [activeFilter, setActiveFilter] = useState<ProductFilterTab>('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<ProductSortMode>('featured');
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const visibleProducts = filterProducts(PRODUCTS, {
    filter: activeFilter,
    query,
    sort,
  });

  const compareItems = compareSlugs
    .map((s) => PRODUCTS.find((p) => p.slug === s))
    .filter((p): p is ProductItem => Boolean(p));

  const handleToggleCompare = (slug: string) => {
    const res = toggleCompareSlug(compareSlugs, slug, 3);
    if (res.limitReached) {
      onToast('You can compare up to 3 products at a time.');
      return;
    }
    setCompareSlugs(res.next);
  };

  return (
    <div>
      <PageHero
        eyebrow="UJAS PREMIUM QUALITY"
        title="Our Products"
        subtitle="A range of high-quality wheat essentials crafted for your kitchen."
        breadcrumb={[{ label: 'Home', href: '#/home' }, { label: 'Products' }]}
      />

      {/* Bulk buyer ribbon */}
      <div className="bg-[#4A0E1A] text-[#FBF5E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-[#F7EDD9]/90 text-center sm:text-left">
            <strong className="text-[#EBCB8B]">Bulk buyer or distributor?</strong> Request custom
            packaging and high-volume supply pricing for Sooji, Maida, Rava, and Atta.
          </p>
          <button
            type="button"
            onClick={() => onOpenEnquiry('Mixed Bulk Order')}
            className="btn-gold rounded-full px-5 py-2 text-xs whitespace-nowrap shrink-0"
          >
            Request a Quote
          </button>
        </div>
      </div>

      {/* Sticky Filter + Search Bar */}
      <section className="sticky top-[62px] z-30 bg-[#FBF5E8]/95 backdrop-blur-md border-b border-[#C9A24B]/35 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Category Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter products">
              {FILTER_TABS.map((tab) => {
                const active = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(tab)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#4A0E1A] text-[#EBCB8B] shadow-sm'
                        : 'bg-[#F7EDD9] text-[#3A1A12] hover:bg-[#EFDFC0]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Search & Sort */}
            <div className="flex items-center gap-2.5 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-60">
                <Search className="w-4 h-4 text-[#8B1E2D] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter products..."
                  aria-label="Filter products by name or use"
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-white border border-[#C9A24B]/55 text-xs sm:text-sm"
                />
              </div>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as ProductSortMode)}
                aria-label="Sort products"
                className="px-3 py-2 rounded-lg bg-white border border-[#C9A24B]/55 text-xs sm:text-sm text-[#3A1A12]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="bg-parchment py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6 text-xs text-[#3A1A12]/70">
            <span>
              Showing <strong className="text-[#4A0E1A] tabular-nums">{visibleProducts.length}</strong> of{' '}
              <span className="tabular-nums">{PRODUCTS.length}</span> products
            </span>
            {compareSlugs.length > 0 && (
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="inline-flex items-center gap-1.5 font-semibold text-[#8B1E2D] hover:text-[#4A0E1A]"
              >
                <Scale className="w-4 h-4" />
                Compare Selected ({compareSlugs.length}/3)
              </button>
            )}
          </div>

          {visibleProducts.length === 0 ? (
            <div className="card-parchment rounded-2xl p-12 text-center space-y-3">
              <p className="font-serif-royal text-2xl text-[#4A0E1A]">No matching products found</p>
              <p className="text-sm text-[#3A1A12]/75">
                Try clearing your filter or search query to view all 8 UJAS wheat essentials.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter('All');
                  setQuery('');
                }}
                className="btn-outline-maroon rounded-full px-5 py-2 text-xs font-semibold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {visibleProducts.map((product) => {
                const isCompared = compareSlugs.includes(product.slug);
                return (
                  <TiltCard key={product.slug} className="group">
                    <article className="card-parchment rounded-2xl p-5 h-full flex flex-col justify-between">
                      <div>
                        <ProductPackVisual
                          name={product.displayTitle}
                          ribbonText={product.ribbonText}
                          ribbonColor={product.ribbonColor}
                          filterCss={product.filterCss}
                          size="sm"
                        />

                        <div className="mt-4">
                          <div className="text-[11px] text-[#8B1E2D] font-medium">
                            {product.category} · {product.channelTags.join(' / ')}
                          </div>
                          <h2 className="font-serif-royal text-2xl font-semibold text-[#4A0E1A] mt-1">
                            {product.displayTitle}
                          </h2>
                          <p className="mt-1.5 text-xs text-[#3A1A12]/80 leading-relaxed line-clamp-2">
                            {product.shortDescription}
                          </p>
                          <p className="mt-3 text-[11px] text-[#3A1A12]/70">
                            <span className="font-semibold text-[#4A0E1A]">Packs:</span>{' '}
                            {product.packSizes.join(' · ')}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#C9A24B]/30 space-y-2.5">
                        <div className="flex items-center gap-2">
                          <a
                            href={`#/product/${product.slug}`}
                            className="btn-gold flex-1 text-center rounded-full py-2 text-xs"
                          >
                            View Product
                          </a>
                          <button
                            type="button"
                            onClick={() => onOpenEnquiry(product.displayTitle)}
                            className="btn-outline-maroon rounded-full px-3.5 py-2 text-xs font-medium"
                          >
                            Enquire
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleToggleCompare(product.slug)}
                          aria-pressed={isCompared}
                          aria-label={
                            isCompared
                              ? `Remove ${product.displayTitle} from comparison`
                              : `Compare ${product.displayTitle}`
                          }
                          className={`w-full py-1.5 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1.5 transition-colors ${
                            isCompared
                              ? 'bg-[#4A0E1A] text-[#EBCB8B]'
                              : 'bg-[#F7EDD9] text-[#4A0E1A] hover:bg-[#EFDFC0]'
                          }`}
                        >
                          {isCompared ? <Check className="w-3.5 h-3.5" /> : <Scale className="w-3.5 h-3.5" />}
                          <span>{isCompared ? 'Added to Compare' : 'Compare'}</span>
                        </button>
                      </div>
                    </article>
                  </TiltCard>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Floating Compare Bar */}
      {compareSlugs.length > 0 && !compareOpen && (
        <div className="fixed bottom-16 md:bottom-5 left-1/2 -translate-x-1/2 z-40 bg-[#2E0710] text-[#FBF5E8] border border-[#D9B26A] rounded-full px-5 py-2.5 shadow-2xl flex items-center gap-4">
          <span className="text-xs font-medium whitespace-nowrap">
            {compareSlugs.length} / 3 products selected
          </span>
          <button
            type="button"
            onClick={() => setCompareOpen(true)}
            className="btn-gold rounded-full px-4 py-1.5 text-xs whitespace-nowrap"
          >
            Open Comparison
          </button>
          <button
            type="button"
            onClick={() => setCompareSlugs([])}
            aria-label="Clear comparison selection"
            className="text-[#EBCB8B] hover:text-white"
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
                className="w-9 h-9 rounded-full border border-[#8B1E2D]/30 flex items-center justify-center"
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
                          className="text-[#8B1E2D] hover:text-[#2E0710]"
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
                          <span className="font-semibold text-[#8B1E2D] block">Best Uses</span>
                          <span>{item.bestFor}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#8B1E2D] block">Pack Sizes</span>
                          <span>{item.packSizes.join(', ')}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex gap-2">
                      <a
                        href={`#/product/${item.slug}`}
                        onClick={() => setCompareOpen(false)}
                        className="btn-gold flex-1 text-center rounded-full py-2 text-xs"
                      >
                        Details
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setCompareOpen(false);
                          onOpenEnquiry(item.displayTitle);
                        }}
                        className="btn-outline-maroon rounded-full px-3 py-2 text-xs"
                      >
                        Enquire
                      </button>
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

/* ============================================================================
   PAGE 7: PRODUCT DETAIL TEMPLATE + ALL 8 PAGES (#/product/:slug)
============================================================================ */
export const ProductDetailPage: React.FC<{
  slug: string;
  onOpenEnquiry: (product?: string) => void;
  onToast: (msg: string) => void;
}> = ({ slug, onOpenEnquiry, onToast }) => {
  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];
  const [selectedPack, setSelectedPack] = useState(product.packSizes[0]);
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'uses' | 'bulk'>('overview');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  useEffect(() => {
    setSelectedPack(product.packSizes[0]);
    setActiveTab('overview');
    setOpenFaq(0);
    setSelectedVariantIdx(0);
  }, [product]);

  // Inject Product JSON-LD dynamically per product page
  useEffect(() => {
    const scriptId = 'araxxa-product-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: `UJAS ${product.displayTitle}`,
      brand: { '@type': 'Brand', name: 'UJAS' },
      manufacturer: { '@type': 'Organization', name: SITE_CONFIG.companyName },
      category: product.category,
      description: product.shortDescription,
    });
    return () => {
      script?.remove();
    };
  }, [product]);

  const relatedRecipes = RECIPES.filter((r) => product.relatedRecipes.includes(r.id));
  const relatedProducts = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4);

  const handleDownloadSpec = () => {
    const content = [
      `ARAXXA FOODS PVT. LTD. — UJAS ${product.displayTitle}`,
      `Category: ${product.category}`,
      `Pack Sizes: ${product.packSizes.join(', ')}`,
      '',
      'Indicative values: final specifications to be confirmed by Araxxa Foods',
      ...product.specifications.map((s) => `- ${s.label}: ${s.value}`),
      '',
      `Contact: ${SITE_CONFIG.primaryEmail} | ${SITE_CONFIG.phonePrimary}`,
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `UJAS-${product.slug}-spec-sheet.txt`;
    a.click();
    URL.revokeObjectURL(url);
    onToast(`Downloaded indicative spec sheet for ${product.displayTitle}.`);
  };

  const whatsappText = encodeURIComponent(
    `Hello Araxxa Foods, I would like to enquire about UJAS ${product.displayTitle} (${selectedPack}).`
  );

  return (
    <div>
      {/* Compact Royal Header Band + Breadcrumb */}
      <section className="bg-royal-maroon text-[#FBF5E8] pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#EBCB8B]/80 flex flex-wrap items-center gap-2">
            <a href="#/home" className="hover:text-white">Home</a>
            <span aria-hidden="true">/</span>
            <a href="#/products" className="hover:text-white">Products</a>
            <span aria-hidden="true">/</span>
            <span className="text-[#FBF5E8] font-medium">{product.displayTitle}</span>
          </nav>
        </div>
      </section>

      {/* Split Hero: 360-Style Drag-Rotate Pack Left + Purchase/Enquiry Module Right */}
      <section className="bg-parchment py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6">
              <ProductPackVisual
                name={product.displayTitle}
                ribbonText={product.ribbonText}
                ribbonColor={product.ribbonColor}
                filterCss={product.filterCss}
                size="lg"
                interactive360
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8B1E2D]">
                {product.category} · {product.channelTags.join(' / ')}
              </p>

              <h1 className="font-serif-royal italic font-semibold text-4xl sm:text-5xl text-[#4A0E1A] leading-tight">
                {product.displayTitle}
              </h1>

              <p className="text-base sm:text-lg font-medium text-[#A8782E]">
                {product.tagline}
              </p>

              <p className="text-sm sm:text-[15px] text-[#3A1A12]/88 leading-relaxed">
                {product.overview}
              </p>

              {/* Variant Selector when applicable (e.g., Atta -> Tandoori Wheat Flour, Sooji, Rava) */}
              {product.variants && product.variants.length > 0 && (
                <div className="pt-2">
                  <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#4A0E1A] mb-2">
                    Available Varieties
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v, idx) => (
                      <button
                        key={v.name}
                        type="button"
                        onClick={() => setSelectedVariantIdx(idx)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors ${
                          selectedVariantIdx === idx
                            ? 'bg-[#4A0E1A] text-[#EBCB8B] border-[#4A0E1A]'
                            : 'bg-white text-[#4A0E1A] border-[#C9A24B]/60 hover:bg-[#F7EDD9]'
                        }`}
                      >
                        {v.name}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-[#3A1A12]/75">
                    {product.variants[selectedVariantIdx]?.description}
                  </p>
                </div>
              )}

              {/* Pack Size Selector */}
              <div className="pt-2">
                <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#4A0E1A] mb-2">
                  Select Pack Size
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.packSizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedPack(size)}
                      aria-pressed={selectedPack === size}
                      className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-colors tabular-nums ${
                        selectedPack === size
                          ? 'bg-[#4A0E1A] text-[#EBCB8B] border-[#4A0E1A]'
                          : 'bg-white text-[#3A1A12] border-[#C9A24B]/60 hover:border-[#8B1E2D]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                {product.packNote && (
                  <p className="mt-2 text-[11px] text-[#3A1A12]/65">
                    {/* Note preserved for client confirmation on R Atta and editable pack sizes */}
                    {product.packNote.replace(/\/\*.*?\*\//g, '').trim()}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(`${product.displayTitle} (${selectedPack})`)}
                  className="btn-gold rounded-full px-7 py-3 text-sm"
                >
                  Enquire Now
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSpec}
                  className="btn-outline-maroon inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Spec Sheet</span>
                </button>
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold bg-[#1F4023] text-[#FBF5E8] hover:bg-[#17321a] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#EBCB8B]" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>

          {/* Benefits Row */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {product.benefits.map((b) => (
              <div
                key={b}
                className="rounded-xl p-4 bg-[#F7EDD9] border border-[#C9A24B]/45 flex items-start gap-3"
              >
                <Check className="w-4 h-4 text-[#8B1E2D] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-[#3A1A12]">{b}</span>
              </div>
            ))}
          </div>

          {/* Gold-Bordered Tabs */}
          <div className="mt-14 rounded-2xl border border-[#C9A24B]/60 bg-white/75 overflow-hidden shadow-sm">
            <div
              role="tablist"
              aria-label="Product Information Tabs"
              className="flex flex-wrap border-b border-[#C9A24B]/40 bg-[#F7EDD9]"
            >
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'specs', label: 'Specifications' },
                { id: 'uses', label: 'Uses & Recipes' },
                { id: 'bulk', label: 'Packaging & Bulk Supply' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.id}
                  onClick={() => setActiveTab(t.id as typeof activeTab)}
                  className={`px-5 py-3.5 text-xs sm:text-sm font-medium transition-colors ${
                    activeTab === t.id
                      ? 'bg-[#4A0E1A] text-[#EBCB8B]'
                      : 'text-[#4A0E1A] hover:bg-[#EFDFC0]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-6 sm:p-8 text-sm text-[#3A1A12]/90 leading-relaxed">
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <p>{product.overview}</p>
                  <p>
                    Milled at our Bavla, Ahmedabad facility under the guidance of our Senior
                    Processing Technologist and in-house quality experts.
                  </p>
                </div>
              )}

              {activeTab === 'specs' && (
                <div>
                  <p className="text-xs font-semibold text-[#8B1E2D] mb-4">
                    Indicative values: final specifications to be confirmed by Araxxa Foods
                  </p>
                  <div className="divide-y divide-[#C9A24B]/25 border border-[#C9A24B]/30 rounded-xl overflow-hidden">
                    {product.specifications.map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3 bg-[#FBF5E8]/60"
                      >
                        <dt className="font-semibold text-[#4A0E1A]">{row.label}</dt>
                        <dd className="sm:col-span-2 text-[#3A1A12]/85">{row.value}</dd>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'uses' && (
                <div className="space-y-4">
                  <p className="font-medium text-[#4A0E1A]">
                    Ideal culinary and commercial applications for UJAS {product.displayTitle}:
                  </p>
                  <ul className="space-y-2">
                    {product.uses.map((u) => (
                      <li key={u} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#8B1E2D]" />
                        <span>{u}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'bulk' && (
                <div className="space-y-3">
                  <p>
                    <strong>Available Pack Sizes:</strong> {product.packSizes.join(', ')}
                  </p>
                  <p>
                    Araxxa Foods Pvt. Ltd. offers dedicated warehouse storage and efficient in-house
                    transportation from our Bavla, Ahmedabad facility to serve bulk buyers,
                    industrial food manufacturers, bakeries, and distributors.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(`Bulk Supply — ${product.displayTitle}`)}
                    className="btn-gold rounded-full px-6 py-2.5 text-xs mt-2"
                  >
                    Request Bulk Pricing
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Perfect For Recipes */}
          {relatedRecipes.length > 0 && (
            <div className="mt-16">
              <h2 className="font-serif-royal text-3xl font-semibold text-[#4A0E1A]">
                Perfect For
              </h2>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedRecipes.map((r) => (
                  <a
                    key={r.id}
                    href="#/recipes"
                    className="card-parchment rounded-xl p-5 flex items-center justify-between gap-4 hover:border-[#8B1E2D]"
                  >
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#8B1E2D]">
                        {r.prepTime} · {r.servings}
                      </p>
                      <h3 className="font-serif-royal text-2xl font-semibold text-[#4A0E1A] mt-1">
                        {r.title}
                      </h3>
                      <p className="text-xs text-[#3A1A12]/80 mt-1">{r.summary}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[#8B1E2D] shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* FAQ Accordion */}
          <div className="mt-16">
            <h2 className="font-serif-royal text-3xl font-semibold text-[#4A0E1A]">
              Frequently Asked Questions
            </h2>
            <div className="mt-5 space-y-3">
              {product.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-xl border border-[#C9A24B]/45 bg-[#FBF5E8] overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-medium text-sm text-[#4A0E1A]"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#8B1E2D] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-[#3A1A12]/85 border-t border-[#C9A24B]/20 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Related Products */}
          <div className="mt-16 pt-12 border-t border-[#C9A24B]/30">
            <div className="text-center mb-8">
              <h2 className="font-serif-royal text-3xl font-semibold text-[#4A0E1A]">
                Related Products
              </h2>
              <WheatDivider className="mt-4" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map((rp) => (
                <a
                  key={rp.slug}
                  href={`#/product/${rp.slug}`}
                  className="card-parchment rounded-xl p-4 block group"
                >
                  <ProductPackVisual
                    name={rp.displayTitle}
                    ribbonText={rp.ribbonText}
                    ribbonColor={rp.ribbonColor}
                    filterCss={rp.filterCss}
                    size="sm"
                  />
                  <h3 className="font-serif-royal text-xl font-semibold text-[#4A0E1A] mt-3">
                    {rp.displayTitle}
                  </h3>
                  <p className="text-xs text-[#8B1E2D] mt-1">View Product →</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
