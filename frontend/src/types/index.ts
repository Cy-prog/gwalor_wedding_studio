export interface SiteConfig {
  agencyName: string;
  agencyNameHi: string;
  tagline: string;
  taglineHi: string;
  city: string;
  cityHi: string;
  phone: string;
  whatsappNumber: string; // digits only with country code, e.g. 9198XXXXXXXX
  email: string;
  address: string;
  addressHi: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  heroMediaType: 'image' | 'video';
  heroImageUrl: string;
  heroVideoUrl?: string;
  heroPosterUrl?: string;
  socialLinks: {
    instagram: string;
    youtube: string;
    facebook: string;
  };
}

export type StoryCategory =
  | 'wedding-photography'
  | 'wedding-films'
  | 'pre-wedding'
  | 'traditional-candid';

export interface StoryPhoto {
  id: string;
  url: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  sortOrder: number;
}

export interface WeddingStory {
  id: string;
  slug: string;
  title: string;
  titleHi: string;
  coupleName: string;
  location: string;
  locationHi: string;
  category: StoryCategory;
  coverImageUrl: string;
  coverImageAlt: string;
  summary: string;
  summaryHi: string;
  storyText: string;
  storyTextHi: string;
  videoUrl?: string;
  behindTheScenesText?: string;
  behindTheScenesTextHi?: string;
  behindTheScenesImageUrl?: string;
  featured: boolean;
  publishedAt: string;
  photos: StoryPhoto[];
}

export type PackageTier = 'Silver' | 'Gold' | 'Platinum' | 'Diamond';

export interface WeddingPackage {
  id: string;
  tier: PackageTier;
  name: string;
  nameHi: string;
  tagline: string;
  taglineHi: string;
  description: string;
  descriptionHi: string;
  inclusions: string[];
  inclusionsHi: string[];
  highlighted: boolean;
  pricingLabel: string;
  pricingLabelHi: string;
  sortOrder: number;
}

export interface ServiceItem {
  id: string;
  slug: string;
  name: string;
  nameHi: string;
  description: string;
  descriptionHi: string;
  shortDescription?: string;
  shortDescriptionHi?: string;
  imageUrl?: string;
  samplePhotos?: string[];
  sampleVideoUrl?: string;
  iconName: string;
  enabled: boolean;
  sortOrder: number;
}

export interface Testimonial {
  id: string;
  clientName: string;
  location: string;
  quote: string;
  quoteHi: string;
  eventType: string;
  enabled: boolean;
  sortOrder: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  roleHi: string;
  bio: string;
  bioHi: string;
  photoUrl: string;
}

export interface StorySlice {
  id: string;
  title: string;
  titleHi: string;
  text: string;
  textHi: string;
  imageUrl: string;
  imageAlt: string;
}

export interface AboutContent {
  headline: string;
  headlineHi: string;
  heroImageUrl?: string;
  tagline?: string;
  taglineHi?: string;
  whyTitle?: string;
  whyTitleHi?: string;
  whyBody?: string;
  whyBodyHi?: string;
  storySlices?: StorySlice[];
  closingLine?: string;
  closingLineHi?: string;
  storyParagraphs: string[];
  storyParagraphsHi: string[];
  approachTitle: string;
  approachTitleHi: string;
  approachPoints: string[];
  approachPointsHi: string[];
  experienceSummary: string;
  experienceSummaryHi: string;
  teamMembers: TeamMember[];
}
