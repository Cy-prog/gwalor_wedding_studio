import { Play } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface LiteVideoEmbedProps {
  url: string;
  title: string;
  posterUrl?: string;
}

interface ParsedVideo {
  provider: 'youtube' | 'vimeo' | 'unknown';
  embedUrl: string;
  thumbnailUrl?: string;
}

function parseVideoUrl(rawUrl: string): ParsedVideo {
  try {
    const url = new URL(rawUrl);
    const host = url.hostname.replace(/^www\./, '');

    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const videoId =
        url.searchParams.get('v') ||
        (url.pathname.startsWith('/shorts/') ? url.pathname.split('/')[2] : '') ||
        (url.pathname.startsWith('/embed/') ? url.pathname.split('/')[2] : '');

      if (videoId) {
        return {
          provider: 'youtube',
          embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`,
          thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        };
      }
    }

    if (host === 'youtu.be') {
      const videoId = url.pathname.slice(1).split('/')[0];
      if (videoId) {
        return {
          provider: 'youtube',
          embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`,
          thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        };
      }
    }

    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const parts = url.pathname.split('/').filter(Boolean);
      const videoId = parts[parts.length - 1];
      if (videoId && /^\d+$/.test(videoId)) {
        return {
          provider: 'vimeo',
          embedUrl: `https://player.vimeo.com/video/${videoId}?autoplay=1`,
        };
      }
    }
  } catch {
    // Fallback below
  }

  return { provider: 'unknown', embedUrl: rawUrl };
}

export function LiteVideoEmbed({ url, title, posterUrl }: LiteVideoEmbedProps) {
  const { t } = useTranslation();
  const [activated, setActivated] = useState(false);
  const parsed = parseVideoUrl(url);
  const previewImage = posterUrl || parsed.thumbnailUrl;

  if (parsed.provider === 'unknown') {
    return (
      <div className="rounded-lg border border-beige bg-cream p-6 text-center">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-md bg-gold text-white font-medium hover:bg-gold-hover transition-colors"
        >
          <Play className="w-5 h-5" />
          {t('stories.clickToPlayVideo')}
        </a>
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-beige bg-ink shadow-sm">
      {activated ? (
        <iframe
          src={parsed.embedUrl}
          title={title}
          className="absolute inset-0 w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setActivated(true)}
          aria-label={`${t('stories.clickToPlayVideo')}: ${title}`}
          className="group relative w-full h-full flex items-center justify-center cursor-pointer text-left"
        >
          {previewImage && (
            <img
              src={previewImage}
              alt={title}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-[1.02] transition-transform duration-500"
            />
          )}
          <div className="absolute inset-0 bg-ink/35 group-hover:bg-ink/25 transition-colors" />
          <div className="relative z-10 flex flex-col items-center gap-3">
            <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-ivory/95 text-ink flex items-center justify-center shadow-lg group-hover:bg-gold group-hover:text-white transition-colors">
              <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1" />
            </span>
            <span className="px-4 py-1.5 rounded-full bg-ink/75 text-ivory text-sm font-medium">
              {t('stories.clickToPlayVideo')}
            </span>
          </div>
        </button>
      )}
    </div>
  );
}
