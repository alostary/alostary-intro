import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle: string;
}

export function MediaImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  loading = 'lazy',
  fallbackTitle,
}: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#FFF1E4] px-6 text-center text-[#8F4E00]"
        role="img"
        aria-label={alt}
      >
        <Sparkles className="h-6 w-6 opacity-70" aria-hidden="true" />
        <span className="font-editorial text-sm text-[#554336]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
