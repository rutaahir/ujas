import {
  JOBS,
  PRODUCTS,
  RECIPES,
  SEARCHABLE_PAGES,
  type ProductItem,
} from '../data/siteData';

export type RoutePage =
  | 'home'
  | 'home-new'
  | 'about'
  | 'team'
  | 'recognition'
  | 'infrastructure'
  | 'products'
  | 'product'
  | 'recipes'
  | 'quality'
  | 'export'
  | 'brochure'
  | 'career'
  | 'job'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'lead'
  | 'admin'
  | 'not-found';

export interface ParsedRoute {
  page: RoutePage;
  slug?: string;
  rawHash: string;
  title: string;
  description: string;
  navSection: string;
}

export function parseHashRoute(hash: string): ParsedRoute {
  const cleaned = (hash || '#/home')
    .replace(/^#/, '')
    .split('?')[0]
    .replace(/\/+$/, '') || '/home';

  const normalized = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;

  if (normalized === '/' || normalized === '/home') {
    return {
      page: 'home',
      rawHash: '#/home',
      title: 'UJAS by Araxxa Foods — The Goodness of Every Grain',
      description:
        'ARAXXA FOODS PVT. LTD. (UJAS Premium Quality) — bulk and retail supplier of Chakki Fresh Atta, Gold Maida, Sooji, Rava, and Wheat Bran from Bavla, Ahmedabad.',
      navSection: 'home',
    };
  }

  if (normalized === '/home-new') {
    return {
      page: 'home-new',
      rawHash: '#/home-new',
      title: 'UJAS by Araxxa Foods — The Goodness of Every Grain',
      description:
        'Explore UJAS premium wheat essentials — Chakki Fresh Atta, Sooji, Gold Maida, Rava, and Wheat Bran by Araxxa Foods Pvt. Ltd.',
      navSection: 'home',
    };
  }

  if (normalized === '/about') {
    return {
      page: 'about',
      rawHash: '#/about',
      title: 'Our Story | ARAXXA FOODS PVT. LTD.',
      description: 'Learn about Araxxa Foods Pvt. Ltd., established in 2016 in Ahmedabad, Gujarat, delivering premium wheat derivatives.',
      navSection: 'about',
    };
  }

  if (normalized === '/team') {
    return {
      page: 'team',
      rawHash: '#/team',
      title: 'Our Team | ARAXXA FOODS PVT. LTD.',
      description: 'Meet the leadership team driving Araxxa Foods Pvt. Ltd. and the UJAS brand.',
      navSection: 'about',
    };
  }

  if (normalized === '/recognition') {
    return {
      page: 'recognition',
      rawHash: '#/recognition',
      title: 'Recognition & Certifications | ARAXXA FOODS PVT. LTD.',
      description: 'Corporate recognition, registration documents, and compliance records of Araxxa Foods Pvt. Ltd.',
      navSection: 'about',
    };
  }

  if (normalized === '/infrastructure') {
    return {
      page: 'infrastructure',
      rawHash: '#/infrastructure',
      title: 'Infrastructure | ARAXXA FOODS PVT. LTD.',
      description: 'Explore Araxxa Foods’ Bavla facility featuring latest equipment, dedicated warehouses, in-house lab & QC, and in-house transportation.',
      navSection: 'about',
    };
  }

  if (normalized === '/products') {
    return {
      page: 'products',
      rawHash: '#/products',
      title: 'Our Products | UJAS Premium Quality Wheat Essentials',
      description: 'Explore Chakki Atta, Gold Maida, Bakery Maida, Sooji, Rava, R Atta / Panipuri Atta, Atta, and Delux Fiber Wheat Bran.',
      navSection: 'products',
    };
  }

  if (normalized.startsWith('/product/')) {
    const slug = normalized.slice('/product/'.length);
    const matched = PRODUCTS.find((p) => p.slug === slug);
    return {
      page: 'product',
      slug,
      rawHash: `#/product/${slug}`,
      title: matched ? `${matched.displayTitle} | UJAS by Araxxa Foods` : `UJAS Product | Araxxa Foods`,
      description: matched
        ? matched.shortDescription
        : 'Explore UJAS premium wheat flours, semolina, rava, and bulk food ingredients.',
      navSection: 'products',
    };
  }

  if (normalized === '/recipes') {
    return {
      page: 'recipes',
      rawHash: '#/recipes',
      title: 'Recipe Inspiration | UJAS by Araxxa Foods',
      description: 'Simple, traditional and delicious recipes you can make with UJAS Chakki Fresh Atta, Gold Maida, Sooji, and Rava.',
      navSection: 'recipes',
    };
  }

  if (normalized === '/quality') {
    return {
      page: 'quality',
      rawHash: '#/quality',
      title: 'The UJAS Quality Promise | ARAXXA FOODS PVT. LTD.',
      description: 'Discover the UJAS Quality Promise and our 6-step Grain to Pack milling and in-house quality control process.',
      navSection: 'quality',
    };
  }

  if (normalized === '/export') {
    return {
      page: 'export',
      rawHash: '#/export',
      title: 'Export Enquiries | ARAXXA FOODS PVT. LTD.',
      description: 'Supplying premium wheat products to international markets including UAE, UK, Germany, Netherlands and more.',
      navSection: 'export',
    };
  }

  if (normalized === '/brochure') {
    return {
      page: 'brochure',
      rawHash: '#/brochure',
      title: 'Corporate Brochure | ARAXXA FOODS PVT. LTD.',
      description: 'Flip through the interactive Araxxa Foods & UJAS corporate brochure or request a printed copy.',
      navSection: 'brochure',
    };
  }

  if (normalized === '/career') {
    return {
      page: 'career',
      rawHash: '#/career',
      title: 'Careers | ARAXXA FOODS PVT. LTD.',
      description: 'Explore job openings and career opportunities at Araxxa Foods Pvt. Ltd. in Bavla, Ahmedabad.',
      navSection: 'career',
    };
  }

  if (normalized.startsWith('/career/')) {
    const slug = normalized.slice('/career/'.length);
    const job = JOBS.find((j) => j.slug === slug);
    return {
      page: 'job',
      slug,
      rawHash: `#/career/${slug}`,
      title: job ? `${job.title} — Careers | ARAXXA FOODS PVT. LTD.` : `Career Opportunity | ARAXXA FOODS PVT. LTD.`,
      description: job
        ? `Apply for ${job.title} (${job.type}) at Araxxa Foods Pvt. Ltd., ${job.location}.`
        : 'Explore career opportunities and apply online at Araxxa Foods Pvt. Ltd.',
      navSection: 'career',
    };
  }

  if (normalized === '/contact') {
    return {
      page: 'contact',
      rawHash: '#/contact',
      title: 'Contact Us | ARAXXA FOODS PVT. LTD.',
      description: 'Reach Araxxa Foods Pvt. Ltd. at Bavla, Ahmedabad, Gujarat. Phone, email, map directions, and enquiry form.',
      navSection: 'contact',
    };
  }

  if (normalized === '/privacy') {
    return {
      page: 'privacy',
      rawHash: '#/privacy',
      title: 'Privacy Policy | ARAXXA FOODS PVT. LTD.',
      description: 'Privacy Policy for Araxxa Foods Pvt. Ltd. and the UJAS website.',
      navSection: 'legal',
    };
  }

  if (normalized === '/terms') {
    return {
      page: 'terms',
      rawHash: '#/terms',
      title: 'Terms & Conditions | ARAXXA FOODS PVT. LTD.',
      description: 'Terms and Conditions for using the Araxxa Foods Pvt. Ltd. website.',
      navSection: 'legal',
    };
  }

  if (normalized === '/lead') {
    return {
      page: 'lead',
      rawHash: '#/lead',
      title: 'Commercial Lead Intake | UJAS by Araxxa Foods',
      description: 'Passcode-protected Commercial Lead Intake with Document-AI extraction and human verification.',
      navSection: '',
    };
  }

  if (normalized === '/admin') {
    return {
      page: 'admin',
      rawHash: '#/admin',
      title: 'Admin Dashboard & CMS | UJAS by Araxxa Foods',
      description: 'Enterprise Admin Dashboard, Dynamic CMS, Products, Media Library & Analytics.',
      navSection: 'admin',
    };
  }

  return {
    page: 'not-found',
    rawHash: `#${normalized}`,
    title: 'Page Not Found | UJAS by Araxxa Foods',
    description: 'This grain went missing — return to UJAS by Araxxa Foods.',
    navSection: '',
  };
}

export type ProductFilterTab =
  | 'All'
  | 'Flours'
  | 'Semolina & Rava'
  | 'By-products'
  | 'Bulk / B2B'
  | 'Retail packs';

export type ProductSortMode = 'featured' | 'name-asc' | 'name-desc';

export function filterProducts(
  products: ProductItem[],
  options: { filter: ProductFilterTab; query: string; sort: ProductSortMode }
): ProductItem[] {
  const q = options.query.trim().toLowerCase();
  const filtered = products.filter((item) => {
    const matchesTab =
      options.filter === 'All' ||
      item.category === options.filter ||
      item.channelTags.includes(options.filter as 'Bulk / B2B' | 'Retail packs');

    if (!matchesTab) return false;
    if (!q) return true;

    return (
      item.name.toLowerCase().includes(q) ||
      item.displayTitle.toLowerCase().includes(q) ||
      item.shortDescription.toLowerCase().includes(q) ||
      item.bestFor.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  if (options.sort === 'name-asc') {
    return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }
  if (options.sort === 'name-desc') {
    return [...filtered].sort((a, b) => b.name.localeCompare(a.name));
  }
  return filtered;
}

export function toggleCompareSlug(
  current: string[],
  slug: string,
  maxItems = 3
): { next: string[]; limitReached: boolean } {
  if (current.includes(slug)) {
    return { next: current.filter((item) => item !== slug), limitReached: false };
  }
  if (current.length >= maxItems) {
    return { next: current, limitReached: true };
  }
  return { next: [...current, slug], limitReached: false };
}

export interface SearchResultItem {
  type: 'Product' | 'Recipe' | 'Career' | 'Page';
  title: string;
  subtitle: string;
  path: string;
}

export function searchSite(query: string): SearchResultItem[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return [
      ...PRODUCTS.slice(0, 4).map((p) => ({
        type: 'Product' as const,
        title: p.displayTitle,
        subtitle: p.shortDescription,
        path: `#/product/${p.slug}`,
      })),
      ...SEARCHABLE_PAGES.slice(1, 5).map((pg) => ({
        type: 'Page' as const,
        title: pg.title,
        subtitle: pg.subtitle,
        path: pg.path,
      })),
    ];
  }

  const results: SearchResultItem[] = [];

  for (const p of PRODUCTS) {
    if (
      p.name.toLowerCase().includes(q) ||
      p.displayTitle.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    ) {
      results.push({
        type: 'Product',
        title: p.displayTitle,
        subtitle: p.shortDescription,
        path: `#/product/${p.slug}`,
      });
    }
  }

  for (const r of RECIPES) {
    if (r.title.toLowerCase().includes(q) || r.summary.toLowerCase().includes(q)) {
      results.push({
        type: 'Recipe',
        title: r.title,
        subtitle: `Made with ${r.productName}`,
        path: '#/recipes',
      });
    }
  }

  for (const j of JOBS) {
    if (j.title.toLowerCase().includes(q) || j.department.toLowerCase().includes(q) || j.location.toLowerCase().includes(q)) {
      results.push({
        type: 'Career',
        title: `${j.title} (${j.type})`,
        subtitle: j.location,
        path: `#/career/${j.slug}`,
      });
    }
  }

  for (const pg of SEARCHABLE_PAGES) {
    if (pg.title.toLowerCase().includes(q) || pg.subtitle.toLowerCase().includes(q)) {
      results.push({
        type: 'Page',
        title: pg.title,
        subtitle: pg.subtitle,
        path: pg.path,
      });
    }
  }

  return results;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s-]{7,16}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  return PHONE_RE.test(phone.trim());
}

export interface EnquiryPayload {
  name: string;
  phone: string;
  email: string;
  product: string;
  quantity: string;
  message: string;
}

export function validateEnquiryForm(data: EnquiryPayload): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!data.name.trim()) errors.name = 'Please enter your full name.';
  if (!isValidPhone(data.phone)) errors.phone = 'Please enter a valid phone number.';
  if (!isValidEmail(data.email)) errors.email = 'Please enter a valid email address.';
  if (!data.product.trim()) errors.product = 'Please choose a product.';
  return errors;
}

