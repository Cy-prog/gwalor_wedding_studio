import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EnquiryForm } from '../components/EnquiryForm';
import { MotionReveal } from '../components/MotionReveal';
import { SeoHead } from '../components/SeoHead';
import { buildTelUrl, buildWhatsAppUrl } from '../config/siteConfig';
import { useSiteConfig } from '../context/SiteConfigContext';

export function ContactPage() {
  const { t, i18n } = useTranslation();
  const { siteConfig } = useSiteConfig();
  const isHindi = i18n.language === 'hi';

  const address = isHindi ? siteConfig.addressHi : siteConfig.address;
  const whatsappHref = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    t('common.whatsappDefaultMsg')
  );

  return (
    <div className="bg-ivory">
      <SeoHead
        title={t('contact.title')}
        description={t('contact.subtitle')}
        includeLocalBusinessSchema
      />
      {/* Page Header */}
      <section className="py-14 sm:py-20 bg-cream border-b border-beige">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-gold font-semibold">
            {isHindi ? siteConfig.cityHi : siteConfig.city}
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-medium text-ink">
            {t('contact.title')}
          </h1>
          <p className="mt-4 text-lg text-ink-muted">{t('contact.subtitle')}</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Direct Contact + Map */}
          <div className="lg:col-span-5 space-y-6">
            <MotionReveal>
              <div className="bg-cream border border-beige rounded-xl p-6 sm:p-8 space-y-6">
                <h2 className="font-serif text-3xl font-semibold text-ink">
                  {t('contact.directContactHeading')}
                </h2>

                {/* Tap to Call */}
                <a
                  href={buildTelUrl(siteConfig.phone)}
                  className="flex items-start gap-4 p-4 rounded-lg bg-ivory border border-beige hover:border-gold transition-colors min-h-[64px]"
                >
                  <div className="w-11 h-11 rounded-md bg-gold-soft flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-gold-hover" />
                  </div>
                  <div>
                    <p className="text-sm text-ink-subtle font-medium">
                      {t('contact.phoneLabel')}
                    </p>
                    <p className="text-lg font-semibold text-ink mt-0.5">
                      {siteConfig.phone}
                    </p>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-lg bg-whatsapp text-white hover:bg-whatsapp-hover transition-colors min-h-[64px]"
                >
                  <div className="w-11 h-11 rounded-md bg-white/15 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-white/85 font-medium">
                      {t('contact.whatsappLabel')}
                    </p>
                    <p className="text-lg font-semibold mt-0.5">
                      {t('common.whatsappChat')}
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-4 p-4 rounded-lg bg-ivory border border-beige hover:border-gold transition-colors min-h-[64px]"
                >
                  <div className="w-11 h-11 rounded-md bg-gold-soft flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-gold-hover" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-ink-subtle font-medium">
                      {t('contact.emailLabel')}
                    </p>
                    <p className="text-base font-medium text-ink mt-0.5 break-all">
                      {siteConfig.email}
                    </p>
                  </div>
                </a>

                {/* Studio Address */}
                <div className="p-4 rounded-lg bg-ivory border border-beige">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-md bg-gold-soft flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-gold-hover" />
                    </div>
                    <div>
                      <p className="text-sm text-ink-subtle font-medium">
                        {t('contact.addressLabel')}
                      </p>
                      <p className="text-base text-ink mt-1 leading-relaxed">{address}</p>
                      <a
                        href={siteConfig.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-hover hover:underline min-h-[36px]"
                      >
                        {t('contact.openInMaps')}
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </MotionReveal>

            {/* Google Map Embed */}
            <MotionReveal delay={0.08}>
              <div className="rounded-xl overflow-hidden border border-beige bg-cream aspect-[4/3]">
                <iframe
                  title="Studio location in Gwalior on Google Maps"
                  src={siteConfig.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              </div>
            </MotionReveal>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <MotionReveal delay={0.05}>
              <div className="bg-cream border border-beige rounded-xl p-6 sm:p-8">
                <h2 className="font-serif text-3xl font-semibold text-ink">
                  {t('contact.formHeading')}
                </h2>
                <p className="mt-2 text-base text-ink-muted">
                  {t('enquiry.modalSubtitle')}
                </p>
                <div className="mt-6">
                  <EnquiryForm initialPackage="Custom" />
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
