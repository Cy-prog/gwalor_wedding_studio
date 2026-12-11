import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export function PlaceholderPage({ titleKey, note }: { titleKey: string; note: string }) {
  const { t } = useTranslation();

  return (
    <section className="py-20 px-4 max-w-4xl mx-auto text-center">
      <h1 className="font-serif text-4xl sm:text-5xl font-medium text-ink">{t(titleKey)}</h1>
      <p className="mt-4 text-lg text-ink-muted">{note}</p>
      <div className="mt-8">
        <Link
          to="/"
          className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-md bg-gold text-white font-medium hover:bg-gold-hover transition-colors"
        >
          {t('nav.home')}
        </Link>
      </div>
    </section>
  );
}
