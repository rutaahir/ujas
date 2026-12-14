import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Bell,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Database,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Factory,
  FileText,
  Image as ImageIcon,
  KeyRound,
  Layers,
  Lock,
  LogOut,
  Mail,
  Menu,
  Package,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Shield,
  Trash2,
  Upload,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { clearTokens, getAccessToken, setTokens, ujasApi } from '../services/api';
import { useSiteData } from '../context/SiteDataContext';
import { UjasLogo } from '../components/Ornaments';
import { AdminLeadsPanel } from '../components/AdminLeadsPanel';
import { AdminEmailSettingsCard } from '../components/AdminEmailSettingsCard';
import ujasOnlyLogo from '../assets/images/ujas-only-logo.png';

type AdminTab =
  | 'overview'
  | 'products'
  | 'recipes'
  | 'infrastructure'
  | 'jobs'
  | 'brochure'
  | 'cms'
  | 'inquiries'
  | 'leads'
  | 'media'
  | 'settings'
  | 'audit';

const VALID_TABS: AdminTab[] = [
  'overview',
  'products',
  'recipes',
  'infrastructure',
  'jobs',
  'brochure',
  'cms',
  'inquiries',
  'leads',
  'media',
  'settings',
  'audit',
];

const ADMIN_TAB_KEY = 'ujas_admin_tab';
const ALL_PACK_OPTIONS = ['500 gm', '1 Kg', '5 Kg', '10 Kg', '20 Kg', '25 Kg', '30 Kg', '39 Kg', '49 Kg', '50 Kg'];

