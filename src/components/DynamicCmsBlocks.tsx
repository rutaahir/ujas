import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const SYSTEM_KEYS = new Set(['hero', 'about_ujas_end', 'valuable_customers']);

export const DynamicCmsBlocks: React.FC<{ pageSlug: string }> = ({ pageSlug }) => {
  const { cms } = useSiteData();
  const blocks = Object.entries(cms || {}).filter(([key, val]: [string, any]) => {
    if (SYSTEM_KEYS.has(key)) return false;
    const target = val?.content?.page_slug || 'home';
    return target === pageSlug;
  });

  if (blocks.length === 0) return null;

  return (
    <section className="bg-parchment py-12 sm:py-16 border-t border-[#C9A24B]/30">
      <div className="w-[90%] mx-auto space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blocks.map(([key, sec]: [string, any]) => (
            <article
              key={key}
              className="rounded-3xl bg-[#FFFDF8] border border-[#CFA66B]/75 p-6 sm:p-8 shadow-[0_18px_40px_-20px_rgba(74,14,26,0.18)] flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                {sec.content?.image_url && (
                  <img
                    src={sec.content.image_url}
                    alt={sec.title}
                    className="w-full h-48 object-cover rounded-2xl border border-[#E2D3B5]"
                  />
                )}
                <h2 className="font-serif-royal text-2xl sm:text-3xl font-semibold text-[#4A0E1A]">
                  {sec.title}
                </h2>
                {sec.subtitle && (
                  <p className="text-sm font-medium text-[#8B1E2D]">{sec.subtitle}</p>
                )}
                {sec.content?.body && (
                  <p className="text-xs sm:text-sm text-[#3A1A12]/85 leading-relaxed whitespace-pre-line">
                    {sec.content.body}
                  </p>
                )}
              </div>
              {sec.content?.cta_label && (
                <div className="pt-2">
                  <a
                    href={sec.content.cta_href || '/products'}
                    className="btn-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
                  >
                    <span>{sec.content.cta_label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
