import { X } from 'lucide-react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { EnquiryForm } from './EnquiryForm';

export function EnquiryModal() {
  const { t } = useTranslation();
  const {
    isOpen,
    preselectedPackage,
    preselectedService,
    closeEnquiryModal,
  } = useEnquiryModal();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeEnquiryModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeEnquiryModal]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-ink/55 backdrop-blur-xs overflow-y-auto"
    >
      <div className="bg-ivory border border-beige rounded-t-2xl sm:rounded-xl max-w-2xl w-full max-h-[92vh] overflow-y-auto p-5 sm:p-8 shadow-xl relative sm:my-auto">
        <div className="w-12 h-1 rounded-full bg-sand mx-auto mb-3 sm:hidden" />

        <button
          type="button"
          onClick={closeEnquiryModal}
          aria-label={t('enquiry.close')}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-md text-ink-muted hover:text-ink hover:bg-cream cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h2
          id="enquiry-modal-title"
          className="font-serif text-3xl sm:text-4xl font-semibold text-ink pr-12"
        >
          {t('enquiry.modalTitle')}
        </h2>
        <p className="mt-1.5 text-base text-ink-muted">{t('enquiry.modalSubtitle')}</p>

        <div className="mt-6">
          <EnquiryForm
            key={`${preselectedPackage}-${preselectedService ?? ''}`}
            initialPackage={preselectedPackage}
            initialService={preselectedService}
            onClose={closeEnquiryModal}
          />
        </div>
      </div>
    </div>
  );
}
