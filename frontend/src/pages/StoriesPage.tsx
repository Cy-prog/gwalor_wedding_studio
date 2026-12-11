import { Film, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useSearchParams } from 'react-router-dom';
import { MotionReveal } from '../components/MotionReveal';
import { OptimizedImage } from '../components/OptimizedImage';
import { SeoHead } from '../components/SeoHead';
import { usePublicData } from '../context/PublicDataContext';
import type { StoryCategory } from '../types';

type FilterValue = 'all' | StoryCategory;

const FILTER_OPTIONS: FilterValue[] = [
  'all',
  'wedding-photography',
  'wedding-films',
  'pre-wedding',
  'traditional-candid',
];

export function StoriesPage() {
  const { t, i18n } = useTranslation();
  const { stories } = usePublicData();
  const [searchParams, setSearchParams] = useSearchParams();
  const isHindi = i18n.language === 'hi';

  const paramCategory = searchParams.get('category') as FilterValue | null;
  const activeFilter: FilterValue =
    paramCategory && FILTER_OPTIONS.includes(paramCategory) ? paramCategory : 'all';

  const handleSelectFilter = (value: FilterValue) => {
    if (value === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: value });
    }
  };

  const filteredStories =
    activeFilter === 'all'
      ? stories
      : stories.filter((story) => story.category === activeFilter);

  return (
    <div className="bg-ivory">
      <SeoHead
        title={`${t('stories.title')} — ${isHindi ? 'ग्वालियर वेडिंग स्टोरीज़' : 'Gwalior Wedding Studio'}`}
        description={t('stories.subtitle')}
      />
      {/* Page Header */}
      <section className="py-14 sm:py-20 bg-cream border-b border-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-gold font-semibold">
            {t('common.samplePlaceholderNotice')}
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-medium text-ink">
            {t('stories.title')}
          </h1>
          <p className="mt-4 text-lg text-ink-muted max-w-2xl mx-auto">
            {t('stories.subtitle')}
          </p>

          {/* Category Filter Tabs */}
          <div
            role="group"
            aria-label="Filter wedding stories by category"
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            {FILTER_OPTIONS.map((filter) => {
              const isSelected = activeFilter === filter;
              const label =
                filter === 'all'
                  ? t('stories.allCategories')
                  : t(`stories.categories.${filter}`);

              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectFilter(filter)}
                  className={`min-h-[48px] px-5 rounded-full text-sm sm:text-base font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-gold text-white shadow-xs'
                      : 'bg-ivory text-ink-muted border border-sand hover:border-gold hover:text-ink'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredStories.length === 0 ? (
            <div className="text-center py-16 bg-cream border border-beige rounded-lg">
              <p className="text-lg text-ink-muted">{t('stories.emptyState')}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredStories.map((story, idx) => (
                <MotionReveal key={story.id} delay={Math.min(idx * 0.05, 0.2)}>
                  <Link
                    to={`/stories/${story.slug}`}
                    className="group flex flex-col h-full bg-cream border border-beige rounded-lg overflow-hidden hover:border-gold transition-colors"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <OptimizedImage
                        src={story.coverImageUrl}
                        alt={story.coverImageAlt}
                        aspectClassName="w-full h-full"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      {story.videoUrl && (
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ink/80 text-ivory text-xs font-medium">
                          <Film className="w-3.5 h-3.5 text-gold-light" />
                          {t('stories.filmTitle')}
                        </span>
                      )}
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.16em] text-gold font-semibold">
                          {t(`stories.categories.${story.category}`)}
                        </p>
                        <h2 className="mt-2 font-serif text-2xl font-semibold text-ink group-hover:text-gold transition-colors">
                          {isHindi ? story.titleHi : story.title}
                        </h2>
                        <p className="mt-2.5 text-base text-ink-muted leading-relaxed">
                          {isHindi ? story.summaryHi : story.summary}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-beige flex items-center justify-between text-sm text-ink-subtle">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-gold shrink-0" />
                          {isHindi ? story.locationHi : story.location}
                        </span>
                        <span>{story.coupleName}</span>
                      </div>
                    </div>
                  </Link>
                </MotionReveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
