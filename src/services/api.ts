const API_BASE = '/api/v1';

const ACCESS_KEY = 'ujas_access_token';
const REFRESH_KEY = 'ujas_refresh_token';

export function getAccessToken(): string | null {
  return localStorage.getItem(ACCESS_KEY);
}

export function setTokens(access: string, refresh: string) {
  localStorage.setItem(ACCESS_KEY, access);
  localStorage.setItem(REFRESH_KEY, refresh);
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
}

async function refreshAccessToken(): Promise<string | null> {
  const refresh = localStorage.getItem(REFRESH_KEY);
  if (!refresh) return null;
  try {
    const res = await fetch(`${API_BASE}/auth/refresh/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh }),
    });
    if (!res.ok) {
      clearTokens();
      return null;
    }
    const data = await res.json();
    if (data?.access) {
      localStorage.setItem(ACCESS_KEY, data.access);
      if (data.refresh) localStorage.setItem(REFRESH_KEY, data.refresh);
      return data.access;
    }
    return null;
  } catch {
    return null;
  }
}

export async function apiRequest<T = any>(
  path: string,
  options: RequestInit = {},
  retry = true,
): Promise<T> {
  const token = getAccessToken();
  const isFormData = options.body instanceof FormData;
  const headers: Record<string, string> = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(options.headers as Record<string, string> | undefined),
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (res.status === 401 && retry && localStorage.getItem(REFRESH_KEY)) {
    const newToken = await refreshAccessToken();
    if (newToken) {
      return apiRequest<T>(path, options, false);
    }
  }

  if (res.status === 204) {
    return { success: true } as T;
  }

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const firstErr =
      json?.message ||
      json?.detail ||
      (json?.errors && typeof json.errors === 'object'
        ? JSON.stringify(json.errors)
        : null) ||
      `API Error (${res.status})`;
    throw new Error(firstErr);
  }
  return json as T;
}

export const ujasApi = {
  // Public
  health: () => apiRequest('/health/'),
  bootstrap: () => apiRequest('/public/bootstrap/'),
  globalSearch: (q: string) => apiRequest(`/search/?q=${encodeURIComponent(q)}`),

  // Submissions (Public POST)
  submitEnquiry: (payload: Record<string, any>) =>
    apiRequest('/submissions/enquiries/', { method: 'POST', body: JSON.stringify(payload) }),
  submitDistributor: (payload: Record<string, any>) =>
    apiRequest('/submissions/distributors/', { method: 'POST', body: JSON.stringify(payload) }),
  submitJobApplication: (payload: FormData | Record<string, any>) =>
    apiRequest('/submissions/careers/', {
      method: 'POST',
      body: payload instanceof FormData ? payload : JSON.stringify(payload),
    }),
  subscribeNewsletter: (email: string) =>
    apiRequest('/submissions/newsletter/', { method: 'POST', body: JSON.stringify({ email }) }),

  // Auth
  login: (email: string, password: string, remember_me = false) =>
    apiRequest('/auth/login/', {
      method: 'POST',
      body: JSON.stringify({ email, password, remember_me }),
    }),
  logout: () =>
    apiRequest('/auth/logout/', {
      method: 'POST',
      body: JSON.stringify({ refresh: localStorage.getItem(REFRESH_KEY) }),
    }),
  me: () => apiRequest('/auth/me/'),

  // Admin Dashboard
  dashboard: () => apiRequest('/admin/dashboard/'),

  // Products CRUD
  listProducts: () => apiRequest('/products/'),
  createProduct: (data: Record<string, any>) =>
    apiRequest('/products/', { method: 'POST', body: JSON.stringify(data) }),
  updateProduct: (slug: string, data: Record<string, any>) =>
    apiRequest(`/products/${slug}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteProduct: (slug: string) => apiRequest(`/products/${slug}/`, { method: 'DELETE' }),
  duplicateProduct: (slug: string) => apiRequest(`/products/${slug}/duplicate/`, { method: 'POST' }),

  // Recipes CRUD
  listRecipes: () => apiRequest('/cms/recipes/'),
  createRecipe: (data: Record<string, any>) =>
    apiRequest('/cms/recipes/', { method: 'POST', body: JSON.stringify(data) }),
  updateRecipe: (slug: string, data: Record<string, any>) =>
    apiRequest(`/cms/recipes/${slug}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteRecipe: (slug: string) => apiRequest(`/cms/recipes/${slug}/`, { method: 'DELETE' }),

  // Customers CRUD
  listCustomers: () => apiRequest('/cms/customers/'),
  createCustomer: (data: Record<string, any>) =>
    apiRequest('/cms/customers/', { method: 'POST', body: JSON.stringify(data) }),
  updateCustomer: (id: string, data: Record<string, any>) =>
    apiRequest(`/cms/customers/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteCustomer: (id: string) => apiRequest(`/cms/customers/${id}/`, { method: 'DELETE' }),

  // Team CRUD
  listTeam: () => apiRequest('/cms/team/'),
  createTeam: (data: Record<string, any>) =>
    apiRequest('/cms/team/', { method: 'POST', body: JSON.stringify(data) }),
  updateTeam: (id: string, data: Record<string, any>) =>
    apiRequest(`/cms/team/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteTeam: (id: string) => apiRequest(`/cms/team/${id}/`, { method: 'DELETE' }),

  // Infrastructure CRUD
  listInfrastructure: () => apiRequest('/cms/infrastructure/'),
  createInfrastructure: (data: Record<string, any>) =>
    apiRequest('/cms/infrastructure/', { method: 'POST', body: JSON.stringify(data) }),
  updateInfrastructure: (id: string, data: Record<string, any>) =>
    apiRequest(`/cms/infrastructure/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteInfrastructure: (id: string) => apiRequest(`/cms/infrastructure/${id}/`, { method: 'DELETE' }),

  // Awards CRUD
  listAwards: () => apiRequest('/cms/awards/'),
  createAward: (data: Record<string, any>) =>
    apiRequest('/cms/awards/', { method: 'POST', body: JSON.stringify(data) }),
  updateAward: (id: string, data: Record<string, any>) =>
    apiRequest(`/cms/awards/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteAward: (id: string) => apiRequest(`/cms/awards/${id}/`, { method: 'DELETE' }),

  // Career Jobs CRUD
  listJobs: () => apiRequest('/cms/jobs/'),
  createJob: (data: Record<string, any>) =>
    apiRequest('/cms/jobs/', { method: 'POST', body: JSON.stringify(data) }),
  updateJob: (slug: string, data: Record<string, any>) =>
    apiRequest(`/cms/jobs/${slug}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteJob: (slug: string) => apiRequest(`/cms/jobs/${slug}/`, { method: 'DELETE' }),

  // Brochure CRUD
  listBrochure: () => apiRequest('/cms/brochure/'),
  createBrochure: (data: Record<string, any>) =>
    apiRequest('/cms/brochure/', { method: 'POST', body: JSON.stringify(data) }),
  updateBrochure: (id: string, data: Record<string, any>) =>
    apiRequest(`/cms/brochure/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteBrochure: (id: string) => apiRequest(`/cms/brochure/${id}/`, { method: 'DELETE' }),

  // CMS Sections
  listCmsSections: () => apiRequest('/cms/sections/'),
  createCmsSection: (data: Record<string, any>) =>
    apiRequest('/cms/sections/', { method: 'POST', body: JSON.stringify(data) }),
  updateCmsSection: (key: string, data: Record<string, any>) =>
    apiRequest(`/cms/sections/${key}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteCmsSection: (key: string) => apiRequest(`/cms/sections/${key}/`, { method: 'DELETE' }),

  // Submissions
  listEnquiries: () => apiRequest('/submissions/enquiries/'),
  updateEnquiry: (id: string, data: Record<string, any>) =>
    apiRequest(`/submissions/enquiries/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteEnquiry: (id: string) => apiRequest(`/submissions/enquiries/${id}/`, { method: 'DELETE' }),
  listDistributors: () => apiRequest('/submissions/distributors/'),
  updateDistributor: (id: string, data: Record<string, any>) =>
    apiRequest(`/submissions/distributors/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteDistributor: (id: string) => apiRequest(`/submissions/distributors/${id}/`, { method: 'DELETE' }),
  listJobApps: () => apiRequest('/submissions/careers/'),
  updateJobApp: (id: string, data: Record<string, any>) =>
    apiRequest(`/submissions/careers/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteJobApp: (id: string) => apiRequest(`/submissions/careers/${id}/`, { method: 'DELETE' }),

  // Media Library
  listMedia: () => apiRequest('/media/'),
  uploadMedia: (fd: FormData) => apiRequest('/media/', { method: 'POST', body: fd }),
  uploadImageFile: async (file: File, folder = 'uploads'): Promise<string> => {
    const fd = new FormData();
    fd.append('title', file.name);
    fd.append('folder', folder);
    fd.append('file', file);
    const res = await apiRequest<any>('/media/', { method: 'POST', body: fd });
    return res?.file_url || res?.data?.file_url || res?.file || '';
  },
  deleteMedia: (id: string) => apiRequest(`/media/${id}/`, { method: 'DELETE' }),

  // Notifications, Audit, Users, Settings
  listNotifications: () => apiRequest('/admin/notifications/'),
  markNotificationRead: (id: string) =>
    apiRequest(`/admin/notifications/${id}/read/`, { method: 'POST' }),
  listAuditLogs: () => apiRequest('/admin/audit-logs/'),
  listUsers: () => apiRequest('/users/'),
  createUser: (data: Record<string, any>) =>
    apiRequest('/users/', { method: 'POST', body: JSON.stringify(data) }),
  listSettings: () => apiRequest('/admin/settings/'),
  updateSetting: (key: string, value: any) =>
    apiRequest(`/admin/settings/${key}/`, { method: 'PATCH', body: JSON.stringify({ value }) }),
  getEmailSettings: () => apiRequest('/admin/settings/email/'),
  saveEmailSettings: (data: {
    smtp_email: string;
    smtp_app_password?: string;
    smtp_host: string;
    smtp_port: string;
    primary_email: string;
  }) => apiRequest('/admin/settings/email/', { method: 'POST', body: JSON.stringify(data) }),
  sendTestEmail: (to_email?: string) =>
    apiRequest('/admin/settings/email/test/', {
      method: 'POST',
      body: JSON.stringify({ to_email }),
    }),
};

const LEAD_PORTAL_TOKEN_KEY = 'ujas_lead_portal_token';

export function getLeadPortalToken(): string | null {
  return sessionStorage.getItem(LEAD_PORTAL_TOKEN_KEY);
}
export function setLeadPortalToken(token: string) {
  sessionStorage.setItem(LEAD_PORTAL_TOKEN_KEY, token);
}
export function clearLeadPortalToken() {
  sessionStorage.removeItem(LEAD_PORTAL_TOKEN_KEY);
}

function leadHeaders(): Record<string, string> {
  const token = getLeadPortalToken();
  return token ? { 'X-Lead-Portal-Token': token } : {};
}

export const leadApi = {
  authStatus: () => apiRequest('/leads/auth/status/', { headers: leadHeaders() }),
  verifyPasscode: (passcode: string) =>
    apiRequest('/leads/auth/verify/', { method: 'POST', body: JSON.stringify({ passcode }) }),
  uploadLead: (fd: FormData) =>
    apiRequest('/leads/upload/', { method: 'POST', body: fd, headers: leadHeaders() }),
  getLeadStatus: (id: string) => apiRequest(`/leads/${id}/status/`, { headers: leadHeaders() }),
  getLead: (id: string) => apiRequest(`/leads/${id}/`, { headers: leadHeaders() }),
  patchLeadFields: (id: string, fields: Record<string, any>) =>
    apiRequest(`/leads/${id}/fields/`, {
      method: 'PATCH',
      body: JSON.stringify({ fields }),
      headers: leadHeaders(),
    }),
  confirmLead: (id: string, confirmed_by?: string) =>
    apiRequest(`/leads/${id}/confirm/`, {
      method: 'POST',
      body: JSON.stringify({ confirmed_by }),
      headers: leadHeaders(),
    }),
  reextractLead: (id: string) =>
    apiRequest(`/leads/${id}/reextract/`, { method: 'POST', headers: leadHeaders() }),

  // SuperAdmin
  adminGetPasscode: () => apiRequest('/admin/leads/passcode/'),
  adminSetPasscode: (data: {
    passcode?: string;
    passcode_hint?: string;
    portal_label?: string;
    require_passcode?: boolean;
  }) => apiRequest('/admin/leads/passcode/', { method: 'POST', body: JSON.stringify(data) }),
  adminListLeads: (q = '', status = 'ALL') =>
    apiRequest(`/admin/leads/?q=${encodeURIComponent(q)}&status=${encodeURIComponent(status)}`),
  adminAnalytics: () => apiRequest('/admin/leads/analytics/'),
  adminUpdateLead: (id: string, data: Record<string, any>) =>
    apiRequest(`/admin/leads/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  adminDeleteLead: (id: string) => apiRequest(`/admin/leads/${id}/`, { method: 'DELETE' }),
};