export interface ContactPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  notRobot: boolean;
}

export function validateContactForm(data: ContactPayload): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!data.firstName.trim()) errors.firstName = 'First name is required.';
  if (!isValidEmail(data.email)) errors.email = 'Please enter a valid email address.';
  if (!isValidPhone(data.phone)) errors.phone = 'Please enter a valid phone number.';
  if (data.message.length > 180) errors.message = 'Message must be 180 characters or fewer.';
  if (!data.notRobot) errors.notRobot = 'Please confirm you are not a robot.';
  return errors;
}

export interface JobApplicationData {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  experience: string;
  currentEmployer: string;
  currentCtc: string;
  expectedCtc: string;
  noticePeriod: string;
  resumeFileName: string;
  resumeFileSize: number;
  linkedinUrl: string;
  coverNote: string;
  consent: boolean;
}

export function validateJobApplicationStep(
  step: 1 | 2 | 3,
  data: JobApplicationData
): Record<string, string> {
  const errors: Record<string, string> = {};
  if (step === 1) {
    if (!data.fullName.trim()) errors.fullName = 'Full name is required.';
    if (!isValidEmail(data.email)) errors.email = 'Please enter a valid email address.';
    if (!isValidPhone(data.phone)) errors.phone = 'Please enter a valid phone number.';
    if (!data.city.trim()) errors.city = 'City is required.';
  } else if (step === 3) {
    if (!data.resumeFileName.trim()) {
      errors.resume = 'Please upload your resume (PDF or DOC, max 5 MB).';
    } else if (data.resumeFileSize > 5 * 1024 * 1024) {
      errors.resume = 'Resume file must be 5 MB or smaller.';
    }
    if (data.coverNote.length > 500) {
      errors.coverNote = 'Cover note must be 500 characters or fewer.';
    }
    if (!data.consent) {
      errors.consent = 'Please confirm consent to submit your application.';
    }
  }
  return errors;
}

/**
 * Front-end submission stub ready to connect to a backend endpoint or email service.
 */
export function submitApplication(data: JobApplicationData): {
  ok: true;
  referenceId: string;
  submittedAt: string;
  applicant: string;
} {
  return {
    ok: true,
    referenceId: `ARX-${String(Date.now()).slice(-6)}`,
    submittedAt: new Date().toISOString(),
    applicant: data.fullName.trim(),
  };
}
