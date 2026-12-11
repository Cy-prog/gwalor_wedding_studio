import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink } from 'react-router-dom';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { useSiteConfig } from '../context/SiteConfigContext';

export function Header() {
  const { t, i18n } = useTranslation();
  const { siteConfig } = useSiteConfig();
  const { openEnquiryModal } = useEnquiryModal();

  const isHindi = i18n.language === 'hi';
  const brandName = isHindi ? siteConfig.agencyNameHi : siteConfig.agencyName;
  const cityLabel = isHindi ? siteConfig.cityHi : siteConfig.city;

  useEffect(() => {
    document.documentElement.lang = isHindi ? 'hi' : 'en';
  }, [isHindi]);

  const toggleLanguage = () => {
    const next = isHindi ? 'en' : 'hi';
    i18n.changeLanguage(next);
    localStorage.setItem('lang', next);
  };

  const navItems = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/stories', label: t('nav.stories'), end: false },
    { to: '/packages', label: t('nav.packages'), end: false },
    { to: '/about', label: t('nav.about'), end: false },
    { to: '/contact', label: t('nav.contact'), end: false },
  ];

  return (
    <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-sm border-b border-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
        {/* Wordmark Placeholder */}
        <Link to="/" className="flex flex-col leading-tight group min-w-0">
          <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-wide text-ink group-hover:text-gold transition-colors truncate">
            {brandName}
          </span>
          <span className="text-xs uppercase tracking-[0.18em] text-ink-subtle truncate">
            {cityLabel}
          </span>
        </Link>

        {/* Tablet & Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-5 lg:gap-7">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `text-base font-medium transition-colors py-2 border-b-2 whitespace-nowrap ${
                  isActive
                    ? 'text-ink border-gold'
                    : 'text-ink-muted border-transparent hover:text-ink hover:border-sand'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Always-Visible Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Toggle language between English and Hindi"
            className="min-h-[48px] px-3 sm:px-3.5 rounded-md border border-sand bg-cream text-sm font-medium text-ink hover:border-gold transition-colors cursor-pointer"
          >
            {isHindi ? 'EN' : 'हिं'}
          </button>

          <button
            type="button"
            onClick={() => openEnquiryModal('Custom')}
            className="inline-flex items-center justify-center min-h-[48px] px-3.5 sm:px-5 rounded-md bg-gold text-white font-medium text-sm sm:text-base hover:bg-gold-hover transition-colors shadow-xs cursor-pointer whitespace-nowrap"
          >
            {t('nav.getQuote')}
          </button>
        </div>
      </div>
    </header>
  );
}
