import Image from 'next/image';
import type { ImageSettings } from '@/data/interfaces/media.interface';

interface MediaImageProps {
  src: string;
  alt: string;
  settings?: ImageSettings;
  sizes?: string;
  quality?: number;
  className?: string;
  priority?: boolean;
  onLoad?: React.ReactEventHandler<HTMLImageElement>;
}

export default function MediaImage({
  src,
  alt,
  settings,
  sizes = '100vw',
  quality = 90,
  className = '',
  priority = false,
  onLoad,
}: MediaImageProps) {
  const focalPoint = settings?.focalPoint;

  return (
    <div className='relative h-full w-full'>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={quality}
        preload={priority}
        onLoad={onLoad}
        className={`media-image object-cover ${className}`}
        style={
          {
            '--focal-desktop': focalPoint?.desktop ?? '50% 50%',
            '--focal-tablet':
              focalPoint?.tablet ?? focalPoint?.desktop ?? '50% 50%',
            '--focal-mobile':
              focalPoint?.mobile ??
              focalPoint?.tablet ??
              focalPoint?.desktop ??
              '50% 50%',
          } as React.CSSProperties
        }
      />
    </div>
  );
}
