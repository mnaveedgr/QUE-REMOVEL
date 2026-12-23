import { useState } from 'react';
import { Truck } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Que Removal Ltd',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#233340] via-[#344858] to-[#205884] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Truck className="h-8 w-8 text-[#7cb3dc] mb-3" aria-hidden="true" />
        <p className="text-sm font-medium tracking-tight max-w-[16rem]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
