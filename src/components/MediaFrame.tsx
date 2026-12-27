import { useState } from 'react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  objectPosition?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  fallbackTitle,
  objectPosition = 'object-center',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1933] via-[#0F2244] to-[#060E1F] p-8 text-center ${className}`}
      >
        <div className="mb-3 h-px w-12 bg-[#D4B062]/60" aria-hidden="true" />
        <p className="font-display text-xl tracking-wide text-[#E5CB85]">
          {fallbackTitle}
        </p>
        <div className="mt-3 h-px w-12 bg-[#D4B062]/60" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${objectPosition} ${className}`}
    />
  );
}
