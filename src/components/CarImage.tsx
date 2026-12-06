import React, { useState } from 'react';

interface CarImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const CarImage: React.FC<CarImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-dark-surface-container-low via-dark-surface-container to-obsidian text-dark-on-surface-variant p-4 select-none">
        <span className="material-symbols-outlined text-4xl text-dark-primary mb-2" aria-hidden="true">
          directions_car
        </span>
        <span className="font-display text-sm text-pure-white text-center line-clamp-1">
          {fallbackLabel || alt}
        </span>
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
