import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface FoodImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  label?: string;
}

export function FoodImage({
  src,
  alt,
  className = '',
  objectPosition = 'object-center',
  label,
}: FoodImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF4E8] via-[#FFE5CC] to-[#F47B35]/20 text-[#432719] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Utensils className="w-7 h-7 text-[#432719]/60 mb-2" aria-hidden="true" />
        <span className="font-display font-semibold text-sm leading-tight">
          {label || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${objectPosition} ${className}`}
    />
  );
}
