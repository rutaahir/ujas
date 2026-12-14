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
import { PRODUCTS, RECIPES, type ProductItem } from '../data/siteData';
import { useSiteData } from '../context/SiteDataContext';
import {
  filterProducts,
  toggleCompareSlug,
  type ProductFilterTab,
  type ProductSortMode,
} from '../utils/appLogic';
import { AllInOneProductsView } from '../components/AllInOneProductsView';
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
}> = ({ onOpenEnquiry, onToast }) => (
  <AllInOneProductsView onOpenEnquiry={onOpenEnquiry} onToast={onToast} />
);

/* ============================================================================
   PAGE 7: PRODUCT DETAIL TEMPLATE + ALL 8 PAGES (#/product/:slug)
============================================================================ */
export const ProductDetailPage: React.FC<{
  slug: string;
  onOpenEnquiry: (product?: string) => void;
  onToast: (msg: string) => void;
}> = ({ slug, onOpenEnquiry, onToast }) => {
  const { products: dbProducts, recipes: dbRecipes, siteConfig: SITE_CONFIG } = useSiteData();
  const productPool = dbProducts.length > 0 ? dbProducts : PRODUCTS;
  const recipePool = dbRecipes.length > 0 ? dbRecipes : RECIPES;
  const product = productPool.find((p) => p.slug === slug) ?? productPool[0];
  const [selectedPack, setSelectedPack] = useState(product.packSizes[0] ?? '25 Kg');
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'uses' | 'bulk'>('overview');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  useEffect(() => {
    setSelectedPack(product.packSizes[0] ?? '25 Kg');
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
  }, [product, SITE_CONFIG.companyName]);

  const relatedRecipes = recipePool.filter((r) => product.relatedRecipes.includes(r.id));
  const relatedProducts = productPool.filter((p) => p.slug !== product.slug).slice(0, 4);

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
        <div className="w-[90%] mx-auto">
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
        <div className="w-[90%] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6">
              <ProductPackVisual
                name={product.displayTitle}
                imageUrl={(product as any).imageUrl}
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

              {/* Benefits Badges — Upper Side of Action Buttons */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.benefits.map((b) => (
                  <div
                    key={b}
                    className="rounded-xl px-3.5 py-2.5 bg-[#F7EDD9]/90 border border-[#C9A24B]/50 flex items-center gap-2.5 shadow-[0_2px_8px_rgba(74,14,26,0.04)]"
                  >
                    <Check className="w-4 h-4 text-[#8B1E2D] shrink-0" />
                    <span className="text-xs font-medium text-[#3A1A12] leading-snug">{b}</span>
                  </div>
                ))}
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
                    imageUrl={(rp as any).imageUrl}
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
