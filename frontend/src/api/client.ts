import type {
  AboutContent,
  ServiceItem,
  SiteConfig,
  Testimonial,
  WeddingPackage,
  WeddingStory,
} from '../types';

export interface EnquiryCreateRequest {
  fullName: string;
  phone: string;
  email?: string;
  selectedPackage: string;
  weddingDate?: string;
  weddingLocation?: string;
  numberOfEvents?: number;
  servicesRequired: string[];
  additionalRequirements?: string;
  honeypot?: string;
}

export interface EnquiryCreateResponse {
  enquiryCode: string;
  message: string;
  simulated?: boolean;
}

export interface VideoItem {
  id: string;
  title: string;
  titleHi: string;
  category: string;
  videoUrl: string;
  thumbnailUrl?: string;
  featured: boolean;
  sortOrder: number;
}

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') || '';

let localSequence = 1;

/**
 * Normalizes an Indian mobile number and validates 10 digits starting with 6-9.
 */
export function normalizeIndianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return digits;
  }
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]\d{9}$/.test(digits.slice(2))) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0') && /^[6-9]\d{9}$/.test(digits.slice(1))) {
    return digits.slice(1);
  }
  return null;
}

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`);
  if (!response.ok) {
    throw new Error(`API error ${response.status} on ${path}`);
  }
  return (await response.json()) as T;
}

export function fetchSiteSettings(): Promise<SiteConfig> {
  return fetchJson<SiteConfig>('/api/public/settings');
}

export function fetchAboutContent(): Promise<AboutContent> {
  return fetchJson<AboutContent>('/api/public/about');
}

export function fetchServices(): Promise<ServiceItem[]> {
  return fetchJson<ServiceItem[]>('/api/public/services');
}

export function fetchPackages(): Promise<WeddingPackage[]> {
  return fetchJson<WeddingPackage[]>('/api/public/packages');
}

export function fetchStories(category?: string, featured?: boolean): Promise<WeddingStory[]> {
  const params = new URLSearchParams();
  if (category && category !== 'all') params.set('category', category);
  if (featured !== undefined) params.set('featured', String(featured));
  const qs = params.toString();
  return fetchJson<WeddingStory[]>(`/api/public/stories${qs ? `?${qs}` : ''}`);
}

export function fetchStoryBySlug(slug: string): Promise<WeddingStory> {
  return fetchJson<WeddingStory>(`/api/public/stories/${encodeURIComponent(slug)}`);
}

export function fetchTestimonials(): Promise<Testimonial[]> {
  return fetchJson<Testimonial[]>('/api/public/testimonials');
}

export function fetchVideos(): Promise<VideoItem[]> {
  return fetchJson<VideoItem[]>('/api/public/videos');
}

export async function submitEnquiry(
  payload: EnquiryCreateRequest
): Promise<EnquiryCreateResponse> {
  const endpoint = `${API_BASE_URL}/api/public/enquiries`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      return (await response.json()) as EnquiryCreateResponse;
    }

    if (response.status >= 400 && response.status < 500 && response.status !== 404) {
      const errBody = (await response.json().catch(() => ({}))) as { message?: string };
      throw new Error(errBody.message || `Request failed (${response.status})`);
    }

    if (import.meta.env.DEV) {
      const year = new Date().getFullYear();
      const seq = String(localSequence++).padStart(4, '0');
      return {
        enquiryCode: `ENQ-${year}-${seq}`,
        message: 'Enquiry received (frontend preview mode).',
        simulated: true,
      };
    }

    throw new Error('Unable to submit enquiry right now. Please try WhatsApp or phone.');
  } catch (err) {
    if (err instanceof TypeError && import.meta.env.DEV) {
      const year = new Date().getFullYear();
      const seq = String(localSequence++).padStart(4, '0');
      return {
        enquiryCode: `ENQ-${year}-${seq}`,
        message: 'Enquiry received (frontend preview mode).',
        simulated: true,
      };
    }
    throw err;
  }
}
