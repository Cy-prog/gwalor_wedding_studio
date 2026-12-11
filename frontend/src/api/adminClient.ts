import { API_BASE_URL } from './client';
import type {
  AboutContent,
  ServiceItem,
  SiteConfig,
  Testimonial,
  WeddingPackage,
  WeddingStory,
} from '../types';
import type { VideoItem } from './client';

export type EnquiryStatus = 'NEW' | 'CONTACTED' | 'QUOTATION_SENT' | 'BOOKED' | 'LOST';

export interface LoginResponse {
  token: string;
  username: string;
  fullName: string;
  role: string;
}

export interface EnquirySummary {
  id: number;
  enquiryCode: string;
  customerId: number;
  fullName: string;
  phone: string;
  email?: string;
  selectedPackage: string;
  weddingDate?: string;
  weddingLocation?: string;
  numberOfEvents?: number;
  servicesRequired: string[];
  additionalRequirements?: string;
  status: EnquiryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface QuotationItem {
  description: string;
  quantity: number;
  amount: number;
}

export interface QuotationRecord {
  id: number;
  quotationCode: string;
  enquiryId: number;
  enquiryCode: string;
  title: string;
  items: QuotationItem[];
  totalAmount: number;
  notes?: string;
  validUntil?: string;
  sentViaEmail: boolean;
  createdAt: string;
}

export interface EnquiryDetail {
  enquiry: EnquirySummary;
  quotations: QuotationRecord[];
}

export interface DashboardSummary {
  statusCounts: Record<EnquiryStatus, number>;
  totalEnquiries: number;
  totalCustomers: number;
  totalStories: number;
  recentEnquiries: EnquirySummary[];
}

export interface CustomerSummary {
  id: number;
  fullName: string;
  phone: string;
  email?: string;
  city?: string;
  notes?: string;
  enquiryCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerDetail {
  customer: CustomerSummary;
  enquiries: EnquirySummary[];
}

const TOKEN_KEY = 'wedding_studio_admin_token';

export function getAdminToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAdminToken(token: string | null) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function adminFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getAdminToken();
  const headers = new Headers(init.headers);
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  if (!(init.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const res = await fetch(`${API_BASE_URL}${path}`, { ...init, headers });
  if (res.status === 401) {
    setAdminToken(null);
    throw new Error('UNAUTHORIZED');
  }
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { message?: string };
    throw new Error(body.message || `Request failed (${res.status})`);
  }
  return (await res.json()) as T;
}

export async function adminLogin(username: string, password: string): Promise<LoginResponse> {
  const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { message?: string };
    throw new Error(body.message || 'Invalid credentials');
  }
  const data = (await res.json()) as LoginResponse;
  setAdminToken(data.token);
  return data;
}

export function adminMe(): Promise<{ username: string; fullName: string; role: string }> {
  return adminFetch('/api/auth/me');
}

export function getDashboardSummary(): Promise<DashboardSummary> {
  return adminFetch('/api/admin/dashboard');
}

export function listAdminEnquiries(status?: string, q?: string): Promise<EnquirySummary[]> {
  const params = new URLSearchParams();
  if (status && status !== 'ALL') params.set('status', status);
  if (q && q.trim()) params.set('q', q.trim());
  const qs = params.toString();
  return adminFetch(`/api/admin/enquiries${qs ? `?${qs}` : ''}`);
}

export function getAdminEnquiryDetail(id: number): Promise<EnquiryDetail> {
  return adminFetch(`/api/admin/enquiries/${id}`);
}

export function updateAdminEnquiryStatus(id: number, status: EnquiryStatus): Promise<EnquirySummary> {
  return adminFetch(`/api/admin/enquiries/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export function createAdminQuotation(
  enquiryId: number,
  payload: { title: string; items: QuotationItem[]; notes?: string; validUntil?: string }
): Promise<QuotationRecord> {
  return adminFetch(`/api/admin/enquiries/${enquiryId}/quotations`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function downloadQuotationPdf(quotationId: number, quotationCode: string): Promise<void> {
  const token = getAdminToken();
  const res = await fetch(`${API_BASE_URL}/api/admin/quotations/${quotationId}/pdf`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!res.ok) throw new Error('Failed to download quotation PDF');
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${quotationCode}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function sendQuotationEmail(quotationId: number): Promise<QuotationRecord> {
  return adminFetch(`/api/admin/quotations/${quotationId}/send-email`, { method: 'POST' });
}

export function listAdminCustomers(q?: string): Promise<CustomerSummary[]> {
  const qs = q && q.trim() ? `?q=${encodeURIComponent(q.trim())}` : '';
  return adminFetch(`/api/admin/customers${qs}`);
}

export function getAdminCustomerDetail(id: number): Promise<CustomerDetail> {
  return adminFetch(`/api/admin/customers/${id}`);
}

export function listAdminStories(): Promise<WeddingStory[]> {
  return adminFetch('/api/admin/stories');
}

export function createAdminStory(payload: unknown): Promise<WeddingStory> {
  return adminFetch('/api/admin/stories', { method: 'POST', body: JSON.stringify(payload) });
}

export function updateAdminStory(id: string, payload: unknown): Promise<WeddingStory> {
  return adminFetch(`/api/admin/stories/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
}

export function deleteAdminStory(id: string): Promise<void> {
  return adminFetch(`/api/admin/stories/${id}`, { method: 'DELETE' });
}

export async function uploadAdminImage(file: File): Promise<{ url: string; publicId: string; width?: number; height?: number }> {
  const form = new FormData();
  form.append('file', file);
  return adminFetch('/api/admin/uploads/image', { method: 'POST', body: form });
}

export function listAdminVideos(): Promise<VideoItem[]> {
  return adminFetch('/api/admin/videos');
}

export function createAdminVideo(payload: Omit<VideoItem, 'id'>): Promise<VideoItem> {
  return adminFetch('/api/admin/videos', { method: 'POST', body: JSON.stringify(payload) });
}

export function updateAdminVideo(id: string, payload: Omit<VideoItem, 'id'>): Promise<VideoItem> {
  return adminFetch(`/api/admin/videos/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
}

export function deleteAdminVideo(id: string): Promise<void> {
  return adminFetch(`/api/admin/videos/${id}`, { method: 'DELETE' });
}

export function listAdminPackages(): Promise<WeddingPackage[]> {
  return adminFetch('/api/admin/packages');
}

export function updateAdminPackage(id: string, payload: Omit<WeddingPackage, 'id' | 'tier'>): Promise<WeddingPackage> {
  return adminFetch(`/api/admin/packages/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
}

export function listAdminServices(): Promise<ServiceItem[]> {
  return adminFetch('/api/admin/services');
}

export function updateAdminService(id: string, payload: Omit<ServiceItem, 'id' | 'slug'>): Promise<ServiceItem> {
  return adminFetch(`/api/admin/services/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
}

export function listAdminTestimonials(): Promise<Testimonial[]> {
  return adminFetch('/api/admin/testimonials');
}

export function createAdminTestimonial(payload: Omit<Testimonial, 'id'>): Promise<Testimonial> {
  return adminFetch('/api/admin/testimonials', { method: 'POST', body: JSON.stringify(payload) });
}

export function updateAdminTestimonial(id: string, payload: Omit<Testimonial, 'id'>): Promise<Testimonial> {
  return adminFetch(`/api/admin/testimonials/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
}

export function deleteAdminTestimonial(id: string): Promise<void> {
  return adminFetch(`/api/admin/testimonials/${id}`, { method: 'DELETE' });
}

export function getAdminSettings(): Promise<SiteConfig> {
  return adminFetch('/api/admin/settings');
}

export function updateAdminSettings(payload: {
  agencyName: string;
  agencyNameHi: string;
  tagline: string;
  taglineHi: string;
  city: string;
  cityHi: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  addressHi: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  heroMediaType: string;
  heroImageUrl: string;
  heroVideoUrl?: string;
  heroPosterUrl?: string;
  instagram?: string;
  youtube?: string;
  facebook?: string;
}): Promise<SiteConfig> {
  return adminFetch('/api/admin/settings', { method: 'PUT', body: JSON.stringify(payload) });
}

export function getAdminAbout(): Promise<AboutContent> {
  return adminFetch('/api/admin/about');
}

export function updateAdminAbout(payload: AboutContent): Promise<AboutContent> {
  return adminFetch('/api/admin/about', { method: 'PUT', body: JSON.stringify(payload) });
}
