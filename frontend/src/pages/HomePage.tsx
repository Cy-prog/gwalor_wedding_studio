import { ArrowRight, Check, MessageCircle, Quote } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { MotionReveal } from '../components/MotionReveal';
import { OptimizedImage } from '../components/OptimizedImage';
import { SeoHead } from '../components/SeoHead';
import { ServiceDetailSheet } from '../components/ServiceDetailSheet';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { usePublicData } from '../context/PublicDataContext';
import type { ServiceItem } from '../types';

export function HomePage() {
  const { t, i18n } = useTranslation();
  const {
    siteConfig,
    services,
    packages: rawPackages,
    stories,
    testimonials: rawTestimonials,
  } = usePublicData();
  const { openEnquiryModal } = useEnquiryModal();
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const isHindi = i18n.language === 'hi';

  const enabledServices = services
    .filter((s) => s.enabled)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const featuredStories = stories.filter((s) => s.featured).slice(0, 3);
  const packages = [...rawPackages].sort((a, b) => a.sortOrder - b.sortOrder);
  const testimonials = rawTestimonials
    .filter((item) => item.enabled)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const whatsappHref = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    t('common.whatsappDefaultMsg')
  );

  return (
    <div>
      <SeoHead
        title={`${isHindi ? siteConfig.agencyNameHi : siteConfig.agencyName} — ${isHindi ? siteConfig.taglineHi : siteConfig.tagline}`}
        description={t('home.heroSubtitle')}
        includeLocalBusinessSchema
      />
      {/* 1. Hero Section */}
      <section className="relative min-h-[78vh] sm:min-h-[84vh] flex items-center bg-ink text-ivory overflow-hidden">
        {siteConfig.heroMediaType === 'video' && siteConfig.heroVideoUrl ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={siteConfig.heroPosterUrl || siteConfig.heroImageUrl}
            className="absolute inset-0 w-full h-full object-cover opacity-70"
          >
            <source src={siteConfig.heroVideoUrl} type="video/mp4" />
          </video>
        ) : (
          <div className="absolute inset-0">
            <OptimizedImage
              src={siteConfig.heroImageUrl}
              alt={isHindi ? siteConfig.taglineHi : siteConfig.tagline}
              priority
              sizes="100vw"
              aspectClassName="w-full h-full"
              className="w-full h-full object-cover opacity-75"
            />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/45 to-ink/30" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 w-full">
          <div className="max-w-3xl">
            <p className="text-sm sm:text-base uppercase tracking-[0.2em] text-gold-soft font-medium">
              {t('home.heroEyebrow')}
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-6xl lg:text-7xl font-medium leading-[1.1] text-ivory">
              {t('home.heroTitle')}
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-ivory/90 max-w-2xl leading-relaxed">
              {t('home.heroSubtitle')}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                onClick={() => openEnquiryModal('Custom')}
                className="min-h-[52px] px-7 rounded-md bg-gold text-white font-medium text-base hover:bg-gold-hover transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {t('nav.getQuote')}
                <ArrowRight className="w-5 h-5" />
              </button>
              <Link
                to="/stories"
                className="min-h-[52px] px-7 rounded-md bg-ivory/95 text-ink font-medium text-base hover:bg-ivory transition-colors inline-flex items-center justify-center"
              >
                {t('common.exploreStories')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Calm Trust Strip + Short Agency Intro */}
      <section className="bg-cream border-b border-beige py-4 px-4">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm tracking-wide text-ink-muted font-medium text-center">
          <span>{isHindi ? 'ग्वालियर • चंबल • डेस्टिनेशन वेडिंग' : 'Gwalior • Chambal • Destination Weddings'}</span>
          <span className="hidden sm:inline text-gold">•</span>
          <span>{isHindi ? 'सरल व्यक्तिगत कोटेशन' : 'Personalised Written Quotations'}</span>
          <span className="hidden sm:inline text-gold">•</span>
          <span>{isHindi ? 'हिंदी और अंग्रेज़ी सहायता' : 'English & हिन्दी Support'}</span>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-ivory border-b border-beige">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <MotionReveal>
            <p className="text-sm uppercase tracking-[0.2em] text-gold font-semibold">
              {t('home.introEyebrow')}
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium text-ink leading-tight">
              {t('home.introTitle')}
            </h2>
            <p className="mt-6 text-lg text-ink-muted leading-relaxed">
              {t('home.introBody')}
            </p>
            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-md border border-sand bg-cream text-ink font-medium hover:border-gold transition-colors"
              >
                {t('home.introCta')}
                <ArrowRight className="w-4 h-4 text-gold" />
              </Link>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* 3. Services Preview Grid (Image Tiles + Link to /services) */}
      <section className="py-16 sm:py-24 bg-cream border-b border-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <MotionReveal className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.2em] text-gold font-semibold">
                {t('home.servicesEyebrow')}
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-ink">
                {t('home.servicesTitle')}
              </h2>
              <p className="mt-3 text-base sm:text-lg text-ink-muted">
                {t('home.servicesSubtitle')}
              </p>
            </MotionReveal>
            <Link
              to="/services"
              className="min-h-[48px] px-5 rounded-md border border-sand bg-ivory text-ink font-medium inline-flex items-center justify-center gap-2 hover:border-gold transition-colors self-start md:self-auto"
            >
              {t('common.viewAllServices')}
              <ArrowRight className="w-4 h-4 text-gold" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
            {enabledServices.slice(0, 4).map((service, index) => {
              const name = isHindi ? service.nameHi : service.name;
              const shortDesc = isHindi
                ? service.shortDescriptionHi || service.descriptionHi
                : service.shortDescription || service.description;

              return (
                <MotionReveal key={service.id} delay={Math.min(index * 0.03, 0.2)}>
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="group relative w-full aspect-[3/4] rounded-xl overflow-hidden border border-beige bg-ink text-left cursor-pointer"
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
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ivory leading-snug">
                        {name}
                      </h3>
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

      {/* 4. Featured Wedding Stories */}
      <section className="py-16 sm:py-24 bg-ivory border-b border-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <MotionReveal className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.2em] text-gold font-semibold">
                {t('home.storiesEyebrow')}
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-ink">
                {t('home.storiesTitle')}
              </h2>
              <p className="mt-3 text-base sm:text-lg text-ink-muted">
                {t('home.storiesSubtitle')}
              </p>
            </MotionReveal>
            <Link
              to="/stories"
              className="min-h-[48px] px-5 rounded-md border border-sand bg-cream text-ink font-medium inline-flex items-center justify-center gap-2 hover:border-gold transition-colors self-start md:self-auto"
            >
              {t('common.viewAllStories')}
              <ArrowRight className="w-4 h-4 text-gold" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredStories.map((story, idx) => (
              <MotionReveal key={story.id} delay={idx * 0.06}>
                <Link
                  to={`/stories/${story.slug}`}
                  className="group block bg-cream border border-beige rounded-lg overflow-hidden hover:border-gold transition-colors h-full"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <OptimizedImage
                      src={story.coverImageUrl}
                      alt={story.coverImageAlt}
                      aspectClassName="w-full h-full"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-semibold">
                      {t(`stories.categories.${story.category}`)} •{' '}
                      {isHindi ? story.locationHi : story.location}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-ink group-hover:text-gold transition-colors">
                      {isHindi ? story.titleHi : story.title}
                    </h3>
                    <p className="mt-2 text-base text-ink-muted line-clamp-3">
                      {isHindi ? story.summaryHi : story.summary}
                    </p>
                  </div>
                </Link>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Package Teaser */}
      <section className="py-16 sm:py-24 bg-cream border-b border-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <MotionReveal>
              <p className="text-sm uppercase tracking-[0.2em] text-gold font-semibold">
                {t('home.packagesEyebrow')}
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-ink">
                {t('home.packagesTitle')}
              </h2>
              <p className="mt-3 text-base sm:text-lg text-ink-muted">
                {t('home.packagesSubtitle')}
              </p>
            </MotionReveal>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg, idx) => {
              const name = isHindi ? pkg.nameHi : pkg.name;
              const tagline = isHindi ? pkg.taglineHi : pkg.tagline;
              const inclusions = isHindi ? pkg.inclusionsHi : pkg.inclusions;
              const pricingLabel = isHindi ? pkg.pricingLabelHi : pkg.pricingLabel;

              return (
                <MotionReveal key={pkg.id} delay={idx * 0.05}>
                  <div
                    className={`h-full rounded-lg p-6 flex flex-col justify-between border ${
                      pkg.highlighted
                        ? 'bg-ivory border-2 border-gold shadow-md'
                        : 'bg-ivory border-beige'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif text-3xl font-semibold text-ink">{name}</h3>
                        {pkg.highlighted && (
                          <span className="text-xs uppercase tracking-wider px-2.5 py-1 rounded-full bg-gold-soft text-ink font-semibold">
                            {t('common.popular')}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-ink-subtle font-medium">{tagline}</p>
                      <p className="mt-3 inline-block text-sm font-semibold text-gold-hover bg-gold-soft/60 px-3 py-1 rounded-md">
                        {pricingLabel}
                      </p>

                      <ul className="mt-5 space-y-2.5 text-base text-ink-muted">
                        {inclusions.slice(0, 4).map((inc) => (
                          <li key={inc} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-gold shrink-0 mt-1" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => openEnquiryModal(pkg.tier)}
                      className={`mt-6 w-full min-h-[48px] px-4 rounded-md font-medium text-base transition-colors cursor-pointer ${
                        pkg.highlighted
                          ? 'bg-gold text-white hover:bg-gold-hover'
                          : 'border border-sand bg-cream text-ink hover:border-gold'
                      }`}
                    >
                      {t('common.enquireFor', { name })}
                    </button>
                  </div>
                </MotionReveal>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/packages"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-md border border-sand bg-ivory text-ink font-medium hover:border-gold transition-colors"
            >
              {t('common.viewAllPackages')}
              <ArrowRight className="w-4 h-4 text-gold" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Testimonials Section */}
      <section className="py-16 sm:py-24 bg-ivory border-b border-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <MotionReveal>
              <p className="text-sm uppercase tracking-[0.2em] text-gold font-semibold">
                {t('home.testimonialsEyebrow')}
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-ink">
                {t('home.testimonialsTitle')}
              </h2>
            </MotionReveal>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item, idx) => (
              <MotionReveal key={item.id} delay={idx * 0.06}>
                <blockquote className="h-full bg-cream border border-beige rounded-lg p-7 flex flex-col justify-between">
                  <div>
                    <Quote className="w-7 h-7 text-gold/70 mb-4" />
                    <p className="text-base text-ink leading-relaxed">
                      &ldquo;{isHindi ? item.quoteHi : item.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-6 pt-4 border-t border-beige">
                    <p className="font-serif text-xl font-semibold text-ink">
                      {item.clientName}
                    </p>
                    <p className="text-sm text-ink-subtle">
                      {item.eventType} • {item.location}
                    </p>
                  </footer>
                </blockquote>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Strong Enquiry CTA */}
      <section className="py-16 sm:py-24 bg-beige/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <MotionReveal>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-ink">
              {t('home.ctaTitle')}
            </h2>
            <p className="mt-4 text-lg text-ink-muted max-w-2xl mx-auto">
              {t('home.ctaSubtitle')}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openEnquiryModal('Custom')}
                className="w-full sm:w-auto min-h-[52px] px-7 rounded-md bg-gold text-white font-medium text-base hover:bg-gold-hover transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {t('home.ctaQuoteBtn')}
                <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[52px] px-7 rounded-md bg-whatsapp text-white font-medium text-base hover:bg-whatsapp-hover transition-colors inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                {t('home.ctaWhatsappBtn')}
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