/* Reusable In-Place File/Image Upload + Delete Field */
const FileUploadField: React.FC<{
  label: string;
  value: string;
  folder: string;
  accept?: string;
  isPdf?: boolean;
  onChange: (url: string) => void;
  onToast: (msg: string) => void;
}> = ({ label, value, folder, accept = 'image/*', isPdf = false, onChange, onToast }) => {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await ujasApi.uploadImageFile(file, folder);
      if (url) {
        onChange(url);
        onToast(isPdf ? 'PDF uploaded.' : 'Photo uploaded.');
      }
    } catch (err: any) {
      onToast(err?.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-[#4A0E1A]">{label}</label>
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[#E2D3B5] bg-[#FAF7F2] p-3">
        {value && !isPdf && (
          <img
            src={value}
            alt={label}
            className="w-16 h-16 rounded-xl object-cover border border-[#D8C3A5] bg-white shrink-0"
          />
        )}
        {value && isPdf && (
          <a
            href={value}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-[#D8C3A5] px-3 py-2 text-xs font-semibold text-[#4A0E1A]"
          >
            <FileText className="w-4 h-4 text-[#8B1E2D]" />
            <span>View Uploaded PDF</span>
          </a>
        )}
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <label className="inline-flex items-center gap-1.5 rounded-xl bg-[#4A0E1A] text-[#EBCB8B] px-3.5 py-2 text-xs font-semibold hover:bg-[#6B1426] cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span>{uploading ? 'Uploading...' : value ? (isPdf ? 'Replace PDF' : 'Change Photo') : isPdf ? 'Upload PDF' : 'Upload Photo'}</span>
            <input type="file" accept={accept} className="hidden" onChange={handleFile} />
          </label>
          {value && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm(`Are you sure you want to remove this ${isPdf ? 'PDF' : 'photo'}?`)) {
                  onChange('');
                }
              }}
              title={isPdf ? 'Delete PDF' : 'Delete Photo'}
              aria-label={isPdf ? 'Delete PDF' : 'Delete Photo'}
              className="p-2 rounded-xl border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

/* Reusable Modal Wrapper */
const AdminModal: React.FC<{
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}> = ({ open, title, subtitle, onClose, children }) => {
  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[95] bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#CFA66B] shadow-2xl"
      >
        <div className="sticky top-0 z-10 bg-[#24060D] text-[#FBF5E8] px-6 py-4 flex items-center justify-between border-b border-[#C9A24B]/30">
          <div>
            {subtitle && (
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#EBCB8B]">{subtitle}</p>
            )}
            <h2 className="font-serif-royal text-2xl font-bold">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-[#EBCB8B] hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

export const AdminPage: React.FC<{ onToast: (msg: string) => void }> = ({ onToast }) => {
  const { refreshBootstrap } = useSiteData();

  const [token, setToken] = useState<string | null>(() => getAccessToken());
  const [email, setEmail] = useState('admin@ujasfoods.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);

  // Persist active tab across browser refreshes
  const [tab, setTab] = useState<AdminTab>(() => {
    const saved = localStorage.getItem(ADMIN_TAB_KEY) as AdminTab | null;
    return saved && VALID_TABS.includes(saved) ? saved : 'overview';
  });
  useEffect(() => {
    localStorage.setItem(ADMIN_TAB_KEY, tab);
  }, [tab]);

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifPopoverOpen, setNotifPopoverOpen] = useState(false);
  const [globalFilter, setGlobalFilter] = useState('');

  // Database Collections
  const [me, setMe] = useState<any>(null);
  const [dashboard, setDashboard] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [recipes, setRecipes] = useState<any[]>([]);
  const [infrastructure, setInfrastructure] = useState<any[]>([]);
  const [jobs, setJobs] = useState<any[]>([]);
  const [brochure, setBrochure] = useState<any[]>([]);
  const [cmsSections, setCmsSections] = useState<any[]>([]);
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [distributors, setDistributors] = useState<any[]>([]);
  const [jobApps, setJobApps] = useState<any[]>([]);
  const [media, setMedia] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);

  // User-friendly Site Settings Form
  const [settingsForm, setSettingsForm] = useState({
    brand: 'UJAS',
    company: 'ARAXXA FOODS PVT. LTD.',
    established: '2016',
    address: 'Bavla, Ahmedabad, Gujarat, India',
    short_address: 'Bavla, Ahmedabad, Gujarat',
    email: 'info@araxxafoods.in',
    contact_email: 'contact@araxxafoods.in',
    phone: '+91 720 104 2999',
    phone_secondary: '',
    whatsapp: '917201042999',
    map_query: 'Araxxa Foods Private Limited, Bavla, Ahmedabad, Gujarat',
    map_directions_url: 'https://www.google.com/maps/search/?api=1&query=Araxxa+Foods+Private+Limited+Bavla+Ahmedabad+Gujarat',
    footer_summary: 'Leading providers in the industry for bulk supply of Sooji Flour, Maida Flour, and Rava Flour, ensuring superior quality standards.',
    copyright_text: '© 2025 ARAXXA FOODS | All Rights Reserved | Developed & Maintained BY TECHNOADVISER',
  });

  // Inquiry Filter Tab
  const [inquiryFilter, setInquiryFilter] = useState<'all' | 'product' | 'distributor' | 'career'>('all');

  // Delete Confirmation Modal State
  const [deleteConfirm, setDeleteConfirm] = useState<{
    title: string;
    onConfirm: () => Promise<void>;
  } | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Product Modal State
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProductSlug, setEditingProductSlug] = useState<string | null>(null);
  const [customPackInput, setCustomPackInput] = useState('');
  const [prodForm, setProdForm] = useState({
    display_title: '',
    name: '',
    slug: '',
    category: 'Flours',
    channel_tags: ['Retail packs', 'Bulk / B2B'] as string[],
    tagline: '',
    short_description: '',
    overview: '',
    texture: '',
    best_for: '',
    pack_sizes: ['1 Kg', '5 Kg', '25 Kg'] as string[],
    pack_note: '',
    ribbon_text: '',
    ribbon_color: '#8B1E2D',
    image_url: '',
    batch_code: '',
    shelf_life: 'Best Before 3 Months from packaging',
    mrp_info: '',
    fssai_no: '10716001000108',
    halal_no: 'AQ49GQ1474',
    iso_standard: 'ISO 22000:2018 & ISO 9001:2015',
    handling_note: 'Do not use Hook · Store in cool & dry place',
    benefits_text: '',
    uses_text: '',
    specs_text: 'Product Type: Wheat Flour\nStorage: Store in a cool, dry place',
    faqs_text: '',
    is_featured: true,
  });

  // Generic Entity Modal State
  const [entityModal, setEntityModal] = useState<{
    type: 'recipe' | 'infra' | 'job' | 'brochure' | 'cms' | null;
    editId: string | null;
    data: Record<string, any>;
  }>({ type: null, editId: null, data: {} });

  const loadAll = async () => {
    setLoading(true);
    try {
      const [
        meRes,
        dashRes,
        prodRes,
        recRes,
        infRes,
        jobRes,
        broRes,
        cmsRes,
        enqRes,
        distRes,
        jobAppRes,
        medRes,
        notifRes,
        audRes,
        setRes,
      ] = await Promise.all([
        ujasApi.me().catch(() => null),
        ujasApi.dashboard(),
        ujasApi.listProducts(),
        ujasApi.listRecipes(),
        ujasApi.listInfrastructure(),
        ujasApi.listJobs(),
        ujasApi.listBrochure(),
        ujasApi.listCmsSections(),
        ujasApi.listEnquiries(),
        ujasApi.listDistributors(),
        ujasApi.listJobApps(),
        ujasApi.listMedia(),
        ujasApi.listNotifications(),
        ujasApi.listAuditLogs(),
        ujasApi.listSettings().catch(() => null),
      ]);
      if (meRes?.data) setMe(meRes.data);
      setDashboard(dashRes?.data || null);
      setProducts(prodRes?.data || prodRes || []);
      setRecipes(recRes?.data || recRes || []);
      setInfrastructure(infRes?.data || infRes || []);
      setJobs(jobRes?.data || jobRes || []);
      setBrochure(broRes?.data || broRes || []);
      setCmsSections(cmsRes?.data || cmsRes || []);
      setEnquiries(enqRes?.data || enqRes || []);
      setDistributors(distRes?.data || distRes || []);
      setJobApps(jobAppRes?.data || jobAppRes || []);
      setMedia(medRes?.data || medRes || []);
      setNotifications(notifRes?.data || notifRes || []);
      setAuditLogs(audRes?.data || audRes || []);
      const sList = setRes?.data || setRes || [];
      const companyInfo = sList.find((s: any) => s.key === 'company_info')?.value;
      if (companyInfo) {
        setSettingsForm((prev) => ({ ...prev, ...companyInfo }));
      }
    } catch (err: any) {
      onToast(err?.message || 'Failed to load admin data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) loadAll();
  }, [token]);

  const syncAll = async () => {
    await Promise.all([loadAll(), refreshBootstrap()]);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await ujasApi.login(email, password, rememberMe);
      setTokens(res.data.access, res.data.refresh);
      setToken(res.data.access);
      onToast('Signed in to UJAS SuperAdmin.');
    } catch (err: any) {
      onToast(err?.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await ujasApi.logout();
    } catch {
      // ignore
    }
    clearTokens();
    setToken(null);
    onToast('Signed out.');
  };

  /* ---------------- PRODUCT SAVE ---------------- */
  const openAddProductModal = () => {
    setEditingProductSlug(null);
    setProdForm({
      display_title: '',
      name: '',
      slug: '',
      category: 'Flours',
      channel_tags: ['Retail packs', 'Bulk / B2B'],
      tagline: '',
      short_description: '',
      overview: '',
      texture: '',
      best_for: '',
      pack_sizes: ['1 Kg', '5 Kg', '25 Kg'],
      pack_note: '',
      ribbon_text: '',
      ribbon_color: '#8B1E2D',
      image_url: '',
      batch_code: '',
      shelf_life: 'Best Before 3 Months from packaging',
      mrp_info: '',
      fssai_no: '10716001000108',
      halal_no: 'AQ49GQ1474',
      iso_standard: 'ISO 22000:2018 & ISO 9001:2015',
      handling_note: 'Do not use Hook · Store in cool & dry place',
      benefits_text: '100% Pure Wheat\nIn-House QC Tested\nZero Additives',
      uses_text: 'Everyday Cooking\nCommercial & HoReCa Supply',
      specs_text: 'Product Type: Wheat Flour\nStorage: Store in a cool, dry place',
      faqs_text: '',
      is_featured: true,
    });
    setProductModalOpen(true);
  };

  const openEditProductModal = (p: any) => {
    const specList: Array<{ label: string; value: string }> = p.specifications || [];
    const getSpec = (key: string, fallback = '') =>
      specList.find((s) => (s.label || '').toLowerCase().includes(key.toLowerCase()))?.value || fallback;

    setEditingProductSlug(p.slug);
    setProdForm({
      display_title: p.display_title || '',
      name: p.name || '',
      slug: p.slug || '',
      category: p.category || 'Flours',
      channel_tags: p.channel_tags || ['Retail packs'],
      tagline: p.tagline || '',
      short_description: p.short_description || '',
      overview: p.overview || '',
      texture: p.texture || '',
      best_for: p.best_for || '',
      pack_sizes: p.pack_sizes || [],
      pack_note: p.pack_note || '',
      ribbon_text: p.ribbon_text || '',
      ribbon_color: p.ribbon_color || '#8B1E2D',
      image_url: p.image_url || '',
      batch_code: getSpec('batch', ''),
      shelf_life: getSpec('shelf', getSpec('best before', 'Best Before 3 Months from packaging')),
      mrp_info: getSpec('mrp', ''),
      fssai_no: getSpec('fssai', '10716001000108'),
      halal_no: getSpec('halal', 'AQ49GQ1474'),
      iso_standard: getSpec('iso', 'ISO 22000:2018 & ISO 9001:2015'),
      handling_note: getSpec('handling', 'Do not use Hook · Store in cool & dry place'),
      benefits_text: (p.benefits || []).join('\n'),
      uses_text: (p.uses || []).join('\n'),
      specs_text: specList.map((s: any) => `${s.label}: ${s.value}`).join('\n'),
      faqs_text: (p.faqs || []).map((f: any) => `${f.q} | ${f.a}`).join('\n'),
      is_featured: Boolean(p.is_featured),
    });
    setProductModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const rawSpecs = prodForm.specs_text
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [label, ...rest] = line.split(':');
        return { label: label.trim(), value: rest.join(':').trim() || '-' };
      });
    const extraSpecs = [
      prodForm.batch_code.trim() ? { label: 'Batch Code', value: prodForm.batch_code.trim() } : null,
      prodForm.shelf_life.trim() ? { label: 'Shelf Life', value: prodForm.shelf_life.trim() } : null,
      prodForm.mrp_info.trim() ? { label: 'MRP / Pack Pricing', value: prodForm.mrp_info.trim() } : null,
      prodForm.fssai_no.trim() ? { label: 'FSSAI License', value: prodForm.fssai_no.trim() } : null,
      prodForm.halal_no.trim() ? { label: 'Halal Certification', value: prodForm.halal_no.trim() } : null,
      prodForm.iso_standard.trim() ? { label: 'ISO Standards', value: prodForm.iso_standard.trim() } : null,
      prodForm.handling_note.trim() ? { label: 'Handling & Storage', value: prodForm.handling_note.trim() } : null,
    ].filter(Boolean) as Array<{ label: string; value: string }>;
    const specMap = new Map<string, string>();
    rawSpecs.forEach((s) => specMap.set(s.label, s.value));
    extraSpecs.forEach((s) => specMap.set(s.label, s.value));
    const specs = Array.from(specMap.entries()).map(([label, value]) => ({ label, value }));
    const faqs = prodForm.faqs_text
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [q, ...rest] = line.split('|');
        return { q: q.trim(), a: rest.join('|').trim() || '' };
      });

    const payload = {
      slug: prodForm.slug.trim().toLowerCase().replace(/\s+/g, '-'),
      name: prodForm.name.trim() || prodForm.display_title.trim(),
      display_title: prodForm.display_title.trim(),
      category: prodForm.category,
      channel_tags: prodForm.channel_tags,
      tagline: prodForm.tagline.trim() || `${prodForm.display_title.trim()} — Pure UJAS Wheat`,
      short_description: prodForm.short_description.trim() || prodForm.tagline.trim(),
      overview: prodForm.overview.trim() || prodForm.short_description.trim(),
      texture: prodForm.texture.trim() || 'Uniform premium milling',
      best_for: prodForm.best_for.trim() || 'Homes & Commercial Kitchens',
      pack_sizes: prodForm.pack_sizes,
      pack_note: prodForm.pack_note.trim(),
      ribbon_text: prodForm.ribbon_text.trim() || prodForm.display_title.trim(),
      ribbon_color: prodForm.ribbon_color,
      image_url: prodForm.image_url.trim(),
      benefits: prodForm.benefits_text.split('\n').map((s) => s.trim()).filter(Boolean),
      uses: prodForm.uses_text.split('\n').map((s) => s.trim()).filter(Boolean),
      specifications: specs,
      faqs,
      is_featured: prodForm.is_featured,
    };

    try {
      if (editingProductSlug) {
        await ujasApi.updateProduct(editingProductSlug, payload);
        onToast('Product updated.');
      } else {
        await ujasApi.createProduct(payload);
        onToast('Product created.');
      }
      setProductModalOpen(false);
      await syncAll();
    } catch (err: any) {
      onToast(err?.message || 'Failed to save product.');
    }
  };

  /* ---------------- GENERIC ENTITY SAVE ---------------- */
  const handleSaveEntity = async (e: React.FormEvent) => {
    e.preventDefault();
    const { type, editId, data } = entityModal;
    if (!type) return;
    try {
      if (type === 'recipe') {
        const payload = {
          ...data,
          ingredients: typeof data.ingredients_text === 'string'
            ? data.ingredients_text.split('\n').map((s: string) => s.trim()).filter(Boolean)
            : data.ingredients || [],
          steps: typeof data.steps_text === 'string'
            ? data.steps_text.split('\n').map((s: string) => s.trim()).filter(Boolean)
            : data.steps || [],
        };
        if (editId) await ujasApi.updateRecipe(editId, payload);
        else await ujasApi.createRecipe(payload);
      } else if (type === 'infra') {
        if (editId) await ujasApi.updateInfrastructure(editId, data);
        else await ujasApi.createInfrastructure(data);
      } else if (type === 'job') {
        const payload = {
          ...data,
          responsibilities: typeof data.resp_text === 'string'
            ? data.resp_text.split('\n').map((s: string) => s.trim()).filter(Boolean)
            : data.responsibilities || [],
          requirements: typeof data.req_text === 'string'
            ? data.req_text.split('\n').map((s: string) => s.trim()).filter(Boolean)
            : data.requirements || [],
          what_we_offer: typeof data.offer_text === 'string'
            ? data.offer_text.split('\n').map((s: string) => s.trim()).filter(Boolean)
            : data.what_we_offer || [],
          skills: typeof data.skills_text === 'string'
            ? data.skills_text.split(',').map((s: string) => s.trim()).filter(Boolean)
            : data.skills || [],
        };
        if (editId) await ujasApi.updateJob(editId, payload);
        else await ujasApi.createJob(payload);
      } else if (type === 'brochure') {
        const payload = {
          ...data,
          highlights: typeof data.highlights_text === 'string'
            ? data.highlights_text.split('\n').map((s: string) => s.trim()).filter(Boolean)
            : data.highlights || [],
        };
        if (editId) await ujasApi.updateBrochure(editId, payload);
        else await ujasApi.createBrochure(payload);
      } else if (type === 'cms') {
        const payload = {
          section_key: data.section_key,
          page_slug: data.page_slug || 'home',
          title: data.title,
          subtitle: data.subtitle || '',
          content: {
            page_slug: data.page_slug || 'home',
            body: data.body_text || '',
            cta_label: data.cta_label || '',
            cta_href: data.cta_href || '/products',
            image_url: data.image_url || '',
          },
        };
        if (editId) await ujasApi.updateCmsSection(editId, payload);
        else await ujasApi.createCmsSection(payload);
      }
      setEntityModal({ type: null, editId: null, data: {} });
      onToast('Saved successfully.');
      await syncAll();
    } catch (err: any) {
      onToast(err?.message || 'Save failed.');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await ujasApi.updateSetting('company_info', settingsForm);
      onToast('Site settings saved.');
      await syncAll();
    } catch (err: any) {
      onToast(err?.message || 'Could not save settings.');
    }
  };

  const unreadCount = notifications.filter((n: any) => !n.is_read).length;
  const totalInquiriesCount = enquiries.length + distributors.length + jobApps.length;

  const navGroups: {
    group: string;
    items: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[];
  }[] = [
    {
      group: 'ANALYTICS',
      items: [
        { id: 'overview', label: 'Overview', icon: BarChart3 },
        { id: 'audit', label: 'Audit Logs', icon: Database },
      ],
    },
    {
      group: 'WEBSITE MODULES',
      items: [
        { id: 'products', label: 'Products', icon: Package, badge: products.length },
        { id: 'recipes', label: 'Recipes', icon: UtensilsCrossed, badge: recipes.length },
        { id: 'infrastructure', label: 'Infrastructure', icon: Factory, badge: infrastructure.length },
        { id: 'jobs', label: 'Careers', icon: Briefcase, badge: jobs.length },
        { id: 'brochure', label: 'Brochure', icon: BookOpen, badge: brochure.length },
        { id: 'cms', label: 'CMS Sections', icon: Layers, badge: cmsSections.length },
        { id: 'media', label: 'Media Library', icon: ImageIcon, badge: media.length },
      ],
    },
    {
      group: 'OPERATIONS',
      items: [
        { id: 'inquiries', label: 'Inquiries', icon: FileText, badge: totalInquiriesCount },
        { id: 'leads', label: 'Lead Intake', icon: KeyRound },
        { id: 'settings', label: 'Site Settings', icon: Settings },
      ],
    },
  ];

  const activeLabel =
    navGroups.flatMap((g) => g.items).find((i) => i.id === tab)?.label || 'Overview';

  if (!token) {
    return (
      <section className="relative min-h-screen overflow-hidden bg-[#1D050B] flex items-center justify-center px-4 py-10 sm:py-14">
        {/* Ambient Royal Gold & Maroon Lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 18% 22%, rgba(235, 203, 139, 0.16) 0%, transparent 48%), radial-gradient(circle at 82% 78%, rgba(168, 120, 46, 0.18) 0%, transparent 52%)',
          }}
        />

        <div className="relative z-10 w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 rounded-[28px] overflow-hidden border border-[#C9A24B]/45 bg-[#FFFDF8] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.65)]">
          {/* Left Executive Brand Panel */}
          <div className="lg:col-span-5 relative bg-gradient-to-br from-[#2B060F] via-[#410C18] to-[#23050C] text-[#FBF5E8] p-7 sm:p-9 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#C9A24B]/30">
            <div>
              <UjasLogo size="md" lightText showAttribution />
              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#EBCB8B]/35 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#EBCB8B]">
                <Shield className="w-3.5 h-3.5" />
                <span>SaaS SuperAdmin Console</span>
              </div>
              <h1 className="mt-4 font-serif-royal text-3xl sm:text-[34px] font-semibold leading-tight text-white">
                UJAS Enterprise Control Center
              </h1>
              <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#F7EDD9]/75">
                Manage products, recipes, media assets, inquiries, careers, corporate brochures, and live website settings from one unified dashboard.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  '100% SQLite Database-Driven CMS',
                  'Real-Time Inquiries & Job Applications',
                  'Media Library & Brochure Management',
                ].map((feat) => (
                  <div key={feat} className="flex items-center gap-2.5 text-xs text-[#F7EDD9]/90">
                    <CheckCircle2 className="w-4 h-4 text-[#EBCB8B] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#C9A24B]/20 flex items-center justify-between text-[11px] text-[#EBCB8B]/80">
              <span>Araxxa Foods Pvt. Ltd.</span>
              <a
                href="/home"
                className="inline-flex items-center gap-1 font-semibold text-[#EBCB8B] hover:underline"
              >
                <span>Public Site</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Right Sign-In Form */}
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center bg-[#FFFDF8]">
            <div className="mb-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8B1E2D]">
                SECURE ADMINISTRATOR ACCESS
              </p>
              <h2 className="font-serif-royal text-2xl sm:text-3xl font-semibold text-[#4A0E1A] mt-1">
                Sign in to your workspace
              </h2>
              <p className="text-xs text-[#3A1A12]/70 mt-1.5">
                Demo Admin: <strong className="text-[#4A0E1A]">admin@ujasfoods.com</strong> /{' '}
                <strong className="text-[#4A0E1A]">Admin@12345</strong>
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A0E1A] mb-1.5">
                  Work Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#8B1E2D]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@ujasfoods.com"
                    className="w-full rounded-xl border border-[#D8C3A5] bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#2B1014] focus:border-[#8B1E2D] focus:outline-none focus:ring-2 focus:ring-[#8B1E2D]/15 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A0E1A] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#8B1E2D]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full rounded-xl border border-[#D8C3A5] bg-white pl-10 pr-11 py-2.5 text-sm text-[#2B1014] focus:border-[#8B1E2D] focus:outline-none focus:ring-2 focus:ring-[#8B1E2D]/15 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    title={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#6B4A35] hover:text-[#4A0E1A] hover:bg-[#F7EDD9] transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-0.5">
                <label className="flex items-center gap-2 text-xs text-[#3A1A12] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="accent-[#4A0E1A] rounded"
                  />
                  <span>Keep me signed in for 30 days</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-gold w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold shadow-md hover:brightness-105 transition-all cursor-pointer disabled:opacity-60"
              >
                <span>{loading ? 'Authenticating...' : 'Sign In to SuperAdmin'}</span>
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  const SidebarContent = ({ mobile = false }: { mobile?: boolean }) => (
    <div className="flex flex-col h-full bg-[#24060D] text-[#FBF5E8] select-none">
      <div className="h-16 px-4 flex items-center justify-between border-b border-[#C9A24B]/20 shrink-0">
        {(!sidebarCollapsed || mobile) && (
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="h-9 px-3 rounded-full bg-white border border-[#D8B268]/75 flex items-center justify-center shrink-0 shadow-sm">
              <img src={ujasOnlyLogo} alt="UJAS" className="h-6 w-auto object-contain" />
            </span>
            <div className="truncate">
              <div className="text-[11px] font-bold tracking-wide text-[#FBF5E8] leading-tight truncate">
                Araxxa Foods Private Limited
              </div>
              <div className="text-[9.5px] font-medium tracking-[0.08em] uppercase text-[#EBCB8B]/85 leading-tight truncate mt-0.5">
                Viya Electric Private Limited
              </div>
              <div className="text-[8.5px] uppercase tracking-[0.14em] text-[#EBCB8B]/60 mt-0.5">SuperAdmin</div>
            </div>
          </div>
        )}
        {mobile ? (
          <button type="button" onClick={() => setMobileMenuOpen(false)} className="p-1.5 rounded-lg text-[#EBCB8B] hover:bg-white/10 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setSidebarCollapsed((c) => !c)}
            className="p-1.5 rounded-lg text-[#EBCB8B]/80 hover:text-[#EBCB8B] hover:bg-white/10 cursor-pointer mx-auto"
          >
            {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {navGroups.map((grp) => (
          <div key={grp.group}>
            {(!sidebarCollapsed || mobile) && (
              <div className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#EBCB8B]/55">
                {grp.group}
              </div>
            )}
            <div className="space-y-0.5">
              {grp.items.map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={item.label}
                    onClick={() => {
                      setTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#EBCB8B] to-[#C9A24B] text-[#24060D] font-semibold shadow-md'
                        : 'text-[#F7EDD9]/85 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className="w-4 h-4 shrink-0" />
                      {(!sidebarCollapsed || mobile) && <span className="truncate">{item.label}</span>}
                    </div>
                    {(!sidebarCollapsed || mobile) && typeof item.badge === 'number' && item.badge > 0 && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold tabular-nums ${
                          active ? 'bg-[#24060D] text-[#EBCB8B]' : 'bg-white/15 text-[#EBCB8B]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 border-t border-[#C9A24B]/20 space-y-2 shrink-0">
        {(!sidebarCollapsed || mobile) && (
          <div className="rounded-xl bg-white/5 px-3 py-2">
            <div className="text-xs font-semibold text-[#FBF5E8] truncate">{me?.full_name || 'UJAS Super Admin'}</div>
            <div className="text-[11px] text-[#EBCB8B]/75 truncate">{me?.email || email}</div>
          </div>
        )}
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-red-500/20 text-xs font-semibold text-[#FBF5E8] py-2 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 text-[#EBCB8B]" />
          {(!sidebarCollapsed || mobile) && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  const filteredProducts = products.filter((p: any) =>
    `${p.display_title} ${p.category} ${p.slug}`.toLowerCase().includes(globalFilter.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-[#F8F5F0] text-[#2A1812] flex relative pb-16 sm:pb-0">
      {/* Desktop Sticky Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 sticky top-0 h-screen transition-all duration-300 border-r border-[#C9A24B]/25 ${
          sidebarCollapsed ? 'w-[74px]' : 'w-64'
        }`}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[90] lg:hidden flex">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            <SidebarContent mobile />
          </div>
        </div>
      )}

      {/* Main SaaS Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top SaaS Command Header (no public navbar on admin) */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#E7DEC8] px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden p-2 rounded-xl border border-[#E2D3B5] text-[#4A0E1A] hover:bg-[#FAF5EB] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 min-w-0">
              <h1 className="font-serif-royal text-xl sm:text-2xl font-bold text-[#4A0E1A] truncate">
                {activeLabel}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto relative">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-4 h-4 text-[#8B1E2D]/70 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={globalFilter}
                onChange={(e) => setGlobalFilter(e.target.value)}
                placeholder="Quick filter..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-[#FAF6EE] border border-[#E2D3B5] text-xs sm:text-sm"
              />
            </div>

            {/* Notification Bell + Interactive Popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifPopoverOpen((o) => !o)}
                aria-label="Notifications"
                className="relative p-2 rounded-xl border border-[#E2D3B5] bg-[#FAF6EE] text-[#4A0E1A] cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#8B1E2D] text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifPopoverOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 max-h-96 overflow-y-auto rounded-2xl bg-white border border-[#CFA66B] shadow-2xl p-4 z-50 space-y-2.5">
                  <div className="flex items-center justify-between pb-2 border-b border-[#EAE0CC]">
                    <span className="font-serif-royal text-lg font-bold text-[#4A0E1A]">
                      Notifications ({unreadCount} unread)
                    </span>
                    <button
                      type="button"
                      onClick={() => setNotifPopoverOpen(false)}
                      className="text-[#8B1E2D] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  {notifications.filter((n: any) => !n.is_read).length === 0 ? (
                    <p className="text-xs text-[#6B5449] py-4 text-center">No unread notifications.</p>
                  ) : (
                    notifications
                      .filter((n: any) => !n.is_read)
                      .map((n: any) => (
                        <div
                          key={n.id}
                          className="rounded-xl bg-[#FAF7F2] border border-[#EFE6D5] p-3 text-xs flex justify-between items-start gap-2"
                        >
                          <div>
                            <div className="font-bold text-[#4A0E1A]">{n.title}</div>
                            <div className="text-[#6B5449] mt-0.5">{n.message}</div>
                          </div>
                          <button
                            type="button"
                            onClick={async () => {
                              await ujasApi.markNotificationRead(n.id);
                              loadAll();
                            }}
                            className="shrink-0 rounded-lg bg-[#4A0E1A] text-[#EBCB8B] px-2.5 py-1 text-[10px] font-semibold cursor-pointer"
                          >
                            Read
                          </button>
                        </div>
                      ))
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={loadAll}
              className="p-2 rounded-xl border border-[#E2D3B5] bg-[#FAF6EE] text-[#4A0E1A] cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>

            <a
              href="/home"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#D8C3A5] bg-white text-[#4A0E1A] px-3 py-2 text-xs font-semibold"
            >
              <span>View Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </header>

        {/* Workspace Body */}
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
          {/* OVERVIEW */}
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Products', val: products.length, icon: Package, color: 'from-[#4A0E1A] to-[#8B1E2D]' },
                  { label: 'Recipes', val: recipes.length, icon: UtensilsCrossed, color: 'from-[#92400E] to-[#D97706]' },
                  { label: 'All Inquiries', val: totalInquiriesCount, icon: FileText, color: 'from-[#065F46] to-[#10B981]' },
                  { label: 'Open Jobs', val: jobs.length, icon: Briefcase, color: 'from-[#1E3A8A] to-[#3B82F6]' },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <div key={kpi.label} className="rounded-2xl bg-white border border-[#EAE0CC] p-5 shadow-xs">
                      <div className="flex items-center justify-between mb-3">
                        <span className={`w-10 h-10 rounded-xl bg-gradient-to-br ${kpi.color} text-white flex items-center justify-center`}>
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="text-[10px] font-bold uppercase text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                          Live
                        </span>
                      </div>
                      <div className="font-serif-royal text-3xl font-bold text-[#2E0710] tabular-nums">{kpi.val}</div>
                      <div className="text-xs font-medium text-[#6B5449] mt-0.5">{kpi.label}</div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6 rounded-2xl bg-white border border-[#EAE0CC] p-5 shadow-xs">
                  <h2 className="font-serif-royal text-xl font-bold text-[#4A0E1A] mb-4">Catalog Distribution</h2>
                  <div className="space-y-3.5">
                    {(dashboard?.charts?.products_by_category || []).map((c: any) => {
                      const total = Math.max(dashboard?.stats?.products || 1, 1);
                      const pct = Math.round((c.count / total) * 100);
                      return (
                        <div key={c.category}>
                          <div className="flex justify-between text-xs font-semibold mb-1">
                            <span>{c.category}</span>
                            <span>{c.count} ({pct}%)</span>
                          </div>
                          <div className="h-2.5 rounded-full bg-[#F5EFE2] overflow-hidden">
                            <div className="h-full rounded-full bg-gradient-to-r from-[#4A0E1A] to-[#C9A24B]" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-6 rounded-2xl bg-white border border-[#EAE0CC] p-5 shadow-xs">
                  <h2 className="font-serif-royal text-xl font-bold text-[#4A0E1A] mb-4">Recent Activity</h2>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {(dashboard?.recent_activities || []).map((a: any) => (
                      <div key={a.id} className="rounded-xl bg-[#FAF7F2] border border-[#EFE6D5] px-3.5 py-2 text-xs flex justify-between gap-2">
                        <span>
                          <strong className="text-[#4A0E1A]">{a.action}</strong> [{a.resource_type}] {a.summary}
                        </span>
                        <span className="text-[#6B5449] shrink-0">{a.actor_email}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PRODUCTS */}
          {tab === 'products' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-[#6B5449]">Full-field Products Manager synced with public catalogue.</p>
                <div className="flex gap-2">
                  <a href="/api/v1/products/export/" className="rounded-xl border border-[#D8C3A5] bg-white px-4 py-2 text-xs font-semibold text-[#4A0E1A]">
                    Export CSV
                  </a>
                  <button type="button" onClick={openAddProductModal} className="btn-gold rounded-xl px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer">
                    <Plus className="w-4 h-4" /> Add Product
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredProducts.map((p: any) => (
                  <div key={p.slug} className="rounded-2xl bg-white border border-[#EAE0CC] p-4 flex flex-col justify-between gap-3 shadow-xs">
                    <div className="flex items-start gap-3">
                      {p.image_url ? (
                        <img src={p.image_url} alt={p.display_title} className="w-16 h-16 rounded-xl object-cover border border-[#E2D3B5] shrink-0" />
                      ) : (
                        <div className="w-16 h-16 rounded-xl bg-[#4A0E1A] text-[#EBCB8B] flex items-center justify-center shrink-0">
                          <Package className="w-6 h-6" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="text-[10px] font-bold uppercase text-[#8B1E2D]">{p.category}</div>
                        <h3 className="font-serif-royal text-xl font-bold text-[#4A0E1A] truncate">{p.display_title}</h3>
                        <p className="text-xs text-[#6B5449] line-clamp-2">{p.short_description}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {(p.pack_sizes || []).map((sz: string) => (
                        <span key={sz} className="rounded-full bg-[#FAF6EE] border border-[#E2D3B5] px-2.5 py-0.5 text-[11px] font-semibold text-[#4A0E1A]">
                          {sz}
                        </span>
                      ))}
                    </div>
                    <div className="pt-2 border-t border-[#F2ECE0] flex items-center justify-between text-xs">
                      <button type="button" onClick={() => openEditProductModal(p)} className="font-semibold text-[#4A0E1A] hover:underline inline-flex items-center gap-1 cursor-pointer">
                        <Edit3 className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setDeleteConfirm({
                            title: `product "${p.display_title}"`,
                            onConfirm: async () => {
                              await ujasApi.deleteProduct(p.slug);
                              onToast('Product deleted.');
                              await syncAll();
                            },
                          })
                        }
                        className="font-semibold text-red-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* RECIPES */}
          {tab === 'recipes' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-xs sm:text-sm text-[#6B5449]">Manage Recipes shown on the public Recipes page.</p>
                <button
                  type="button"
                  onClick={() =>
                    setEntityModal({
                      type: 'recipe',
                      editId: null,
                      data: {
                        slug: '',
                        title: '',
                        dish_name: '',
                        product_slug: 'chakki-atta',
                        product_name: 'UJAS Chakki Fresh Atta',
                        prep_time: '15 mins',
                        cook_time: '15 mins',
                        servings: '4 servings',
                        difficulty: 'Easy',
                        image_key: '',
                        ingredients_text: '2 cups UJAS Flour\nWater as needed',
                        steps_text: 'Knead soft dough\nCook until golden',
                        chef_tip: '',
                      },
                    })
                  }
                  className="btn-gold rounded-xl px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Recipe
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {recipes.map((r: any) => (
                  <div key={r.slug} className="rounded-2xl bg-white border border-[#EAE0CC] p-4 space-y-2.5">
                    {r.image_key && <img src={r.image_key} alt={r.title} className="w-full h-32 object-cover rounded-xl" />}
                    <div className="font-serif-royal text-xl font-bold text-[#4A0E1A]">{r.title}</div>
                    <div className="text-xs text-[#8B1E2D]">{r.product_name} · {r.prep_time} · {r.servings}</div>
                    <div className="flex justify-between pt-2 border-t border-[#F2ECE0] text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          setEntityModal({
                            type: 'recipe',
                            editId: r.slug,
                            data: {
                              ...r,
                              ingredients_text: (r.ingredients || []).join('\n'),
                              steps_text: (r.steps || []).join('\n'),
                            },
                          })
                        }
                        className="font-semibold text-[#4A0E1A] cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setDeleteConfirm({
                            title: `recipe "${r.title}"`,
                            onConfirm: async () => {
                              await ujasApi.deleteRecipe(r.slug);
                              onToast('Recipe deleted.');
                              await syncAll();
                            },
                          })
                        }
                        className="font-semibold text-red-700 cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* INFRASTRUCTURE */}
          {tab === 'infrastructure' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-xs sm:text-sm text-[#6B5449]">Manage infrastructure highlights &amp; facility photos.</p>
                <button
                  type="button"
                  onClick={() =>
                    setEntityModal({
                      type: 'infra',
                      editId: null,
                      data: { slug: '', title: '', description: '', image_key: '' },
                    })
                  }
                  className="btn-gold rounded-xl px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Infrastructure
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {infrastructure.map((inf: any) => (
                  <div key={inf.id} className="rounded-2xl bg-white border border-[#EAE0CC] p-4 space-y-2">
                    {inf.image_key && <img src={inf.image_key} alt={inf.title} className="w-full h-32 object-cover rounded-xl" />}
                    <div className="font-serif-royal text-xl font-bold text-[#4A0E1A]">{inf.title}</div>
                    <p className="text-xs text-[#6B5449]">{inf.description}</p>
                    <div className="flex justify-between pt-2 border-t border-[#F2ECE0] text-xs">
                      <button type="button" onClick={() => setEntityModal({ type: 'infra', editId: inf.id, data: inf })} className="font-semibold text-[#4A0E1A] cursor-pointer">
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setDeleteConfirm({
                            title: `infrastructure "${inf.title}"`,
                            onConfirm: async () => {
                              await ujasApi.deleteInfrastructure(inf.id);
                              onToast('Infrastructure deleted.');
                              await syncAll();
                            },
                          })
                        }
                        className="font-semibold text-red-700 cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CAREERS */}
          {tab === 'jobs' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-xs sm:text-sm text-[#6B5449]">Manage job postings shown on the public Career page.</p>
                <button
                  type="button"
                  onClick={() =>
                    setEntityModal({
                      type: 'job',
                      editId: null,
                      data: {
                        slug: '',
                        title: '',
                        department: 'Quality Assurance',
                        location: 'Bavla, Ahmedabad, Gujarat',
                        job_type: 'Full-time',
                        experience: '2-4 Years',
                        salary: 'Competitive / As per industry standards',
                        summary: '',
                        resp_text: '',
                        req_text: '',
                        offer_text: 'Competitive salary package\nGrowth-oriented manufacturing environment',
                        skills_text: 'Quality Control, Milling Operations, Communication',
                      },
                    })
                  }
                  className="btn-gold rounded-xl px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Job Posting
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {jobs.map((j: any) => (
                  <div key={j.slug} className="rounded-2xl bg-white border border-[#EAE0CC] p-4 space-y-2">
                    <div className="text-[11px] font-bold text-[#8B1E2D]">{j.department} · {j.location}</div>
                    <div className="font-serif-royal text-xl font-bold text-[#4A0E1A]">{j.title}</div>
                    <div className="text-xs text-[#6B5449]">{j.experience} · {j.salary || 'Competitive'}</div>
                    <p className="text-xs text-[#6B5449] line-clamp-2">{j.summary}</p>
                    <div className="flex justify-between pt-2 border-t border-[#F2ECE0] text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          setEntityModal({
                            type: 'job',
                            editId: j.slug,
                            data: {
                              ...j,
                              resp_text: (j.responsibilities || []).join('\n'),
                              req_text: (j.requirements || []).join('\n'),
                              offer_text: (j.what_we_offer || []).join('\n'),
                              skills_text: (j.skills || []).join(', '),
                            },
                          })
                        }
                        className="font-semibold text-[#4A0E1A] cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setDeleteConfirm({
                            title: `job posting "${j.title}"`,
                            onConfirm: async () => {
                              await ujasApi.deleteJob(j.slug);
                              onToast('Job deleted.');
                              await syncAll();
                            },
                          })
                        }
                        className="font-semibold text-red-700 cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BROCHURE */}
          {tab === 'brochure' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-xs sm:text-sm text-[#6B5449]">Manage corporate brochure pages &amp; downloadable PDF.</p>
                <button
                  type="button"
                  onClick={() =>
                    setEntityModal({
                      type: 'brochure',
                      editId: null,
                      data: {
                        page_num: brochure.length + 1,
                        eyebrow: '',
                        title: '',
                        subtitle: '',
                        body: '',
                        highlights_text: '',
                        pdf_url: '',
                      },
                    })
                  }
                  className="btn-gold rounded-xl px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Brochure Page
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {brochure.map((b: any) => (
                  <div key={b.id} className="rounded-2xl bg-white border border-[#EAE0CC] p-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] font-bold text-[#8B1E2D]">Page {b.page_num} · {b.eyebrow}</span>
                      {b.pdf_url && (
                        <span className="rounded-full bg-emerald-50 text-emerald-700 px-2 py-0.5 text-[10px] font-semibold">
                          PDF Attached
                        </span>
                      )}
                    </div>
                    <div className="font-serif-royal text-xl font-bold text-[#4A0E1A]">{b.title}</div>
                    <p className="text-xs text-[#6B5449]">{b.body}</p>
                    <div className="flex justify-between pt-2 border-t border-[#F2ECE0] text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          setEntityModal({
                            type: 'brochure',
                            editId: b.id,
                            data: { ...b, highlights_text: (b.highlights || []).join('\n') },
                          })
                        }
                        className="font-semibold text-[#4A0E1A] cursor-pointer"
                      >
                        Edit / Upload PDF
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setDeleteConfirm({
                            title: `brochure page "${b.title}"`,
                            onConfirm: async () => {
                              await ujasApi.deleteBrochure(b.id);
                              onToast('Brochure page deleted.');
                              await syncAll();
                            },
                          })
                        }
                        className="font-semibold text-red-700 cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CMS SECTIONS */}
          {tab === 'cms' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-xs sm:text-sm text-[#6B5449]">Manage dynamic CMS sections synced directly to public pages.</p>
                <button
                  type="button"
                  onClick={() =>
                    setEntityModal({
                      type: 'cms',
                      editId: null,
                      data: {
                        section_key: '',
                        page_slug: 'home',
                        title: '',
                        subtitle: '',
                        body_text: '',
                        cta_label: '',
                        cta_href: '/products',
                        image_url: '',
                      },
                    })
                  }
                  className="btn-gold rounded-xl px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add CMS Section
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cmsSections.map((sec: any) => (
                  <div key={sec.section_key} className="rounded-2xl bg-white border border-[#EAE0CC] p-5 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold uppercase text-[#8B1E2D] bg-[#FAF6EE] px-2.5 py-1 rounded-full">
                        {sec.page_slug} / {sec.section_key} · v{sec.version}
                      </span>
                      <div className="flex gap-3 text-xs">
                        <button
                          type="button"
                          onClick={() =>
                            setEntityModal({
                              type: 'cms',
                              editId: sec.section_key,
                              data: {
                                section_key: sec.section_key,
                                page_slug: sec.page_slug,
                                title: sec.title,
                                subtitle: sec.subtitle,
                                body_text: sec.content?.body || '',
                                cta_label: sec.content?.cta_label || '',
                                cta_href: sec.content?.cta_href || '/products',
                                image_url: sec.content?.image_url || '',
                              },
                            })
                          }
                          className="font-semibold text-[#4A0E1A] cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDeleteConfirm({
                              title: `CMS section "${sec.section_key}"`,
                              onConfirm: async () => {
                                await ujasApi.deleteCmsSection(sec.section_key);
                                onToast('CMS section deleted.');
                                await syncAll();
                              },
                            })
                          }
                          className="font-semibold text-red-700 cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <h3 className="font-serif-royal text-xl font-bold text-[#4A0E1A]">{sec.title}</h3>
                    <p className="text-xs text-[#6B5449]">{sec.subtitle}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* COMMERCIAL LEAD INTAKE & PASSCODE CONTROL */}
          {tab === 'leads' && <AdminLeadsPanel onToast={onToast} />}

          {/* UNIFIED PROFESSIONAL INQUIRIES PAGE */}
          {tab === 'inquiries' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'all' as const, label: `All (${totalInquiriesCount})` },
                    { id: 'product' as const, label: `Product / Contact (${enquiries.length})` },
                    { id: 'distributor' as const, label: `Distributors (${distributors.length})` },
                    { id: 'career' as const, label: `Career Applications (${jobApps.length})` },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setInquiryFilter(f.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                        inquiryFilter === f.id
                          ? 'bg-[#4A0E1A] text-[#EBCB8B]'
                          : 'bg-white border border-[#EAE0CC] text-[#4A0E1A]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto rounded-2xl bg-white border border-[#EAE0CC] shadow-xs">
                <table className="w-full text-left border-collapse min-w-[920px]">
                  <thead>
                    <tr className="bg-[#FAF6EE] border-b border-[#EAE0CC] text-[11px] font-bold uppercase tracking-wider text-[#6B5449]">
                      <th className="py-3.5 px-4">Type</th>
                      <th className="py-3.5 px-4">Name / Applicant</th>
                      <th className="py-3.5 px-4">Subject / Interest</th>
                      <th className="py-3.5 px-4">Contact</th>
                      <th className="py-3.5 px-4">Message / Notes</th>
                      <th className="py-3.5 px-4 text-center">Document</th>
                      <th className="py-3.5 px-4">Date</th>
                      <th className="py-3.5 px-4 text-right">Status</th>
                      <th className="py-3.5 px-4 text-right">Status &amp; Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2ECE0] text-xs text-[#3A1A12]">
                    {(inquiryFilter === 'all' || inquiryFilter === 'product') &&
                      enquiries
                        .filter((e: any) =>
                          `${e.name} ${e.email} ${e.product_interest} ${e.message}`
                            .toLowerCase()
                            .includes(globalFilter.toLowerCase()),
                        )
                        .map((e: any) => (
                          <tr key={`enq-${e.id}`} className="hover:bg-[#FCFBF9] transition-colors">
                            <td className="py-3.5 px-4">
                              <span className="inline-block rounded-full bg-[#FAF6EE] border border-[#E2D3B5] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#8B1E2D] whitespace-nowrap">
                                {e.enquiry_type || 'Product'}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 font-semibold text-[#4A0E1A]">
                              {e.name}
                              {e.company && <div className="text-[11px] font-normal text-[#6B5449]">{e.company}</div>}
                            </td>
                            <td className="py-3.5 px-4 font-medium">{e.product_interest || 'General Inquiry'}</td>
                            <td className="py-3.5 px-4 text-[#6B5449]">
                              <div>{e.email}</div>
                              <div>{e.phone}</div>
                            </td>
                            <td className="py-3.5 px-4 max-w-[220px]">
                              <p className="line-clamp-2 text-[#3A1A12]/80">{e.message || '—'}</p>
                            </td>
                            <td className="py-3.5 px-4 text-center text-[#6B5449]">—</td>
                            <td className="py-3.5 px-4 text-[11px] text-[#6B5449] whitespace-nowrap">
                              {e.created_at ? new Date(e.created_at).toLocaleDateString() : '—'}
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              <select
                                value={e.status}
                                onChange={async (ev) => {
                                  await ujasApi.updateEnquiry(e.id, { status: ev.target.value });
                                  onToast('Status updated.');
                                  loadAll();
                                }}
                                className="rounded-xl border border-[#D8C3A5] bg-[#FAF6EE] px-2.5 py-1.5 text-xs font-semibold text-[#4A0E1A]"
                              >
                                <option value="new">New</option>
                                <option value="in_review">In Review</option>
                                <option value="quoted">Quoted</option>
                                <option value="closed">Closed</option>
                              </select>
                              <div className="inline-flex items-center justify-end gap-2">
                                <select
                                  value={e.status}
                                  onChange={async (ev) => {
                                    await ujasApi.updateEnquiry(e.id, { status: ev.target.value });
                                    onToast('Status updated.');
                                    loadAll();
                                  }}
                                  className="rounded-xl border border-[#D8C3A5] bg-[#FAF6EE] px-2.5 py-1.5 text-xs font-semibold text-[#4A0E1A]"
                                >
                                  <option value="new">New</option>
                                  <option value="in_review">In Review</option>
                                  <option value="quoted">Quoted</option>
                                  <option value="closed">Closed</option>
                                </select>
                                <button
                                  type="button"
                                  title="Delete inquiry"
                                  onClick={() =>
                                    setDeleteConfirm({
                                      title: `inquiry from "${e.name}"`,
                                      onConfirm: async () => {
                                        await ujasApi.deleteEnquiry(e.id);
                                        onToast('Inquiry deleted.');
                                        await loadAll();
                                      },
                                    })
                                  }
                                  className="p-1.5 rounded-lg text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}

                    {(inquiryFilter === 'all' || inquiryFilter === 'distributor') &&
                      distributors
                        .filter((d: any) =>
                          `${d.business_name} ${d.contact_person} ${d.email} ${d.city_territory}`
                            .toLowerCase()
                            .includes(globalFilter.toLowerCase()),
                        )
                        .map((d: any) => (
                          <tr key={`dist-${d.id}`} className="hover:bg-[#FCFBF9] transition-colors">
                            <td className="py-3.5 px-4">
                              <span className="inline-block rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-800 whitespace-nowrap">
                                Distributor
                              </span>
                            </td>
                            <td className="py-3.5 px-4 font-semibold text-[#4A0E1A]">
                              {d.business_name}
                              <div className="text-[11px] font-normal text-[#6B5449]">{d.contact_person}</div>
                            </td>
                            <td className="py-3.5 px-4 font-medium">{d.city_territory}</td>
                            <td className="py-3.5 px-4 text-[#6B5449]">
                              <div>{d.email}</div>
                              <div>{d.phone}</div>
                            </td>
                            <td className="py-3.5 px-4 max-w-[220px]">
                              <p className="line-clamp-2 text-[#3A1A12]/80">{d.message || d.business_type}</p>
                            </td>
                            <td className="py-3.5 px-4 text-center text-[#6B5449]">—</td>
                            <td className="py-3.5 px-4 text-[11px] text-[#6B5449] whitespace-nowrap">
                              {d.created_at ? new Date(d.created_at).toLocaleDateString() : '—'}
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              <select
                                value={d.status}
                                onChange={async (ev) => {
                                  await ujasApi.updateDistributor(d.id, { status: ev.target.value });
                                  onToast('Distributor status updated.');
                                  loadAll();
                                }}
                                className="rounded-xl border border-[#D8C3A5] bg-[#FAF6EE] px-2.5 py-1.5 text-xs font-semibold text-[#4A0E1A]"
                              >
                                <option value="new">New</option>
                                <option value="evaluating">Evaluating</option>
                                <option value="approved">Approved</option>
                                <option value="rejected">Rejected</option>
                              </select>
                              <div className="inline-flex items-center justify-end gap-2">
                                <select
                                  value={d.status}
                                  onChange={async (ev) => {
                                    await ujasApi.updateDistributor(d.id, { status: ev.target.value });
                                    onToast('Distributor status updated.');
                                    loadAll();
                                  }}
                                  className="rounded-xl border border-[#D8C3A5] bg-[#FAF6EE] px-2.5 py-1.5 text-xs font-semibold text-[#4A0E1A]"
                                >
                                  <option value="new">New</option>
                                  <option value="evaluating">Evaluating</option>
                                  <option value="approved">Approved</option>
                                  <option value="rejected">Rejected</option>
                                </select>
                                <button
                                  type="button"
                                  title="Delete distributor inquiry"
                                  onClick={() =>
                                    setDeleteConfirm({
                                      title: `distributor inquiry from "${d.business_name}"`,
                                      onConfirm: async () => {
                                        await ujasApi.deleteDistributor(d.id);
                                        onToast('Distributor inquiry deleted.');
                                        await loadAll();
                                      },
                                    })
                                  }
                                  className="p-1.5 rounded-lg text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}

                    {(inquiryFilter === 'all' || inquiryFilter === 'career') &&
                      jobApps
                        .filter((j: any) =>
                          `${j.applicant_name} ${j.job_title} ${j.email}`
                            .toLowerCase()
                            .includes(globalFilter.toLowerCase()),
                        )
                        .map((j: any) => {
                          const docUrl = (j.resume_url || j.resume || '').replace(
                            /^https?:\/\/(127\.0\.0\.1|localhost):8000/i,
                            '',
                          );
                          return (
                            <tr key={`job-${j.id}`} className="hover:bg-[#FCFBF9] transition-colors">
                              <td className="py-3.5 px-4">
                                <span className="inline-block rounded-full bg-blue-50 border border-blue-200 px-2.5 py-0.5 text-[10px] font-bold uppercase text-blue-800 whitespace-nowrap">
                                  Career
                                </span>
                              </td>
                              <td className="py-3.5 px-4 font-semibold text-[#4A0E1A]">
                                {j.applicant_name}
                                {j.current_city && (
                                  <div className="text-[11px] font-normal text-[#6B5449]">{j.current_city}</div>
                                )}
                              </td>
                              <td className="py-3.5 px-4 font-medium">{j.job_title}</td>
                              <td className="py-3.5 px-4 text-[#6B5449]">
                                <div>{j.email}</div>
                                <div>{j.phone}</div>
                              </td>
                              <td className="py-3.5 px-4 max-w-[220px]">
                                <p className="line-clamp-2 text-[#3A1A12]/80">
                                  {j.cover_note || (j.experience_years ? `Exp: ${j.experience_years}` : '—')}
                                </p>
                              </td>
                              <td className="py-3.5 px-4 text-center">
                                {docUrl ? (
                                  <a
                                    href={docUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    title="View attached document in new tab"
                                    className="inline-flex items-center gap-1 rounded-lg bg-[#4A0E1A] text-[#EBCB8B] px-2.5 py-1.5 text-[11px] font-semibold hover:bg-[#6B1426] transition-colors"
                                  >
                                    <FileText className="w-3.5 h-3.5" />
                                    <ExternalLink className="w-3 h-3" />
                                  </a>
                                ) : (
                                  <span className="text-[#6B5449]">—</span>
                                )}
                              </td>
                              <td className="py-3.5 px-4 text-[11px] text-[#6B5449] whitespace-nowrap">
                                {j.created_at ? new Date(j.created_at).toLocaleDateString() : '—'}
                              </td>
                              <td className="py-3.5 px-4 text-right">
                                <select
                                  value={j.status}
                                  onChange={async (ev) => {
                                    await ujasApi.updateJobApp(j.id, { status: ev.target.value });
                                    onToast('Application status updated.');
                                    loadAll();
                                  }}
                                  className="rounded-xl border border-[#D8C3A5] bg-[#FAF6EE] px-2.5 py-1.5 text-xs font-semibold text-[#4A0E1A]"
                                >
                                  <option value="applied">Applied</option>
                                  <option value="shortlisted">Shortlisted</option>
                                  <option value="interview">Interview</option>
                                  <option value="hired">Hired</option>
                                  <option value="rejected">Rejected</option>
                                </select>
                                <div className="inline-flex items-center justify-end gap-2">
                                  <select
                                    value={j.status}
                                    onChange={async (ev) => {
                                      await ujasApi.updateJobApp(j.id, { status: ev.target.value });
                                      onToast('Application status updated.');
                                      loadAll();
                                    }}
                                    className="rounded-xl border border-[#D8C3A5] bg-[#FAF6EE] px-2.5 py-1.5 text-xs font-semibold text-[#4A0E1A]"
                                  >
                                    <option value="applied">Applied</option>
                                    <option value="shortlisted">Shortlisted</option>
                                    <option value="interview">Interview</option>
                                    <option value="hired">Hired</option>
                                    <option value="rejected">Rejected</option>
                                  </select>
                                  <button
                                    type="button"
                                    title="Delete job application"
                                    onClick={() =>
                                      setDeleteConfirm({
                                        title: `application from "${j.applicant_name}"`,
                                        onConfirm: async () => {
                                          await ujasApi.deleteJobApp(j.id);
                                          onToast('Application deleted.');
                                          await loadAll();
                                        },
                                      })
                                    }
                                    className="p-1.5 rounded-lg text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}

                    {totalInquiriesCount === 0 && (
                      <tr>
                        <td colSpan={8} className="py-10 text-center text-xs text-[#6B5449]">
                          No inquiries received yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MEDIA LIBRARY */}
          {tab === 'media' && (
            <div className="rounded-2xl bg-white border border-[#EAE0CC] p-5 space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="font-serif-royal text-xl font-bold text-[#4A0E1A]">Media Library</h2>
                <label className="btn-gold rounded-xl px-4 py-2 text-xs font-semibold inline-flex items-center gap-2 cursor-pointer">
                  <Upload className="w-4 h-4" /> Upload File
                  <input
                    type="file"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      await ujasApi.uploadImageFile(f, 'library');
                      onToast('File uploaded.');
                      loadAll();
                    }}
                  />
                </label>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {media.map((m: any) => {
                  const isPdf =
                    m.media_type === 'document' ||
                    String(m.title || '').toLowerCase().endsWith('.pdf') ||
                    String(m.file_url || '').toLowerCase().endsWith('.pdf');
                  return (
                    <div key={m.id} className="rounded-xl bg-[#FAF7F2] border border-[#EFE6D5] p-3 text-xs space-y-2">
                      {isPdf ? (
                        <a
                          href={m.file_url}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full h-28 rounded-lg bg-[#24060D] text-[#EBCB8B] flex flex-col items-center justify-center gap-1.5 hover:bg-[#4A0E1A] transition-colors"
                        >
                          <FileText className="w-8 h-8" />
                          <span className="text-[10px] font-bold uppercase tracking-wider">Open PDF</span>
                        </a>
                      ) : (m.thumbnail_url || m.file_url) ? (
                        <img src={m.thumbnail_url || m.file_url} alt={m.title} className="w-full h-28 object-cover rounded-lg" />
                      ) : null}
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold truncate">{m.title}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setDeleteConfirm({
                              title: `media file "${m.title}"`,
                              onConfirm: async () => {
                                await ujasApi.deleteMedia(m.id);
                                onToast('Media deleted.');
                                await loadAll();
                              },
                            })
                          }
                          className="text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* USER-FRIENDLY SITE SETTINGS (2-Column Responsive Layout) */}
          {tab === 'settings' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start w-full">
              <form onSubmit={handleSaveSettings} className="xl:col-span-8 rounded-2xl bg-white border border-[#EAE0CC] p-5 sm:p-7 space-y-5 shadow-xs">
              <div>
                <h2 className="font-serif-royal text-2xl font-bold text-[#4A0E1A]">Company &amp; Website Settings</h2>
                <p className="text-xs text-[#6B5449] mt-0.5">
                  Synced directly to Contact Us, Footer, Floating Dock, and Map Directions across the website.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Brand Name</label>
                  <input
                    type="text"
                    value={settingsForm.brand}
                    onChange={(e) => setSettingsForm({ ...settingsForm, brand: e.target.value })}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Company Legal Name</label>
                  <input
                    type="text"
                    value={settingsForm.company}
                    onChange={(e) => setSettingsForm({ ...settingsForm, company: e.target.value })}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Established Year</label>
                  <input
                    type="text"
                    value={settingsForm.established}
                    onChange={(e) => setSettingsForm({ ...settingsForm, established: e.target.value })}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Primary Email (Footer / Dock)</label>
                  <input
                    type="email"
                    value={settingsForm.email}
                    onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Contact Us Email</label>
                  <input
                    type="email"
                    value={settingsForm.contact_email}
                    onChange={(e) => setSettingsForm({ ...settingsForm, contact_email: e.target.value })}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Primary Phone</label>
                  <input
                    type="text"
                    value={settingsForm.phone}
                    onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Secondary Phone</label>
                  <input
                    type="text"
                    value={settingsForm.phone_secondary}
                    onChange={(e) => setSettingsForm({ ...settingsForm, phone_secondary: e.target.value })}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">WhatsApp Number (Digits)</label>
                  <input
                    type="text"
                    value={settingsForm.whatsapp}
                    onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Short Map Location Label</label>
                  <input
                    type="text"
                    value={settingsForm.short_address}
                    onChange={(e) => setSettingsForm({ ...settingsForm, short_address: e.target.value })}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Full Visit Us / Plant Address</label>
                <textarea
                  rows={2}
                  value={settingsForm.address}
                  onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                  className="w-full rounded-xl border border-[#D8C3A5] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Google Maps Search Query</label>
                  <input
                    type="text"
                    value={settingsForm.map_query}
                    onChange={(e) => setSettingsForm({ ...settingsForm, map_query: e.target.value })}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Google Maps Directions URL</label>
                  <input
                    type="url"
                    value={settingsForm.map_directions_url}
                    onChange={(e) => setSettingsForm({ ...settingsForm, map_directions_url: e.target.value })}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Footer Brand Summary</label>
                  <textarea
                    rows={2}
                    value={settingsForm.footer_summary}
                    onChange={(e) => setSettingsForm({ ...settingsForm, footer_summary: e.target.value })}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3.5 py-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Footer Copyright Text</label>
                  <textarea
                    rows={2}
                    value={settingsForm.copyright_text}
                    onChange={(e) => setSettingsForm({ ...settingsForm, copyright_text: e.target.value })}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3.5 py-2.5 text-xs"
                  />
                </div>
              </div>
              <div className="pt-2">
                <button type="submit" className="btn-gold rounded-xl px-6 py-2.5 text-xs font-semibold cursor-pointer">
                  Save
                </button>
              </div>
              </form>
              <div className="xl:col-span-4 xl:sticky xl:top-20">
                <AdminEmailSettingsCard onToast={onToast} />
              </div>
            </div>
          )}

          {/* AUDIT */}
          {tab === 'audit' && (
            <div className="rounded-2xl bg-white border border-[#EAE0CC] p-5 space-y-2">
              <h2 className="font-serif-royal text-xl font-bold text-[#4A0E1A]">Audit Logs</h2>
              {auditLogs.map((l: any) => (
                <div key={l.id} className="rounded-xl bg-[#FAF7F2] border border-[#EFE6D5] px-4 py-2 text-xs flex justify-between gap-2">
                  <span>
                    <strong className="text-[#4A0E1A]">{l.action}</strong> · {l.resource_type} — {l.summary}
                  </span>
                  <span className="text-[#6B5449]">{l.actor_email}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* PRODUCT MODAL (ALL PUBLIC FIELDS + CLEAR LABELS) */}
      <AdminModal
        open={productModalOpen}
        title={editingProductSlug ? `Edit ${prodForm.display_title}` : 'Add New Product'}
        subtitle="PRODUCT DETAILS"
        onClose={() => setProductModalOpen(false)}
      >
        <form onSubmit={handleSaveProduct} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Display Title *</label>
              <input
                type="text"
                required
                value={prodForm.display_title}
                onChange={(e) => {
                  const val = e.target.value;
                  setProdForm((prev) => ({
                    ...prev,
                    display_title: val,
                    name: prev.name || val,
                    slug: editingProductSlug
                      ? prev.slug
                      : val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
                  }));
                }}
                className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">URL Slug *</label>
              <input
                type="text"
                required
                disabled={Boolean(editingProductSlug)}
                value={prodForm.slug}
                onChange={(e) => setProdForm({ ...prodForm, slug: e.target.value })}
                className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm disabled:bg-gray-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Category</label>
              <select
                value={prodForm.category}
                onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })}
                className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
              >
                <option value="Flours">Flours</option>
                <option value="Semolina & Rava">Semolina &amp; Rava</option>
                <option value="By-products">By-products</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Supply Channels</label>
              <div className="flex gap-4 pt-2">
                {['Retail packs', 'Bulk / B2B'].map((ch) => (
                  <label key={ch} className="flex items-center gap-1.5 text-xs font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={prodForm.channel_tags.includes(ch)}
                      onChange={() =>
                        setProdForm((prev) => ({
                          ...prev,
                          channel_tags: prev.channel_tags.includes(ch)
                            ? prev.channel_tags.filter((c) => c !== ch)
                            : [...prev.channel_tags, ch],
                        }))
                      }
                      className="accent-[#4A0E1A]"
                    />
                    <span>{ch}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <FileUploadField
            label="Product Pack Photo"
            value={prodForm.image_url}
            folder="products"
            onChange={(url) => setProdForm({ ...prodForm, image_url: url })}
            onToast={onToast}
          />

          <div>
            <label className="block text-xs font-semibold text-[#4A0E1A] mb-1.5">Available Pack Sizes</label>
            <div className="flex flex-wrap gap-2">
              {Array.from(new Set([...ALL_PACK_OPTIONS, ...prodForm.pack_sizes])).map((sz) => {
                const active = prodForm.pack_sizes.includes(sz);
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() =>
                      setProdForm((prev) => ({
                        ...prev,
                        pack_sizes: active
                          ? prev.pack_sizes.filter((s) => s !== sz)
                          : [...prev.pack_sizes, sz],
                      }))
                    }
                    className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                      active ? 'bg-[#4A0E1A] text-[#EBCB8B]' : 'bg-[#FAF6EE] border border-[#D8C3A5] text-[#4A0E1A]'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Custom Pack Size Adder */}
            <div className="mt-2.5 flex items-center gap-2">
              <input
                type="text"
                value={customPackInput}
                onChange={(e) => setCustomPackInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    const trimmed = customPackInput.trim();
                    if (!trimmed) return;
                    setProdForm((prev) => ({
                      ...prev,
                      pack_sizes: prev.pack_sizes.includes(trimmed)
                        ? prev.pack_sizes
                        : [...prev.pack_sizes, trimmed],
                    }));
                    setCustomPackInput('');
                  }
                }}
                placeholder="Add custom pack size (e.g. 2 Kg, 200 gm, 15 Kg)"
                className="flex-1 rounded-xl border border-[#D8C3A5] bg-white px-3 py-1.5 text-xs text-[#2B1014] placeholder:text-[#8B735B] focus:border-[#8B1E2D] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  const trimmed = customPackInput.trim();
                  if (!trimmed) return;
                  setProdForm((prev) => ({
                    ...prev,
                    pack_sizes: prev.pack_sizes.includes(trimmed)
                      ? prev.pack_sizes
                      : [...prev.pack_sizes, trimmed],
                  }));
                  setCustomPackInput('');
                }}
                className="inline-flex items-center gap-1 rounded-xl bg-[#4A0E1A] px-3 py-1.5 text-xs font-semibold text-[#EBCB8B] hover:bg-[#6B1426] transition-colors cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Size</span>
              </button>
            </div>
          </div>

            <div className="md:col-span-2">
              {!editingProductSlug &&
                prodForm.display_title.trim().length > 1 &&
                products.some(
                  (p: any) =>
                    (p.display_title || '').toLowerCase() === prodForm.display_title.trim().toLowerCase() ||
                    (p.slug || '').toLowerCase() === prodForm.slug.trim().toLowerCase()
                ) && (
                  <div className="mb-3 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-900">
                    Matching product already exists — saving will merge these pack sizes into the existing product (no duplicate entry).
                  </div>
                )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Texture</label>
              <input
                type="text"
                value={prodForm.texture}
                onChange={(e) => setProdForm({ ...prodForm, texture: e.target.value })}
                className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Best For</label>
              <input
                type="text"
                value={prodForm.best_for}
                onChange={(e) => setProdForm({ ...prodForm, best_for: e.target.value })}
                className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-[#E6D9C5] bg-[#FAF6EE]/70 p-3.5 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-[#4A0E1A]">
              Packaging, Batch &amp; Regulatory Full-Form Details
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#4A0E1A] mb-1">Batch Code</label>
                <input
                  type="text"
                  placeholder="e.g. AMO, AS08, ABO, ADBO"
                  value={prodForm.batch_code}
                  onChange={(e) => setProdForm({ ...prodForm, batch_code: e.target.value })}
                  className="w-full rounded-xl border border-[#D8C3A5] bg-white px-3 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#4A0E1A] mb-1">Shelf Life / Best Before</label>
                <input
                  type="text"
                  placeholder="e.g. Best Before 3 Months"
                  value={prodForm.shelf_life}
                  onChange={(e) => setProdForm({ ...prodForm, shelf_life: e.target.value })}
                  className="w-full rounded-xl border border-[#D8C3A5] bg-white px-3 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#4A0E1A] mb-1">MRP / Pack Pricing</label>
                <input
                  type="text"
                  placeholder="e.g. 20 Kg ₹1200 · 50 Kg ₹1800"
                  value={prodForm.mrp_info}
                  onChange={(e) => setProdForm({ ...prodForm, mrp_info: e.target.value })}
                  className="w-full rounded-xl border border-[#D8C3A5] bg-white px-3 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#4A0E1A] mb-1">FSSAI License No.</label>
                <input
                  type="text"
                  value={prodForm.fssai_no}
                  onChange={(e) => setProdForm({ ...prodForm, fssai_no: e.target.value })}
                  className="w-full rounded-xl border border-[#D8C3A5] bg-white px-3 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#4A0E1A] mb-1">Halal Cert No.</label>
                <input
                  type="text"
                  value={prodForm.halal_no}
                  onChange={(e) => setProdForm({ ...prodForm, halal_no: e.target.value })}
                  className="w-full rounded-xl border border-[#D8C3A5] bg-white px-3 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#4A0E1A] mb-1">ISO Standards</label>
                <input
                  type="text"
                  value={prodForm.iso_standard}
                  onChange={(e) => setProdForm({ ...prodForm, iso_standard: e.target.value })}
                  className="w-full rounded-xl border border-[#D8C3A5] bg-white px-3 py-1.5 text-xs"
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#4A0E1A] mb-1">Handling &amp; Storage Note</label>
              <input
                type="text"
                value={prodForm.handling_note}
                onChange={(e) => setProdForm({ ...prodForm, handling_note: e.target.value })}
                className="w-full rounded-xl border border-[#D8C3A5] bg-white px-3 py-1.5 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Tagline *</label>
            <input
              type="text"
              required
              value={prodForm.tagline}
              onChange={(e) => setProdForm({ ...prodForm, tagline: e.target.value })}
              className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Short Description</label>
            <textarea
              rows={2}
              value={prodForm.short_description}
              onChange={(e) => setProdForm({ ...prodForm, short_description: e.target.value })}
              className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Full Overview</label>
            <textarea
              rows={3}
              value={prodForm.overview}
              onChange={(e) => setProdForm({ ...prodForm, overview: e.target.value })}
              className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Key Benefits (one per line)</label>
              <textarea
                rows={3}
                value={prodForm.benefits_text}
                onChange={(e) => setProdForm({ ...prodForm, benefits_text: e.target.value })}
                className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Culinary Uses (one per line)</label>
              <textarea
                rows={3}
                value={prodForm.uses_text}
                onChange={(e) => setProdForm({ ...prodForm, uses_text: e.target.value })}
                className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Specifications (Label: Value)</label>
              <textarea
                rows={3}
                value={prodForm.specs_text}
                onChange={(e) => setProdForm({ ...prodForm, specs_text: e.target.value })}
                className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">FAQs (Question | Answer)</label>
              <textarea
                rows={3}
                value={prodForm.faqs_text}
                onChange={(e) => setProdForm({ ...prodForm, faqs_text: e.target.value })}
                className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-[#EAE0CC] flex justify-end gap-3">
            <button type="button" onClick={() => setProductModalOpen(false)} className="rounded-xl border border-[#D8C3A5] px-5 py-2.5 text-xs font-semibold cursor-pointer">
              Cancel
            </button>
            <button type="submit" className="btn-gold rounded-xl px-6 py-2.5 text-xs font-semibold cursor-pointer">
              Save
            </button>
          </div>
        </form>
      </AdminModal>

      {/* ENTITY MODAL (RECIPES, INFRASTRUCTURE, CAREERS, BROCHURE, CMS) WITH PERFECT FIELD HEADERS */}
      <AdminModal
        open={Boolean(entityModal.type)}
        title={entityModal.editId ? `Edit ${entityModal.type?.toUpperCase()}` : `Add ${entityModal.type?.toUpperCase()}`}
        subtitle="CONTENT DETAILS"
        onClose={() => setEntityModal({ type: null, editId: null, data: {} })}
      >
        <form onSubmit={handleSaveEntity} className="space-y-3.5">
          {entityModal.type === 'recipe' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Recipe Title *</label>
                  <input
                    type="text"
                    required
                    value={entityModal.data.title || ''}
                    onChange={(e) =>
                      setEntityModal((m) => ({
                        ...m,
                        data: {
                          ...m.data,
                          title: e.target.value,
                          slug: m.editId ? m.data.slug : e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                        },
                      }))
                    }
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">URL Slug *</label>
                  <input
                    type="text"
                    required
                    value={entityModal.data.slug || ''}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, slug: e.target.value } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Dish Name</label>
                  <input
                    type="text"
                    value={entityModal.data.dish_name || ''}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, dish_name: e.target.value } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Product Used</label>
                  <input
                    type="text"
                    value={entityModal.data.product_name || ''}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, product_name: e.target.value } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Prep Time</label>
                  <input
                    type="text"
                    value={entityModal.data.prep_time || ''}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, prep_time: e.target.value } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Servings</label>
                  <input
                    type="text"
                    value={entityModal.data.servings || ''}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, servings: e.target.value } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <FileUploadField
                label="Recipe Dish Photo"
                value={entityModal.data.image_key || ''}
                folder="recipes"
                onChange={(url) => setEntityModal((m) => ({ ...m, data: { ...m.data, image_key: url } }))}
                onToast={onToast}
              />
              <div>
                <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Ingredients (one per line)</label>
                <textarea
                  rows={3}
                  value={entityModal.data.ingredients_text || ''}
                  onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, ingredients_text: e.target.value } }))}
                  className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Preparation Steps (one per line)</label>
                <textarea
                  rows={3}
                  value={entityModal.data.steps_text || ''}
                  onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, steps_text: e.target.value } }))}
                  className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-xs"
                />
              </div>
            </>
          )}

          {entityModal.type === 'infra' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Facility Title *</label>
                <input
                  type="text"
                  required
                  value={entityModal.data.title || ''}
                  onChange={(e) =>
                    setEntityModal((m) => ({
                      ...m,
                      data: {
                        ...m.data,
                        title: e.target.value,
                        slug: m.editId ? m.data.slug : e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                      },
                    }))
                  }
                  className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  value={entityModal.data.description || ''}
                  onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, description: e.target.value } }))}
                  className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                />
              </div>
              <FileUploadField
                label="Facility Photo"
                value={entityModal.data.image_key || ''}
                folder="infrastructure"
                onChange={(url) => setEntityModal((m) => ({ ...m, data: { ...m.data, image_key: url } }))}
                onToast={onToast}
              />
            </>
          )}

          {entityModal.type === 'job' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Job Title *</label>
                  <input
                    type="text"
                    required
                    value={entityModal.data.title || ''}
                    onChange={(e) =>
                      setEntityModal((m) => ({
                        ...m,
                        data: {
                          ...m.data,
                          title: e.target.value,
                          slug: m.editId ? m.data.slug : e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                        },
                      }))
                    }
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">URL Slug *</label>
                  <input
                    type="text"
                    required
                    value={entityModal.data.slug || ''}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, slug: e.target.value } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Department *</label>
                  <input
                    type="text"
                    required
                    value={entityModal.data.department || ''}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, department: e.target.value } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Location *</label>
                  <input
                    type="text"
                    required
                    value={entityModal.data.location || ''}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, location: e.target.value } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Experience</label>
                  <input
                    type="text"
                    value={entityModal.data.experience || ''}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, experience: e.target.value } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Salary / CTC</label>
                  <input
                    type="text"
                    value={entityModal.data.salary || ''}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, salary: e.target.value } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Job Description (Overview) *</label>
                <textarea
                  rows={2}
                  required
                  value={entityModal.data.summary || ''}
                  onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, summary: e.target.value } }))}
                  className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Key Responsibilities (one per line)</label>
                  <textarea
                    rows={3}
                    value={entityModal.data.resp_text || ''}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, resp_text: e.target.value } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Requirements (one per line)</label>
                  <textarea
                    rows={3}
                    value={entityModal.data.req_text || ''}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, req_text: e.target.value } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">What We Offer (one per line)</label>
                  <textarea
                    rows={3}
                    value={entityModal.data.offer_text || ''}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, offer_text: e.target.value } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Skills (comma separated)</label>
                  <textarea
                    rows={3}
                    value={entityModal.data.skills_text || ''}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, skills_text: e.target.value } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </>
          )}

          {entityModal.type === 'brochure' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Page Number *</label>
                  <input
                    type="number"
                    required
                    value={entityModal.data.page_num || 1}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, page_num: Number(e.target.value) } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Section Eyebrow *</label>
                  <input
                    type="text"
                    required
                    value={entityModal.data.eyebrow || ''}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, eyebrow: e.target.value } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Brochure Page Title *</label>
                <input
                  type="text"
                  required
                  value={entityModal.data.title || ''}
                  onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, title: e.target.value } }))}
                  className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Subtitle</label>
                <input
                  type="text"
                  value={entityModal.data.subtitle || ''}
                  onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, subtitle: e.target.value } }))}
                  className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Body Copy *</label>
                <textarea
                  rows={3}
                  required
                  value={entityModal.data.body || ''}
                  onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, body: e.target.value } }))}
                  className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Key Highlights (one per line)</label>
                <textarea
                  rows={2}
                  value={entityModal.data.highlights_text || ''}
                  onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, highlights_text: e.target.value } }))}
                  className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-xs"
                />
              </div>
              <FileUploadField
                label="Brochure PDF File (Downloadable on Public Brochure Page)"
                value={entityModal.data.pdf_url || ''}
                folder="brochure"
                accept="application/pdf,.pdf"
                isPdf
                onChange={(url) => setEntityModal((m) => ({ ...m, data: { ...m.data, pdf_url: url } }))}
                onToast={onToast}
              />
            </>
          )}

          {entityModal.type === 'cms' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Section Key *</label>
                  <input
                    type="text"
                    required
                    disabled={Boolean(entityModal.editId)}
                    value={entityModal.data.section_key || ''}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, section_key: e.target.value } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm disabled:bg-gray-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Target Page *</label>
                  <select
                    value={entityModal.data.page_slug || 'home'}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, page_slug: e.target.value } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                  >
                    <option value="home">Home Page</option>
                    <option value="about">About Us</option>
                    <option value="products">Products</option>
                    <option value="quality">Quality</option>
                    <option value="export">Export</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Section Heading *</label>
                <input
                  type="text"
                  required
                  value={entityModal.data.title || ''}
                  onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, title: e.target.value } }))}
                  className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Subtitle</label>
                <input
                  type="text"
                  value={entityModal.data.subtitle || ''}
                  onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, subtitle: e.target.value } }))}
                  className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Body Copy</label>
                <textarea
                  rows={3}
                  value={entityModal.data.body_text || ''}
                  onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, body_text: e.target.value } }))}
                  className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Button Label (Optional)</label>
                  <input
                    type="text"
                    value={entityModal.data.cta_label || ''}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, cta_label: e.target.value } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A0E1A] mb-1">Button Link</label>
                  <input
                    type="text"
                    value={entityModal.data.cta_href || '/products'}
                    onChange={(e) => setEntityModal((m) => ({ ...m, data: { ...m.data, cta_href: e.target.value } }))}
                    className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <FileUploadField
                label="Section Image"
                value={entityModal.data.image_url || ''}
                folder="cms"
                onChange={(url) => setEntityModal((m) => ({ ...m, data: { ...m.data, image_url: url } }))}
                onToast={onToast}
              />
            </>
          )}

          <div className="pt-3 border-t border-[#EAE0CC] flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEntityModal({ type: null, editId: null, data: {} })}
              className="rounded-xl border border-[#D8C3A5] px-5 py-2 text-xs font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button type="submit" className="btn-gold rounded-xl px-6 py-2 text-xs font-semibold cursor-pointer">
              Save
            </button>
          </div>
        </form>
      </AdminModal>

      {/* DELETE CONFIRMATION MODAL */}
      {deleteConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[105] bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => !deleting && setDeleteConfirm(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white border border-[#CFA66B] p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-serif-royal text-xl font-bold text-[#4A0E1A]">Confirm Delete</h3>
                <p className="text-xs text-[#6B5449]">This action will remove the item from the live site.</p>
              </div>
            </div>
            <p className="text-sm text-[#3A1A12]">
              Are you sure you want to delete <strong>{deleteConfirm.title}</strong>?
            </p>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteConfirm(null)}
                className="rounded-xl border border-[#D8C3A5] px-4 py-2 text-xs font-semibold text-[#4A0E1A] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={async () => {
                  setDeleting(true);
                  try {
                    await deleteConfirm.onConfirm();
                    setDeleteConfirm(null);
                  } finally {
                    setDeleting(false);
                  }
                }}
                className="rounded-xl bg-red-700 hover:bg-red-800 text-white px-5 py-2 text-xs font-semibold cursor-pointer"
              >
                {deleting ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Quick-Nav */}
      <nav
        aria-label="Mobile admin navigation"
        className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-[#24060D] border-t border-[#C9A24B]/30 px-2 py-1.5 flex items-center justify-around text-[#F7EDD9]"
      >
        {[
          { id: 'overview' as const, label: 'Overview', icon: BarChart3 },
          { id: 'products' as const, label: 'Products', icon: Package },
          { id: 'inquiries' as const, label: 'Inquiries', icon: FileText },
          { id: 'settings' as const, label: 'Settings', icon: Settings },
        ].map((m) => {
          const Icon = m.icon;
          const active = tab === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setTab(m.id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg text-[10px] font-semibold cursor-pointer ${
                active ? 'text-[#EBCB8B]' : 'text-[#F7EDD9]/75'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{m.label}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg text-[10px] font-semibold text-[#F7EDD9]/75 cursor-pointer"
        >
          <Menu className="w-4 h-4" />
          <span>More</span>
        </button>
      </nav>
    </div>
  );
};
