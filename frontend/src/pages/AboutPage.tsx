import { ArrowRight, Camera, Clock, Film, Heart, MessageCircle, Quote } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { MotionReveal } from '../components/MotionReveal';
import { OptimizedImage } from '../components/OptimizedImage';
import { SeoHead } from '../components/SeoHead';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { usePublicData } from '../context/PublicDataContext';

const APPROACH_ICONS = [Camera, Film, Clock, Heart];

export function AboutPage() {
  const { t, i18n } = useTranslation();
  const { siteConfig, aboutContent, testimonials } = usePublicData();
  const { openEnquiryModal } = useEnquiryModal();
  const isHindi = i18n.language === 'hi';

  const heroTitle = isHindi ? aboutContent.headlineHi : aboutContent.headline;
  const tagline = isHindi
    ? aboutContent.taglineHi || t('about.subtitle')
    : aboutContent.tagline || t('about.subtitle');
  const whyTitle = isHindi
    ? aboutContent.whyTitleHi || 'हम यह काम क्यों करते हैं'
    : aboutContent.whyTitle || 'Why We Love What We Do';
  const whyBody = isHindi
    ? aboutContent.whyBodyHi || aboutContent.storyParagraphsHi[0]
    : aboutContent.whyBody || aboutContent.storyParagraphs[0];
  const slices = aboutContent.storySlices ?? [];
  const approachTitle = isHindi
    ? aboutContent.approachTitleHi
    : aboutContent.approachTitle;
  const approachPoints = isHindi
    ? aboutContent.approachPointsHi
    : aboutContent.approachPoints;
  const closingLine = isHindi
    ? aboutContent.closingLineHi || t('home.ctaTitle')
    : aboutContent.closingLine || t('home.ctaTitle');

  const featuredTestimonial =
    testimonials.find((item) => item.enabled) ?? testimonials[0] ?? null;

  const waHref = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    t('common.whatsappDefaultMsg')
  );

  return (
    <div className="bg-ivory">
      <SeoHead
        title={`${t('about.title')} — ${isHindi ? siteConfig.agencyNameHi : siteConfig.agencyName}`}
        description={tagline}
      />

      {/* 1. Hero Banner */}
      <section className="relative py-24 sm:py-32 bg-ink text-ivory overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src={aboutContent.heroImageUrl || siteConfig.heroImageUrl}
            alt={heroTitle}
            priority
            sizes="100vw"
            aspectClassName="w-full h-full"
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/50 to-ink/35" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-gold-soft font-semibold">
            {isHindi ? siteConfig.cityHi : siteConfig.city}
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-medium text-ivory leading-tight">
            {heroTitle}
          </h1>
          <div className="w-14 h-px bg-gold-light mx-auto my-5 opacity-80" />
          <p className="text-base sm:text-xl text-ivory/90 max-w-2xl mx-auto leading-relaxed">
            {tagline}
          </p>
        </div>
      </section>

      {/* 2. "Why We Love What We Do" */}
      <section className="py-16 sm:py-24 border-b border-beige">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <MotionReveal>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-ink">
              {whyTitle}
            </h2>
            <div className="w-10 h-px bg-gold/60 mx-auto my-5" />
            <p className="text-lg sm:text-xl text-ink-muted leading-relaxed">
              {whyBody}
            </p>
          </MotionReveal>
        </div>
      </section>

      {/* 3. "Our Story in Slices" — Full-bleed photos on phone, alternating rows on tablet/desktop */}
      {slices.length > 0 && (
        <section className="py-16 sm:py-24 bg-cream border-b border-beige">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
              <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-gold font-semibold">
                {t('home.introEyebrow')}
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-ink">
                {t('about.storySlicesHeading')}
              </h2>
            </div>

            <div className="space-y-14 sm:space-y-20">
              {slices.map((slice, idx) => {
                const isEven = idx % 2 === 1;
                const sliceTitle = isHindi ? slice.titleHi : slice.title;
                const sliceText = isHindi ? slice.textHi : slice.text;
                const chapterNum = String(idx + 1).padStart(2, '0');

                return (
                  <MotionReveal key={slice.id} delay={idx * 0.04}>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-12 items-center">
                      <div
                        className={`md:col-span-6 -mx-4 sm:mx-0 ${
                          isEven ? 'md:order-2' : 'md:order-1'
                        }`}
                      >
                        <div className="group aspect-[4/3] sm:rounded-2xl overflow-hidden border-y sm:border border-beige bg-beige shadow-sm">
                          <OptimizedImage
                            src={slice.imageUrl}
                            alt={slice.imageAlt || sliceTitle}
                            sizes="(max-width: 768px) 100vw, 50vw"
                            aspectClassName="w-full h-full"
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                          />
                        </div>
                      </div>

                      <div
                        className={`md:col-span-6 ${
                          isEven ? 'md:order-1' : 'md:order-2'
                        }`}
                      >
                        <span className="font-serif text-xl italic text-gold font-medium">
                          {chapterNum}
                        </span>
                        <h3 className="mt-1 font-serif text-2xl sm:text-4xl font-semibold text-ink">
                          {sliceTitle}
                        </h3>
                        <p className="mt-3 text-base sm:text-lg text-ink-muted leading-relaxed">
                          {sliceText}
                        </p>
                      </div>
                    </div>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 4. One Large Client Testimonial Pull-Quote */}
      {featuredTestimonial && (
        <section className="py-16 sm:py-24 bg-ivory border-b border-beige">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <MotionReveal>
              <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-gold font-semibold">
                {t('about.testimonialEyebrow')}
              </p>
              <Quote className="w-10 h-10 text-gold/55 mx-auto mt-5 mb-4" />
              <blockquote className="font-serif text-2xl sm:text-4xl font-normal italic text-ink leading-snug">
                &ldquo;
                {isHindi ? featuredTestimonial.quoteHi : featuredTestimonial.quote}
                &rdquo;
              </blockquote>
              <div className="w-10 h-px bg-gold/50 mx-auto my-6" />
              <p className="font-semibold text-base text-ink">
                {featuredTestimonial.clientName}
              </p>
              <p className="text-sm text-ink-subtle mt-0.5">
                {featuredTestimonial.eventType} • {featuredTestimonial.location}
              </p>
            </MotionReveal>
          </div>
        </section>
      )}

      {/* 5. Meet the Team */}
      <section className="py-16 sm:py-24 bg-cream border-b border-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-ink">
              {t('about.teamHeading')}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {aboutContent.teamMembers.map((member, idx) => (
              <MotionReveal key={member.id} delay={idx * 0.05}>
                <div className="group h-full bg-ivory border border-beige rounded-2xl overflow-hidden flex flex-col shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                  <div className="aspect-[4/3] overflow-hidden">
                    <OptimizedImage
                      src={member.photoUrl}
                      alt={member.name}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      aspectClassName="w-full h-full"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                  </div>
                  <div className="p-6 flex-1">
                    <h3 className="font-serif text-2xl font-semibold text-ink">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm font-semibold uppercase tracking-wider text-gold">
                      {isHindi ? member.roleHi : member.role}
                    </p>
                    <p className="mt-3 text-base text-ink-muted leading-relaxed">
                      {isHindi ? member.bioHi : member.bio}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our Creative Approach + Link to Services */}
      <section className="py-16 sm:py-24 bg-ivory border-b border-beige">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-gold font-semibold">
                {t('about.approachHeading')}
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-ink">
                {approachTitle}
              </h2>
            </div>
            <Link
              to="/services"
              className="min-h-[48px] px-5 rounded-md border border-sand bg-cream text-ink font-medium inline-flex items-center justify-center gap-2 hover:border-gold transition-colors self-start sm:self-auto"
            >
              {t('about.servicesLinkCta')}
              <ArrowRight className="w-4 h-4 text-gold" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {approachPoints.slice(0, 4).map((point, idx) => {
              const Icon = APPROACH_ICONS[idx % APPROACH_ICONS.length];
              return (
                <MotionReveal key={idx} delay={idx * 0.04}>
                  <div className="h-full bg-cream border border-beige rounded-2xl p-6 flex items-start gap-4 hover:border-gold/60 transition-colors">
                    <div className="w-11 h-11 rounded-lg bg-gold-soft flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-gold-hover" />
                    </div>
                    <p className="text-base sm:text-lg text-ink leading-relaxed">
                      {point}
                    </p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Warm Closing Block */}
      <section className="py-16 sm:py-24 bg-beige/60 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <MotionReveal>
            <p className="font-serif text-2xl sm:text-4xl font-medium text-ink leading-snug">
              {closingLine}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openEnquiryModal({ package: 'Custom' })}
                className="w-full sm:w-auto min-h-[52px] px-7 rounded-md bg-gold text-white font-medium text-base hover:bg-gold-hover hover:shadow-sm active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {t('nav.getQuote')}
                <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[52px] px-7 rounded-md bg-whatsapp text-white font-medium text-base hover:bg-whatsapp-hover hover:shadow-sm active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                {t('servicesPage.whatsappUs')}
              </a>
            </div>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
