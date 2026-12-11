import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSiteConfig } from '../context/SiteConfigContext';

interface SeoHeadProps {
  title: string;
  description: string;
  noIndex?: boolean;
  includeLocalBusinessSchema?: boolean;
}

export function SeoHead({
  title,
  description,
  noIndex = false,
  includeLocalBusinessSchema = false,
}: SeoHeadProps) {
  const { pathname } = useLocation();
  const { siteConfig } = useSiteConfig();

  useEffect(() => {
    document.title = title;

    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:image', siteConfig.heroImageUrl);
    setMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${window.location.origin}${pathname}`);

    const schemaId = 'local-business-jsonld';
    const existingScript = document.getElementById(schemaId);
    if (includeLocalBusinessSchema) {
      const schema = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: siteConfig.agencyName,
        description: siteConfig.tagline,
        telephone: siteConfig.phone,
        email: siteConfig.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: siteConfig.address,
          addressLocality: 'Gwalior',
          addressRegion: 'MP',
          addressCountry: 'IN',
        },
        areaServed: 'Gwalior, Madhya Pradesh, India',
        sameAs: [
          siteConfig.socialLinks.instagram,
          siteConfig.socialLinks.youtube,
          siteConfig.socialLinks.facebook,
        ].filter(Boolean),
      };
      const script = existingScript ?? document.createElement('script');
      script.id = schemaId;
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(schema);
      if (!existingScript) document.head.appendChild(script);
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, noIndex, includeLocalBusinessSchema, pathname, siteConfig]);

  return null;
}
