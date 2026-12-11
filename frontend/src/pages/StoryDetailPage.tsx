import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { fetchStoryBySlug } from '../api/client';
import { Lightbox } from '../components/Lightbox';
import { LiteVideoEmbed } from '../components/LiteVideoEmbed';
import { MotionReveal } from '../components/MotionReveal';
import { OptimizedImage } from '../components/OptimizedImage';
import { SeoHead } from '../components/SeoHead';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { usePublicData } from '../context/PublicDataContext';
import type { WeddingStory } from '../types';

export function StoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t, i18n } = useTranslation();
  const { stories } = usePublicData();
  const { openEnquiryModal } = useEnquiryModal();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [remoteStory, setRemoteStory] = useState<WeddingStory | null>(null);
  const isHindi = i18n.language === 'hi';

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    fetchStoryBySlug(slug)
      .then((data) => {
        if (!cancelled) setRemoteStory(data);
      })
      .catch(() => {
        if (!cancelled) setRemoteStory(null);
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const story = remoteStory ?? stories.find((s) => s.slug === slug);

  if (!story) {
    return (
      <section className="py-24 px-4 max-w-3xl mx-auto text-center">
        <h1 className="font-serif text-4xl font-medium text-ink">Story Not Found</h1>
        <p className="mt-4 text-lg text-ink-muted">
          The wedding story you are looking for is unavailable or has moved.
        </p>
        <Link
          to="/stories"
          className="mt-8 inline-flex items-center gap-2 min-h-[48px] px-6 rounded-md bg-gold text-white font-medium hover:bg-gold-hover transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('common.backToStories')}
        </Link>
      </section>
    );
  }

  const title = isHindi ? story.titleHi : story.title;
  const location = isHindi ? story.locationHi : story.location;
  const storyText = isHindi ? story.storyTextHi : story.storyText;
  const btsText = isHindi ? story.behindTheScenesTextHi : story.behindTheScenesText;
  const sortedPhotos = [...story.photos].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <article className="bg-ivory">
      <SeoHead
        title={title}
        description={isHindi ? story.summaryHi : story.summary}
      />
      {/* Cover Hero */}
      <section className="relative bg-ink text-ivory">
        <div className="aspect-[16/10] sm:aspect-[21/9] max-h-[70vh] w-full overflow-hidden">
          <OptimizedImage
            src={story.coverImageUrl}
            alt={story.coverImageAlt}
            priority
            sizes="100vw"
            aspectClassName="w-full h-full"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 to-ink/20" />
        </div>

        <div className="relative sm:absolute sm:inset-x-0 sm:bottom-0 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <Link
            to="/stories"
            className="inline-flex items-center gap-2 min-h-[48px] text-sm sm:text-base text-ivory/90 hover:text-gold-light transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('common.backToStories')}
          </Link>

          <p className="mt-2 text-xs sm:text-sm uppercase tracking-[0.18em] text-gold-soft font-semibold">
            {t(`stories.categories.${story.category}`)}
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl lg:text-6xl font-medium text-ivory">
            {title}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm sm:text-base text-ivory/90">
            <span>{story.coupleName}</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-gold-light" />
              {location}
            </span>
          </div>
        </div>
      </section>

      {/* Couple Story Narrative */}
      <section className="py-12 sm:py-16 border-b border-beige">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <MotionReveal>
            <p className="text-lg sm:text-xl text-ink-muted leading-relaxed">{storyText}</p>
          </MotionReveal>
        </div>
      </section>

      {/* Optional Wedding Film (Lite Click-to-Load) */}
      {story.videoUrl && (
        <section className="py-12 sm:py-16 bg-cream border-b border-beige">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mb-6">
              {t('stories.filmTitle')}
            </h2>
            <LiteVideoEmbed
              url={story.videoUrl}
              title={title}
              posterUrl={story.coverImageUrl}
            />
          </div>
        </section>
      )}

      {/* Photo Gallery (Responsive Masonry + Lightbox) */}
      <section className="py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mb-8">
            {t('stories.galleryTitle')}
          </h2>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {sortedPhotos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group block w-full break-inside-avoid rounded-lg overflow-hidden border border-beige bg-cream hover:border-gold transition-colors cursor-zoom-in text-left"
              >
                <OptimizedImage
                  src={photo.url}
                  alt={photo.alt}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
                {photo.caption && (
                  <p className="px-4 py-3 text-sm text-ink-muted">{photo.caption}</p>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Behind the Scenes */}
      {btsText && (
        <section className="py-12 sm:py-16 bg-cream border-t border-beige">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-gold font-semibold">
                  {t('stories.btsTitle')}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-ink">
                  {t('stories.btsTitle')}
                </h2>
                <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
                  {btsText}
                </p>
              </div>
              {story.behindTheScenesImageUrl && (
                <div className="rounded-lg overflow-hidden border border-beige">
                  <OptimizedImage
                    src={story.behindTheScenesImageUrl}
                    alt={`${t('stories.btsTitle')} — ${title}`}
                    aspectClassName="aspect-[4/3]"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Enquiry CTA */}
      <section className="py-14 sm:py-20 bg-beige/60 border-t border-beige text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
            {t('stories.storyCtaTitle')}
          </h2>
          <button
            type="button"
            onClick={() => openEnquiryModal('Custom')}
            className="mt-6 min-h-[52px] px-7 rounded-md bg-gold text-white font-medium text-base hover:bg-gold-hover transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            {t('stories.storyCtaBtn')}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      <Lightbox
        photos={sortedPhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </article>
  );
}
