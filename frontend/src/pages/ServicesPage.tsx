import { ArrowRight, Phone } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MotionReveal } from '../components/MotionReveal';
import { OptimizedImage } from '../components/OptimizedImage';
import { SeoHead } from '../components/SeoHead';
import { ServiceDetailSheet } from '../components/ServiceDetailSheet';
import { buildTelUrl } from '../config/siteConfig';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { usePublicData } from '../context/PublicDataContext';
import type { ServiceItem } from '../types';

export function ServicesPage() {
  const { t, i18n } = useTranslation();
  const { siteConfig, services } = usePublicData();
  const { openEnquiryModal } = useEnquiryModal();
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const isHindi = i18n.language === 'hi';

  const enabledServices = services
    .filter((s) => s.enabled)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <div className="bg-ivory">
      <SeoHead
        title={`${t('servicesPage.title')} — ${isHindi ? siteConfig.agencyNameHi : siteConfig.agencyName}`}
        description={t('servicesPage.subtitle')}
      />

      {/* Page Banner with Soft Dark Overlay */}
      <section className="relative py-20 sm:py-28 bg-ink text-ivory overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src={siteConfig.heroImageUrl}
            alt={t('servicesPage.title')}
            priority
            sizes="100vw"
            aspectClassName="w-full h-full"
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-ink/55" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-gold-soft font-semibold">
            {t('home.servicesEyebrow')}
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-medium text-ivory">
            {t('servicesPage.title')}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-ivory/90 max-w-2xl mx-auto">
            {t('servicesPage.subtitle')}
          </p>
        </div>
      </section>

      {/* Responsive Image Tile Grid: 2 cols phone, 3 tablet portrait, 4 tablet landscape/desktop */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {enabledServices.map((service, idx) => {
              const name = isHindi ? service.nameHi : service.name;
              const shortDesc = isHindi
                ? service.shortDescriptionHi || service.descriptionHi
                : service.shortDescription || service.description;

              return (
                <MotionReveal key={service.id} delay={Math.min(idx * 0.03, 0.2)}>
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="group relative w-full aspect-[3/4] rounded-xl overflow-hidden border border-beige bg-ink text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    {service.imageUrl && (
                      <OptimizedImage
                        src={service.imageUrl}
                        alt={name}
                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        aspectClassName="w-full h-full"
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
                      <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ivory leading-snug">
                        {name}
                      </h2>
                      <p className="mt-1 text-xs sm:text-sm text-ivory/85 line-clamp-2">
                        {shortDesc}
                      </p>
                    </div>
                  </button>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Closing Tagline Block (Opens 3-step Enquiry Sheet + Call Now) */}
      <section className="py-14 sm:py-20 bg-cream border-t border-beige">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <MotionReveal>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-ink">
              {t('servicesPage.closingTitle')}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-ink-muted">
              {t('servicesPage.closingSubtitle')}
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openEnquiryModal({ package: 'Custom' })}
                className="w-full sm:w-auto min-h-[52px] px-7 rounded-md bg-gold text-white font-medium text-base hover:bg-gold-hover transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {t('nav.getQuote')}
                <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href={buildTelUrl(siteConfig.phone)}
                className="w-full sm:w-auto min-h-[52px] px-7 rounded-md border border-sand bg-ivory text-ink font-medium text-base hover:border-gold transition-colors inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5 text-gold" />
                {t('common.callNow')}
              </a>
            </div>
          </MotionReveal>
        </div>
      </section>

      <ServiceDetailSheet
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </div>
  );
}
