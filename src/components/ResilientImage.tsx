import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackIcon = 'image',
  fallbackLabel = 'Print Studio Preview',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-light-surface-container text-light-on-surface-variant p-6 text-center ${className}`}
      >
        <span className="w-12 h-12 rounded-full bg-light-surface-variant text-light-primary inline-flex items-center justify-center">
          <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
            {fallbackIcon}
          </span>
        </span>
        <span className="font-mono text-mono-sm text-light-on-surface-variant">{fallbackLabel}</span>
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
};
