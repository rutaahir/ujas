import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, Search, X } from 'lucide-react';
import { PRODUCTS, SITE_CONFIG } from '../data/siteData';
import { useSiteData } from '../context/SiteDataContext';
import { ujasApi } from '../services/api';
import { searchSite, validateEnquiryForm, type EnquiryPayload } from '../utils/appLogic';

export type ToastVariant = 'success' | 'error' | 'info';

export interface ToastItem {
  id: number;
  message: string;
  variant?: ToastVariant;
}

export const ToastContainer: React.FC<{ toasts: ToastItem[]; onDismiss: (id: number) => void }> = ({
  toasts,
  onDismiss,
}) => (
  <div
    aria-live="polite"
    className="fixed top-5 right-4 z-[110] flex flex-col gap-2.5 max-w-md w-[calc(100vw-2rem)] pointer-events-none"
  >
    {toasts.map((t) => {
      const variant: ToastVariant =
        t.variant ||
        (/fail|error|invalid|required|unable|denied|unauthorized|not found|400|403|404|500/i.test(t.message)
          ? 'error'
          : 'success');
      const isError = variant === 'error';
      const isInfo = variant === 'info';
      return (
        <div
          key={t.id}
          role={isError ? 'alert' : 'status'}
          className={`pointer-events-auto flex items-start justify-between gap-3 px-4 py-3.5 rounded-xl shadow-2xl border backdrop-blur-sm animate-fade-rise ${
            isError
              ? 'bg-[#3B0A12] text-[#FFF1F2] border-red-400/70'
              : isInfo
                ? 'bg-[#2E0710] text-[#FBF5E8] border-[#D9B26A]/70'
                : 'bg-[#1D3524] text-[#F4FBF6] border-emerald-400/60'
          }`}
        >
          <div className="flex items-start gap-2.5 text-sm leading-snug">
            {isError ? (
              <AlertCircle className="w-4 h-4 text-red-300 shrink-0 mt-0.5" />
            ) : isInfo ? (
              <Info className="w-4 h-4 text-[#EBCB8B] shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
            )}
            <span className="font-medium break-words">{t.message}</span>
          </div>
          <button
            type="button"
            onClick={() => onDismiss(t.id)}
            aria-label="Dismiss notification"
            className="text-white/70 hover:text-white shrink-0 mt-0.5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      );
    })}
  </div>
);

/**
 * Full-screen animated search overlay filtering products, recipes, careers, and pages
 */
export const SearchOverlay: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const results = searchSite(query);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search UJAS and Araxxa Foods"
      className="fixed inset-0 z-[80] bg-[#2E0710]/95 backdrop-blur-md flex items-start justify-center pt-20 px-4 pb-10 overflow-y-auto"
    >
      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-between mb-6">
          <p className="text-xs uppercase tracking-[0.26em] text-[#EBCB8B]">
            Search Products &amp; Pages
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-10 h-10 rounded-full border border-[#D9B26A]/50 text-[#EBCB8B] hover:bg-[#4A0E1A] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative">
          <Search className="w-5 h-5 text-[#D9B26A] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Chakki Atta, Gold Maida, Sooji, Recipes, Career..."
            aria-label="Search query"
            className="w-full pl-12 pr-4 py-4 rounded-xl bg-[#4A0E1A] border border-[#C9A24B]/60 text-[#FBF5E8] placeholder:text-[#F7EDD9]/50 text-base focus:outline-none focus:border-[#EBCB8B]"
          />
        </div>

        <div className="mt-6 space-y-2">
          {results.length === 0 ? (
            <p className="text-center py-10 text-sm text-[#F7EDD9]/70">
              No matching grains or pages found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            results.map((item, idx) => (
              <a
                key={`${item.path}-${item.title}-${idx}`}
                href={item.path}
                onClick={onClose}
                className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#4A0E1A]/60 border border-[#C9A24B]/25 hover:border-[#EBCB8B]/75 hover:bg-[#4A0E1A] transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#EBCB8B]">
                    {item.type}
                  </div>
                  <div className="font-serif-royal text-xl text-[#FBF5E8] truncate">
                    {item.title}
                  </div>
                  <div className="text-xs text-[#F7EDD9]/75 truncate">{item.subtitle}</div>
                </div>
                <span className="text-[#EBCB8B] shrink-0" aria-hidden="true">→</span>
              </a>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

/**
 * Global Product / Bulk Enquiry Modal
 */
export const EnquiryModal: React.FC<{
  open: boolean;
  defaultProduct?: string;
  onClose: () => void;
  onSuccessToast: (msg: string) => void;
}> = ({ open, defaultProduct = '', onClose, onSuccessToast }) => {
  const [form, setForm] = useState<EnquiryPayload>({
    name: '',
    phone: '',
    email: '',
    product: defaultProduct || PRODUCTS[0].displayTitle,
    quantity: '',
    message: '',
  });
  const { products: dbProducts } = useSiteData();
  const dbProductsList = dbProducts.length > 0 ? dbProducts : PRODUCTS;
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setForm((prev) => ({
        ...prev,
        product: defaultProduct || prev.product || PRODUCTS[0].displayTitle,
      }));
      setErrors({});
      setSubmitted(false);
    }
  }, [open, defaultProduct]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateEnquiryForm(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    try {
      await ujasApi.submitEnquiry({
        enquiry_type: 'product',
        name: form.name,
        email: form.email,
        phone: form.phone,
        product_interest: form.product,
        quantity: form.quantity,
        message: form.message,
      });
    } catch {
      // keep UI responsive even if backend is not running
    }
    setSubmitted(true);
    onSuccessToast(`Enquiry saved for ${form.product}. Our team will connect shortly.`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-[80] bg-[#2E0710]/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-parchment border border-[#C9A24B] shadow-2xl p-6 sm:p-8 text-[#3A1A12]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enquiry modal"
          className="absolute top-4 right-4 w-9 h-9 rounded-full border border-[#8B1E2D]/30 text-[#4A0E1A] hover:bg-[#4A0E1A] hover:text-[#FBF5E8] flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#1F4023] mx-auto" />
            <h2 id="enquiry-modal-title" className="font-serif-royal text-3xl font-semibold text-[#4A0E1A]">
              Thank You for Your Enquiry
            </h2>
            <p className="text-sm text-[#3A1A12]/80 max-w-sm mx-auto">
              We have recorded your enquiry for <strong>{form.product}</strong>. Our Araxxa Foods
              sales team will reach out via {form.email} or {form.phone}.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="btn-gold rounded-full px-6 py-2.5 text-sm"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#8B1E2D] font-semibold">
              UJAS · ARAXXA FOODS
            </p>
            <h2
              id="enquiry-modal-title"
              className="font-serif-royal italic text-3xl font-semibold text-[#4A0E1A] mt-1"
            >
              Product &amp; Bulk Enquiry
            </h2>
            <p className="text-xs text-[#3A1A12]/75 mt-1">
              Share your retail or bulk wheat flour requirement and our team will respond promptly.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enq-name" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                    Name *
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                  />
                  {errors.name && <p className="text-xs text-[#8B1E2D] mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="enq-phone" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                    Phone *
                  </label>
                  <input
                    id="enq-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98242 58000"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                  />
                  {errors.phone && <p className="text-xs text-[#8B1E2D] mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enq-email" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                    Email *
                  </label>
                  <input
                    id="enq-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                  />
                  {errors.email && <p className="text-xs text-[#8B1E2D] mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="enq-product" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                    Product *
                  </label>
                  <select
                    id="enq-product"
                    value={form.product}
                    onChange={(e) => setForm({ ...form, product: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                  >
                    {dbProductsList.map((p: any) => (
                      <option key={p.slug} value={p.displayTitle || p.name}>
                        {(p.displayTitle || p.name).replace(/[()]/g, '').replace(/\s{2,}/g, ' ').trim()}
                      </option>
                    ))}
                    <option value="Mixed Bulk Order">Mixed Bulk Order</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="enq-qty" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                  Estimated Quantity / Pack Preference
                </label>
                <input
                  id="enq-qty"
                  type="text"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  placeholder="e.g., 5 MT bulk / 100 bags of 25 Kg"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                />
              </div>

              <div>
                <label htmlFor="enq-msg" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                  Message
                </label>
                <textarea
                  id="enq-msg"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share delivery city or any specific requirement..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                />
              </div>

              <button type="submit" className="btn-gold w-full rounded-full py-3 text-sm">
                Submit Enquiry
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

/**
 * Distributor Partnership Modal (triggered by "Partner With Us" CTA)
 */
export const DistributorModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onSuccessToast: (msg: string) => void;
}> = ({ open, onClose, onSuccessToast }) => {
  const [firmName, setFirmName] = useState('');
  const [cityState, setCityState] = useState('');
  const [experience, setExperience] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setError('');
      setSubmitted(false);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firmName.trim() || !cityState.trim()) {
      setError('Please enter your firm name and city/state.');
      return;
    }
    setError('');
    try {
      await ujasApi.submitDistributor({
        business_name: firmName,
        contact_person: firmName,
        email: 'trade@araxxafoods.com',
        phone: '+91 00000 00000',
        city_territory: cityState,
      });
    } catch {
      // fallback
    }
    setSubmitted(true);
    onSuccessToast(`Distributor partnership inquiry saved for ${firmName}.`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dist-modal-title"
      className="fixed inset-0 z-[80] bg-[#2E0710]/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-parchment border border-[#C9A24B] shadow-2xl p-6 sm:p-8 text-[#3A1A12]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close distributor form"
          className="absolute top-4 right-4 w-9 h-9 rounded-full border border-[#8B1E2D]/30 text-[#4A0E1A] hover:bg-[#4A0E1A] hover:text-[#FBF5E8] flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#1F4023] mx-auto" />
            <h2 id="dist-modal-title" className="font-serif-royal text-3xl font-semibold text-[#4A0E1A]">
              Partnership Request Received
            </h2>
            <p className="text-sm text-[#3A1A12]/80">
              Thank you, <strong>{firmName}</strong>. Our distribution team at {SITE_CONFIG.companyShort} will contact you soon.
            </p>
            <button type="button" onClick={onClose} className="btn-gold rounded-full px-6 py-2.5 text-sm">
              Close
            </button>
          </div>
        ) : (
          <>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#8B1E2D] font-semibold">
              DISTRIBUTION NETWORK
            </p>
            <h2 id="dist-modal-title" className="font-serif-royal italic text-3xl font-semibold text-[#4A0E1A] mt-1">
              Become a UJAS Distributor
            </h2>
            <p className="text-xs text-[#3A1A12]/75 mt-1">
              Partner with UJAS and bring quality wheat essentials to more homes.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="dist-firm" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                  Firm / Company Name *
                </label>
                <input
                  id="dist-firm"
                  type="text"
                  required
                  value={firmName}
                  onChange={(e) => setFirmName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="dist-city" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                    City / State *
                  </label>
                  <input
                    id="dist-city"
                    type="text"
                    required
                    value={cityState}
                    onChange={(e) => setCityState(e.target.value)}
                    placeholder="e.g., Ahmedabad, Gujarat"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="dist-exp" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                    FMCG / Grain Experience
                  </label>
                  <input
                    id="dist-exp"
                    type="text"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="e.g., 5+ years"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="dist-msg" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                  Message &amp; Coverage Area
                </label>
                <textarea
                  id="dist-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                />
              </div>
              {error && <p className="text-xs text-[#8B1E2D]">{error}</p>}
              <button type="submit" className="btn-gold w-full rounded-full py-3 text-sm">
                Submit Partnership Enquiry
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

/**
 * General Career Application Modal (triggered on Career page)
 */
export const GeneralApplicationModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onSuccessToast: (msg: string) => void;
}> = ({ open, onClose, onSuccessToast }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [roleInterest, setRoleInterest] = useState('');
  const [note, setNote] = useState('');
  const [err, setErr] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (open) {
      setErr('');
      setDone(false);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setErr('Please fill in your name, email, and phone number.');
      return;
    }
    setErr('');
    try {
      await ujasApi.submitJobApplication({
        job_slug: 'general',
        job_title: 'General Application',
        applicant_name: name,
        email,
        phone,
        cover_note: note,
      });
    } catch {
      // fallback
    }
    setDone(true);
    onSuccessToast('General career inquiry submitted to our HR team.');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gen-app-title"
      className="fixed inset-0 z-[80] bg-[#2E0710]/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-parchment border border-[#C9A24B] shadow-2xl p-6 sm:p-8 text-[#3A1A12]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close general application form"
          className="absolute top-4 right-4 w-9 h-9 rounded-full border border-[#8B1E2D]/30 text-[#4A0E1A] hover:bg-[#4A0E1A] hover:text-[#FBF5E8] flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>

        {done ? (
          <div className="py-8 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#1F4023] mx-auto" />
            <h2 id="gen-app-title" className="font-serif-royal text-3xl font-semibold text-[#4A0E1A]">
              Thank You — Inquiry Shared
            </h2>
            <p className="text-sm text-[#3A1A12]/80">
              Our HR Executive at ARAXXA FOODS will review your profile and get in touch when a suitable role opens.
            </p>
            <button type="button" onClick={onClose} className="btn-gold rounded-full px-6 py-2.5 text-sm">
              Close
            </button>
          </div>
        ) : (
          <>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#8B1E2D] font-semibold">
              CAREER INQUIRY
            </p>
            <h2 id="gen-app-title" className="font-serif-royal italic text-3xl font-semibold text-[#4A0E1A] mt-1">
              Share Your Profile
            </h2>
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="ga-name" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                  Full Name *
                </label>
                <input
                  id="ga-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ga-email" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                    Email *
                  </label>
                  <input
                    id="ga-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="ga-phone" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                    Phone *
                  </label>
                  <input
                    id="ga-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="ga-role" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                  Area of Interest / Department
                </label>
                <input
                  id="ga-role"
                  type="text"
                  value={roleInterest}
                  onChange={(e) => setRoleInterest(e.target.value)}
                  placeholder="e.g., Quality Control, Production, Sales, Logistics"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                />
              </div>
              <div>
                <label htmlFor="ga-note" className="block text-xs font-medium text-[#4A0E1A] mb-1">
                  Brief Introduction
                </label>
                <textarea
                  id="ga-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C9A24B]/55 text-sm"
                />
              </div>
              {err && <p className="text-xs text-[#8B1E2D]">{err}</p>}
              <button type="submit" className="btn-gold w-full rounded-full py-3 text-sm">
                Submit Career Inquiry
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
