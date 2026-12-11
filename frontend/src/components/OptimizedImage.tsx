import { useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  aspectClassName?: string;
}

function buildResponsiveSrcSet(src: string): string | undefined {
  const widths = [480, 768, 1200, 1600];

  if (src.includes('res.cloudinary.com') && src.includes('/image/upload/')) {
    return widths
      .map((w) => {
        const transformed = src.replace(
          '/image/upload/',
          `/image/upload/f_auto,q_auto:good,w_${w},c_limit/`
        );
        return `${transformed} ${w}w`;
      })
      .join(', ');
  }

  if (src.includes('images.unsplash.com')) {
    return widths
      .map((w) => {
        const url = new URL(src);
        url.searchParams.set('w', String(w));
        url.searchParams.set('auto', 'format');
        url.searchParams.set('fit', 'crop');
        url.searchParams.set('q', '78');
        return `${url.toString()} ${w}w`;
      })
      .join(', ');
  }

  return undefined;
}

export function OptimizedImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  priority = false,
  aspectClassName = '',
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false);
  const srcSet = buildResponsiveSrcSet(src);

  return (
    <div className={`relative overflow-hidden bg-beige ${aspectClassName}`}>
      <img
        src={src}
        srcSet={srcSet}
        sizes={srcSet ? sizes : undefined}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        className={`transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
