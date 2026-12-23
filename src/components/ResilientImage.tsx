import { useState } from 'react';
import { Scale } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = '법무법인 남일',
  fallbackSubtitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0E1B2A] via-[#162C46] to-[#1E3A5F] text-white/90 p-6 text-center ${className}`}
      >
        <Scale className="w-8 h-8 text-[#A38352] mb-3" strokeWidth={1.5} aria-hidden="true" />
        <p className="font-serif text-base font-medium tracking-tight">{fallbackTitle}</p>
        {fallbackSubtitle && (
          <p className="text-xs text-slate-300 mt-1">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
