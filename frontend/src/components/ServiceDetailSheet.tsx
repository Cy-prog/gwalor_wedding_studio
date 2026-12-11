import { MessageCircle, X } from 'lucide-react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import type { ServiceItem } from '../types';
import { LiteVideoEmbed } from './LiteVideoEmbed';
import { OptimizedImage } from './OptimizedImage';

interface ServiceDetailSheetProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export function ServiceDetailSheet({ service, onClose }: ServiceDetailSheetProps) {
  const { t, i18n } = useTranslation();
  const { siteConfig } = useSiteConfig();
  const { openEnquiryModal } = useEnquiryModal();
  const isHindi = i18n.language === 'hi';

  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [service, onClose]);

  if (!service) return null;

  const title = isHindi ? service.nameHi : service.name;
  const description = isHindi ? service.descriptionHi : service.description;
  const samplePhotos = (service.samplePhotos ?? []).slice(0, 3);
  const waHref = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    `Namaste! We would like to enquire about ${service.name} for an upcoming wedding in Gwalior.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-sheet-title"
      className="fixed inset-0 z-50 bg-ink/55 backdrop-blur-xs flex items-end md:items-stretch md:justify-end"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full md:w-[480px] bg-ivory border-t md:border-t-0 md:border-l border-beige rounded-t-2xl md:rounded-none md:rounded-l-2xl max-h-[88vh] md:max-h-none md:h-full overflow-y-auto shadow-2xl flex flex-col"
      >
        {/* Mobile Drag Handle */}
        <div className="pt-3 pb-1 flex justify-center md:hidden">
          <div className="w-12 h-1.5 rounded-full bg-sand" />
        </div>

        {/* Larger Cover Photo */}
        <div className="relative aspect-[16/10] w-full shrink-0 bg-beige">
          {service.imageUrl && (
            <OptimizedImage
              src={service.imageUrl}
              alt={title}
              sizes="(max-width: 768px) 100vw, 480px"
              aspectClassName="w-full h-full"
              className="w-full h-full object-cover"
            />
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={t('servicesPage.closePanel')}
            className="absolute top-3 right-3 min-h-[48px] min-w-[48px] rounded-full bg-ink/75 text-ivory hover:bg-ink inline-flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-7 space-y-6 flex-1">
          <div>
            <h2
              id="service-sheet-title"
              className="font-serif text-3xl sm:text-4xl font-semibold text-ink"
            >
              {title}
            </h2>
            <p className="mt-3 text-base text-ink-muted leading-relaxed">{description}</p>
          </div>

          {/* 3 Sample Photos or Video */}
          {service.sampleVideoUrl ? (
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-gold font-semibold mb-2.5">
                {t('servicesPage.sampleWork')}
              </p>
              <LiteVideoEmbed
                url={service.sampleVideoUrl}
                title={title}
                posterUrl={service.imageUrl}
              />
            </div>
          ) : (
            samplePhotos.length > 0 && (
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-gold font-semibold mb-2.5">
                  {t('servicesPage.sampleWork')}
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  {samplePhotos.map((photoUrl, idx) => (
                    <div
                      key={idx}
                      className="aspect-square rounded-lg overflow-hidden border border-beige bg-beige"
                    >
                      <OptimizedImage
                        src={photoUrl}
                        alt={`${title} sample ${idx + 1}`}
                        sizes="150px"
                        aspectClassName="w-full h-full"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )
          )}

          {/* Two Action Buttons */}
          <div className="pt-2 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                openEnquiryModal({ package: 'Custom', service: service.name });
              }}
              className="w-full min-h-[50px] px-5 rounded-md bg-gold text-white font-medium text-base hover:bg-gold-hover transition-colors cursor-pointer"
            >
              {t('servicesPage.enquireAboutService')}
            </button>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[50px] px-5 rounded-md bg-whatsapp text-white font-medium text-base hover:bg-whatsapp-hover transition-colors inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              {t('servicesPage.whatsappUs')}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
