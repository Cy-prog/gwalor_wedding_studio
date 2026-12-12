import { MessageCircle, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { buildTelUrl, buildWhatsAppUrl } from '../config/siteConfig';
import { useSiteConfig } from '../context/SiteConfigContext';

export function FloatingWhatsApp() {
  const { t } = useTranslation();
  const { siteConfig } = useSiteConfig();

  const waHref = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    t('common.whatsappDefaultMsg')
  );
  const telHref = buildTelUrl(siteConfig.phone);

  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-20 md:bottom-5 right-4 sm:right-5 z-40 flex flex-col items-end gap-2.5"
    >
      <a
        href={telHref}
        aria-label={t('common.callNow')}
        className="inline-flex items-center justify-center gap-2 min-h-[48px] min-w-[48px] sm:px-4 rounded-full bg-ivory/95 backdrop-blur-sm text-ink border border-sand font-medium text-sm sm:text-base shadow-md hover:border-gold hover:-translate-y-0.5 transition-all"
      >
        <Phone className="w-5 h-5 text-gold shrink-0" />
        <span className="hidden sm:inline">{t('common.callNow')}</span>
      </a>

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('common.whatsappChat')}
        className="inline-flex items-center justify-center gap-2.5 min-h-[52px] min-w-[52px] sm:px-5 rounded-full bg-whatsapp text-white font-medium text-sm sm:text-base shadow-lg hover:bg-whatsapp-hover hover:-translate-y-0.5 transition-all"
      >
        <MessageCircle className="w-6 h-6 shrink-0" />
        <span className="hidden sm:inline">{t('common.whatsappChat')}</span>
      </a>
    </div>
  );
}
