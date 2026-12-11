import { Mail, MapPin, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { buildTelUrl } from '../config/siteConfig';
import { useSiteConfig } from '../context/SiteConfigContext';

function InstagramIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
    </svg>
  );
}

export function Footer() {
  const { t, i18n } = useTranslation();
  const { siteConfig } = useSiteConfig();
  const isHindi = i18n.language === 'hi';

  const brandName = isHindi ? siteConfig.agencyNameHi : siteConfig.agencyName;
  const tagline = isHindi ? siteConfig.taglineHi : siteConfig.tagline;
  const address = isHindi ? siteConfig.addressHi : siteConfig.address;

  return (
    <footer className="bg-cream border-t border-beige text-ink mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-36 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand Column */}
          <div>
            <p className="font-serif text-3xl font-semibold text-ink">{brandName}</p>
            <p className="mt-2 text-base text-ink-muted max-w-sm">{tagline}</p>
            <p className="mt-4 text-sm text-ink-subtle">{t('footer.placeholderNote')}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-serif text-xl font-semibold text-ink mb-4">
              {t('footer.quickLinks')}
            </h2>
            <ul className="space-y-2.5 text-base">
              <li>
                <Link to="/" className="text-ink-muted hover:text-gold transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/stories" className="text-ink-muted hover:text-gold transition-colors">
                  {t('nav.stories')}
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-ink-muted hover:text-gold transition-colors">
                  {t('servicesPage.title')}
                </Link>
              </li>
              <li>
                <Link to="/packages" className="text-ink-muted hover:text-gold transition-colors">
                  {t('nav.packages')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-ink-muted hover:text-gold transition-colors">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-ink-muted hover:text-gold transition-colors">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h2 className="font-serif text-xl font-semibold text-ink mb-4">
              {t('footer.contactUs')}
            </h2>
            <ul className="space-y-3 text-base text-ink-muted">
              <li className="flex items-start gap-2.5">
                <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <a
                  href={buildTelUrl(siteConfig.phone)}
                  className="hover:text-ink transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-ink transition-colors break-all"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span>{address}</span>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={siteConfig.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-md border border-sand bg-ivory text-ink hover:border-gold hover:text-gold transition-colors"
              >
                <InstagramIcon />
              </a>
              <a
                href={siteConfig.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-md border border-sand bg-ivory text-ink hover:border-gold hover:text-gold transition-colors"
              >
                <YoutubeIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-beige flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-ink-subtle">
          <p>
            &copy; {new Date().getFullYear()} {brandName}. {t('footer.rights')}
          </p>
          <Link to="/admin" className="hover:text-ink underline underline-offset-4">
            {t('footer.adminLink')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
