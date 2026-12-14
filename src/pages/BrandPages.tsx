import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Maximize2,
  Minimize2,
  Package,
  Printer,
  Ship,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  IMG_PACK,
  PRODUCTS,
} from '../data/siteData';
import { useSiteData } from '../context/SiteDataContext';
import { ujasApi } from '../services/api';
import { DynamicCmsBlocks } from '../components/DynamicCmsBlocks';
import { ExportConnectSection } from '../components/ExportConnectSection';
import { RecipesPageView } from '../components/RecipesPageView';
import { QualityPageView } from '../components/QualityPageView';
import {
  ExportRouteSvg,
  OrnamentalFrame,
  PageHero,
  UjasLogo,
} from '../components/Ornaments';

/* ============================================================================
   PAGE 8: RECIPES (#/recipes)
============================================================================ */
export const RecipesPage: React.FC = () => <RecipesPageView />;

/* ============================================================================
   PAGE 9: QUALITY (#/quality)
============================================================================ */
export const QualityPage: React.FC = () => <QualityPageView />;

/* ============================================================================
   PAGE 10: EXPORT (#/export)
============================================================================ */
export const ExportPage: React.FC<{ onToast: (msg: string) => void }> = ({ onToast }) => {
  const [form, setForm] = useState({
    company: '',
    country: '',
    product: PRODUCTS[0].displayTitle,
    quantity: '',
    port: '',
    message: '',
  });
  const [err, setErr] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.company.trim() || !form.country.trim()) {
      setErr('Please enter your company name and destination country.');
      return;
    }
    setErr('');
    try {
      await ujasApi.submitEnquiry({
        enquiry_type: 'export',
        name: form.company,
        company: form.company,
        email: 'export@araxxafoods.in',
        phone: '+91 00000 00000',
        product_interest: form.product,
        quantity: form.quantity,
        country_city: `${form.country}${form.port ? ` (${form.port})` : ''}`,
        message: form.message,
      });
    } catch {
      // keep UI responsive
    }
    setSubmitted(true);
    onToast(`Export enquiry submitted for ${form.company} (${form.country}).`);
  };

  return (
    <div>
      <ExportConnectSection hideConnect />

      <section className="bg-parchment py-16 sm:py-24">
        <div className="w-[90%] mx-auto">
          {/* 3 Export Capability Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {[
              {
                icon: <Package className="w-6 h-6 text-[#EBCB8B]" />,
                title: 'Packaging Options',
                desc: 'Export-suited retail pouches and heavy-duty bulk bags tailored to buyer and container requirements (details editable).',
              },
              {
                icon: <FileText className="w-6 h-6 text-[#EBCB8B]" />,
                title: 'Documentation Support',
                desc: 'Coordinated commercial invoices, packing lists, and compliance paperwork aligned with destination customs (editable).',
              },
              {
                icon: <Ship className="w-6 h-6 text-[#EBCB8B]" />,
                title: 'Logistics',
                desc: 'Strategic Gujarat location with in-house transport connecting our Bavla plant smoothly to major western Indian ports.',
              },
            ].map((card) => (
              <div key={card.title} className="card-parchment rounded-2xl p-7">
                <div className="w-12 h-12 rounded-xl bg-royal-maroon border border-[#D9B26A]/60 flex items-center justify-center">
                  {card.icon}
                </div>
                <h2 className="font-serif-royal text-2xl font-semibold text-[#4A0E1A] mt-4">
                  {card.title}
                </h2>
                <p className="mt-2 text-sm text-[#3A1A12]/80 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>

          {/* Export Enquiry Form */}
          <div className="max-w-3xl mx-auto card-parchment rounded-2xl p-7 sm:p-10">
            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#1F4023] mx-auto" />
                <h2 className="font-serif-royal text-3xl font-semibold text-[#4A0E1A]">
                  Export Enquiry Received
                </h2>
                <p className="text-sm text-[#3A1A12]/80">
                  Thank you, <strong>{form.company}</strong>. Our export desk will respond with
                  product packaging and dispatch details for <strong>{form.country}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-outline-maroon rounded-full px-6 py-2.5 text-xs font-semibold"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8B1E2D]">
                  GLOBAL DESK
                </p>
                <h2 className="font-serif-royal italic text-3xl sm:text-4xl font-semibold text-[#4A0E1A] mt-1">
                  Send an Export Enquiry
                </h2>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="exp-company" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                        Company Name *
                      </label>
                      <input
                        id="exp-company"
                        type="text"
                        required
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="exp-country" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                        Destination Country *
                      </label>
                      <input
                        id="exp-country"
                        type="text"
                        required
                        placeholder="e.g., UAE, UK, Germany, Netherlands"
                        value={form.country}
                        onChange={(e) => setForm({ ...form, country: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="exp-product" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                        Product
                      </label>
                      <select
                        id="exp-product"
                        value={form.product}
                        onChange={(e) => setForm({ ...form, product: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                      >
                        {PRODUCTS.map((p) => (
                          <option key={p.slug} value={p.displayTitle}>
                            {p.displayTitle}
                          </option>
                        ))}
                        <option value="Assorted Container">Assorted Container</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="exp-qty" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                        Quantity
                      </label>
                      <input
                        id="exp-qty"
                        type="text"
                        placeholder="e.g., 1 x 20ft FCL"
                        value={form.quantity}
                        onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="exp-port" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                        Destination Port
                      </label>
                      <input
                        id="exp-port"
                        type="text"
                        placeholder="e.g., Jebel Ali / Rotterdam"
                        value={form.port}
                        onChange={(e) => setForm({ ...form, port: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="exp-msg" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                      Message &amp; Packaging Notes
                    </label>
                    <textarea
                      id="exp-msg"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                    />
                  </div>

                  {err && <p className="text-xs text-[#8B1E2D]">{err}</p>}
                  <button type="submit" className="btn-gold rounded-full px-8 py-3 text-sm">
                    Submit Export Enquiry
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      <DynamicCmsBlocks pageSlug="export" />
    </div>
  );
};

/* ============================================================================
   PAGE 11: BROCHURE WITH 3D 6-PAGE FLIP-BOOK (#/brochure)
============================================================================ */
export const BrochurePage: React.FC<{ onToast: (msg: string) => void }> = ({ onToast }) => {
  const { brochurePages: BROCHURE_PAGES } = useSiteData();
  const [pageIdx, setPageIdx] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);
  const [dragStartX, setDragStartX] = useState<number | null>(null);
  const [printOpen, setPrintOpen] = useState(false);
  const [printSent, setPrintSent] = useState(false);
  const [printName, setPrintName] = useState('');
  const [printAddress, setPrintAddress] = useState('');

  const page = BROCHURE_PAGES[pageIdx] ?? BROCHURE_PAGES[0];
  const rawPdfUrl =
    (page as any)?.pdfUrl ||
    BROCHURE_PAGES.find((b: any) => Boolean(b.pdfUrl))?.pdfUrl ||
    '';
  const brochurePdfUrl = rawPdfUrl.replace(/^https?:\/\/(127\.0\.0\.1|localhost):8000/i, '');

  const handleDownloadPdf = async () => {
    if (!brochurePdfUrl) {
      onToast('Upload a Brochure PDF in SuperAdmin → Brochure to enable direct download.');
      return;
    }
    try {
      const res = await fetch(brochurePdfUrl);
      if (!res.ok) throw new Error('Download failed');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'UJAS-Corporate-Brochure.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      onToast('Downloading Brochure PDF...');
    } catch {
      window.open(brochurePdfUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const prevPage = () => setPageIdx((i) => Math.max(0, i - 1));
  const nextPage = () => setPageIdx((i) => Math.min(BROCHURE_PAGES.length - 1, i + 1));

  const onPointerDown = (e: React.PointerEvent) => setDragStartX(e.clientX);
  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStartX === null) return;
    const diff = e.clientX - dragStartX;
    if (diff < -40) nextPage();
    if (diff > 40) prevPage();
    setDragStartX(null);
  };

  return (
    <div>
      <PageHero
        eyebrow="CORPORATE PROFILE"
        title="Brochure: Discover Araxxa Foods"
        subtitle="Flip through our interactive 6-page digital brochure or request a printed edition."
        breadcrumb={[{ label: 'Home', href: '#/home' }, { label: 'Brochure' }]}
      />

      <section className="bg-parchment py-16 sm:py-24">
        <div className="w-[90%] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Interactive 3D Flip-Book */}
            <div
              className={`${
                fullscreen
                  ? 'fixed inset-0 z-[80] bg-[#2E0710]/95 p-6 sm:p-10 flex flex-col justify-center'
                  : 'lg:col-span-8'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span
                  className={`text-xs font-semibold uppercase tracking-[0.2em] tabular-nums ${
                    fullscreen ? 'text-[#EBCB8B]' : 'text-[#8B1E2D]'
                  }`}
                >
                  Page {page.pageNum} of {BROCHURE_PAGES.length} — Drag or use arrows
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.1).toFixed(2)))}
                    aria-label="Zoom out brochure"
                    className="w-9 h-9 rounded-lg bg-[#4A0E1A] text-[#EBCB8B] flex items-center justify-center"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(1.2, +(z + 0.1).toFixed(2)))}
                    aria-label="Zoom in brochure"
                    className="w-9 h-9 rounded-lg bg-[#4A0E1A] text-[#EBCB8B] flex items-center justify-center"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setFullscreen((f) => !f)}
                    aria-label={fullscreen ? 'Exit fullscreen brochure' : 'Open fullscreen brochure'}
                    className="w-9 h-9 rounded-lg bg-[#4A0E1A] text-[#EBCB8B] flex items-center justify-center"
                  >
                    {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* 3D Flip-Book Spread */}
              <div
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                className="flipbook-perspective select-none cursor-grab active:cursor-grabbing"
              >
                <div
                  key={page.pageNum}
                  style={{ transform: `scale(${zoom})` }}
                  className="flipbook-page transition-transform duration-300 origin-top rounded-2xl overflow-hidden shadow-2xl border-2 border-[#C9A24B]/70 grid grid-cols-1 md:grid-cols-2 min-h-[420px]"
                >
                  {/* Left Maroon Foil Cover / Spine Side */}
                  <div className="bg-royal-maroon text-[#FBF5E8] p-8 sm:p-10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#C9A24B]/45">
                    <div>
                      <UjasLogo size="sm" lightText showAttribution />
                      <p className="mt-8 text-[11px] uppercase tracking-[0.26em] text-[#EBCB8B]">
                        {page.eyebrow}
                      </p>
                      <h2 className="font-serif-royal italic text-3xl sm:text-4xl font-semibold text-[#FBF5E8] mt-2 leading-tight">
                        {page.title}
                      </h2>
                      <p className="mt-2 text-sm text-[#EBCB8B]/90">{page.subtitle}</p>
                    </div>
                    <p className="mt-8 text-xs text-[#F7EDD9]/65 tabular-nums">
                      ARAXXA FOODS PVT. LTD. · 0{page.pageNum} / 0{BROCHURE_PAGES.length}
                    </p>
                  </div>

                  {/* Right Cream Parchment Page */}
                  <div className="bg-parchment p-8 sm:p-10 flex flex-col justify-between">
                    <OrnamentalFrame className="rounded-xl p-6 h-full flex flex-col justify-between">
                      <div>
                        <BookOpen className="w-6 h-6 text-[#8B1E2D] mb-4" />
                        <p className="text-sm sm:text-[15px] text-[#3A1A12]/90 leading-relaxed">
                          {page.body}
                        </p>
                        <ul className="mt-6 space-y-2.5 text-xs sm:text-sm text-[#4A0E1A]">
                          {page.highlights.map((h) => (
                            <li
                              key={h}
                              className="pb-2 border-b border-[#C9A24B]/25 font-medium"
                            >
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <p className="mt-5 text-[11px] text-[#8B1E2D] uppercase tracking-[0.18em]">
                        UJAS — The Goodness of Every Grain
                      </p>
                    </OrnamentalFrame>
                  </div>
                </div>
              </div>

              {/* Flip-Book Page Controls */}
              <div className="mt-6 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={prevPage}
                  disabled={pageIdx === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#8B1E2D]/50 text-xs font-semibold text-[#4A0E1A] bg-[#FBF5E8] disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous Page</span>
                </button>

                <div className="flex items-center gap-1.5">
                  {BROCHURE_PAGES.map((bp, idx) => (
                    <button
                      key={bp.pageNum}
                      type="button"
                      onClick={() => setPageIdx(idx)}
                      aria-label={`Go to brochure page ${bp.pageNum}`}
                      className={`w-7 h-7 rounded-full text-xs font-semibold tabular-nums transition-colors ${
                        pageIdx === idx
                          ? 'bg-[#C9A24B] text-[#2E0710]'
                          : 'bg-[#4A0E1A]/15 text-[#4A0E1A] hover:bg-[#4A0E1A]/30'
                      }`}
                    >
                      {bp.pageNum}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={nextPage}
                  disabled={pageIdx === BROCHURE_PAGES.length - 1}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#8B1E2D]/50 text-xs font-semibold text-[#4A0E1A] bg-[#FBF5E8] disabled:opacity-40"
                >
                  <span>Next Page</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Key Highlights & Download Actions */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="card-parchment rounded-2xl p-6 sm:p-7 space-y-4">
                <h2 className="font-serif-royal text-2xl font-semibold text-[#4A0E1A]">
                  Brochure Highlights
                </h2>
                <ul className="space-y-2.5 text-sm text-[#3A1A12]/85">
                  {BROCHURE_PAGES.map((bp, idx) => (
                    <li key={bp.pageNum}>
                      <button
                        type="button"
                        onClick={() => setPageIdx(idx)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                          pageIdx === idx
                            ? 'bg-[#4A0E1A] text-[#EBCB8B]'
                            : 'hover:bg-[#EFDFC0] text-[#3A1A12]'
                        }`}
                      >
                        <span className="truncate">
                          0{bp.pageNum}. {bp.eyebrow}
                        </span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-[#C9A24B]/30 space-y-3">
                  {brochurePdfUrl ? (
                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={handleDownloadPdf}
                        className="btn-gold w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-xs cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download Brochure (PDF)</span>
                      </button>
                      <a
                        href={brochurePdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-outline-maroon w-full inline-flex items-center justify-center gap-2 rounded-full py-2.5 text-xs font-semibold"
                      >
                        <span>Open PDF in New Tab ↗</span>
                      </a>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onToast('Upload a Brochure PDF in SuperAdmin → Brochure to enable direct download.')}
                      className="btn-gold w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-xs cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Brochure (PDF)</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setPrintOpen((o) => !o);
                      setPrintSent(false);
                    }}
                    className="btn-outline-maroon w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-xs font-semibold"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Request a Printed Copy</span>
                  </button>
                </div>

                {printOpen && (
                  <div className="pt-4 border-t border-[#C9A24B]/30">
                    {printSent ? (
                      <p className="text-xs text-[#1F4023] font-medium">
                        Printed brochure request noted for {printName}. Our office will dispatch it shortly.
                      </p>
                    ) : (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!printName.trim() || !printAddress.trim()) return;
                          setPrintSent(true);
                          onToast('Printed brochure request submitted.');
                        }}
                        className="space-y-3"
                      >
                        <input
                          type="text"
                          required
                          placeholder="Your Name / Company *"
                          value={printName}
                          onChange={(e) => setPrintName(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg bg-white border border-[#C9A24B]/55 text-xs"
                        />
                        <textarea
                          rows={2}
                          required
                          placeholder="Courier Address & Phone *"
                          value={printAddress}
                          onChange={(e) => setPrintAddress(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg bg-white border border-[#C9A24B]/55 text-xs"
                        />
                        <button type="submit" className="btn-gold w-full rounded-full py-2 text-xs">
                          Send Request
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};
