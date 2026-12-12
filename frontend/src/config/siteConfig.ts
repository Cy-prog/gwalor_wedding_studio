import type { SiteConfig } from '../types';

/**
 * Central branding & contact configuration.
 * Replace placeholder values here or update them anytime from the Admin Settings page.
 */
export const defaultSiteConfig: SiteConfig = {
  agencyName: 'Agency Name',
  agencyNameHi: 'एजेंसी का नाम',
  tagline: 'Timeless Wedding Photography & Films',
  taglineHi: 'सदाबहार वेडिंग फ़ोटोग्राफ़ी और फ़िल्में',
  city: 'Gwalior, Madhya Pradesh',
  cityHi: 'ग्वालियर, मध्य प्रदेश',
  phone: '+91 98000 00000',
  whatsappNumber: '919303182473',
  email: 'hello@agencyname.example',
  address: 'Studio Address Line 1, City Centre, Gwalior, Madhya Pradesh 474011',
  addressHi: 'स्टूडियो पता पंक्ति 1, सिटी सेंटर, ग्वालियर, मध्य प्रदेश 474011',
  googleMapsUrl: 'https://maps.google.com/?q=City+Centre+Gwalior+Madhya+Pradesh',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=City+Centre+Gwalior+Madhya+Pradesh&output=embed',
  heroMediaType: 'image',
  heroImageUrl:
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1920&q=80',
  heroPosterUrl:
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=70',
  socialLinks: {
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    facebook: 'https://facebook.com',
  },
};

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string {
  const digits = whatsappNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function buildTelUrl(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
