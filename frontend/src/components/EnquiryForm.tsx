import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { normalizeIndianPhone, submitEnquiry } from '../api/client';
import { buildWhatsAppUrl } from '../config/siteConfig';
import type { EnquiryPackageOption } from '../context/EnquiryModalContext';
import { usePublicData } from '../context/PublicDataContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import type { ServiceItem } from '../types';

interface EnquiryFormProps {
  initialPackage?: EnquiryPackageOption;
  initialService?: string | null;
  services?: ServiceItem[];
  onClose?: () => void;
}

const PACKAGE_OPTIONS: EnquiryPackageOption[] = [
  'Silver',
  'Gold',
  'Platinum',
  'Diamond',
  'Custom',
];

export function EnquiryForm({
  initialPackage = 'Custom',
  initialService = null,
  services,
  onClose,
}: EnquiryFormProps) {
  const { t, i18n } = useTranslation();
  const { siteConfig } = useSiteConfig();
  const { services: publicServices } = usePublicData();
  const isHindi = i18n.language === 'hi';

  const enabledServices = (services ?? publicServices)
    .filter((s) => s.enabled)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedPackage, setSelectedPackage] =
    useState<EnquiryPackageOption>(initialPackage);
  const [weddingDate, setWeddingDate] = useState('');
  const [weddingLocation, setWeddingLocation] = useState('');
  const [numberOfEvents, setNumberOfEvents] = useState('2');
  const [servicesRequired, setServicesRequired] = useState<string[]>(
    initialService ? [initialService] : []
  );
  const [additionalRequirements, setAdditionalRequirements] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<{
    fullName?: string;
    phone?: string;
    email?: string;
    submit?: string;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  useEffect(() => {
    setSelectedPackage(initialPackage);
  }, [initialPackage]);

  useEffect(() => {
    if (initialService) {
      setServicesRequired((prev) =>
        prev.includes(initialService) ? prev : [...prev, initialService]
      );
    }
  }, [initialService]);

  const toggleService = (serviceName: string) => {
    setServicesRequired((prev) =>
      prev.includes(serviceName)
        ? prev.filter((item) => item !== serviceName)
        : [...prev, serviceName]
    );
  };

  const validateStep1 = (): boolean => {
    const nextErrors: typeof errors = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = t('enquiry.validation.nameRequired');
    }

    if (!normalizeIndianPhone(phone)) {
      nextErrors.phone = t('enquiry.validation.phoneInvalid');
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = t('enquiry.validation.emailInvalid');
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1) {
      if (!validateStep1()) return;
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      handleNext();
      return;
    }
    if (!validateStep1()) {
      setStep(1);
      return;
    }

    const normalizedPhone = normalizeIndianPhone(phone) ?? phone.trim();
    setIsSubmitting(true);
    setErrors({});

    try {
      const result = await submitEnquiry({
        fullName: fullName.trim(),
        phone: normalizedPhone,
        email: email.trim() || undefined,
        selectedPackage,
        weddingDate: weddingDate.trim() || undefined,
        weddingLocation: weddingLocation.trim() || undefined,
        numberOfEvents: numberOfEvents ? Number(numberOfEvents) : undefined,
        servicesRequired,
        additionalRequirements: additionalRequirements.trim() || undefined,
        honeypot,
      });

      setSubmittedCode(result.enquiryCode);
    } catch (err) {
      setErrors({
        submit:
          err instanceof Error
            ? err.message
            : 'Something went wrong. Please try again or reach out on WhatsApp.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedCode) {
    const waMessage = [
      `Namaste! I just submitted a wedding enquiry.`,
      `Enquiry ID: ${submittedCode}`,
      `Name: ${fullName.trim()}`,
      `Package: ${selectedPackage}`,
      servicesRequired.length > 0 ? `Services: ${servicesRequired.join(', ')}` : '',
      weddingDate.trim() ? `Wedding Date: ${weddingDate.trim()}` : '',
      weddingLocation.trim() ? `Venue/City: ${weddingLocation.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const waHref = buildWhatsAppUrl(siteConfig.whatsappNumber, waMessage);

    return (
      <div className="py-4 text-center">
        <div className="w-14 h-14 rounded-full bg-whatsapp/15 text-whatsapp mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="mt-4 font-serif text-3xl font-semibold text-ink">
          {t('enquiry.successTitle')}
        </h3>
        <p className="mt-2 text-base text-ink-muted">{t('enquiry.successSubtitle')}</p>
        <p className="mt-2 inline-block px-4 py-2 rounded-md bg-cream border border-gold font-mono text-lg font-semibold text-ink">
          {submittedCode}
        </p>
        <p className="mt-4 text-base text-ink-muted max-w-md mx-auto">
          {t('enquiry.successNote')}
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[48px] px-6 rounded-md bg-whatsapp text-white font-medium inline-flex items-center justify-center gap-2 hover:bg-whatsapp-hover transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            {t('enquiry.continueWhatsapp')}
          </a>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto min-h-[48px] px-5 rounded-md border border-sand bg-cream text-ink font-medium hover:border-gold transition-colors cursor-pointer"
            >
              {t('enquiry.close')}
            </button>
          )}
        </div>
      </div>
    );
  }

  const stepTitle =
    step === 1
      ? t('enquiry.step1Title')
      : step === 2
      ? t('enquiry.step2Title')
      : t('enquiry.step3Title');

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot field for spam bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* 3-Step Progress Bar */}
      <div>
        <div className="flex items-center justify-between text-sm font-medium text-ink-subtle mb-2">
          <span>{t('enquiry.stepOf', { current: step, total: 3 })}</span>
          <span className="text-ink font-semibold">{stepTitle}</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-colors ${
                s <= step ? 'bg-gold' : 'bg-beige'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Step 1: Contact & Package */}
      {step === 1 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="enq-name" className="block text-sm font-medium text-ink mb-1.5">
                {t('enquiry.fullName')} <span className="text-gold-hover">*</span>
              </label>
              <input
                id="enq-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={t('enquiry.fullNamePlaceholder')}
                className="w-full min-h-[48px] px-3.5 rounded-md border border-sand bg-ivory text-ink text-base focus:border-gold focus:outline-none"
              />
              {errors.fullName && (
                <p className="mt-1 text-sm text-red-700" role="alert">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="enq-phone" className="block text-sm font-medium text-ink mb-1.5">
                {t('enquiry.phone')} <span className="text-gold-hover">*</span>
              </label>
              <input
                id="enq-phone"
                type="tel"
                inputMode="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t('enquiry.phonePlaceholder')}
                className="w-full min-h-[48px] px-3.5 rounded-md border border-sand bg-ivory text-ink text-base focus:border-gold focus:outline-none"
              />
              {errors.phone && (
                <p className="mt-1 text-sm text-red-700" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="enq-email" className="block text-sm font-medium text-ink mb-1.5">
                {t('enquiry.email')}
              </label>
              <input
                id="enq-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('enquiry.emailPlaceholder')}
                className="w-full min-h-[48px] px-3.5 rounded-md border border-sand bg-ivory text-ink text-base focus:border-gold focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-700" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="enq-package" className="block text-sm font-medium text-ink mb-1.5">
                {t('enquiry.selectedPackage')}
              </label>
              <select
                id="enq-package"
                value={selectedPackage}
                onChange={(e) => setSelectedPackage(e.target.value as EnquiryPackageOption)}
                className="w-full min-h-[48px] px-3.5 rounded-md border border-sand bg-ivory text-ink text-base focus:border-gold focus:outline-none"
              >
                {PACKAGE_OPTIONS.map((pkg) => (
                  <option key={pkg} value={pkg}>
                    {pkg === 'Custom' ? t('enquiry.customPackage') : pkg}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Wedding Date & Venue */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="enq-date" className="block text-sm font-medium text-ink mb-1.5">
                {t('enquiry.weddingDate')}
              </label>
              <input
                id="enq-date"
                type="text"
                value={weddingDate}
                onChange={(e) => setWeddingDate(e.target.value)}
                placeholder="e.g. 24 Nov 2026"
                className="w-full min-h-[48px] px-3.5 rounded-md border border-sand bg-ivory text-ink text-base focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="enq-events" className="block text-sm font-medium text-ink mb-1.5">
                {t('enquiry.numberOfEvents')}
              </label>
              <select
                id="enq-events"
                value={numberOfEvents}
                onChange={(e) => setNumberOfEvents(e.target.value)}
                className="w-full min-h-[48px] px-3.5 rounded-md border border-sand bg-ivory text-ink text-base focus:border-gold focus:outline-none"
              >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5+</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="enq-location" className="block text-sm font-medium text-ink mb-1.5">
              {t('enquiry.weddingLocation')}
            </label>
            <input
              id="enq-location"
              type="text"
              value={weddingLocation}
              onChange={(e) => setWeddingLocation(e.target.value)}
              placeholder={t('enquiry.weddingLocationPlaceholder')}
              className="w-full min-h-[48px] px-3.5 rounded-md border border-sand bg-ivory text-ink text-base focus:border-gold focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* Step 3: Services & Additional Notes */}
      {step === 3 && (
        <div className="space-y-4">
          <div>
            <span className="block text-sm font-medium text-ink mb-2">
              {t('enquiry.servicesRequired')}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {enabledServices.map((srv) => {
                const label = isHindi ? srv.nameHi : srv.name;
                const checked = servicesRequired.includes(srv.name);
                return (
                  <label
                    key={srv.id}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-md border text-sm cursor-pointer transition-colors min-h-[48px] ${
                      checked
                        ? 'bg-gold-soft/70 border-gold text-ink font-medium'
                        : 'bg-cream/60 border-beige text-ink-muted hover:border-sand'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleService(srv.name)}
                      className="w-4 h-4 accent-[#8C672B] shrink-0"
                    />
                    <span>{label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="enq-notes" className="block text-sm font-medium text-ink mb-1.5">
              {t('enquiry.additionalRequirements')}
            </label>
            <textarea
              id="enq-notes"
              rows={3}
              value={additionalRequirements}
              onChange={(e) => setAdditionalRequirements(e.target.value)}
              placeholder={t('enquiry.additionalRequirementsPlaceholder')}
              className="w-full p-3.5 rounded-md border border-sand bg-ivory text-ink text-base focus:border-gold focus:outline-none"
            />
          </div>
        </div>
      )}

      {errors.submit && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md p-3" role="alert">
          {errors.submit}
        </p>
      )}

      {/* Navigation Controls */}
      <div className="flex items-center justify-between gap-3 pt-2">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => setStep((prev) => (prev === 3 ? 2 : 1))}
            className="min-h-[48px] px-5 rounded-md border border-sand bg-cream text-ink font-medium inline-flex items-center gap-2 hover:border-gold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('enquiry.backBtn')}
          </button>
        ) : (
          <span />
        )}

        {step < 3 ? (
          <button
            key="enquiry-next-btn"
            type="button"
            onClick={handleNext}
            className="min-h-[50px] px-7 rounded-md bg-gold text-white font-medium text-base hover:bg-gold-hover transition-colors inline-flex items-center justify-center gap-2 cursor-pointer ml-auto"
          >
            {t('enquiry.nextBtn')}
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            key="enquiry-submit-btn"
            type="submit"
            disabled={isSubmitting}
            className="min-h-[50px] px-7 rounded-md bg-gold text-white font-medium text-base hover:bg-gold-hover disabled:opacity-60 transition-colors cursor-pointer ml-auto"
          >
            {isSubmitting ? t('enquiry.submitting') : t('enquiry.submitBtn')}
          </button>
        )}
      </div>
    </form>
  );
}
