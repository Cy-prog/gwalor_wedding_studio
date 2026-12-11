import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  fetchAboutContent,
  fetchPackages,
  fetchServices,
  fetchSiteSettings,
  fetchStories,
  fetchTestimonials,
  fetchVideos,
  type VideoItem,
} from '../api/client';
import { defaultSiteConfig } from '../config/siteConfig';
import {
  seedAboutContent,
  seedPackages,
  seedServices,
  seedStories,
  seedTestimonials,
} from '../data/seedData';
import type {
  AboutContent,
  ServiceItem,
  SiteConfig,
  Testimonial,
  WeddingPackage,
  WeddingStory,
} from '../types';

interface PublicDataContextValue {
  siteConfig: SiteConfig;
  services: ServiceItem[];
  packages: WeddingPackage[];
  stories: WeddingStory[];
  videos: VideoItem[];
  testimonials: Testimonial[];
  aboutContent: AboutContent;
  backendConnected: boolean;
  refreshPublicData: () => Promise<void>;
}

const PublicDataContext = createContext<PublicDataContextValue>({
  siteConfig: defaultSiteConfig,
  services: seedServices,
  packages: seedPackages,
  stories: seedStories,
  videos: [],
  testimonials: seedTestimonials,
  aboutContent: seedAboutContent,
  backendConnected: false,
  refreshPublicData: async () => {},
});

export function PublicDataProvider({ children }: { children: ReactNode }) {
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(defaultSiteConfig);
  const [services, setServices] = useState<ServiceItem[]>(seedServices);
  const [packages, setPackages] = useState<WeddingPackage[]>(seedPackages);
  const [stories, setStories] = useState<WeddingStory[]>(seedStories);
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(seedTestimonials);
  const [aboutContent, setAboutContent] = useState<AboutContent>(seedAboutContent);
  const [backendConnected, setBackendConnected] = useState(false);

  const refreshPublicData = useCallback(async () => {
    try {
      const [
        settingsRes,
        servicesRes,
        packagesRes,
        storiesRes,
        videosRes,
        testimonialsRes,
        aboutRes,
      ] = await Promise.all([
        fetchSiteSettings(),
        fetchServices(),
        fetchPackages(),
        fetchStories(),
        fetchVideos(),
        fetchTestimonials(),
        fetchAboutContent(),
      ]);

      setSiteConfig(settingsRes);
      setServices(servicesRes);
      setPackages(packagesRes);
      setStories(storiesRes);
      setVideos(videosRes);
      setTestimonials(testimonialsRes);
      setAboutContent(aboutRes);
      setBackendConnected(true);
    } catch {
      // Retain seed fallback if backend is offline (e.g., static preview)
      setBackendConnected(false);
    }
  }, []);

  useEffect(() => {
    void refreshPublicData();
  }, [refreshPublicData]);

  return (
    <PublicDataContext.Provider
      value={{
        siteConfig,
        services,
        packages,
        stories,
        videos,
        testimonials,
        aboutContent,
        backendConnected,
        refreshPublicData,
      }}
    >
      {children}
    </PublicDataContext.Provider>
  );
}

export function usePublicData() {
  return useContext(PublicDataContext);
}
