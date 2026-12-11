import { ArrowRight, Check, HelpCircle, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { MotionReveal } from '../components/MotionReveal';
import { SeoHead } from '../components/SeoHead';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { usePublicData } from '../context/PublicDataContext';

export function PackagesPage() {
  const { t, i18n } = useTranslation();
  const { packages: rawPackages } = usePublicData();
  const { openEnquiryModal } = useEnquiryModal();
  const isHindi = i18n.language === 'hi';

  const packages = [...rawPackages].sort((a, b) => a.sortOrder - b.sortOrder);
  const faqs = t('packages.faqs', { returnObjects: true }) as { q: string; a: string }[];

  return (
    <div className="bg-ivory">
      <SeoHead
        title={t('packages.title')}
        description={t('packages.subtitle')}
      />

      {/* Header */}
      <section className="py-14 sm:py-20 bg-cream border-b border-beige">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-gold font-semibold">
            {t('home.packagesEyebrow')}
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-medium text-ink">
            {t('packages.title')}
          </h1>
          <p className="mt-4 text-lg text-ink-muted leading-relaxed">
            {t('packages.subtitle')}
          </p>
        </div>
      </section>

      {/* 3-Step Booking Clarity Strip */}
      <section className="py-10 bg-ivory border-b border-beige">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-6">
            {t('packages.howItWorksTitle')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              { title: t('packages.step1Title'), desc: t('packages.step1Desc') },
              { title: t('packages.step2Title'), desc: t('packages.step2Desc') },
              { title: t('packages.step3Title'), desc: t('packages.step3Desc') },
            ].map((step) => (
              <div
                key={step.title}
                className="rounded-xl bg-cream/70 border border-beige p-5 text-center sm:text-left"
              >
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  {step.title}
                </h2>
                <p className="mt-1.5 text-sm sm:text-base text-ink-muted leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Four Packages */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {packages.map((pkg, idx) => {
              const name = isHindi ? pkg.nameHi : pkg.name;
              const tagline = isHindi ? pkg.taglineHi : pkg.tagline;
              const description = isHindi ? pkg.descriptionHi : pkg.description;
              const inclusions = isHindi ? pkg.inclusionsHi : pkg.inclusions;
              const pricingLabel = isHindi ? pkg.pricingLabelHi : pkg.pricingLabel;
              const bestForText = t(`packages.bestFor.${pkg.tier}`, { defaultValue: '' });

              return (
                <MotionReveal key={pkg.id} delay={idx * 0.05} className="h-full">
                  <div
                    className={`h-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-shadow ${
                      pkg.highlighted
                        ? 'bg-cream border-2 border-gold shadow-lg'
                        : 'bg-cream/65 border border-beige hover:border-sand'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h2 className="font-serif text-3xl font-semibold text-ink">
                            {name}
                          </h2>
                          <p className="mt-1 text-sm font-medium text-ink-subtle">
                            {tagline}
                          </p>
                        </div>
                        {pkg.highlighted && (
                          <span className="inline-flex items-center gap-1 text-xs uppercase tracking-wider px-2.5 py-1 rounded-full bg-gold text-white font-semibold shrink-0">
                            <Sparkles className="w-3 h-3" />
                            {t('common.popular')}
                          </span>
                        )}
                      </div>

                      <div className="mt-4 pb-4 border-b border-beige flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-block text-sm font-semibold text-gold-hover bg-gold-soft px-3.5 py-1.5 rounded-md">
                          {pricingLabel}
                        </span>
                      </div>

                      {bestForText && (
                        <div className="mt-4 p-3 rounded-lg bg-ivory/90 border border-beige/80">
                          <p className="text-[11px] uppercase tracking-[0.15em] text-gold font-semibold">
                            {t('packages.bestForLabel')}
                          </p>
                          <p className="mt-0.5 text-sm font-medium text-ink">
                            {bestForText}
                          </p>
                        </div>
                      )}

                      <p className="mt-4 text-base text-ink-muted leading-relaxed">
                        {description}
                      </p>

                      <div className="mt-5">
                        <p className="text-xs uppercase tracking-[0.16em] text-ink-subtle font-semibold mb-3">
                          {t('packages.inclusionsHeading')}
                        </p>
                        <ul className="space-y-2.5 text-base text-ink">
                          {inclusions.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <Check className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => openEnquiryModal(pkg.tier)}
                      className={`mt-8 w-full min-h-[50px] px-4 rounded-md font-medium text-base transition-colors cursor-pointer ${
                        pkg.highlighted
                          ? 'bg-gold text-white hover:bg-gold-hover'
                          : 'bg-ivory border border-sand text-ink hover:border-gold'
                      }`}
                    >
                      {t('common.enquireFor', { name })}
                    </button>
                  </div>
                </MotionReveal>
              );
            })}
          </div>

          <p className="mt-8 text-center text-sm sm:text-base text-ink-subtle max-w-2xl mx-auto">
            {t('packages.noPricingNote')}
          </p>
        </div>
      </section>

      {/* Simple Family FAQ */}
      <section className="py-12 sm:py-16 bg-cream/60 border-t border-beige">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink text-center mb-8">
            {t('packages.faqTitle')}
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl bg-ivory border border-beige p-5 sm:p-6"
              >
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ink flex items-start gap-2.5">
                  <HelpCircle className="w-5 h-5 text-gold shrink-0 mt-1" />
                  <span>{faq.q}</span>
                </h3>
                <p className="mt-2 text-base text-ink-muted leading-relaxed pl-7">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Request a Custom Quote Banner */}
      <section className="py-14 sm:py-20 bg-cream border-t border-beige">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <MotionReveal>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
              {t('packages.customTitle')}
            </h2>
            <p className="mt-3 text-lg text-ink-muted">{t('packages.customSubtitle')}</p>
            <button
              type="button"
              onClick={() => openEnquiryModal('Custom')}
              className="mt-7 min-h-[52px] px-7 rounded-md bg-gold text-white font-medium text-base hover:bg-gold-hover transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {t('common.requestCustomQuote')}
              <ArrowRight className="w-5 h-5" />
            </button>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
