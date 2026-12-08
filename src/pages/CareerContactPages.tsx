import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';
import { OrnamentalFrame, PageHero } from '../components/Ornaments';
import { CareerPageView } from '../components/CareerPageView';
import { JobDetailPageView } from '../components/JobDetailPageView';
import { ContactPageView } from '../components/ContactPageView';

/* ============================================================================
   PAGE 12: CAREER (#/career)
============================================================================ */
export const CareerPage: React.FC<{
  onOpenGeneralApplication: () => void;
}> = ({ onOpenGeneralApplication }) => (
  <CareerPageView onOpenGeneralApplication={onOpenGeneralApplication} />
);

/* ============================================================================
   PAGE 13: SALES EXECUTIVE JOB DETAIL + 3-STEP APPLICATION FORM
============================================================================ */
export const JobDetailPage: React.FC<{
  slug: string;
  onToast: (msg: string) => void;
}> = ({ slug, onToast }) => <JobDetailPageView slug={slug} onToast={onToast} />;

/* ============================================================================
   PAGE 14: CONTACT US (#/contact)
============================================================================ */
export const ContactPage: React.FC<{ onToast: (msg: string) => void }> = ({ onToast }) => (
  <ContactPageView onToast={onToast} />
);

/* ============================================================================
   PAGE 15: PRIVACY POLICY & TERMS AND CONDITIONS
============================================================================ */
export const LegalPage: React.FC<{ mode: 'privacy' | 'terms' }> = ({ mode }) => {
  const isPrivacy = mode === 'privacy';
  return (
    <div>
      <PageHero
        eyebrow="LEGAL INFORMATION"
        title={isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        subtitle={`${SITE_CONFIG.companyName} — Website Governance & Information Notice`}
        breadcrumb={[
          { label: 'Home', href: '#/home' },
          { label: isPrivacy ? 'Privacy Policy' : 'Terms & Conditions' },
        ]}
      />
      <section className="bg-parchment py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 card-parchment rounded-2xl p-8 sm:p-12 space-y-6 text-sm leading-relaxed text-[#3A1A12]/90">
          {isPrivacy ? (
            <>
              <h2 className="font-serif-royal text-3xl text-[#4A0E1A]">Information We Collect</h2>
              <p>
                When you submit an enquiry, distributor request, export form, or career application
                on this website, {SITE_CONFIG.companyName} collects only the contact and business
                information you voluntarily enter so our team can respond to your request.
              </p>
              <h2 className="font-serif-royal text-3xl text-[#4A0E1A]">Use &amp; Protection</h2>
              <p>
                Submitted details are used solely for customer support, B2B quotations, logistics
                coordination, or recruitment review. We do not sell or trade your personal details
                to third parties.
              </p>
              <h2 className="font-serif-royal text-3xl text-[#4A0E1A]">Contact for Privacy Queries</h2>
              <p>
                For any privacy-related requests, please contact us at{' '}
                <a href={`mailto:${SITE_CONFIG.primaryEmail}`} className="text-[#8B1E2D] underline">
                  {SITE_CONFIG.primaryEmail}
                </a>{' '}
                or write to {SITE_CONFIG.address}.
              </p>
            </>
          ) : (
            <>
              <h2 className="font-serif-royal text-3xl text-[#4A0E1A]">Use of Website</h2>
              <p>
                This website is operated by {SITE_CONFIG.companyName} for showcasing our UJAS wheat
                flour portfolio, bulk supply capabilities, and corporate information.
              </p>
              <h2 className="font-serif-royal text-3xl text-[#4A0E1A]">Product Specifications</h2>
              <p>
                Pack sizes, indicative specifications, and availability presented online are subject
                to confirmation at the time of formal quotation or order acceptance by Araxxa Foods.
              </p>
              <h2 className="font-serif-royal text-3xl text-[#4A0E1A]">Intellectual Property</h2>
              <p>
                All brand marks, UJAS identity elements, copy, and presentation on this site remain
                the property of {SITE_CONFIG.companyName}.
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   404 NOT FOUND PAGE ("This grain went missing")
============================================================================ */
export const NotFoundPage: React.FC = () => (
  <section className="min-h-[82vh] bg-royal-maroon text-[#FBF5E8] pt-16 pb-20 flex items-center justify-center px-4">
    <OrnamentalFrame className="max-w-xl w-full rounded-2xl p-10 sm:p-14 text-center bg-[#2E0710]/60">
      <svg
        viewBox="0 0 80 80"
        className="w-20 h-20 mx-auto mb-4 animate-float-slow"
        fill="none"
        aria-hidden="true"
      >
        <path d="M40 68 V16" stroke="#EBCB8B" strokeWidth="2.2" strokeLinecap="round" />
        <path
          d="M40 24 C32 21 29 15 31 11 C36 12 39 17 40 24 Z M40 24 C48 21 51 15 49 11 C44 12 41 17 40 24 Z
             M40 38 C31 35 28 29 30 24 C35 25 39 30 40 38 Z M40 38 C49 35 52 29 50 24 C45 25 41 30 40 38 Z
             M40 52 C31 49 28 43 30 38 C35 39 39 44 40 52 Z M40 52 C49 49 52 43 50 38 C45 39 41 44 40 52 Z"
          fill="#C9A24B"
        />
      </svg>
      <p className="text-xs uppercase tracking-[0.28em] text-[#EBCB8B]">404 · ROUTE NOT FOUND</p>
      <h1 className="font-serif-royal italic text-4xl sm:text-5xl font-semibold text-[#FBF5E8] mt-2">
        This grain went missing
      </h1>
      <p className="mt-3 text-sm text-[#F7EDD9]/80">
        The page you are looking for may have moved. Explore our wheat essentials or return home.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <a href="#/home" className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm">
          <span>Return Home</span>
          <ArrowRight className="w-4 h-4" />
        </a>
        <a href="#/products" className="btn-outline-gold rounded-full px-6 py-3 text-sm">
          Browse Products
        </a>
      </div>
    </OrnamentalFrame>
  </section>
);
