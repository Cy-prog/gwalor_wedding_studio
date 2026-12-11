import { usePublicData } from './PublicDataContext';

/**
 * Convenience hook returning live SiteConfig (hydrated from /api/public/settings).
 */
export function useSiteConfig() {
  const { siteConfig } = usePublicData();
  return { siteConfig };
}
