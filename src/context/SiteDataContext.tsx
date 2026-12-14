import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  BROCHURE_PAGES,
  JOBS,
  CUSTOMERS,
  INFRASTRUCTURE_TILES,
  PRODUCTS,
  RECIPES,
  SITE_CONFIG,
  type JobListing,
  type ProductItem,
  type RecipeItem,
} from '../data/siteData';
import { ujasApi } from '../services/api';

interface LiveSiteData {
  products: ProductItem[];
  customers: { id: string; name: string; tagline: string; logo_url?: string }[];
  recipes: RecipeItem[];
  jobs: (JobListing & { skills?: string[] })[];
  infrastructure: any[];
  team: any[];
  awards: any[];
  brochurePages: ((typeof BROCHURE_PAGES)[number] & { pdfUrl?: string })[];
  cms: Record<string, { title: string; subtitle: string; content: Record<string, any> }>;
  siteSettings: Record<string, any>;
  siteConfig: {
    [K in keyof typeof SITE_CONFIG]: (typeof SITE_CONFIG)[K] extends number
      ? number
      : (typeof SITE_CONFIG)[K] extends string
      ? string
      : (typeof SITE_CONFIG)[K];
  } & { shortAddress: string };
  loadedFromDb: boolean;
  refreshBootstrap: () => Promise<void>;
}

const SiteDataContext = createContext<LiveSiteData>({
  products: PRODUCTS,
  customers: CUSTOMERS,
  recipes: RECIPES,
  jobs: JOBS,
  infrastructure: INFRASTRUCTURE_TILES,
  team: [],
  awards: [],
  brochurePages: BROCHURE_PAGES,
  cms: {},
  siteSettings: {},
  siteConfig: { ...SITE_CONFIG, shortAddress: 'Bavla, Ahmedabad, Gujarat' },
  loadedFromDb: false,
  refreshBootstrap: async () => {},
});

function mapDbProduct(p: any): ProductItem {
  return {
    slug: p.slug,
    name: p.name,
    displayTitle: p.display_title || p.name,
    category: p.category || 'Flours',
    channelTags: p.channel_tags || ['Retail packs'],
    tagline: p.tagline || '',
    shortDescription: p.short_description || '',
    overview: p.overview || '',
    texture: p.texture || '',
    bestFor: p.best_for || '',
    packSizes: p.pack_sizes || [],
    packNote: p.pack_note || undefined,
    filterCss: p.filter_css || '',
    ribbonColor: p.ribbon_color || '#8B1E2D',
    ribbonText: p.ribbon_text || p.display_title || p.name,
    benefits: p.benefits || [],
    specifications: p.specifications || [],
    uses: p.uses || [],
    variants: p.variants || undefined,
    relatedRecipes: p.related_recipes || [],
    faqs: p.faqs || [],
    ...(p.image_url ? { imageUrl: p.image_url } : {}),
  } as ProductItem & { imageUrl?: string };
}

