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

  const setLanguage = (lang: 'en' | 'hi') => {
    i18n.changeLanguage(lang);
    localStorage.setItem('lang', lang);
  };

  const navItems = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/stories', label: t('nav.stories'), end: false },
    { to: '/packages', label: t('nav.packages'), end: false },
    { to: '/about', label: t('nav.about'), end: false },
    { to: '/contact', label: t('nav.contact'), end: false },
  ];

  return (
    <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-md border-b border-beige/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
        {/* Wordmark Placeholder */}
        <Link to="/" className="flex flex-col leading-tight group min-w-0">
          <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-wide text-ink group-hover:text-gold transition-colors truncate">
            {brandName}
          </span>
          <span className="text-[11px] uppercase tracking-[0.2em] text-ink-subtle truncate">
            {cityLabel}
          </span>
        </Link>

        {/* Tablet & Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-8">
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
          {/* Segmented EN | हिं Pill */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-md border border-sand bg-cream p-0.5"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={!isHindi}
              className={`min-h-[42px] px-2.5 rounded text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                !isHindi ? 'bg-ivory text-ink shadow-xs' : 'text-ink-subtle hover:text-ink'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('hi')}
              aria-pressed={isHindi}
              className={`min-h-[42px] px-2.5 rounded text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                isHindi ? 'bg-ivory text-ink shadow-xs' : 'text-ink-subtle hover:text-ink'
              }`}
            >
              हिं
            </button>
          </div>

          <button
            type="button"
            onClick={() => openEnquiryModal('Custom')}
            className="inline-flex items-center justify-center min-h-[48px] px-4 sm:px-5 rounded-md bg-gold text-white font-medium text-sm sm:text-base hover:bg-gold-hover hover:shadow-sm active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            {t('nav.getQuote')}
          </button>
        </div>
      </div>
    </header>
  );
}
