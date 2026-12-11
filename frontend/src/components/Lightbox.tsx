import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { StoryPhoto } from '../types';

interface LightboxProps {
  photos: StoryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({
  photos,
  currentIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const isOpen = currentIndex !== null && photos[currentIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, photos.length, onClose, onChangeIndex]);

  if (!isOpen || currentIndex === null) return null;

  const photo = photos[currentIndex];
  const hasMultiple = photos.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
      className="fixed inset-0 z-50 bg-ink/95 text-ivory flex flex-col justify-between p-4 sm:p-6"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm sm:text-base text-ivory/80 font-medium">
          {currentIndex + 1} / {photos.length}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo lightbox"
          className="min-h-[48px] min-w-[48px] rounded-md bg-ivory/10 hover:bg-ivory/20 text-ivory inline-flex items-center justify-center cursor-pointer transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Main Image Area */}
      <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
        {hasMultiple && (
          <button
            type="button"
            onClick={() =>
              onChangeIndex((currentIndex - 1 + photos.length) % photos.length)
            }
            aria-label="Previous photo"
            className="absolute left-0 sm:left-4 z-10 min-h-[48px] min-w-[48px] rounded-full bg-ink/70 hover:bg-gold text-ivory inline-flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        <img
          src={photo.url}
          alt={photo.alt}
          className="max-h-full max-w-full object-contain rounded-md select-none"
        />

        {hasMultiple && (
          <button
            type="button"
            onClick={() => onChangeIndex((currentIndex + 1) % photos.length)}
            aria-label="Next photo"
            className="absolute right-0 sm:right-4 z-10 min-h-[48px] min-w-[48px] rounded-full bg-ink/70 hover:bg-gold text-ivory inline-flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Caption */}
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-sm sm:text-base text-ivory/85">
          {photo.caption || photo.alt}
        </p>
      </div>
    </div>
  );
}