export const SiteDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<ProductItem[]>(PRODUCTS);
  const [customers, setCustomers] = useState<{ id: string; name: string; tagline: string; logo_url?: string }[]>(CUSTOMERS);
  const [recipes, setRecipes] = useState<RecipeItem[]>(RECIPES);
  const [jobs, setJobs] = useState<(JobListing & { skills?: string[] })[]>(JOBS);
  const [infrastructure, setInfrastructure] = useState<any[]>(INFRASTRUCTURE_TILES);
  const [team, setTeam] = useState<any[]>([]);
  const [awards, setAwards] = useState<any[]>([]);
  const [brochurePages, setBrochurePages] = useState<((typeof BROCHURE_PAGES)[number] & { pdfUrl?: string })[]>(BROCHURE_PAGES);
  const [cms, setCms] = useState<Record<string, any>>({});
  const [siteSettings, setSiteSettings] = useState<Record<string, any>>({});
  const [loadedFromDb, setLoadedFromDb] = useState(false);

  const refreshBootstrap = useCallback(async () => {
    try {
      const res = await ujasApi.bootstrap();
      const d = res?.data;
      if (!d) return;

      if (Array.isArray(d.products) && d.products.length > 0) {
        setProducts(d.products.map(mapDbProduct));
      }
      if (Array.isArray(d.customers) && d.customers.length > 0) {
        setCustomers(
          d.customers.map((c: any) => ({
            id: c.slug,
            name: c.name,
            tagline: c.tagline || '',
            logo_url: c.logo_url || '',
          })),
        );
      }
      if (Array.isArray(d.recipes) && d.recipes.length > 0) {
        setRecipes(
          d.recipes.map((r: any) => ({
            id: r.slug,
            title: r.title,
            featuredOnHome: true,
            productSlug: r.product_slug || 'chakki-atta',
            productName: r.product_name || 'UJAS Chakki Fresh Atta',
            prepTime: r.prep_time || '15 mins',
            servings: r.servings || '4 servings',
            summary: r.chef_tip || r.dish_name || r.product_name || '',
            imageCrop: 'object-center',
            imageUrl: r.image_key || '',
            ingredients: r.ingredients || [],
            steps: r.steps || [],
          })),
        );
      }
      if (Array.isArray(d.jobs) && d.jobs.length > 0) {
        setJobs(
          d.jobs.map((j: any) => ({
            slug: j.slug,
            title: j.title,
            type: j.job_type || 'Full-time',
            location: j.location || 'Bavla, Ahmedabad, Gujarat',
            department: j.department || 'Operations',
            salaryNote: j.salary || 'Competitive / As per industry standards',
            experienceNote: j.experience || '1-3 Years',
            overview: j.summary || '',
            responsibilities: j.responsibilities || [],
            requirements: j.requirements || [],
            offers: j.what_we_offer && j.what_we_offer.length > 0
              ? j.what_we_offer
              : ['Growth-oriented work culture', 'Competitive compensation'],
            skills: j.skills || [],
          })),
        );
      }
      if (Array.isArray(d.infrastructure) && d.infrastructure.length > 0) {
        setInfrastructure(
          d.infrastructure.map((inf: any) => ({
            id: inf.slug || inf.id,
            title: inf.title,
            description: inf.description,
            imageUrl: inf.image_key || '',
            accent: inf.accent || 'from-[#2E0710]/90 via-[#2E0710]/30 to-transparent',
            cropClass: 'object-center',
          })),
        );
      }
      if (Array.isArray(d.team)) setTeam(d.team);
      if (Array.isArray(d.awards)) setAwards(d.awards);
      if (Array.isArray(d.brochure_pages) && d.brochure_pages.length > 0) {
        setBrochurePages(
          d.brochure_pages.map((b: any) => ({
            pageNum: b.page_num,
            eyebrow: b.eyebrow,
            title: b.title,
            subtitle: b.subtitle || '',
            body: b.body,
            highlights: b.highlights || [],
            pdfUrl: b.pdf_url || '',
          })),
        );
      }
      if (d.cms) setCms(d.cms);
      if (d.site_settings) setSiteSettings(d.site_settings);
      setLoadedFromDb(true);
    } catch {
      // Fallback gracefully if Django backend is offline
    }
  }, []);

  useEffect(() => {
    refreshBootstrap();
  }, [refreshBootstrap]);

  return (
    <SiteDataContext.Provider
      value={{
        products,
        customers,
        recipes,
        jobs,
        infrastructure,
        team,
        awards,
        brochurePages,
        cms,
        siteSettings,
        siteConfig: (() => {
          const ci = siteSettings?.company_info || {};
          const phonePrimary = ci.phone || SITE_CONFIG.phonePrimary;
          const phoneSecondary = ci.phone_secondary || SITE_CONFIG.phoneSecondary;
          return {
            ...SITE_CONFIG,
            brandName: ci.brand || SITE_CONFIG.brandName,
            companyName: ci.company || SITE_CONFIG.companyName,
            foundedYear: Number(ci.established) || SITE_CONFIG.foundedYear,
            address: ci.address || SITE_CONFIG.address,
            shortAddress: ci.short_address || 'Bavla, Ahmedabad, Gujarat',
            primaryEmail: ci.email || SITE_CONFIG.primaryEmail,
            contactEmail: ci.contact_email || SITE_CONFIG.contactEmail,
            phonePrimary,
            phonePrimaryRaw: phonePrimary.replace(/[^+\d]/g, ''),
            phoneSecondary,
            phoneSecondaryRaw: phoneSecondary.replace(/[^+\d]/g, ''),
            whatsappNumber: ci.whatsapp || SITE_CONFIG.whatsappNumber,
            mapQuery: ci.map_query || SITE_CONFIG.mapQuery,
            mapDirectionsUrl: ci.map_directions_url || SITE_CONFIG.mapDirectionsUrl,
            footerSummary: ci.footer_summary || SITE_CONFIG.footerSummary,
            copyrightText: ci.copyright_text || SITE_CONFIG.copyrightText,
          };
        })(),
        loadedFromDb,
        refreshBootstrap,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
};

export function useSiteData() {
  return useContext(SiteDataContext);
}
